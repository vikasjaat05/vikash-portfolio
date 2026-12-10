import Link from "next/link";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { CardSlider } from "@/components/v2/card-slider";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import type { WorkCategory } from "@/data/portfolio";
import type { Founder } from "@/lib/team-data";
import { ExperienceSection } from "@/features/resume/components/experience-section";
import { MEMBER } from "../data";
import { plainDashes } from "../utils";
import { Breadcrumbs } from "./breadcrumbs";
import { ProfileBadge } from "./profile-badge";
import { ProjectCard } from "./project-card";
import { StatCard } from "./stat-card";
import { TalkCta } from "./talk-cta";
import { WorkspaceSection } from "./workspace-section";

interface MemberPageProps {
  founder: Founder;
  category?: WorkCategory;
}

/** /about/[slug] (v2): one team member's profile, skills, experience, work and numbers. */
export function MemberPage({ founder, category }: MemberPageProps) {
  const firstName = founder.name.split(" ")[0];

  return (
    <>
      <PageHero
        id="member-title"
        title={founder.name}
        lead={plainDashes(founder.bio)}
        aside={
          <ProfileBadge
            founder={founder}
            priority
            sizes="(min-width: 2200px) 480px, 360px"
            className="mx-auto w-full max-w-[360px] lg:mr-0 min-[2200px]:max-w-[480px]"
          />
        }
      >
        <Breadcrumbs items={[MEMBER.breadcrumbParent, { label: founder.name }]} />
      </PageHero>

      <Section id="about" labelledBy="member-about-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 min-[2200px]:gap-28">
          <div>
            <SectionHeading id="member-about-title" size="compact" title={MEMBER.aboutTitle(firstName)} />
            <Reveal delay={0.1}>
              <p className="mt-4 text-[15px] font-medium text-[var(--hv2-green-ink)] min-[2200px]:text-[18px]">
                {plainDashes(founder.role)}
              </p>
            </Reveal>
          </div>

          <div className="min-w-0">
            <Reveal className="max-w-[42rem] space-y-5 min-[2200px]:max-w-[54rem]">
              {founder.longBio.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="v2-body">
                  {plainDashes(paragraph)}
                </p>
              ))}
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-[20px] tracking-[-0.02em] min-[2200px]:text-[24px]">{MEMBER.highlightsTitle}</h3>
              <ul className="mt-5 space-y-3.5">
                {founder.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)]">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {plainDashes(point)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10 border-t border-[var(--hv2-line)] pt-6">
              <Link href={MEMBER.back.href} className="hv2-link">
                <ArrowLeft size={16} aria-hidden="true" />
                {MEMBER.back.label}
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section id="skills" labelledBy="member-skills-title" tone="panel">
        <SectionHeading id="member-skills-title" title={MEMBER.skillsTitle} />
        <div className="mt-[var(--v2-stack)]">
          <CardSlider label={MEMBER.skillsTitle} colsMd={2} colsLg={4} gap={16}>
            {founder.skills.map((skill) => (
              <div key={skill} className="v2-card flex h-full min-h-[170px] flex-col justify-between gap-8 p-6 sm:p-7 min-[2200px]:min-h-[220px] min-[2200px]:p-9">
                <span className="v2-icon-chip !h-10 !w-10">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <h3 className="text-[19px] leading-snug tracking-[-0.02em] min-[2200px]:text-[24px]">{skill}</h3>
              </div>
            ))}
          </CardSlider>
        </div>
      </Section>

      <ExperienceSection idPrefix="member" />

      <WorkspaceSection idPrefix="member" tone="panel" />

      {category && category.items.length > 0 && (
        <Section id="work" labelledBy="member-work-title">
          <SectionHeading id="member-work-title" title={MEMBER.workTitle(category.label)} />
          <div className="mt-[var(--v2-stack)]">
            <CardSlider label={MEMBER.workTitle(category.label)} colsMd={2} colsLg={3} gap={20}>
              {category.items.map((item) => (
                <ProjectCard key={item.slug} item={item} categorySlug={category.slug} />
              ))}
            </CardSlider>
          </div>
        </Section>
      )}

      <Section id="stats" label={MEMBER.statsLabel} tone="panel" spacing="tight">
        <CardSlider label={MEMBER.statsLabel} colsMd={3} colsLg={3} gap={20}>
          {founder.stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </CardSlider>
      </Section>

      <TalkCta id="member-cta-title" />
    </>
  );
}
