import { FEATURED_PROJECTS, WORK_INTRO } from "../data";
import { MobileSlider } from "./mobile-slider";
import { ProjectFolderCard } from "./project-folder-card";
import { Reveal, RevealLines } from "./reveal";
import { SectionLabel } from "./section-label";
import { TextLink } from "./text-link";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="hv2-work-title" className="py-20 sm:py-28">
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
            <TextLink href={WORK_INTRO.link.href} label={WORK_INTRO.link.label} className="mt-5" />
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-16">
          <MobileSlider label="Selected projects" desktopClassName="md:grid md:grid-cols-2 md:gap-6 lg:gap-8">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectFolderCard key={project.title} project={project} />
            ))}
          </MobileSlider>
        </div>
      </div>
    </section>
  );
}
