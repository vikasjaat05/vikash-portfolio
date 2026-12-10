import { SERVICES } from "@/data/services";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { TextLink } from "@/components/v2/text-link";
import { HeroClip } from "@/features/company/components/hero-clip";
import { MarqueeStrip } from "@/features/company/components/marquee-strip";
import { ProjectCta } from "@/features/company/components/project-cta";
import { EXPERTISE_STRIP, SERVICES_HERO } from "../data";
import { ServiceRow } from "./service-row";

/**
 * Services page (v2). Server component; only the service rows (scope drawer) and the hero
 * clip are client components. Navbar, footer and chat come from the site chrome.
 */
export function ServicesPage() {
  return (
    <>
      <PageHero
        id="services-title"
        title={SERVICES_HERO.title}
        lead={SERVICES_HERO.lead}
        actions={
          <>
            <LimeCta href={SERVICES_HERO.primary.href} label={SERVICES_HERO.primary.label} />
            <TextLink href={SERVICES_HERO.secondary.href} label={SERVICES_HERO.secondary.label} />
          </>
        }
        media={
          <HeroClip
            clip={SERVICES_HERO.clip}
            background="#c4122a"
            className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
            objectClassName="object-[78%_40%]"
          />
        }
      />

      <MarqueeStrip label={EXPERTISE_STRIP.label} items={EXPERTISE_STRIP.items} />

      <Section id="services-list" label="Services" className="scroll-mt-24 !pt-[calc(var(--v2-section-y)*0.5)]">
        <ul>
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.index} delay={Math.min(i, 3) * 0.06}>
              <ServiceRow service={service} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <ProjectCta />
    </>
  );
}
