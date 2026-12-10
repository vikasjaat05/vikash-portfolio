"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { getLenisInstance } from "@/components/lenisInstance";

interface CarouselState {
  canPrev: boolean;
  canNext: boolean;
  /** First and last fully visible slide (1-based), for the screen reader status. */
  first: number;
  last: number;
  total: number;
}

interface CarouselApi {
  trackRef: RefObject<HTMLDivElement | null>;
  listRef: RefObject<HTMLUListElement | null>;
  thumbRef: RefObject<HTMLSpanElement | null>;
  state: CarouselState;
  go: (dir: -1 | 1) => void;
  /** Distance between two slide starts, in px. */
  step: () => number;
  /** True while vertical page scroll drives the track (desktop / tablet). */
  isPinned: () => boolean;
  /** Pinned mode: scroll the page so the given slide is fully in view. */
  revealSlide: (slide: HTMLElement) => void;
  /** Pinned mode: move the page by a horizontal wheel delta. Returns false at the ends. */
  nudge: (delta: number) => boolean;
}

const CarouselContext = createContext<CarouselApi | null>(null);

export function useWorkCarousel(): CarouselApi {
  const api = useContext(CarouselContext);
  if (!api) throw new Error("useWorkCarousel must be used inside <WorkCarousel>");
  return api;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * When the section pins and vertical scroll moves the cards. Phones keep the native
 * swipe slider, short landscape screens and reduced motion keep the plain carousel.
 */
const PIN_QUERY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
/** Space kept free under the fixed pill navbar while pinned (desktop nav from 1024px). */
const PIN_TOP_CLEAR = 76;
const PIN_TOP_CLEAR_LG = 92;
const PIN_BOTTOM_GAP = 24;
const ARROW_SCROLL_DURATION = 0.9;
const FOCUS_SCROLL_DURATION = 0.6;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Document top of an element from layout offsets. Not getBoundingClientRect: the page
 * template fades in with a transform, which would skew the pin start by a few px.
 */
function docTop(el: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

function scrollPageTo(y: number, duration: number) {
  const top = Math.max(0, Math.round(y));
  const lenis = getLenisInstance();
  if (lenis) lenis.scrollTo(top, { duration });
  else window.scrollTo({ top, behavior: "smooth" });
}

interface PinMetrics {
  pinned: boolean;
  /** Page scrollY where the pin starts. */
  start: number;
  /** Horizontal distance the cards travel, equal to the pinned scroll length. */
  dist: number;
}

interface WorkCarouselProps {
  children: ReactNode;
}

/**
 * Shared state for the work slider: the track, the arrow buttons near the heading and the
 * progress bar under the cards all read from here.
 *
 * From 768px the section pins (CSS sticky) and the page scroll, driven by Lenis, moves the
 * card list sideways with a transform, 1:1 with the scroll. The pinned scroll length equals
 * the horizontal distance, so the pin releases exactly when the last card reaches the
 * container edge. Below 768px (and with reduced motion) the native scroll-snap slider stays.
 */
export function WorkCarousel({ children }: WorkCarouselProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const metrics = useRef<PinMetrics>({ pinned: false, start: 0, dist: 0 });
  const [state, setState] = useState<CarouselState>({ canPrev: false, canNext: true, first: 1, last: 2, total: 0 });

  const step = useCallback(() => {
    const slides = listRef.current?.querySelectorAll<HTMLElement>("[data-slide]");
    if (!slides || slides.length === 0) return 1;
    if (slides.length === 1) return slides[0].offsetWidth || 1;
    return slides[1].offsetLeft - slides[0].offsetLeft || slides[0].offsetWidth || 1;
  }, []);

  const isPinned = useCallback(() => metrics.current.pinned, []);

  /** Current horizontal offset of the cards in pinned mode. */
  const pinnedX = useCallback(() => {
    const m = metrics.current;
    return clamp(window.scrollY - m.start, 0, m.dist);
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      const m = metrics.current;
      if (m.pinned) {
        const s = step();
        const maxIndex = Math.ceil(m.dist / s - 0.02);
        const index = clamp(Math.round(pinnedX() / s) + dir, 0, maxIndex);
        scrollPageTo(m.start + Math.min(m.dist, index * s), ARROW_SCROLL_DURATION);
        return;
      }
      const track = trackRef.current;
      if (!track) return;
      const s = step();
      const index = Math.round(track.scrollLeft / s) + dir;
      track.scrollTo({ left: Math.max(0, index * s), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [step, pinnedX],
  );

  const revealSlide = useCallback(
    (slide: HTMLElement) => {
      const m = metrics.current;
      const list = listRef.current;
      const first = list?.querySelector<HTMLElement>("[data-slide]");
      if (!m.pinned || !list || !first) return;
      const left = slide.offsetLeft - first.offsetLeft;
      const right = left + slide.offsetWidth;
      const x = pinnedX();
      const view = list.clientWidth;
      let target = x;
      if (left < x) target = left;
      else if (right > x + view) target = right - view;
      const y = m.start + clamp(target, 0, m.dist);
      // Always land inside the pin range so the whole card row is on screen.
      if (Math.abs(y - window.scrollY) > 1) scrollPageTo(y, FOCUS_SCROLL_DURATION);
    },
    [pinnedX],
  );

  const nudge = useCallback(
    (delta: number) => {
      const m = metrics.current;
      if (!m.pinned) return false;
      const x = pinnedX();
      if ((delta < 0 && x <= 0) || (delta > 0 && x >= m.dist)) return false;
      const lenis = getLenisInstance();
      if (lenis) lenis.scrollTo(lenis.targetScroll + delta);
      else window.scrollBy(0, delta);
      return true;
    },
    [pinnedX],
  );

  useLayoutEffect(() => {
    const pin = pinRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (!pin || !sticky || !track || !list) return;
    const mq = window.matchMedia(PIN_QUERY);
    let measureRaf = 0;

    const update = () => {
      const m = metrics.current;
      const total = list.querySelectorAll("[data-slide]").length;
      const s = step();
      let left: number;
      let max: number;
      if (m.pinned) {
        left = pinnedX();
        max = m.dist;
        list.style.transform = `translate3d(${-left}px, 0, 0)`;
      } else {
        left = track.scrollLeft;
        max = track.scrollWidth - track.clientWidth;
      }
      const view = track.clientWidth;
      const p = max > 0 ? clamp(left / max, 0, 1) : 0;
      const w = view + max > 0 ? Math.min(1, view / (view + max)) : 1;
      const thumb = thumbRef.current;
      if (thumb) {
        thumb.style.width = `${(w * 100).toFixed(2)}%`;
        thumb.style.transform = `translate3d(${(p * (1 / w - 1) * 100).toFixed(2)}%, 0, 0)`;
      }
      const first = Math.min(total, Math.round(left / s) + 1);
      const visible = Math.max(1, Math.floor((view + 8) / s));
      const next: CarouselState = {
        canPrev: left > 4,
        canNext: left < max - 4,
        first,
        last: Math.min(total, first + visible - 1),
        total,
      };
      setState((prev) =>
        prev.canPrev === next.canPrev &&
        prev.canNext === next.canNext &&
        prev.first === next.first &&
        prev.last === next.last &&
        prev.total === next.total
          ? prev
          : next,
      );
    };

    const setVar = (name: string, value: string) => {
      if (pin.style.getPropertyValue(name) !== value) pin.style.setProperty(name, value);
    };

    const measure = () => {
      measureRaf = 0;
      // Let the track run out to both viewport edges while the first card stays on the container line.
      const parent = track.parentElement;
      if (parent) {
        const r = parent.getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        track.style.setProperty("--hv2-bleed-l", `${Math.max(0, Math.round(r.left))}px`);
        track.style.setProperty("--hv2-bleed-r", `${Math.max(0, Math.round(vw - r.right))}px`);
      }

      const m = metrics.current;
      const slides = list.querySelectorAll<HTMLElement>("[data-slide]");
      const wantPin = mq.matches && slides.length > 1;
      if (!wantPin) {
        if (pin.dataset.pinned === "true") {
          pin.dataset.pinned = "false";
          list.style.transform = "";
        }
        m.pinned = false;
        update();
        return;
      }

      if (pin.dataset.pinned !== "true") {
        track.scrollLeft = 0;
        pin.dataset.pinned = "true";
      }
      const vh = window.innerHeight;
      const topClear = window.innerWidth >= 1024 ? PIN_TOP_CLEAR_LG : PIN_TOP_CLEAR;
      // Everything in the pinned block except the card itself; caps the card so the block fits the screen.
      const chrome = sticky.offsetHeight - slides[0].offsetHeight;
      setVar("--hv2-pin-vh", `${vh}px`);
      setVar("--hv2-pin-reserve", `${chrome + topClear + PIN_BOTTOM_GAP}px`);

      const first = slides[0];
      const last = slides[slides.length - 1];
      const dist = Math.max(0, Math.round(last.offsetLeft + last.offsetWidth - first.offsetLeft - list.clientWidth));
      const top = Math.max(topClear, Math.round((vh - sticky.offsetHeight) / 2));
      setVar("--hv2-pin-top", `${top}px`);
      setVar("--hv2-pin-dist", `${dist}px`);
      m.pinned = true;
      m.dist = dist;
      m.start = docTop(pin) - top;
      update();
    };

    const scheduleMeasure = () => {
      if (!measureRaf) measureRaf = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      if (metrics.current.pinned) update();
    };
    const onTrackScroll = () => {
      if (!metrics.current.pinned) update();
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scroll", onTrackScroll, { passive: true });
    // Lenis fires inside its own frame, so the cards move in the same frame as the page.
    // It is created in a passive effect after this one, so subscribe a frame later.
    let offLenis: (() => void) | undefined;
    const lenisRaf = requestAnimationFrame(() => {
      offLenis = getLenisInstance()?.on("scroll", onScroll);
    });
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("load", scheduleMeasure);
    mq.addEventListener("change", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure);
    // Content above the section (fonts, images) or the block itself changing size moves the pin start.
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(document.body);
    ro.observe(sticky);

    return () => {
      cancelAnimationFrame(measureRaf);
      cancelAnimationFrame(lenisRaf);
      window.removeEventListener("scroll", onScroll);
      track.removeEventListener("scroll", onTrackScroll);
      offLenis?.();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      mq.removeEventListener("change", scheduleMeasure);
      ro.disconnect();
    };
  }, [step, pinnedX]);

  const api = useMemo<CarouselApi>(
    () => ({ trackRef, listRef, thumbRef, state, go, step, isPinned, revealSlide, nudge }),
    [state, go, step, isPinned, revealSlide, nudge],
  );

  return (
    <CarouselContext.Provider value={api}>
      <div ref={pinRef} className="hv2-work-pin">
        <div ref={stickyRef} className="hv2-work-pin__sticky">
          {children}
        </div>
      </div>
    </CarouselContext.Provider>
  );
}
