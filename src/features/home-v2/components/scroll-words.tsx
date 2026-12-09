"use client";

import { useEffect, useRef } from "react";

interface ScrollWordsProps {
  /** Words wrapped in [square brackets] are highlighted in green. */
  text: string;
  className?: string;
}

interface Word {
  value: string;
  accent: boolean;
  spaceAfter: boolean;
}

function parse(text: string): Word[] {
  const words: Word[] = [];
  const parts = text.split(/(\[[^\]]+\])/);
  for (const part of parts) {
    if (!part) continue;
    const accent = part.startsWith("[");
    const clean = accent ? part.slice(1, -1) : part;
    // Text right after a highlighted phrase with no space (", keep") belongs to that phrase's last word.
    const glued = !accent && words.length > 0 && !/^\s/.test(clean);
    const tokens = clean.split(/(\s+)/).filter((t) => t.length > 0);
    tokens.forEach((token, i) => {
      if (/^\s+$/.test(token)) {
        if (words.length) words[words.length - 1].spaceAfter = true;
        return;
      }
      if (i === 0 && glued) {
        words.push({ value: token, accent: false, spaceAfter: false });
        words[words.length - 2].spaceAfter = false;
        return;
      }
      words.push({ value: token, accent, spaceAfter: false });
    });
    if (accent) words[words.length - 1].spaceAfter = true;
  }
  return words;
}

/** Paragraph whose words darken one by one as it scrolls through the viewport. */
export function ScrollWords({ text, className = "" }: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = parse(text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.3)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => {
        s.dataset.lit = i < lit ? "true" : "false";
      });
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
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          data-word=""
          data-lit="false"
          className={`transition-colors duration-300 ${
            w.accent
              ? "text-[#b9cfc0] data-[lit=true]:text-[var(--hv2-green-ink)]"
              : "text-[#c4c8c0] data-[lit=true]:text-[var(--hv2-ink)]"
          }`}
        >
          {w.value}
          {w.spaceAfter && i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
