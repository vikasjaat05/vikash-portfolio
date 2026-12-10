"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CarouselImage } from "../data";

interface HeroCarouselProps {
  images: CarouselImage[];
}

const GAP = 14;
const SPEED = 26; // px per second
/** Fan-out start, measured from first paint so it follows the CSS heading reveal. */
const INTRO_AT = 700;
const INTRO_MS = 1600;
/** How fast the drum eases to a stop on hover and back up after (ms time constant). */
const SPEED_EASE_MS = 260;
/** Pointer parallax: how far the vanishing point follows the pointer, in % of the stage. */
const TILT_X = 9;
const TILT_Y = 16;
const TILT_EASE_MS = 420;

const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

/** First paint time (ms since navigation), so JS motion lines up with the CSS entrance. */
function firstPaintTime(): number {
  const [fcp] = performance.getEntriesByName("first-contentful-paint");
  return fcp ? fcp.startTime : performance.now();
}

/**
 * Endless row of project cards bent around a drum: the centre card is closest,
 * cards toward the edges turn away, shrink, blur and fade (matches the reference hero).
 * On load the cards start stacked behind the centre card and fan out to both sides.
 * Desktop pointers: hovering the row eases the drum to a stop (a card lifts via CSS on an
 * inner element), and the vanishing point follows the pointer for a slight parallax.
 */
export function HeroCarousel({ images }: HeroCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const hero = stage.closest("section") ?? stage;

    let offset = 0;
    let speed = SPEED;
    let targetSpeed = SPEED;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;
    const introStart = Math.max(performance.now() + 60, firstPaintTime() + INTRO_AT);
    let spread = reduce ? 1 : 0;
    let cardW = 0;

    // Card width lives in CSS (--hv2-card-w per breakpoint); read it only on resize.
    const measure = () => {
      cardW = parseFloat(getComputedStyle(stage).getPropertyValue("--hv2-card-w")) || 228;
    };

    const layout = () => {
      const width = stage.clientWidth;
      const slot = cardW + GAP;
      const total = slot * images.length;
      const half = Math.max(width / 2, 1);

      const intro = spread < 1;
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        let x = (((i * slot - offset + total / 2) % total) + total) % total;
        x -= total / 2;
        if (intro) {
          // Stacked behind the centre card, the nearest ones on top, then fanned out.
          card.style.zIndex = String(1000 - Math.round(Math.abs(x)));
          x *= spread;
        } else if (card.style.zIndex) {
          card.style.zIndex = "";
        }
        const u = x / half;
        const a = Math.min(Math.abs(u), 1.4);
        const z = -a * a * 150;
        const rot = Math.max(-1.3, Math.min(1.3, u)) * 30;
        const opacity = a < 0.82 ? 1 : Math.max(0, 1 - (a - 0.82) / 0.4);
        const blur = a < 0.72 ? 0 : Math.min(6, (a - 0.72) * 14);
        card.style.transform = `translate3d(${(x - cardW / 2).toFixed(2)}px, -50%, ${z.toFixed(2)}px) rotateY(${rot.toFixed(2)}deg)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
        card.style.visibility = a > 1.3 ? "hidden" : "visible";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;

      speed += (targetSpeed - speed) * (1 - Math.exp(-dt / SPEED_EASE_MS));
      const moved = speed > 0.05;
      if (moved) offset += (speed * dt) / 1000;

      let introChanged = false;
      if (spread < 1) {
        spread = easeOutQuint(Math.min(1, Math.max(0, (now - introStart) / INTRO_MS)));
        introChanged = true;
        if (spread >= 1) stage.dataset.introDone = "true";
      }

      if (moved || introChanged) layout();

      const k = 1 - Math.exp(-dt / TILT_EASE_MS);
      const dx = targetTiltX - tiltX;
      const dy = targetTiltY - tiltY;
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        tiltX += dx * k;
        tiltY += dy * k;
        stage.style.perspectiveOrigin = `${(50 + tiltX * TILT_X).toFixed(2)}% ${(50 + tiltY * TILT_Y).toFixed(2)}%`;
      }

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

    measure();
    layout();
    stage.dataset.ready = "true";
    if (reduce) stage.dataset.introDone = "true";

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      threshold: 0,
    });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const ro = new ResizeObserver(() => {
      measure();
      layout();
    });
    ro.observe(stage);

    const pointerOn = finePointer && !reduce;
    const onEnter = () => {
      if (stage.dataset.introDone) targetSpeed = 0;
    };
    const onLeave = () => {
      targetSpeed = SPEED;
    };
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetTiltX = Math.max(-1, Math.min(1, (e.clientX - rect.left) / rect.width - 0.5) * 2);
      targetTiltY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 0.8));
    };
    const onHeroLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };
    if (pointerOn) {
      stage.addEventListener("pointerenter", onEnter);
      stage.addEventListener("pointerleave", onLeave);
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onHeroLeave);
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (pointerOn) {
        stage.removeEventListener("pointerenter", onEnter);
        stage.removeEventListener("pointerleave", onLeave);
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onHeroLeave);
      }
    };
  }, [images.length]);

  return (
    <div ref={stageRef} className="hv2-hero-stage relative w-full" aria-label="Recent projects" role="group">
      {images.map((img, i) => {
        const nearCentre = i < 4 || i > images.length - 4;
        const slotIndex = i < images.length / 2 ? i : i - images.length;
        return (
          <div
            key={img.src}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="hv2-hero-card absolute left-1/2 top-1/2 will-change-transform"
            style={{
              // No-JS fallback: a flat row centred on the first card.
              transform: `translate3d(calc(${slotIndex} * (var(--hv2-card-w) + ${GAP}px) - var(--hv2-card-w) / 2), -50%, 0)`,
            }}
          >
            <div className="hv2-hero-card__inner">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 639px) 150px, (max-width: 1023px) 184px, (max-width: 2199px) 228px, (max-width: 2999px) 300px, 340px"
                loading={nearCentre ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="object-cover"
                style={{ objectPosition: img.position }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
