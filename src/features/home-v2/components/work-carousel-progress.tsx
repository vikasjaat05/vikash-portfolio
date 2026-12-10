"use client";

import { useWorkCarousel } from "./work-carousel";

/** Thin progress bar under the cards, kept in sync with the track position. */
export function WorkCarouselProgress() {
  const { thumbRef, state } = useWorkCarousel();
  return (
    <div className="mt-8 flex items-center gap-5 sm:mt-10">
      <div className="hv2-swiper-progress" aria-hidden="true">
        <span ref={thumbRef} className="hv2-swiper-progress__thumb" />
      </div>
      <p className="sr-only" aria-live="polite">
        {state.total > 0 ? `Showing projects ${state.first} to ${state.last} of ${state.total}` : ""}
      </p>
    </div>
  );
}
