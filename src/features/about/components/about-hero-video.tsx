"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ABOUT_HERO } from "../data";

/**
 * About hero clip (the old full-screen background video, now framed). The poster paints first
 * (next/image, priority); the video downloads nothing until the page is idle and the frame is
 * on screen, then fades in. Paused off screen; never plays with reduced motion.
 */
export function AboutHeroVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    const start = () => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) void video.play().catch(() => undefined);
          else video.pause();
        },
        { threshold: 0.15 },
      );
      io.observe(wrap);
    };

    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1200);
    const onPlaying = () => setPlaying(true);
    video.addEventListener("playing", onPlaying);

    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
      video.removeEventListener("playing", onPlaying);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--v2-radius-lg)] bg-[#b3121f] sm:aspect-[16/10] lg:aspect-[4/5]"
    >
      <Image
        src={ABOUT_HERO.video.poster}
        alt=""
        fill
        priority
        sizes="(min-width: 3200px) 880px, (min-width: 2200px) 700px, (min-width: 1024px) 40vw, 100vw"
        className="object-cover object-[74%_50%]"
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        data-playing={playing}
        className="absolute inset-0 h-full w-full object-cover object-[74%_50%] opacity-0 transition-opacity duration-700 data-[playing=true]:opacity-100"
      >
        <source src={ABOUT_HERO.video.mobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={ABOUT_HERO.video.desktop} type="video/mp4" />
      </video>
    </div>
  );
}
