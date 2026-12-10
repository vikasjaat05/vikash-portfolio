"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { TestimonialItem } from "../data";

interface TestimonialSliderProps {
  items: TestimonialItem[];
}

const INTERVAL = 7000;

/** Centered quote with avatar pills; the active pill expands to show the client's name. */
export function TestimonialSlider({ items }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);
  const item = items[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!pausedRef.current && !document.hidden) setIndex((i) => (i + 1) % items.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div
      onPointerEnter={() => (pausedRef.current = true)}
      onPointerLeave={() => (pausedRef.current = false)}
      onFocus={() => (pausedRef.current = true)}
      onBlur={() => (pausedRef.current = false)}
      className="flex flex-col items-center text-center"
    >
      <figure className="relative w-full max-w-[46rem] min-[2200px]:max-w-[64rem]" aria-live="polite">
        <span aria-hidden="true" className="absolute -left-2 -top-4 font-serif text-[56px] leading-none text-white/15 sm:-left-8">
          &ldquo;
        </span>
        <blockquote key={index} className="hv2-quote-in">
          <p className="text-[clamp(22px,2.3vw,52px)] leading-[1.3] tracking-[-0.025em] text-white">{item.quote}</p>
        </blockquote>
        <span
          aria-hidden="true"
          className="absolute -bottom-6 -right-2 font-serif text-[56px] leading-none text-white/15 sm:-right-8"
        >
          &rdquo;
        </span>
        <figcaption className="hv2-mono mt-7 text-[11px] text-white/40">
          {item.name} · {item.role} · {item.company}
        </figcaption>
      </figure>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Choose testimonial">
        {items.map((t, i) => {
          const active = i === index;
          return (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`${t.name}, ${t.company}`}
              onClick={() => setIndex(i)}
              className={`group/pill flex h-11 items-center rounded-full p-1 transition-colors duration-500 ${
                active ? "bg-white text-[var(--hv2-ink)]" : "bg-white/5 text-white hover:bg-white/10 focus-visible:bg-white/10"
              }`}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                style={{ background: t.color }}
              >
                {t.initials}
              </span>
              {/* the name slides out of the pill when it is active or hovered */}
              <span
                className={`hv2-pill-name ${active ? "hv2-pill-name--on" : ""}`}
                aria-hidden="true"
              >
                <span className="overflow-hidden">
                  <span className="block whitespace-nowrap pl-2 pr-3 text-[13px] font-medium">{t.company}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {item.href && (
        <Link
          href={item.href}
          className="hv2-link mt-6 text-[14px] text-[var(--hv2-lime)]"
        >
          View project
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
