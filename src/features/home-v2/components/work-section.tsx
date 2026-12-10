import { FEATURED_PROJECTS, WORK_INTRO } from "../data";
import { ProjectFolderCard } from "./project-folder-card";
import { Reveal, RevealLines } from "@/components/v2/reveal";
import { SectionLabel } from "./section-label";
import { TextLink } from "@/components/v2/text-link";
import { WorkCarousel } from "./work-carousel";
import { WorkCarouselArrows } from "./work-carousel-arrows";
import { WorkCarouselProgress } from "./work-carousel-progress";
import { WorkCarouselTrack } from "./work-carousel-track";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="hv2-work-title" className="overflow-x-clip py-20 sm:py-28">
      <WorkCarousel>
        <div className="hv2-container">
          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <Reveal>
                <SectionLabel>{WORK_INTRO.label}</SectionLabel>
              </Reveal>
              <RevealLines
                id="hv2-work-title"
                lines={WORK_INTRO.headingLines}
                className="mt-4 text-[clamp(40px,4.4vw,88px)] leading-[1.02]"
              />
            </div>
            <Reveal delay={0.1} className="md:pb-2">
              <p className="max-w-[30rem] text-[16px] leading-relaxed text-[var(--hv2-ink-soft)]">{WORK_INTRO.text}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <TextLink href={WORK_INTRO.link.href} label={WORK_INTRO.link.label} />
                <WorkCarouselArrows />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 sm:mt-14">
            <WorkCarouselTrack label="Selected projects">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectFolderCard key={project.slug} project={project} />
              ))}
            </WorkCarouselTrack>
            <WorkCarouselProgress />
          </div>
        </div>
      </WorkCarousel>
    </section>
  );
}
