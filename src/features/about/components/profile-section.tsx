import { Check } from "lucide-react";
import { LimeCta } from "@/components/v2/lime-cta";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { TextLink } from "@/components/v2/text-link";
import { ROUTES } from "@/lib/constants/routes";
import type { Founder } from "@/lib/team-data";
import { PROFILE } from "../data";
import { plainDashes } from "../utils";
import { ProfileBadge } from "./profile-badge";

/** "The developer behind every pixel." block: ID badge, bio, highlights, skills and links. */
export function ProfileSection({ founder }: { founder: Founder }) {
  return (
    <Section id="profile" labelledBy="about-profile-title">
      <SectionHeading id="about-profile-title" title={PROFILE.title} text={PROFILE.text} />

      <div className="mt-[var(--v2-stack)] grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 min-[2200px]:gap-28">
        <Reveal className="mx-auto w-full max-w-[400px] lg:sticky lg:top-[110px] lg:max-w-[440px] min-[2200px]:max-w-[560px]">
          <ProfileBadge founder={founder} linkLabel={PROFILE.viewProfile} />
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <h3 className="v2-h2 !text-[clamp(32px,3vw,72px)]">{founder.name}</h3>
            <p className="mt-3 text-[15px] font-medium text-[var(--hv2-green-ink)] min-[2200px]:text-[18px]">
              {plainDashes(founder.role)}
            </p>
            <div className="mt-6 max-w-[40rem] space-y-4 min-[2200px]:max-w-[52rem]">
              {(founder.longBio ?? founder.bio).split("\n\n").map((paragraph) => (
                <p key={paragraph} className="v2-body">
                  {plainDashes(paragraph)}
                </p>
              ))}
            </div>
          </Reveal>

          {founder.highlights.length > 0 && (
            <Reveal className="mt-10">
              <h4 className="text-[18px] tracking-[-0.02em] min-[2200px]:text-[22px]">{PROFILE.highlightsTitle}</h4>
              <ul className="mt-4 space-y-3">
                {founder.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)]">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {plainDashes(h)}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className="mt-10">
            <h4 className="text-[18px] tracking-[-0.02em] min-[2200px]:text-[22px]">{PROFILE.skillsTitle}</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {founder.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-[var(--hv2-panel)] px-3.5 py-1.5 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[16px]"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <LimeCta href={PROFILE.resumeCta.href} label={PROFILE.resumeCta.label} />
            <TextLink href={ROUTES.aboutMember(founder.slug)} label={PROFILE.profileCta} />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
