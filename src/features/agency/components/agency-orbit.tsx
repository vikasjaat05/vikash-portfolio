"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ORBIT_COPY, type StudioProject } from "../data";
import styles from "./agency-orbit.module.css";

const CARD_COUNT = 24;
const STEP = 360 / CARD_COUNT;

/** Seeded star field as box-shadows (same as the old hero). */
function starShadows(seed: number, count: number, blur: number, minAlpha: number, maxAlpha: number) {
  let value = seed;
  const random = () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
  return Array.from({ length: count }, () => {
    const x = (random() * 100).toFixed(2);
    const y = (random() * 100).toFixed(2);
    const alpha = (minAlpha + random() * (maxAlpha - minAlpha)).toFixed(3);
    return `${x}vw ${y}vh ${blur}px 0 rgba(255,255,255,${alpha})`;
  }).join(",");
}

const SMALL_STARS = starShadows(24, 100, 0, 0.08, 0.28);
const SOFT_STARS = starShadows(68, 19, 1.2, 0.28, 0.55);

interface AgencyOrbitProps {
  projects: StudioProject[];
  featured: StudioProject;
}

/**
 * The agency hero visual: project cards turning on a 3D ring behind a browser frame that links
 * to the featured project. The ring motion is the original one (rAF, paused off screen and in
 * hidden tabs, static under reduced motion).
 */
export function AgencyOrbit({ projects, featured }: AgencyOrbitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cards = Array.from({ length: CARD_COUNT }, (_, index) => projects[index % projects.length]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | undefined;
    let previous = 0;
    let phase = -2;
    let inView = true;

    const render = (time: number) => {
      frame = undefined;
      if (!inView || document.hidden) return;
      const elapsed = previous ? Math.min((time - previous) / 1000, 0.1) : 0;
      previous = time;
      if (!reduceMotion.matches) phase -= 1.9 * elapsed;

      const phone = window.innerWidth <= 700;
      const radius = phone ? 430 : 790;
      const maxAngle = phone ? 48 : 52;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const angle = ((index * STEP + phase + 540) % 360) - 180;
        if (Math.abs(angle) > maxAngle) {
          card.style.visibility = "hidden";
          return;
        }
        const radians = (angle * Math.PI) / 180;
        card.style.visibility = "visible";
        card.style.transform = `translate3d(${(radius * Math.sin(radians)).toFixed(1)}px, 0, ${(radius * (1 - Math.cos(radians))).toFixed(1)}px) rotateY(${(-angle).toFixed(2)}deg)`;
        card.style.filter = `brightness(${(0.84 + Math.abs(angle) / 180).toFixed(2)})`;
        card.style.zIndex = String(100 - Math.round(Math.abs(angle)));
      });
      if (!reduceMotion.matches) frame = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (frame === undefined && inView && !document.hidden) frame = window.requestAnimationFrame(render);
    };
    const stop = () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      previous = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    if (frameRef.current) observer.observe(frameRef.current);
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotionChange = () => {
      stop();
      start();
    };
    const onResize = () => {
      if (reduceMotion.matches) {
        stop();
        start();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onResize);
    start();
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
    };
  }, [projects.length]);

  return (
    <div ref={frameRef} className={styles.frame}>
      <div className={styles.stars} style={{ boxShadow: SMALL_STARS }} aria-hidden="true" />
      <div className={styles.stars} style={{ boxShadow: SOFT_STARS }} aria-hidden="true" />

      <div className={styles.visual}>
        <div className={styles.ring} aria-hidden="true">
          {cards.map((project, index) => (
            <div
              key={`${project.slug}-${index}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className={styles.card}
            >
              <Image src={project.image} alt="" fill loading="lazy" sizes="(max-width: 700px) 130px, 220px" className="object-cover" />
              <span className={styles.cardShade} />
              <span className={styles.cardCopy}>
                <small>{ORBIT_COPY.cardLabel}</small>
                <strong>{project.title}</strong>
              </span>
            </div>
          ))}
        </div>

        <Link href={featured.href} className={styles.browser} aria-label={ORBIT_COPY.view(featured.title)}>
          <span className={styles.browserBar}>
            <span className={styles.browserDots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.browserAddress}>
              {ORBIT_COPY.addressPrefix}
              {featured.slug}
            </span>
            <ArrowUpRight size={16} className={styles.browserArrow} aria-hidden="true" />
          </span>
          <span className={styles.browserPage}>
            <Image
              src={featured.imageLarge}
              alt={ORBIT_COPY.previewAlt(featured.title)}
              fill
              priority
              sizes="(max-width: 700px) 100vw, (min-width: 3000px) 1400px, (min-width: 2200px) 1120px, 860px"
              className="object-cover object-top"
            />
            <span className={styles.browserCaption}>
              <small>{ORBIT_COPY.caption}</small>
              <strong>{featured.title}</strong>
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
