"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useScrollReveal } from "@/components/v2/reveal";
import { prefersReducedMotion, useWorkCarousel } from "./work-carousel";

interface WorkCarouselTrackProps {
  children: ReactNode;
  label: string;
}

interface DragState {
  id: number;
  x: number;
  left: number;
  moved: boolean;
  lastX: number;
  lastT: number;
  v: number;
}

const DRAG_THRESHOLD = 6;

/**
 * Horizontal track. Phones (and reduced motion): native scroll-snap, a mouse can drag it,
 * a drag never opens a card. Pinned mode (from 768px): the page scroll owns the movement,
 * so drag is off, a sideways trackpad swipe scrolls the page and a focused card is brought
 * into view. Left and right keys move one card in both modes.
 */
export function WorkCarouselTrack({ children, label }: WorkCarouselTrackProps) {
  const { trackRef, listRef, go, step, isPinned, revealSlide, nudge } = useWorkCarousel();
  const revealRef = useScrollReveal<HTMLDivElement>({ rootMargin: "0px 0px -10% 0px" });
  const drag = useRef<DragState | null>(null);
  const items = Children.toArray(children);

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    drag.current = null;
    if (!d || !track || !d.moved) return;
    if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);

    // Block the click that follows a drag so the card under the cursor does not open.
    const block = (ev: MouseEvent) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    window.addEventListener("click", block, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", block, { capture: true }), 0);

    // Settle on the nearest card, carrying a little of the throw.
    const s = step();
    const projected = track.scrollLeft - d.v * 180;
    const max = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(max, Math.round(projected / s) * s));
    const smooth = !prefersReducedMotion();
    track.scrollTo({ left: target, behavior: smooth ? "smooth" : "auto" });
    const release = () => {
      track.dataset.dragging = "false";
    };
    if (smooth && "onscrollend" in window) {
      track.addEventListener("scrollend", release, { once: true });
      setTimeout(release, 900);
    } else {
      setTimeout(release, smooth ? 600 : 0);
    }
  };

  // Pinned mode: a mostly sideways wheel / trackpad swipe moves the page, which moves the cards.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onWheel = (e: WheelEvent) => {
      if (!isPinned() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (nudge(e.deltaX * unit)) e.preventDefault();
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, [trackRef, isPinned, nudge]);

  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!isPinned()) return;
    const slide = (e.target as HTMLElement).closest<HTMLElement>("[data-slide]");
    if (slide) revealSlide(slide);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || isPinned()) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { id: e.pointerId, x: e.clientX, left: track.scrollLeft, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.moved = true;
      track.dataset.dragging = "true";
      track.setPointerCapture(e.pointerId);
    }
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = d.v * 0.6 + ((e.clientX - d.lastX) / dt) * 0.4;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    track.scrollLeft = d.left - dx;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <div ref={revealRef} className="hv2-swiper-reveal">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        data-dragging="false"
        data-lenis-prevent-horizontal=""
        className="hv2-swiper"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul ref={listRef} className="hv2-swiper__list">
          {items.map((child, i) => (
            <li
              key={isValidElement(child) && child.key != null ? child.key : i}
              data-slide=""
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className="hv2-swiper__slide"
              style={{ "--i": Math.min(i, 3), "--ri": Math.min(items.length - 1, 3) - Math.min(i, 3) } as CSSProperties}
            >
              {child}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
