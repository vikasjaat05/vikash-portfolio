"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export interface HeroClipSource {
  poster: string;
  /** Smaller encode for phones. */
  mobile: string;
  desktop: string;
}

interface HeroClipProps {
  clip: HeroClipSource;
  /** Frame shape and crop, e.g. "aspect-[4/5] sm:aspect-[16/9]". */
  className?: string;
  /** object-position for poster and video, e.g. "object-[75%_50%]". */
  objectClassName?: string;
  background?: string;
}

/**
 * Landscape hero clip for PageHero `media`. The poster (next/image, priority) paints first;
 * the video downloads nothing until the page is idle and the frame is on screen, then fades
 * in over the poster. Paused off screen; never plays with reduced motion (the poster stays).
 * Same loading pattern as the contact page hero video.
 */
export function HeroClip({ clip, className, objectClassName = "object-center", background = "#111" }: HeroClipProps) {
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
    <div ref={wrapRef} className={clsx("relative w-full overflow-hidden", className)} style={{ background }}>
      <Image
        src={clip.poster}
        alt=""
        fill
        priority
        sizes="(min-width: 3200px) 2240px, (min-width: 2560px) 1760px, (min-width: 1920px) 1520px, 100vw"
        className={clsx("object-cover", objectClassName)}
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
        className={clsx(
          "absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 data-[playing=true]:opacity-100",
          objectClassName,
        )}
      >
        <source src={clip.mobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={clip.desktop} type="video/mp4" />
      </video>
    </div>
  );
}
