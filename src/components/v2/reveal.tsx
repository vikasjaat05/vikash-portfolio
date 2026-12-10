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

/** Forward line: the element plays in once its top passes 88% of the viewport height. */
const ENTER_MARGIN = "0px 0px -12% 0px";
/**
 * Reverse line: the element plays back out once it drops below 94% of the viewport height,
 * so a thin strip is still on screen and the reverse is visible while scrolling up.
 * The gap to the enter line (88%) is the hysteresis, so nothing flickers at a boundary.
 */
const LEAVE_BACK_MARGIN = "0px 0px -6% 0px";

type EntryHandler = (entry: IntersectionObserverEntry) => void;

interface ObserverPool {
  io: IntersectionObserver;
  handlers: Map<Element, EntryHandler>;
}

/** One shared IntersectionObserver per root margin for every reveal on the page. */
const pools = new Map<string, ObserverPool>();

function watch(el: Element, rootMargin: string, handler: EntryHandler) {
  let pool = pools.get(rootMargin);
  if (!pool) {
    const handlers = new Map<Element, EntryHandler>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) handlers.get(entry.target)?.(entry);
      },
      { rootMargin, threshold: 0 },
    );
    pool = { io, handlers };
    pools.set(rootMargin, pool);
  }
  const { io, handlers } = pool;
  handlers.set(el, handler);
  io.observe(el);
  return () => {
    handlers.delete(el);
    io.unobserve(el);
  };
}

/**
 * IntersectionObserver only reports crossings, so a jump that takes an element from above the
 * viewport straight to below it (or back) in one frame, e.g. "Back to top" or an anchor link,
 * reports nothing. One shared scroll listener catches such jumps and settles every reveal.
 */
interface JumpTarget {
  el: HTMLElement;
  show: () => void;
  hide: () => void;
}

const jumpTargets = new Set<JumpTarget>();
let jumpRaf = 0;
let lastJumpY = 0;

function sweepAfterJump() {
  jumpRaf = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  if (Math.abs(y - lastJumpY) < vh * 0.5) {
    lastJumpY = y;
    return;
  }
  lastJumpY = y;
  for (const t of jumpTargets) {
    const r = t.el.getBoundingClientRect();
    if (r.bottom <= 0) t.show();
    else if (r.top >= vh) t.hide();
  }
}

function onJumpScroll() {
  if (!jumpRaf) jumpRaf = requestAnimationFrame(sweepAfterJump);
}

function trackJumps(target: JumpTarget) {
  if (!jumpTargets.size) {
    lastJumpY = window.scrollY;
    window.addEventListener("scroll", onJumpScroll, { passive: true });
  }
  jumpTargets.add(target);
  return () => {
    jumpTargets.delete(target);
    if (!jumpTargets.size) {
      window.removeEventListener("scroll", onJumpScroll);
      cancelAnimationFrame(jumpRaf);
      jumpRaf = 0;
    }
  };
}

interface ScrollRevealOptions {
  /** Forward line as an IntersectionObserver root margin. */
  rootMargin?: string;
  /** Runs right after the element is marked shown. */
  onShow?: (el: HTMLElement) => void;
  /** Runs right before the shown mark is removed (styles are flushed in between). */
  onHide?: (el: HTMLElement) => void;
}

/**
 * Sets `data-shown="true"` when the element scrolls in from below and removes it again once
 * the element is scrolled back out below the viewport, like GSAP "play none none reverse".
 * CSS owns the motion: the shown rule carries the forward transition and the base rule the
 * reverse one, so the same animation plays backwards. Leaving at the top keeps it shown, an
 * element already above the viewport (anchor jump, restored scroll) is shown at once, a jump
 * across the whole viewport is settled by a shared scroll check, focus
 * inside shows it, and reduced motion shows it with no observers at all.
 */
export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const { rootMargin = ENTER_MARGIN } = options;
  const ref = useRef<T>(null);
  const callbacks = useRef(options);

  useEffect(() => {
    callbacks.current = options;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => {
      if (el.dataset.shown === "true") return;
      el.dataset.shown = "true";
      callbacks.current.onShow?.(el);
    };
    const hide = () => {
      if (el.dataset.shown !== "true") return;
      // Never hide something the keyboard is inside.
      if (el.contains(document.activeElement)) return;
      const { onHide } = callbacks.current;
      if (onHide) {
        onHide(el);
        // Commit whatever onHide changed so the reverse transition starts from it.
        void getComputedStyle(el).opacity;
      }
      delete el.dataset.shown;
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      show();
      return;
    }

    const stopEnter = watch(el, rootMargin, (entry) => {
      const top = entry.rootBounds?.top ?? 0;
      // In view, or skipped past upwards in one jump: show (finished state when off screen).
      if (entry.isIntersecting || entry.boundingClientRect.bottom <= top) show();
    });
    const stopLeave = watch(el, LEAVE_BACK_MARGIN, (entry) => {
      const bottom = entry.rootBounds?.bottom ?? window.innerHeight;
      if (!entry.isIntersecting && entry.boundingClientRect.top >= bottom) hide();
    });
    const stopJumps = trackJumps({ el, show, hide });
    el.addEventListener("focusin", show);

    return () => {
      stopEnter();
      stopLeave();
      stopJumps();
      el.removeEventListener("focusin", show);
    };
  }, [rootMargin]);

  return ref;
}

export function Reveal({ as = "div", delay = 0, className, style, children }: RevealProps) {
  const ref = useScrollReveal<HTMLElement>();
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

/** Heading whose lines slide up from a mask, one after another (and back down last line first). */
export function RevealLines({ as = "h2", lines, delay = 0, className, id }: RevealLinesProps) {
  const ref = useScrollReveal<HTMLElement>();
  return createElement(
    as,
    { ref, id, className: `hv2-lines ${className ?? ""}` },
    lines.map((line, i) => (
      <span className="hv2-line" key={line}>
        <span
          style={
            {
              "--hv2-delay": `${delay + i * 0.09}s`,
              "--hv2-rdelay": `${(lines.length - 1 - i) * 0.09}s`,
            } as CSSProperties
          }
        >
          {line}
        </span>
      </span>
    )),
  );
}
