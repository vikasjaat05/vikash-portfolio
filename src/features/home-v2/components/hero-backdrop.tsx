"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HERO_BACKDROP } from "../data";

const DESKTOP_QUERY = "(min-width: 1024px)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
/** Wait for the hero load sequence (brand row lands at 1.2s) before touching the network. */
const START_DELAY_MS = 1400;

interface NetworkInformationLike {
  saveData?: boolean;
}

/**
 * Ambient hero background, desktop only. The poster is a CSS background (in the min-width
 * 1024px rule, so phones and tablets never download it) and paints with the page. The video gets
 * its src only after the load sequence, in idle time, while the hero is on screen; it is paused
 * off screen or in a hidden tab, and never loaded with reduced motion or Save-Data.
 *
 * Frames are copied to a canvas instead of showing the <video> itself: a visible video counts as
 * a Largest Contentful Paint candidate wherever the hero is shorter than the viewport (2K and 4K
 * screens), which would move LCP from the heading area to the video at about 2s. A canvas is not
 * an LCP candidate, so LCP stays exactly where it was.
 */
export function HeroBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !video || !canvas) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    if (!desktop.matches || reduced.matches || connection?.saveData === true) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let inView = false;
    let ready = false;
    let attached = false;
    let idleId = 0;
    let rafId = 0;
    let lastTime = -1;
    let shown = false;

    // Copy a frame only when the video has moved on; the loop stops while the video is paused.
    const draw = () => {
      rafId = 0;
      if (video.paused) return;
      if (video.readyState >= 2 && video.currentTime !== lastTime) {
        lastTime = video.currentTime;
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        if (!shown) {
          shown = true;
          setPlaying(true);
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };
    const startDrawing = () => {
      if (!rafId) rafId = window.requestAnimationFrame(draw);
    };

    const sync = () => {
      if (!attached) return;
      const allowed = inView && !document.hidden && desktop.matches && !reduced.matches;
      if (allowed) void video.play().catch(() => undefined);
      else video.pause();
    };

    const attach = () => {
      if (attached || !inView || !ready) return;
      attached = true;
      video.src = window.innerWidth >= HERO_BACKDROP.wideFrom ? HERO_BACKDROP.videoWide : HERO_BACKDROP.video;
      sync();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false;
        attach();
        sync();
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    const hasIdle = "requestIdleCallback" in window;
    const timer = window.setTimeout(() => {
      const go = () => {
        ready = true;
        attach();
      };
      if (hasIdle) idleId = window.requestIdleCallback(go, { timeout: 2000 });
      else go();
    }, START_DELAY_MS);

    const onReduced = () => {
      if (reduced.matches) setPlaying(false);
      sync();
    };
    video.addEventListener("playing", startDrawing);
    document.addEventListener("visibilitychange", sync);
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", onReduced);

    return () => {
      window.clearTimeout(timer);
      if (hasIdle && idleId) window.cancelIdleCallback(idleId);
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      video.pause();
      video.removeEventListener("playing", startDrawing);
      document.removeEventListener("visibilitychange", sync);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", onReduced);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="hv2-hero-bg"
      style={{ "--hv2-hero-poster": `url("${HERO_BACKDROP.poster}")` } as CSSProperties}
    >
      <canvas ref={canvasRef} data-playing={playing} />
      <video ref={videoRef} muted loop playsInline preload="none" disablePictureInPicture tabIndex={-1} />
    </div>
  );
}
