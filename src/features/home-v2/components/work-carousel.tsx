"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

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
  thumbRef: RefObject<HTMLSpanElement | null>;
  state: CarouselState;
  go: (dir: -1 | 1) => void;
  /** Distance between two slide starts, in px. */
  step: () => number;
}

const CarouselContext = createContext<CarouselApi | null>(null);

export function useWorkCarousel(): CarouselApi {
  const api = useContext(CarouselContext);
  if (!api) throw new Error("useWorkCarousel must be used inside <WorkCarousel>");
  return api;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface WorkCarouselProps {
  children: ReactNode;
}

/**
 * Shared state for the work slider: the scroll-snap track, the arrow buttons near the
 * heading and the progress bar under the cards all read from here.
 */
export function WorkCarousel({ children }: WorkCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<CarouselState>({ canPrev: false, canNext: true, first: 1, last: 2, total: 0 });

  const step = useCallback(() => {
    const track = trackRef.current;
    const slides = track?.querySelectorAll<HTMLElement>("[data-slide]");
    if (!slides || slides.length === 0) return 1;
    if (slides.length === 1) return slides[0].offsetWidth || 1;
    return slides[1].offsetLeft - slides[0].offsetLeft || slides[0].offsetWidth || 1;
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const s = step();
      const index = Math.round(track.scrollLeft / s) + dir;
      track.scrollTo({ left: Math.max(0, index * s), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [step],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth;
      const left = track.scrollLeft;
      const p = max > 0 ? Math.min(1, Math.max(0, left / max)) : 0;
      const w = track.scrollWidth > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1;
      const thumb = thumbRef.current;
      if (thumb) {
        thumb.style.width = `${(w * 100).toFixed(2)}%`;
        thumb.style.transform = `translate3d(${(p * (1 / w - 1) * 100).toFixed(2)}%, 0, 0)`;
      }
      const total = track.querySelectorAll("[data-slide]").length;
      const s = step();
      const first = Math.min(total, Math.round(left / s) + 1);
      const visible = Math.max(1, Math.floor((track.clientWidth + 8) / s));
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
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Let the track run out to both viewport edges while the first card stays on the container line.
    const bleed = () => {
      const parent = track.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      track.style.setProperty("--hv2-bleed-l", `${Math.max(0, Math.round(r.left))}px`);
      track.style.setProperty("--hv2-bleed-r", `${Math.max(0, Math.round(vw - r.right))}px`);
      schedule();
    };

    bleed();
    update();
    track.addEventListener("scroll", schedule, { passive: true });
    const ro = new ResizeObserver(bleed);
    if (track.parentElement) ro.observe(track.parentElement);
    window.addEventListener("resize", bleed);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", bleed);
      ro.disconnect();
    };
  }, [step]);

  const api = useMemo<CarouselApi>(() => ({ trackRef, thumbRef, state, go, step }), [state, go, step]);

  return <CarouselContext.Provider value={api}>{children}</CarouselContext.Provider>;
}
