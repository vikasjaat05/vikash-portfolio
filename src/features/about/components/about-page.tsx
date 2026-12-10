import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Section } from "@/components/v2/section";
import { TextLink } from "@/components/v2/text-link";
import type { Founder } from "@/lib/team-data";
import { ExperienceSection } from "@/features/resume/components/experience-section";
import { ABOUT_HERO, ABOUT_STATS } from "../data";
import "../about.css";
import { AboutHeroVideo } from "./about-hero-video";
import { ExpertiseStrip } from "./expertise-strip";
import { PrinciplesSection } from "./principles-section";
import { ProfileSection } from "./profile-section";
import { StatCard } from "./stat-card";
import { TalkCta } from "./talk-cta";
import { WorkspaceSection } from "./workspace-section";

/**
 * /about (v2). Server component; client leaves: hero clip, reveals, count-up numbers.
 * The h1 is the CSS-only PageHero title, so it shows without JavaScript.
 */
export function AboutPage({ founder }: { founder?: Founder }) {
  return (
    <>
      <PageHero
        id="about-title"
        title={ABOUT_HERO.title}
        lead={
          <p>
            {ABOUT_HERO.leadBefore}
            <strong className="font-medium text-[var(--hv2-ink)]">{ABOUT_HERO.leadName}</strong>
            {ABOUT_HERO.leadAfter}
          </p>
        }
        actions={
          <>
            <LimeCta href={ABOUT_HERO.primary.href} label={ABOUT_HERO.primary.label} />
            <TextLink href={ABOUT_HERO.secondary.href} label={ABOUT_HERO.secondary.label} />
          </>
        }
        aside={<AboutHeroVideo />}
      />

      <ExpertiseStrip />

      {founder && <ProfileSection founder={founder} />}

      <ExperienceSection idPrefix="about" tone="panel" />

      <WorkspaceSection idPrefix="about" />

      <PrinciplesSection tone="panel" />

      <Section label="Stats" tone="panel" spacing="tight" className="!pt-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {ABOUT_STATS.map((stat) => (
            <StatCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </Section>

      <TalkCta id="about-cta-title" />
    </>
  );
}
