import Image from "next/image";
import { ABOUT, IMAGES } from "../data";
import { LogoMark } from "./icons";

/** Lanyard ID card that hangs from the lime line and sways gently. */
export function IdBadge() {
  return (
    <div className="hv2-badge-swing flex flex-col items-center">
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
      <figure className="relative -mt-1 w-[190px] overflow-hidden rounded-[20px] bg-[var(--hv2-dark)] p-[7px] shadow-[0_40px_60px_-30px_rgba(0,0,0,0.65)] lg:w-[250px]">
        <div className="relative aspect-[3/3.6] overflow-hidden rounded-[14px] bg-[var(--hv2-green)]">
          <Image
            src={IMAGES.portrait}
            alt={`${ABOUT.badge.name}, ${ABOUT.badge.role}`}
            fill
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
