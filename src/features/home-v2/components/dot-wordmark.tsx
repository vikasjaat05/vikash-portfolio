"use client";

import { useEffect, useRef } from "react";

interface DotWordmarkProps {
  text: string;
}

interface Dot {
  x: number;
  y: number;
  ox: number;
  oy: number;
  heat: number;
}

/**
 * Giant dot-matrix wordmark drawn on a canvas. Dots near the pointer light up lime and
 * ripple away from it. Starts only when the footer is close to the viewport.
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
    let dots: Dot[] = [];
    let step = 9;
    let width = 0;
    let height = 0;
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;
    let started = false;
    let disposed = false;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      if (width < 1) return;
      step = width < 640 ? 5 : width < 1280 ? 7 : width < 2200 ? 8 : 11;
      const fontSize = width * 0.34;
      height = Math.round(fontSize * 0.86);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = Math.round(width);
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;
      const family = getComputedStyle(wrap).fontFamily || "sans-serif";
      octx.font = `600 ${fontSize}px ${family}`;
      octx.textBaseline = "alphabetic";
      const measured = octx.measureText(text).width;
      const scale = Math.min(1, (width * 1.02) / measured);
      octx.font = `600 ${fontSize * scale}px ${family}`;
      const realWidth = octx.measureText(text).width;
      octx.fillStyle = "#000";
      octx.fillText(text, (width - realWidth) / 2, height * 0.9);
      const data = octx.getImageData(0, 0, off.width, off.height).data;

      dots = [];
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const idx = (Math.floor(y) * off.width + Math.floor(x)) * 4 + 3;
          if (data[idx] > 140) dots.push({ x, y, ox: 0, oy: 0, heat: 0 });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const r = step * 0.38;
      let active = false;
      const radius = Math.max(90, width * 0.09);
      for (const d of dots) {
        let tx = 0;
        let ty = 0;
        let targetHeat = 0;
        if (pointer && !reduce) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const f = 1 - dist / radius;
            const wave = Math.sin(dist * 0.08 - performance.now() * 0.008) * 0.5 + 0.5;
            tx = (dx / (dist || 1)) * f * step * 1.6 * wave;
            ty = (dy / (dist || 1)) * f * step * 1.6 * wave;
            targetHeat = f;
          }
        }
        d.ox += (tx - d.ox) * 0.18;
        d.oy += (ty - d.oy) * 0.18;
        d.heat += (targetHeat - d.heat) * 0.12;
        if (Math.abs(d.ox) > 0.05 || Math.abs(d.oy) > 0.05 || d.heat > 0.01) active = true;
        const h = d.heat;
        const red = Math.round(226 + (212 - 226) * h);
        const green = Math.round(230 + (245 - 230) * h);
        const blue = Math.round(222 + (60 - 222) * h);
        ctx.fillStyle = `rgb(${red},${green},${blue})`;
        ctx.fillRect(d.x + d.ox - r, d.y + d.oy - r, r * 2, r * 2);
      }
      return active;
    };

    const loop = () => {
      const active = draw();
      raf = active || pointer ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (started) return;
      started = true;
      const run = () => {
        if (disposed) return;
        build();
        draw();
      };
      if (document.fonts?.ready) document.fonts.ready.then(run);
      else run();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      if (!started) return;
      build();
      draw();
    });
    ro.observe(wrap);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="w-full" aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full touch-pan-y" style={{ height: "30vw" }} />
    </div>
  );
}
