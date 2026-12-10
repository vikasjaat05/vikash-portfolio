"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CodeXml, LayoutTemplate, Lightbulb, MousePointer2, Rocket, ShieldCheck } from "lucide-react";
import type { ProcessIcon, ProcessStep } from "../data";
import { buildSmoothPath, DRAW_LINE, lengthAtY, samplePath, type PathSamples, type Point } from "../path-utils";

const ICONS: Record<ProcessIcon, typeof Lightbulb> = {
  idea: Lightbulb,
  ux: MousePointer2,
  ui: LayoutTemplate,
  code: CodeXml,
  shield: ShieldCheck,
  rocket: Rocket,
};

interface ProcessPathProps {
  steps: ProcessStep[];
  children: ReactNode;
}

interface Geometry {
  w: number;
  h: number;
  d: string;
}

/** Glowing lime line that draws itself with the scroll and lights up each step it reaches. */
export function ProcessPath({ steps, children }: ProcessPathProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const nodeYs = useRef<number[]>([]);
  const [geo, setGeo] = useState<Geometry | null>(null);

  // Measure node positions and build the path.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => {
      const rect = root.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const desktop = window.innerWidth >= 1024;
      const points: Point[] = [];
      const ys: number[] = [];
      nodeRefs.current.forEach((li) => {
        if (!li) return;
        const r = li.getBoundingClientRect();
        const p = { x: r.left - rect.left, y: r.top - rect.top };
        points.push(p);
        ys.push(p.y);
      });
      // Desktop: the line enters from the top edge next to the heading.
      // Phones: it starts just above the first step so it never crosses the heading text.
      points.unshift(desktop ? { x: w * 0.5, y: 0 } : { x: 36, y: Math.max(0, (ys[0] ?? 0) - 150) });
      points.push({ x: desktop ? w * 0.45 : 36, y: h });
      nodeYs.current = ys;
      setGeo({ w, h, d: buildSmoothPath(points, desktop ? 90 : 26, desktop ? [2, 5] : []) });
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // Draw with the scroll.
  useEffect(() => {
    const root = rootRef.current;
    const core = coreRef.current;
    const glow = glowRef.current;
    const tip = tipRef.current;
    if (!geo || !root || !core || !glow || !tip) return;

    const samples: PathSamples = samplePath(core);
    const total = samples.total;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    core.style.strokeDasharray = `${total}`;
    glow.style.strokeDasharray = `${total}`;

    let raf = 0;
    let drawn = -1;
    const update = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const targetY = reduce ? Infinity : window.innerHeight * DRAW_LINE - rect.top;
      const target = lengthAtY(samples, targetY);
      // Ease the drawn length toward the scroll target so curls draw instead of popping in.
      drawn = drawn < 0 || reduce ? target : drawn + (target - drawn) * 0.22;
      if (Math.abs(target - drawn) < 0.5) drawn = target;
      const offset = `${total - drawn}`;
      core.style.strokeDashoffset = offset;
      glow.style.strokeDashoffset = offset;
      if (drawn > 2 && drawn < total - 2) {
        const pt = core.getPointAtLength(drawn);
        tip.setAttribute("cx", pt.x.toFixed(1));
        tip.setAttribute("cy", pt.y.toFixed(1));
        tip.style.opacity = "1";
      } else {
        tip.style.opacity = "0";
      }
      nodeRefs.current.forEach((li, i) => {
        if (li) li.dataset.on = targetY >= (nodeYs.current[i] ?? 0) - 24 ? "true" : "false";
      });
      if (drawn !== target) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geo]);

  return (
    <div ref={rootRef} className="relative pb-24 pt-20 sm:pb-28 sm:pt-28">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 overflow-visible"
        width={geo?.w ?? 0}
        height={geo?.h ?? 0}
      >
        {geo && (
          <>
            <path
              ref={glowRef}
              d={geo.d}
              fill="none"
              stroke="rgba(212,245,60,0.2)"
              strokeWidth={20}
              strokeLinecap="round"
            />
            <path ref={coreRef} d={geo.d} fill="none" stroke="#d4f53c" strokeWidth={5} strokeLinecap="round" />
            <circle ref={tipRef} r={7} fill="#efffa8" style={{ opacity: 0 }} />
          </>
        )}
      </svg>

      <div className="relative z-10">{children}</div>

      <ol className="relative z-10 mt-16 h-[1080px] sm:h-[1240px] lg:-mt-[150px] lg:h-[1500px]">
        {steps.map((step, i) => {
          const Icon = ICONS[step.icon];
          const right = i % 2 === 0;
          return (
            <li
              key={step.title}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              data-on="false"
              className="hv2-step absolute left-[36px] lg:left-[var(--x)]"
              style={{ top: `${((i + 0.5) / steps.length) * 100}%`, "--x": right ? "72%" : "28%" } as CSSProperties}
            >
              <span className="absolute left-0 top-0 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[18px] bg-[#f3f6ec] text-[var(--hv2-green)] shadow-[0_0_0_4px_rgba(212,245,60,0.35),0_0_28px_rgba(212,245,60,0.45)] lg:h-[68px] lg:w-[68px] lg:rounded-[20px]">
                <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span
                className={`absolute top-0 block w-[min(240px,calc(100vw-120px))] -translate-y-1/2 pl-[48px] lg:w-[280px] ${
                  right ? "lg:pl-[60px]" : "lg:right-0 lg:pl-0 lg:pr-[60px] lg:text-right"
                }`}
              >
                <span className="hv2-mono block text-[11px] text-[var(--hv2-lime)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block text-[24px] font-medium leading-tight tracking-[-0.03em] text-white lg:text-[30px]">
                  {step.title}
                </span>
                <span className="mt-1 block text-[14px] text-white/60">{step.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
