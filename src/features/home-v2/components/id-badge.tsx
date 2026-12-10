"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { IMAGES } from "@/lib/constants/media";
import { ABOUT } from "../data";
import { LogoMark } from "@/components/v2/icons";

const STIFFNESS = 38; // 1/s^2
const DAMPING = 2.4; // 1/s
const MAX_ANGLE = 38; // deg

/**
 * Lanyard ID card hanging from the lime line. It swings like a pendulum: it drops in with a
 * swing (again after it was scrolled back out below the viewport), reacts to scrolling and to the cursor brushing past, and can be dragged with a mouse.
 */
export function IdBadge() {
  const swingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const swing = swingRef.current;
    const card = cardRef.current;
    if (!swing || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = 0;
    let vel = 0;
    let raf = 0;
    let last = 0;
    let near = false;
    let entered = false;
    let lastScroll = window.scrollY;
    let drag: { id: number; px: number; py: number; prev: number; t: number } | null = null;

    const render = () => {
      swing.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      const turn = Math.max(-28, Math.min(28, vel * 0.06));
      card.style.transform = `perspective(800px) rotateY(${turn.toFixed(2)}deg)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      if (!drag) {
        vel += (-STIFFNESS * angle - DAMPING * vel) * dt;
        angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle + vel * dt));
      }
      render();
      if (drag || Math.abs(angle) > 0.03 || Math.abs(vel) > 0.03) {
        raf = requestAnimationFrame(tick);
      } else {
        angle = 0;
        vel = 0;
        render();
        raf = 0;
      }
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScroll;
      lastScroll = y;
      if (!near) return;
      vel += Math.max(-120, Math.min(120, dy)) * 1.1;
      wake();
    };

    const onHover = (e: PointerEvent) => {
      if (drag || e.pointerType !== "mouse") return;
      vel += Math.max(-40, Math.min(40, e.movementX)) * 2.2;
      wake();
    };

    const pivot = () => {
      const r = swing.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top };
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      e.preventDefault();
      const p = pivot();
      drag = { id: e.pointerId, px: p.x, py: p.y, prev: angle, t: e.timeStamp };
      card.setPointerCapture(e.pointerId);
      card.dataset.dragging = "true";
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const next = (-Math.atan2(e.clientX - drag.px, Math.max(40, e.clientY - drag.py)) * 180) / Math.PI;
      angle = Math.max(-MAX_ANGLE * 1.6, Math.min(MAX_ANGLE * 1.6, next));
      const dt = Math.max(8, e.timeStamp - drag.t) / 1000;
      vel = vel * 0.5 + ((angle - drag.prev) / dt) * 0.5;
      drag.prev = angle;
      drag.t = e.timeStamp;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      card.dataset.dragging = "false";
      if (card.hasPointerCapture(e.pointerId)) card.releasePointerCapture(e.pointerId);
      wake();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near && !entered && entry.intersectionRatio > 0.2) {
          // Drop in with a swing when it shows up.
          entered = true;
          angle = -22;
          vel = 40;
          wake();
        } else if (!near && entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight)) {
          // Scrolled back out below the viewport: swing in again next time.
          entered = false;
        }
      },
      { threshold: [0, 0.25] },
    );
    io.observe(card);

    window.addEventListener("scroll", onScroll, { passive: true });
    card.addEventListener("pointermove", onHover);
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      card.removeEventListener("pointermove", onHover);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={swingRef} className="hv2-badge flex flex-col items-center">
      {/* clip ring */}
      <span className="h-5 w-5 rounded-full border-[3px] border-[#9aa096] bg-transparent" aria-hidden="true" />
      {/* strap */}
      <span
        aria-hidden="true"
        className="-mt-1 flex h-[72px] w-[22px] items-center justify-center rounded-b-[6px] rounded-t-[4px] bg-[var(--hv2-dark)] text-white shadow-[0_6px_12px_-6px_rgba(0,0,0,0.6)] lg:h-[96px] lg:w-[26px]"
      >
        <LogoMark size={14} />
      </span>
      {/* metal clip */}
      <span aria-hidden="true" className="h-4 w-[34px] rounded-b-[5px] border-x-[3px] border-b-[3px] border-[#a7ada3]" />
      <figure
        ref={cardRef}
        data-dragging="false"
        className="hv2-badge__card relative -mt-1 w-[190px] overflow-hidden rounded-[20px] bg-[var(--hv2-dark)] p-[7px] shadow-[0_40px_60px_-30px_rgba(0,0,0,0.65)] lg:w-[250px]"
      >
        <div className="relative aspect-[3/3.6] overflow-hidden rounded-[14px] bg-[var(--hv2-green)]">
          <Image
            src={IMAGES.portrait}
            alt={`${ABOUT.badge.name}, ${ABOUT.badge.role}`}
            fill
            draggable={false}
            sizes="(max-width: 1024px) 190px, 250px"
            className="hv2-portrait origin-[50%_8%] scale-[1.55] object-cover object-[50%_6%]"
          />
          {/* green duotone so the portrait matches the lime and green palette */}
          <span
            aria-hidden="true"
            className="absolute inset-0 mix-blend-color"
            style={{ background: "linear-gradient(160deg, #d4f53c 0%, #4f9b3a 45%, #0b4633 100%)" }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "radial-gradient(70% 50% at 30% 20%, rgba(212,245,60,0.35), transparent 70%)" }}
          />
          <span className="absolute left-1/2 top-2.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/50" aria-hidden="true" />
        </div>
        <figcaption className="flex items-end justify-between px-2 pb-1.5 pt-3 text-white">
          <span>
            <span className="block text-[14px] font-medium leading-tight lg:text-[15px]">{ABOUT.badge.name}</span>
            <span className="block text-[11px] text-white/55">{ABOUT.badge.role}</span>
          </span>
          <span className="hv2-mono text-[9px] text-[var(--hv2-lime)]">{ABOUT.badge.id}</span>
        </figcaption>
      </figure>
    </div>
  );
}
