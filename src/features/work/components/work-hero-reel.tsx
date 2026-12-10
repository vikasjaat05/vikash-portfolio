"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { HERO_VIDEOS } from "@/data/heroVideos";
import { HERO_POSTERS, WORK_HERO } from "../data";

/**
 * Hero showreel with the four category clips of the old video hero and its switcher buttons.
 * The poster of the active clip paints first (the first one preloaded). Clips download nothing
 * until the page is idle and the frame is on screen; then only the active clip plays and fades
 * in over its poster. Paused off screen; with reduced motion only the posters switch.
 */
export function WorkHeroReel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [playing, setPlaying] = useState<ReadonlySet<number>>(() => new Set());
  const [live, setLive] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  // Arm the clips once the page has settled and the frame is visible.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    const start = () => {
      setLive(true);
      io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 });
      io.observe(frame);
    };
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1200);
    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
    };
  }, []);

  // Play the active clip while on screen, pause every other one.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (live && onScreen && i === active) void video.play().catch(() => undefined);
      else video.pause();
    });
  }, [active, live, onScreen]);

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setVisited((prev) => new Set(prev).add(index));
  };

  const markPlaying = (index: number) => setPlaying((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));

  return (
    <div
      ref={frameRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--v2-radius-lg)] bg-[#4b4270] min-[480px]:aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]"
    >
      {HERO_VIDEOS.map((video, i) => {
        const poster = HERO_POSTERS[i];
        const shown = i === active;
        return (
          <div
            key={video.src}
            aria-hidden={!shown}
            className={clsx(
              "absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none",
              shown ? "opacity-100" : "opacity-0",
            )}
          >
            {poster && visited.has(i) && (
              <Image
                src={poster}
                alt=""
                fill
                preload={i === 0}
                placeholder="blur"
                sizes="(min-width: 3200px) 2240px, (min-width: 2560px) 1760px, (min-width: 1920px) 1520px, 100vw"
                className="object-cover"
              />
            )}
            {live && visited.has(i) && (
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
                }}
                src={video.src}
                muted
                loop
                playsInline
                preload="none"
                tabIndex={-1}
                onPlaying={() => markPlaying(i)}
                className={clsx(
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                  playing.has(i) ? "opacity-100" : "opacity-0",
                )}
              />
            )}
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
      />

      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-3 sm:inset-x-5 sm:bottom-5 md:flex-row md:items-end md:justify-between">
        <div
          role="group"
          aria-label={WORK_HERO.reelLabel}
          className="flex flex-wrap gap-1.5 rounded-[22px] bg-white/15 p-1.5 ring-1 ring-white/25 backdrop-blur-md"
        >
          {HERO_VIDEOS.map((video, i) => (
            <button
              key={video.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => select(i)}
              className={clsx(
                "min-h-[38px] rounded-full px-3.5 text-[13px] font-medium transition-colors duration-300 min-[2200px]:min-h-[46px] min-[2200px]:px-5 min-[2200px]:text-[16px]",
                i === active ? "bg-white text-[var(--hv2-ink)]" : "text-white/85 hover:bg-white/15 hover:text-white",
              )}
            >
              {video.label}
            </button>
          ))}
        </div>
        <p className="px-1 text-[13px] text-white/80 min-[2200px]:text-[16px]">{WORK_HERO.caption}</p>
      </div>
    </div>
  );
}
