"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useWorkCarousel } from "./work-carousel";

interface WorkCarouselArrowsProps {
  className?: string;
}

/** Prev / next round buttons in the pill style of the navbar. */
export function WorkCarouselArrows({ className = "" }: WorkCarouselArrowsProps) {
  const { state, go } = useWorkCarousel();
  return (
    <div className={`hv2-swiper-arrows ${className}`}>
      <button
        type="button"
        className="hv2-swiper-arrow hv2-swiper-arrow--prev"
        onClick={() => go(-1)}
        disabled={!state.canPrev}
        aria-label="Previous projects"
      >
        <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="hv2-swiper-arrow hv2-swiper-arrow--next"
        onClick={() => go(1)}
        disabled={!state.canNext}
        aria-label="Next projects"
      >
        <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
