"use client";

import { Children, isValidElement, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";

interface CardSliderProps {
  /** Accessible name of the list, e.g. "Services". */
  label: string;
  /** One child per card. */
  children: ReactNode;
  /** Grid columns from 768px and from 1024px. */
  colsMd?: number;
  colsLg?: number;
  /** Grid gap in px from 768px (mobile gap is fixed at 14px). */
  gap?: number;
  /** dark: light dots for dark sections. */
  tone?: "light" | "dark";
  /** Keep the swipe row inside its parent instead of bleeding to the screen edge. */
  contained?: boolean;
  className?: string;
  itemClassName?: string;
}

const MOBILE_QUERY = "(max-width: 767.98px)";

/**
 * Card group that is a grid from 768px and a horizontal swipe slider with a dot indicator on
 * phones (design rule 5). Native scroll snap does the swiping; this component only keeps the
 * dots in sync and lets them jump to a card. Without JavaScript the row still swipes.
 */
export function CardSlider({
  label,
  children,
  colsMd = 2,
  colsLg = 3,
  gap = 24,
  tone = "light",
  contained = false,
  className,
  itemClassName,
}: CardSliderProps) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (!window.matchMedia(MOBILE_QUERY).matches) return;
      const cards = Array.from(track.children) as HTMLElement[];
      if (!cards.length) return;
      const padStart = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
      const max = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= max - 2) {
        setActive(cards.length - 1);
        return;
      }
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - padStart - track.scrollLeft);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const padStart = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - padStart, behavior: reduce ? "auto" : "smooth" });
  }, []);

  return (
    <div
      className={clsx("v2-slider", tone === "dark" && "v2-slider--dark", contained && "v2-slider--contained", className)}
      style={{ "--v2-cols-md": colsMd, "--v2-cols-lg": colsLg, "--v2-slider-gap": `${gap}px` } as CSSProperties}
    >
      <ul ref={trackRef} className="v2-slider__track" aria-label={label}>
        {items.map((child, i) => (
          <li key={isValidElement(child) && child.key !== null ? child.key : i} className={clsx("v2-slider__item", itemClassName)}>
            {child}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="v2-slider__dots" role="group" aria-label={`${label}: choose a card`}>
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className="v2-slider__dot"
              aria-label={`Card ${i + 1} of ${items.length}`}
              aria-current={active === i}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
