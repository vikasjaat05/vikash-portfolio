"use client";

import { useEffect, useRef } from "react";
import "./dot-wordmark.css";

interface DotWordmarkProps {
  text: string;
}

/** Entrance timing (ms): the wave crosses the word in WAVE_MS, each dot lands in DOT_MS. */
const WAVE_MS = 720;
const ROW_MS = 140;
const JITTER_MS = 160;
const DOT_MS = 620;
/** Length of the whole entrance (last dot landed). */
const ENTRANCE_MS = WAVE_MS + ROW_MS + JITTER_MS + DOT_MS + 40;
/** Share of the wordmark that must be uncovered before the entrance plays. */
const REVEAL_AT = 0.4;
/** Share at or below which it counts as covered again: the entrance plays backwards (hysteresis vs REVEAL_AT). */
const HIDE_AT = 0.12;
/** Colour steps between the base dot colour and lime (dots are drawn in batches per step). */
const LEVELS = 10;

type WordmarkState = "armed" | "playing" | "done" | "static";

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeOutBack = (t: number) => {
  const c1 = 1.6;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};

function parseColor(value: string, fallback: [number, number, number]): [number, number, number] {
  const v = value.trim();
  const hex = /^#([0-9a-f]{6})$/i.exec(v);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(v);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return fallback;
}

/**
 * Giant dot-matrix wordmark at the bottom of the footer.
 * - Server HTML renders the word as real text masked into a dot grid, so it is visible without JS.
 * - On the client a canvas samples the glyphs into a pixel-snapped square-dot grid. When the
 *   wordmark is uncovered the dots fly in on a left-to-right wave, flash lime and settle. When it
 *   is covered again (scrolling back up) the same entrance runs backwards, so it replays later.
 * - On hover-capable pointers, dots near the cursor swell, push aside and glow lime with a short trail.
 * - Reduced motion: static dots, no entrance, no pointer effect. All work stops when idle.
 */
