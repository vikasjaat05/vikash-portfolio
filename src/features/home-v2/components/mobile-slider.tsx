"use client";

import { Children, useCallback, useRef, useState, type ReactNode } from "react";

interface MobileSliderProps {
  children: ReactNode;
  /** Grid classes used from the md breakpoint up. */
  desktopClassName: string;
  label: string;
  tone?: "light" | "dark";
}

/**
 * Below 768px: a horizontal scroll-snap slider with a dot indicator.
 * From 768px: the children render in the given grid.
 */
export function MobileSlider({ children, desktopClassName, label, tone = "light" }: MobileSliderProps) {
  const items = Children.toArray(children);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.offsetWidth + 16;
    const next = Math.round(el.scrollLeft / step);
    setActive(Math.max(0, Math.min(items.length - 1, next)));
  }, [items.length]);

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    const target = el?.children[i] as HTMLElement | undefined;
    if (!el || !target) return;
    el.scrollTo({ left: target.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  const dot = tone === "dark" ? "bg-white" : "bg-[var(--hv2-ink)]";
  const dotIdle = tone === "dark" ? "bg-white/25" : "bg-[var(--hv2-ink)]/20";

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={`hv2-snap -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:overflow-visible md:px-0 md:pb-0 ${desktopClassName}`}
      >
        {items.map((child, i) => (
          <div key={i} className="w-[84%] shrink-0 snap-center md:w-auto">
            {child}
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-2 md:hidden" aria-hidden="true">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? `w-6 ${dot}` : `w-1.5 ${dotIdle}`}`}
          />
        ))}
      </div>
    </div>
  );
}
