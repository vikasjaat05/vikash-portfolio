"use client";

import { useEffect, useState } from "react";

interface TypewriterWordProps {
  words: string[];
  tone?: "light" | "dark";
  /** Pause on a finished word, in ms. */
  hold?: number;
}

const TYPE_MS = 80;
const DELETE_MS = 42;

/**
 * Types and deletes a list of words with a caret and a lime highlight.
 * The first word is rendered on the server so the heading is complete without JS.
 */
export function TypewriterWord({ words, tone = "light", hold = 2200 }: TypewriterWordProps) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let current = words[0];
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const step = (phase: "hold" | "delete" | "type") => {
      if (cancelled) return;
      if (phase === "hold") {
        timer = setTimeout(() => step("delete"), hold);
        return;
      }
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

    step("hold");
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [words, hold]);

  return (
    <span className={`hv2-type ${tone === "dark" ? "hv2-type--dark" : ""}`} aria-hidden="true">
      <span className="hv2-type__text">{text || " "}</span>
      <span className="hv2-caret" />
    </span>
  );
}
