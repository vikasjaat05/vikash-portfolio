"use client";

import { useEffect, type ReactNode } from "react";
import { useShowOnView } from "./reveal";

interface GrowCardProps {
  /** square: grows out of a small square near the bottom. narrow: opens sideways from a slim card. */
  variant: "square" | "narrow";
  className?: string;
  children: ReactNode;
}

/**
 * Dark card that opens up from a small shape the first time it scrolls into view, then lets
 * its content fade in (testimonials and the call-to-action card in the reference).
 */
export function GrowCard({ variant, className = "", children }: GrowCardProps) {
  const ref = useShowOnView<HTMLDivElement>("0px 0px -18% 0px");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const done = () => {
      el.dataset.done = "true";
    };
    const onEnd = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "clip-path") done();
    };
    // Once shown, drop the clip so the card's shadow is no longer cut off.
    const mo = new MutationObserver(() => {
      if (el.dataset.shown === "true" && !timer) timer = setTimeout(done, 1500);
    });
    mo.observe(el, { attributes: true, attributeFilter: ["data-shown"] });
    el.addEventListener("transitionend", onEnd);
    return () => {
      mo.disconnect();
      el.removeEventListener("transitionend", onEnd);
      if (timer) clearTimeout(timer);
    };
  }, [ref]);

  return (
    <div ref={ref} className={`hv2-growcard hv2-growcard--${variant} ${className}`}>
      {children}
    </div>
  );
}
