"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

interface TypewriterWordProps {
  words: string[];
  tone?: "light" | "dark";
  /** Pause on a finished word, in ms. */
  hold?: number;
  /** Extra wait before the first word is deleted, in ms (lets an entrance animation land first). */
  startDelay?: number;
  /**
   * Keep the box as wide as the longest word so the text around it never reflows (no layout
   * shift). The nearest `[data-type-line]` ancestor gets `--hv2-type-shift` (px) so it can
   * recentre itself with a transform.
   */
  reserve?: boolean;
  className?: string;
}

const TYPE_MS = 80;
const DELETE_MS = 42;

/**
 * Types and deletes a list of words with a caret and a lime highlight.
 * The first word is rendered on the server so the heading is complete without JS.
 * While letters change, `data-busy` is set so the caret can stay solid instead of blinking.
 */
export function TypewriterWord({
  words,
  tone = "light",
  hold = 2200,
  startDelay = 0,
  reserve = false,
  className = "",
}: TypewriterWordProps) {
  const [text, setText] = useState(words[0] ?? "");
  const rootRef = useRef<HTMLSpanElement>(null);
  const visRef = useRef<HTMLSpanElement>(null);

  // Reserve mode: tell the line how far to slide so the visible words stay centred.
  useLayoutEffect(() => {
    if (!reserve) return;
    const root = rootRef.current;
    const vis = visRef.current;
    const line = root?.closest<HTMLElement>("[data-type-line]");
    if (!root || !vis || !line) return;
    const update = () => {
      const shift = (root.offsetWidth - vis.offsetWidth) / 2;
      line.style.setProperty("--hv2-type-shift", `${shift.toFixed(1)}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    ro.observe(vis);
    return () => ro.disconnect();
  }, [reserve]);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let current = words[0];
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    const setBusy = (busy: boolean) => {
      const root = rootRef.current;
      if (!root) return;
      if (busy) root.dataset.busy = "true";
      else delete root.dataset.busy;
    };

    const step = (phase: "hold" | "delete" | "type", wait = hold) => {
      if (cancelled) return;
      if (phase === "hold") {
        setBusy(false);
        timer = setTimeout(() => step("delete"), wait);
        return;
      }
      setBusy(true);
      if (phase === "delete") {
        if (current.length > 0) {
          current = current.slice(0, -1);
          setText(current);
          timer = setTimeout(() => step("delete"), DELETE_MS);
        } else {
          index = (index + 1) % words.length;
          timer = setTimeout(() => step("type"), 220);
        }
        return;
      }
      const target = words[index];
      if (current.length < target.length) {
        current = target.slice(0, current.length + 1);
        setText(current);
        timer = setTimeout(() => step("type"), TYPE_MS);
      } else {
        step("hold");
      }
    };

    step("hold", hold + startDelay);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [words, hold, startDelay]);

  const toneClass = tone === "dark" ? "hv2-type--dark" : "";

  if (reserve) {
    return (
      <span ref={rootRef} className={`hv2-type hv2-type--reserve ${toneClass} ${className}`} aria-hidden="true">
        <span ref={visRef} className="hv2-type__vis">
          <span className="hv2-type__text">{text || " "}</span>
          <span className="hv2-caret" />
        </span>
        {words.map((word) => (
          <span key={word} className="hv2-type__sizer">
            {word}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={rootRef} className={`hv2-type ${toneClass} ${className}`} aria-hidden="true">
      <span className="hv2-type__text">{text || " "}</span>
      <span className="hv2-caret" />
    </span>
  );
}
