"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { ServiceRow } from "../data";
import { ROUTES } from "@/lib/constants/routes";
import { useScrollReveal } from "@/components/v2/reveal";

interface ServicesListProps {
  rows: ServiceRow[];
}

/**
 * Service rows: the hovered title turns dark and slides right, the arrow becomes a dark
 * circle, and a small project preview plus a lime "View" dot follow the cursor. The preview
 * flips and tilts in 3D with the cursor speed, like a card being dragged across the rows.
 */
export function ServicesList({ rows }: ServicesListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const revealRef = useScrollReveal<HTMLDivElement>();
  const previewRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    let raf = 0;
    let grow = 0;
    const loop = () => {
      const t = target.current;
      const p = pos.current;
      const k = reduce ? 1 : 0.16;
      const dx = t.x - p.x;
      const dy = t.y - p.y;
      p.x += dx * k;
      p.y += dy * k;
      grow += (1 - grow) * (reduce ? 1 : 0.14);
      const tilt = reduce ? 0 : Math.max(-12, Math.min(12, dx * 0.06));
      // Moving between rows turns the card on its horizontal axis (seen edge-on when fast).
      const flip = reduce ? 0 : Math.max(-70, Math.min(70, -dy * 0.9));
      const scale = 0.55 + 0.45 * grow;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${p.x + 34}px, ${p.y - 40}px, 0) perspective(600px) rotateX(${flip.toFixed(2)}deg) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${t.x - 22}px, ${t.y - 22}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = list.getBoundingClientRect();
      target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onEnter = (e: PointerEvent) => {
      onMove(e);
      pos.current = { ...target.current };
      grow = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      setActive(null);
    };

    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerenter", onEnter);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerenter", onEnter);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const shown = active !== null;

  return (
    <div ref={revealRef} className="hv2-stagger-wrap relative" style={{ "--n": rows.length } as CSSProperties}>
      <ul ref={listRef} className="relative">
        {rows.map((row, i) => (
          <li
            key={row.title}
            onPointerEnter={() => setActive(i)}
            className="hv2-stagger"
            style={{ "--i": i } as CSSProperties}
          >
            <Link
              href={ROUTES.services}
              className="hv2-service-row grid grid-cols-[32px_minmax(0,1fr)] gap-x-3 gap-y-4 py-7 sm:py-8 lg:grid-cols-[64px_minmax(0,1.05fr)_minmax(0,1fr)_72px] lg:items-start lg:gap-x-6"
            >
              <span className="hv2-mono pt-2 text-[11px] text-[var(--hv2-ink-soft)] lg:pt-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="hv2-service-title block text-[clamp(28px,3vw,68px)] font-medium leading-[1.04] tracking-[-0.045em]">
                  {row.title}
                </span>
                <span className="mt-2 block text-[13px] text-[var(--hv2-ink-soft)]">{row.sub}</span>
              </span>
              <span className="col-start-2 lg:col-start-3">
                <span className="block max-w-[26rem] text-[15px] leading-relaxed text-[var(--hv2-ink-2)]">{row.text}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {row.tags.map((tag) => (
                    <span key={tag} className="hv2-tag">
                      {tag}
                    </span>
                  ))}
                  {row.highlight && <span className="hv2-tag hv2-tag--lime">{row.highlight}</span>}
                </span>
              </span>
              <span className="hidden justify-end lg:flex">
                <span className="hv2-service-arrow" aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={1.8} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor followers (fine pointers only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-[104px] w-[164px] overflow-hidden rounded-[14px] border-[3px] border-[var(--hv2-dark)] bg-[var(--hv2-dark)] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)] transition-opacity duration-300 lg:block ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      >
        {rows.map((row, i) => (
          <Image
            key={row.title}
            src={row.image}
            alt=""
            fill
            sizes="164px"
            className={`object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[10px] font-medium text-[var(--hv2-ink)] shadow-[0_8px_20px_-8px_rgba(190,230,30,0.9)] transition-[opacity,scale] duration-300 lg:flex ${
          shown ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        View
      </div>
    </div>
  );
}
