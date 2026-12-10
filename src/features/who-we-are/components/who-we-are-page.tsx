import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { MarqueeStrip } from "@/features/company/components/marquee-strip";
import { ProjectCta } from "@/features/company/components/project-cta";
import { ValueCards } from "@/features/company/components/value-cards";
import { FOCUS_STRIP, WHO_HERO, WHO_INTRO, WHO_VALUES, WHO_VALUES_TITLE } from "../data";

/** Who-we-are page (v2): hero, intro statement, values, focus strip, closing CTA. Server component. */
export function WhoWeArePage() {
  return (
    <>
      <PageHero id="who-title" title={WHO_HERO.title} lead={WHO_HERO.lead} />

      <Section label="Introduction" spacing="tight" className="!pt-0">
        <Reveal
          as="p"
          className="max-w-[54rem] text-[clamp(22px,2.2vw,48px)] font-medium min-[2200px]:max-w-[68rem] leading-[1.3] tracking-[-0.03em] text-[var(--hv2-ink)] [text-wrap:pretty]"
        >
          {WHO_INTRO}
        </Reveal>
      </Section>

      <ValueCards id="who-values-title" title={WHO_VALUES_TITLE} values={WHO_VALUES} />

      <MarqueeStrip label={FOCUS_STRIP.label} items={FOCUS_STRIP.items} duration={30} />

      <div className="h-[calc(var(--v2-section-y)*0.5)]" aria-hidden="true" />
      <ProjectCta />
    </>
  );
}
