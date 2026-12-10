"use client";

import { Children, isValidElement, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useShowOnView } from "./reveal";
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
 * Horizontal scroll-snap track. Touch and trackpads scroll it natively; a mouse can drag it.
 * A drag never opens a card; a plain click does. Left and right keys move one card.
 */
export function WorkCarouselTrack({ children, label }: WorkCarouselTrackProps) {
  const { trackRef, go, step } = useWorkCarousel();
  const revealRef = useShowOnView<HTMLDivElement>("0px 0px -10% 0px");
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

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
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
        onDragStart={(e) => e.preventDefault()}
      >
        <ul className="hv2-swiper__list">
          {items.map((child, i) => (
            <li
              key={isValidElement(child) && child.key != null ? child.key : i}
              data-slide=""
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className="hv2-swiper__slide"
              style={{ "--i": Math.min(i, 3) } as CSSProperties}
            >
              {child}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
