"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DRAW_LINE } from "../path-utils";

interface Geometry {
  w: number;
  h: number;
  d: string;
  hookX: number;
  hookY: number;
}

interface AboutLineProps {
  /** The hanging badge. It is placed on the line's hook point. */
  children: ReactNode;
}

function buildPath(w: number, h: number): Geometry {
  if (w >= 1024) {
    const X = (n: number) => (n * w).toFixed(1);
    const Y = (n: number) => (n * h).toFixed(1);
    const d = [
      `M ${X(0.45)} 0`,
      `C ${X(0.45)} ${Y(0.22)} ${X(0.28)} ${Y(0.28)} ${X(0.3)} ${Y(0.48)}`,
      `C ${X(0.32)} ${Y(0.7)} ${X(0.5)} ${Y(0.66)} ${X(0.48)} ${Y(0.44)}`,
      `C ${X(0.46)} ${Y(0.24)} ${X(0.33)} ${Y(0.36)} ${X(0.38)} ${Y(0.6)}`,
      `C ${X(0.42)} ${Y(0.8)} ${X(0.55)} ${Y(0.78)} ${X(0.66)} ${Y(0.78)}`,
      `C ${X(0.78)} ${Y(0.78)} ${X(0.9)} ${Y(0.72)} ${(w + 12).toFixed(1)} ${Y(0.7)}`,
    ].join(" ");
    return { w, h, d, hookX: 0.66 * w, hookY: 0.78 * h };
  }
  const hookX = w * 0.5;
  const hookY = h * 0.72;
  const d = [
    `M 36 0`,
    `C 36 ${h * 0.25} ${w * 0.12} ${h * 0.4} ${w * 0.26} ${h * 0.46}`,
    `C ${w * 0.4} ${h * 0.52} ${w * 0.36} ${h * 0.25} ${w * 0.28} ${h * 0.36}`,
    `C ${w * 0.2} ${h * 0.5} ${w * 0.3} ${hookY} ${hookX} ${hookY}`,
    `C ${w * 0.68} ${hookY} ${w * 0.86} ${h * 0.66} ${w + 12} ${h * 0.64}`,
  ].join(" ");
  return { w, h, d, hookX, hookY };
}

/** Continues the lime process line into the light About section and hangs the ID badge on it. */
export function AboutLine({ children }: AboutLineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setGeo(buildPath(width, height));
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const core = coreRef.current;
    const glow = glowRef.current;
    const badge = badgeRef.current;
    if (!geo || !root || !core || !glow || !badge) return;
    const total = core.getTotalLength();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    core.style.strokeDasharray = `${total}`;
    glow.style.strokeDasharray = `${total}`;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * DRAW_LINE - rect.top) / (rect.height * 0.9)));
      const offset = `${total * (1 - p)}`;
      core.style.strokeDashoffset = offset;
      glow.style.strokeDashoffset = offset;
      badge.dataset.on = p > 0.62 ? "true" : "false";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [geo]);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-x-0 top-0 h-[300px] lg:h-[420px]">
      <svg aria-hidden="true" className="absolute left-0 top-0 overflow-visible" width={geo?.w ?? 0} height={geo?.h ?? 0}>
        {geo && (
          <>
            <path ref={glowRef} d={geo.d} fill="none" stroke="rgba(200,240,40,0.28)" strokeWidth={16} strokeLinecap="round" />
            <path ref={coreRef} d={geo.d} fill="none" stroke="#cdf03a" strokeWidth={5} strokeLinecap="round" />
          </>
        )}
      </svg>
      <div
        ref={badgeRef}
        data-on="false"
        className="pointer-events-auto absolute -translate-x-1/2 opacity-0 transition-[opacity,translate] duration-700 data-[on=true]:opacity-100 [&:not([data-on=true])]:-translate-y-6"
        style={{ left: geo ? geo.hookX : "66%", top: geo ? geo.hookY - 6 : "78%" }}
      >
        {children}
      </div>
    </div>
  );
}
