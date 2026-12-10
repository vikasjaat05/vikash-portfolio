"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealTag = "div" | "section" | "p" | "span" | "ul" | "li" | "h1" | "h2" | "h3";

interface RevealProps {
  as?: RevealTag;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Marks the element as shown the first time it scrolls into view (CSS does the motion). */
export function useShowOnView<T extends HTMLElement>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.shown = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.shown = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return ref;
}

export function Reveal({ as = "div", delay = 0, className, style, children }: RevealProps) {
  const ref = useShowOnView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      "data-reveal": "",
      className,
      style: { ...style, "--hv2-delay": `${delay}s` } as CSSProperties,
    },
    children,
  );
}

interface RevealLinesProps {
  as?: Extract<RevealTag, "h1" | "h2" | "h3" | "p" | "div">;
  lines: string[];
  delay?: number;
  className?: string;
  id?: string;
}

/** Heading whose lines slide up from a mask, one after another. */
export function RevealLines({ as = "h2", lines, delay = 0, className, id }: RevealLinesProps) {
  const ref = useShowOnView<HTMLElement>();
  return createElement(
    as,
    { ref, id, className: `hv2-lines ${className ?? ""}` },
    lines.map((line, i) => (
      <span className="hv2-line" key={line}>
        <span style={{ "--hv2-delay": `${delay + i * 0.09}s` } as CSSProperties}>{line}</span>
      </span>
    )),
  );
}
