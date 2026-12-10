import "../work.css";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { RevealLines } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { GALLERY_ANCHOR, SHOWCASE, WORK_HERO } from "../data";
import { ExpertiseStrip } from "./expertise-strip";
import { ProjectGallery } from "./project-gallery";
import { ShowcaseStack } from "./showcase-stack";
import { WorkCta } from "./work-cta";
import { WorkHeroReel } from "./work-hero-reel";

/**
 * /work: hero with the category showreel, expertise strip, searchable project gallery, the
 * sticky project stack on a dark band, closing CTA. Navbar, footer and chat come from the shell.
 */
export function WorkIndexPage() {
  return (
    <>
      <PageHero
        id="work-title"
        title={WORK_HERO.title}
        lead={WORK_HERO.lead}
        actions={<LimeCta href={WORK_HERO.cta.href} label={WORK_HERO.cta.label} />}
        media={<WorkHeroReel />}
      />

      <ExpertiseStrip />

      <Section id={GALLERY_ANCHOR} labelledBy="work-gallery-title" className="scroll-mt-24 !pt-[calc(var(--v2-section-y)*0.6)]">
        <ProjectGallery />
      </Section>

      <Section tone="dark" labelledBy="work-showcase-title" className="overflow-x-clip">
        <RevealLines
          id="work-showcase-title"
          lines={[SHOWCASE.title]}
          className="text-center text-[clamp(64px,13vw,300px)] uppercase leading-[0.9] tracking-[-0.05em] text-white"
        />
        <ShowcaseStack />
      </Section>

      <div className="pt-[var(--v2-section-y)]">
        <WorkCta id="work-cta-title" />
      </div>
    </>
  );
}
