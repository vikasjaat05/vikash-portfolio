"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CarouselImage } from "../data";

interface HeroCarouselProps {
  images: CarouselImage[];
}

const GAP = 14;
const SPEED = 26; // px per second

/**
 * Endless row of project cards bent around a drum: the centre card is closest,
 * cards toward the edges turn away, shrink, blur and fade (matches the reference hero).
 */
export function HeroCarousel({ images }: HeroCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let offset = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;

    const layout = () => {
      const width = stage.clientWidth;
      const cardW = width < 640 ? 150 : width < 1024 ? 184 : width < 2200 ? 228 : 300;
      const slot = cardW + GAP;
      const total = slot * images.length;
      const half = Math.max(width / 2, 1);

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        let x = (((i * slot - offset + total / 2) % total) + total) % total;
        x -= total / 2;
        const u = x / half;
        const a = Math.min(Math.abs(u), 1.4);
        const z = -a * a * 150;
        const rot = Math.max(-1.3, Math.min(1.3, u)) * 30;
        const opacity = a < 0.82 ? 1 : Math.max(0, 1 - (a - 0.82) / 0.4);
        const blur = a < 0.72 ? 0 : Math.min(6, (a - 0.72) * 14);
        card.style.width = `${cardW}px`;
        card.style.transform = `translate3d(${x - cardW / 2}px, -50%, ${z}px) rotateY(${rot}deg)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
        card.style.visibility = a > 1.3 ? "hidden" : "visible";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      offset += (SPEED * dt) / 1000;
      layout();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    layout();
    stage.dataset.ready = "true";

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      threshold: 0,
    });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [images.length]);

  return (
    <div
      ref={stageRef}
      className="relative h-[210px] w-full overflow-hidden [perspective:1100px] sm:h-[256px] lg:h-[310px] min-[2200px]:h-[410px]"
      aria-label="Recent projects"
      role="group"
    >
      {images.map((img, i) => {
        const nearCentre = i < 4 || i > images.length - 4;
        return (
          <div
            key={img.src}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 aspect-[0.76] w-[150px] overflow-hidden rounded-[6px] bg-[#d9dcd5] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.55)] will-change-transform sm:w-[184px] lg:w-[228px]"
            style={{ transform: `translate3d(${(i < images.length / 2 ? i : i - images.length) * 242 - 114}px, -50%, 0)` }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 184px, (max-width: 2200px) 228px, 300px"
              loading={nearCentre ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className="object-cover"
              style={{ objectPosition: img.position }}
            />
          </div>
        );
      })}
    </div>
  );
}
