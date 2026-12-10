import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { LogoMark } from "@/components/v2/icons";
import { ROUTES } from "@/lib/constants/routes";
import type { Founder } from "@/lib/team-data";
import { cldImage, plainDashes } from "../utils";

interface ProfileBadgeProps {
  founder: Founder;
  /** Link the card to the member profile (about page) or show it as a plain figure (member page). */
  linkLabel?: string;
  /** Only the first-screen copy (member page hero) gets priority. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Founder card in the style of the homepage ID badge: lanyard clip, dark card, portrait with
 * the lime / green duotone, name, role and focus. Replaces the old FounderCard.
 */
export function ProfileBadge({
  founder,
  linkLabel,
  priority = false,
  sizes = "(min-width: 2200px) 560px, (min-width: 1024px) 420px, 90vw",
  className,
}: ProfileBadgeProps) {
  const card = (
    <figure className="relative overflow-hidden rounded-[26px] bg-[var(--hv2-dark)] p-2 shadow-[0_50px_80px_-40px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[20px] bg-[var(--hv2-green)]">
        <Image
          src={cldImage(founder.avatar, 1100)}
          alt={founder.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 mix-blend-color"
          style={{ background: "linear-gradient(160deg, #d4f53c 0%, #4f9b3a 45%, #0b4633 100%)" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }}
        />
        <span className="hv2-mono absolute left-4 right-4 top-4 text-[10px] leading-relaxed text-[var(--hv2-lime)] min-[2200px]:text-[12px]">
          {founder.focus}
        </span>
      </div>
      <figcaption className="flex items-end justify-between gap-4 px-3 pb-2.5 pt-4 text-white">
        <span className="min-w-0">
          <span className="block text-[18px] font-medium leading-tight tracking-[-0.02em] min-[2200px]:text-[22px]">
            {founder.name}
          </span>
          <span className="mt-1 block text-[12px] leading-snug text-white/55 min-[2200px]:text-[14px]">
            {plainDashes(founder.role)}
          </span>
        </span>
        {linkLabel ? (
          <span className="flex shrink-0 items-center gap-2 text-[13px] font-medium">
            <span>{linkLabel}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)] transition-transform duration-500 group-hover:rotate-45 motion-reduce:transition-none">
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </span>
        ) : (
          <span className="hv2-mono shrink-0 text-[9px] text-[var(--hv2-lime)]">{founder.initials}</span>
        )}
      </figcaption>
    </figure>
  );

  return (
    <div className={clsx("flex flex-col items-center", className)}>
      {/* lanyard: clip ring, strap with the monogram, metal clip */}
      <span aria-hidden="true" className="h-5 w-5 rounded-full border-[3px] border-[#9aa096]" />
      <span
        aria-hidden="true"
        className="-mt-1 flex h-[64px] w-[24px] items-center justify-center rounded-b-[6px] rounded-t-[4px] bg-[var(--hv2-dark)] text-white"
      >
        <LogoMark size={14} />
      </span>
      <span aria-hidden="true" className="h-4 w-[36px] rounded-b-[5px] border-x-[3px] border-b-[3px] border-[#a7ada3]" />
      <div className="-mt-1 w-full">
        {linkLabel ? (
          <Link
            href={ROUTES.aboutMember(founder.slug)}
            aria-label={`${linkLabel}: ${founder.name}`}
            className="group block rounded-[26px]"
          >
            {card}
          </Link>
        ) : (
          card
        )}
      </div>
    </div>
  );
}