export function DotWordmark({ text }: DotWordmarkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const occluder = wrap.closest("footer")?.previousElementSibling ?? null;
    const setState = (s: WordmarkState | null) => {
      if (s) wrap.dataset.state = s;
      else delete wrap.dataset.state;
    };
    if (!reduce) setState("armed");

    // Grid + dot data (device pixels).
    let W = 0;
    let H = 0;
    let cssW = 0;
    let step = 8;
    let dot = 6;
    let cols = 0;
    let rows = 0;
    let offX = 0;
    let n = 0;
    let homeX = new Float32Array(0);
    let homeY = new Float32Array(0);
    let delay = new Float32Array(0);
    let scatX = new Float32Array(0);
    let scatY = new Float32Array(0);
    let offDX = new Float32Array(0);
    let offDY = new Float32Array(0);
    let heat = new Float32Array(0);
    let swell = new Float32Array(0);
    let isActive = new Uint8Array(0);
    let active: number[] = [];
    let cellToDot = new Int32Array(0);
    let bucket: Float32Array[] = [];
    const bucketCount = new Int32Array(LEVELS);
    let palette: string[] = [];
    const base = document.createElement("canvas");
    const bctx = base.getContext("2d");

    let built = false;
    // Entrance timeline: position in ms (0 = no dots, ENTRANCE_MS = settled) and play direction.
    let vt = 0;
    let dir: -1 | 0 | 1 = 0;
    let lastNow = 0;
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;
    let disposed = false;
    let lastWidth = -1;

    const fontFamily = () => getComputedStyle(wrap).fontFamily || "sans-serif";

    const makePalette = () => {
      const baseRgb = parseColor(getComputedStyle(wrap).color, [226, 230, 222]);
      const lime = parseColor(getComputedStyle(wrap).getPropertyValue("--hv2-lime"), [212, 245, 60]);
      palette = Array.from({ length: LEVELS }, (_, i) => {
        const h = i / (LEVELS - 1);
        const c = baseRgb.map((b, k) => Math.round(b + (lime[k] - b) * h));
        return `rgb(${c[0]},${c[1]},${c[2]})`;
      });
    };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      cssW = rect.width;
      if (cssW < 1 || rect.height < 1) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(cssW * dpr);
      H = Math.round(rect.height * dpr);
      canvas.width = W;
      canvas.height = H;
      base.width = W;
      base.height = H;

      // About 200 columns at any width, never finer than 4 CSS px, snapped to whole device pixels.
      step = Math.max(Math.round(4 * dpr), Math.round((cssW / 200) * dpr));
      dot = Math.max(1, Math.round(step * 0.78));
      cols = Math.floor(W / step);
      rows = Math.floor(H / step);

      // Fit the glyph ink (not the advance width) to the box with an even side margin.
      const family = fontFamily();
      const probe = document.createElement("canvas").getContext("2d");
      if (!probe) return false;
      probe.font = `600 100px ${family}`;
      const m = probe.measureText(text);
      const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const inkA = m.actualBoundingBoxAscent;
      const inkD = m.actualBoundingBoxDescent;
      if (inkW <= 0) return false;
      const margin = Math.max(2 * step, W * 0.0125);
      let font = ((W - 2 * margin) / inkW) * 100;
      const minPad = 2 * step;
      if (((inkA + inkD) * font) / 100 > H - 2 * minPad) font = ((H - 2 * minPad) / (inkA + inkD)) * 100;
      const inkH = ((inkA + inkD) * font) / 100;
      const free = H - inkH;
      // Baseline on a cell boundary so the flat bottoms of the letters land on a full row.
      let baseline = free * 0.4 + (inkA * font) / 100;
      baseline = Math.round(baseline / step) * step;

      // Supersample 4x4 per cell and keep cells that are at least half covered.
      const S = 4;
      const off = document.createElement("canvas");
      off.width = cols * S;
      off.height = rows * S;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return false;
      const k = S / step;
      octx.setTransform(k, 0, 0, k, 0, 0);
      octx.font = `600 ${font}px ${family}`;
      octx.fillStyle = "#000";
      octx.fillText(text, margin + (m.actualBoundingBoxLeft * font) / 100, baseline);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const cover = new Uint8Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let sum = 0;
          for (let yy = 0; yy < S; yy++) {
            const rowStart = ((r * S + yy) * off.width + c * S) * 4 + 3;
            for (let xx = 0; xx < S; xx++) sum += data[rowStart + xx * 4];
          }
          if (sum >= 255 * S * S * 0.5) cover[r * cols + c] = 1;
        }
      }
      // Drop lone dots (overshoot specks) that have no neighbour on any side.
      let minC = cols;
      let maxC = -1;
      const cells: number[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (!cover[i]) continue;
          const nb =
            (c > 0 && cover[i - 1]) || (c < cols - 1 && cover[i + 1]) || (r > 0 && cover[i - cols]) || (r < rows - 1 && cover[i + cols]);
          if (!nb) continue;
          cells.push(i);
          if (c < minC) minC = c;
          if (c > maxC) maxC = c;
        }
      }
      if (!cells.length) return false;
      // Centre the dot block itself, so the left and right margins are identical.
      offX = Math.round((W - (maxC - minC + 1) * step) / 2) - minC * step;
      const offY = Math.round((H - rows * step) / 2);

      n = cells.length;
      homeX = new Float32Array(n);
      homeY = new Float32Array(n);
      delay = new Float32Array(n);
      scatX = new Float32Array(n);
      scatY = new Float32Array(n);
      offDX = new Float32Array(n);
      offDY = new Float32Array(n);
      heat = new Float32Array(n);
      swell = new Float32Array(n).fill(1);
      isActive = new Uint8Array(n);
      active = [];
      cellToDot = new Int32Array(cols * rows).fill(-1);
      bucket = Array.from({ length: LEVELS }, () => new Float32Array(n * 3));
      const inset = Math.floor((step - dot) / 2);
      for (let j = 0; j < n; j++) {
        const i = cells[j];
        const c = i % cols;
        const r = (i - c) / cols;
        cellToDot[i] = j;
        homeX[j] = offX + c * step + inset;
        homeY[j] = offY + r * step + inset;
        const nx = (c - minC) / Math.max(1, maxC - minC);
        const ny = r / Math.max(1, rows - 1);
        delay[j] = nx * WAVE_MS + ny * ROW_MS + Math.random() * JITTER_MS;
        const angle = Math.random() * Math.PI * 2;
        const dist = (1 + Math.random() * 4) * step;
        scatX[j] = Math.cos(angle) * dist;
        scatY[j] = Math.sin(angle) * dist + 3 * step;
      }

      makePalette();
      if (bctx) {
        bctx.clearRect(0, 0, W, H);
        bctx.fillStyle = palette[0];
        for (let j = 0; j < n; j++) bctx.fillRect(homeX[j], homeY[j], dot, dot);
      }
      built = true;
      return true;
    };

    const flushBuckets = () => {
      for (let l = 0; l < LEVELS; l++) {
        const cnt = bucketCount[l];
        if (!cnt) continue;
        ctx.fillStyle = palette[l];
        const b = bucket[l];
        for (let q = 0; q < cnt; q += 3) {
          const s = b[q + 2];
          ctx.fillRect(b[q] - s / 2, b[q + 1] - s / 2, s, s);
        }
      }
    };
    const push = (level: number, x: number, y: number, size: number) => {
      const l = level < 0 ? 0 : level >= LEVELS ? LEVELS - 1 : level;
      const q = bucketCount[l];
      const b = bucket[l];
      b[q] = x;
      b[q + 1] = y;
      b[q + 2] = size;
      bucketCount[l] = q + 3;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(base, 0, 0);
    };

    // Entrance frame at timeline position t0: dots scale up from nothing while drifting in from a
    // scattered spot below, flashing lime on arrival and cooling to the base colour.
    const drawEntrance = (t0: number) => {
      ctx.clearRect(0, 0, W, H);
      bucketCount.fill(0);
      const half = dot / 2;
      let done = true;
      for (let j = 0; j < n; j++) {
        const t = (t0 - delay[j]) / DOT_MS;
        if (t <= 0) {
          done = false;
          continue;
        }
        if (t >= 1) {
          push(0, homeX[j] + half, homeY[j] + half, dot);
          continue;
        }
        done = false;
        const p = easeOutCubic(t);
        const s = Math.max(0, easeOutBack(t));
        const h = t < 0.3 ? 1 : 1 - easeOutCubic((t - 0.3) / 0.7);
        push(Math.round(h * (LEVELS - 1)), homeX[j] + half + scatX[j] * (1 - p), homeY[j] + half + scatY[j] * (1 - p), dot * s);
      }
      flushBuckets();
      return !done;
    };

    // Pointer frame: base bitmap, then only the dots that are currently disturbed.
    const drawHover = () => {
      const dpr = W / cssW;
      const radius = Math.max(80, cssW * 0.075) * dpr;
      if (pointer) {
        const c0 = Math.max(0, Math.floor((pointer.x - radius - offX) / step));
        const c1 = Math.min(cols - 1, Math.ceil((pointer.x + radius - offX) / step));
        const offY = Math.round((H - rows * step) / 2);
        const r0 = Math.max(0, Math.floor((pointer.y - radius - offY) / step));
        const r1 = Math.min(rows - 1, Math.ceil((pointer.y + radius - offY) / step));
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            const j = cellToDot[r * cols + c];
            if (j >= 0 && !isActive[j]) {
              isActive[j] = 1;
              active.push(j);
            }
          }
        }
      }
      let moving = false;
      const half = dot / 2;
      for (let a = active.length - 1; a >= 0; a--) {
        const j = active[a];
        let tx = 0;
        let ty = 0;
        let th = 0;
        let ts = 1;
        if (pointer) {
          const dx = homeX[j] + half - pointer.x;
          const dy = homeY[j] + half - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < radius) {
            const f0 = 1 - d / radius;
            const f = f0 * f0 * (3 - 2 * f0);
            const pushBy = f * step * 1.4;
            tx = (dx / (d || 1)) * pushBy;
            ty = (dy / (d || 1)) * pushBy;
            th = f;
            ts = 1 + 0.38 * f;
          }
        }
        const ddx = (tx - offDX[j]) * 0.2;
        const ddy = (ty - offDY[j]) * 0.2;
        const dh = (th - heat[j]) * (th > heat[j] ? 0.3 : 0.05);
        const ds = (ts - swell[j]) * 0.2;
        offDX[j] += ddx;
        offDY[j] += ddy;
        heat[j] += dh;
        swell[j] += ds;
        if (Math.abs(ddx) > 0.02 || Math.abs(ddy) > 0.02 || Math.abs(dh) > 0.002 || Math.abs(ds) > 0.002) moving = true;
        if (th === 0 && heat[j] < 0.01 && Math.abs(offDX[j]) < 0.05 && Math.abs(offDY[j]) < 0.05 && Math.abs(swell[j] - 1) < 0.005) {
          offDX[j] = 0;
          offDY[j] = 0;
          heat[j] = 0;
          swell[j] = 1;
          isActive[j] = 0;
          active[a] = active[active.length - 1];
          active.pop();
        }
      }
      drawStatic();
      bucketCount.fill(0);
      for (const j of active) ctx.clearRect(homeX[j], homeY[j], dot, dot);
      for (const j of active) {
        push(Math.round(heat[j] * (LEVELS - 1)), homeX[j] + half + offDX[j], homeY[j] + half + offDY[j], dot * swell[j]);
      }
      flushBuckets();
      return moving;
    };

    const isSettled = () => dir === 0 && vt >= ENTRANCE_MS;

    const settle = () => {
      dir = 0;
      vt = ENTRANCE_MS;
      setState("done");
      drawStatic();
    };
    const rearm = () => {
      dir = 0;
      vt = 0;
      setState("armed");
      ctx.clearRect(0, 0, W, H);
    };

    // Clear any pointer disturbance so a replayed entrance starts from clean dots.
    const resetHover = () => {
      pointer = null;
      for (const j of active) {
        offDX[j] = 0;
        offDY[j] = 0;
        heat[j] = 0;
        swell[j] = 1;
        isActive[j] = 0;
      }
      active = [];
    };

    const loop = (now: number) => {
      raf = 0;
      if (disposed || !built) return;
      if (dir !== 0) {
        vt = Math.min(ENTRANCE_MS, Math.max(0, vt + dir * (now - lastNow)));
        lastNow = now;
        if (dir > 0 && vt >= ENTRANCE_MS) settle();
        else if (dir < 0 && vt <= 0) rearm();
        else {
          drawEntrance(vt);
          raf = requestAnimationFrame(loop);
        }
        return;
      }
      if (isSettled() && drawHover()) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(loop);
    };

    const revealedShare = () => {
      const r = wrap.getBoundingClientRect();
      if (r.height <= 0) return 0;
      let top = Math.max(r.top, 0);
      if (occluder) top = Math.max(top, occluder.getBoundingClientRect().bottom);
      const bottom = Math.min(r.bottom, window.innerHeight);
      return Math.max(0, bottom - top) / r.height;
    };

    const play = (direction: -1 | 1) => {
      if (!built || disposed || dir === direction) return;
      if (direction > 0 ? vt >= ENTRANCE_MS : vt <= 0) return;
      if (direction < 0) resetHover();
      dir = direction;
      lastNow = performance.now();
      setState("playing");
      kick();
    };

    const checkReveal = () => {
      if (!built || reduce) return;
      const share = revealedShare();
      if (share >= REVEAL_AT) play(1);
      else if (share <= 0) {
        // Fully covered (or jumped away): reset silently, nobody can see a backwards run.
        if (vt > 0 || dir !== 0) {
          cancelAnimationFrame(raf);
          raf = 0;
          resetHover();
          rearm();
        }
      } else if (share <= HIDE_AT) play(-1);
    };

    let scrollQueued = false;
    const onScroll = () => {
      if (pointer) {
        pointer = null;
        kick();
      }
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        checkReveal();
      });
    };

    const ready = () => {
      if (disposed) return;
      try {
        if (!build()) {
          setState(null);
          return;
        }
      } catch {
        setState(null);
        return;
      }
      lastWidth = cssW;
      if (reduce) {
        drawStatic();
        setState("static");
        return;
      }
      checkReveal();
    };

    let buildQueued = false;
    const scheduleBuild = () => {
      if (buildQueued || built) return;
      buildQueued = true;
      const run = () => {
        const fonts = document.fonts;
        if (fonts?.load) fonts.load(`600 100px ${fontFamily()}`, text).then(ready, ready);
        else ready();
      };
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 1200 });
      else setTimeout(run, 200);
    };

    // The footer is sticky under the page on desktop, so "in the viewport" is not "visible":
    // the observer only decides when to prepare and listen; reveal is checked against the page above.
    let listening = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (listening) window.removeEventListener("scroll", onScroll);
          listening = false;
          if (pointer) {
            pointer = null;
            kick();
          }
          // Far off screen: get ready to play the entrance again.
          checkReveal();
          return;
        }
        scheduleBuild();
        if (!listening && !reduce) {
          window.addEventListener("scroll", onScroll, { passive: true });
          listening = true;
        }
        checkReveal();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      if (!isSettled() || e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const k = W / r.width;
      pointer = { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    if (!reduce && finePointer) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }

    let resizeQueued = false;
    const ro = new ResizeObserver(() => {
      if (!built || resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => {
        resizeQueued = false;
        if (disposed) return;
        const w = wrap.getBoundingClientRect().width;
        if (Math.abs(w - lastWidth) < 1) return;
        cancelAnimationFrame(raf);
        raf = 0;
        pointer = null;
        if (!build()) return;
        lastWidth = cssW;
        if (reduce) drawStatic();
        else if (dir > 0 || isSettled()) settle();
        else {
          // Leaving or armed: start over from no dots, then see whether it is uncovered.
          rearm();
          checkReveal();
        }
      });
    });
    ro.observe(wrap);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      if (listening) window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="hv2-dw" role="img" aria-label={text} data-wordmark="">
      <p className="hv2-dw-text" aria-hidden="true">
        {text}
      </p>
      <canvas ref={canvasRef} className="hv2-dw-canvas" aria-hidden="true" />
    </div>
  );
}
