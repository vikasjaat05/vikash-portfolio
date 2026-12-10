"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useScrollReveal } from "./reveal";

interface GrowCardProps {
  /** square: grows out of a small square near the bottom. narrow: opens sideways from a slim card. */
  variant: "square" | "narrow";
  className?: string;
  children: ReactNode;
}

/**
 * Dark card that opens up from a small shape when it scrolls into view, then lets its content
 * fade in (testimonials and the call-to-action card in the reference). Scrolled back out
 * below the viewport it closes up again the same way, so it replays next time.
 */
export function GrowCard({ variant, className = "", children }: GrowCardProps) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ref = useScrollReveal<HTMLDivElement>({
    rootMargin: "0px 0px -18% 0px",
    // Once fully open, drop the clip so the card's shadow is no longer cut off.
    onShow: (el) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        if (el.dataset.shown === "true") el.dataset.done = "true";
      }, 1500);
    },
    // Put the clip back first (same shape as fully open) so the close can transition from it.
    onHide: (el) => {
      clearTimeout(timer.current);
      delete el.dataset.done;
    },
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onEnd = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "clip-path" && el.dataset.shown === "true") {
        el.dataset.done = "true";
      }
    };
    el.addEventListener("transitionend", onEnd);
    return () => {
      el.removeEventListener("transitionend", onEnd);
      clearTimeout(timer.current);
    };
  }, [ref]);

  return (
    <div ref={ref} className={`hv2-growcard hv2-growcard--${variant} ${className}`}>
      {children}
    </div>
  );
}
