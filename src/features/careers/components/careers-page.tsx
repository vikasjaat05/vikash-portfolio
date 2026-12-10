import { Check } from "lucide-react";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { ProjectCta } from "@/features/company/components/project-cta";
import { ValueCards } from "@/features/company/components/value-cards";
import {
  APPLY_HREF,
  CAREERS_HERO,
  CAREERS_OPENINGS,
  CAREERS_PERKS,
  CAREERS_VALUES,
  CAREERS_VALUES_TITLE,
  OPENINGS_TITLE,
  PERKS_TITLE,
} from "../data";
import { JobRow } from "./job-row";

/** Careers page (v2): hero, values, perks, open positions, closing CTA. Server component. */
export function CareersPage() {
  return (
    <>
      <PageHero id="careers-title" title={CAREERS_HERO.title} lead={CAREERS_HERO.lead} />

      <ValueCards id="careers-values-title" title={CAREERS_VALUES_TITLE} values={CAREERS_VALUES} />

      <Section labelledBy="careers-perks-title" tone="panel">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="careers-perks-title" size="compact" title={PERKS_TITLE} />
          <Reveal as="ul" className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {CAREERS_PERKS.map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-3 border-b border-[rgba(18,20,18,0.12)] py-5 text-[16px] font-medium min-[2200px]:py-7 min-[2200px]:text-[19px]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--hv2-lime)]">
                  <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                </span>
                {perk}
              </li>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section id="open-positions" labelledBy="careers-openings-title">
        <SectionHeading id="careers-openings-title" title={OPENINGS_TITLE} />
        <ul className="mt-10 border-b border-[var(--hv2-line)] sm:mt-14">
          {CAREERS_OPENINGS.map((job, i) => (
            <Reveal as="li" key={job.title} delay={Math.min(i, 3) * 0.06}>
              <JobRow job={job} href={APPLY_HREF} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <ProjectCta />
    </>
  );
}
