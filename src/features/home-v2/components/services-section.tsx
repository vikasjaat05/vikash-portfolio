import { BUILT_TO_SCALE, SERVICES_INTRO, SERVICE_ROWS } from "../data";
import { Reveal, RevealLines } from "@/components/v2/reveal";
import { SectionLabel } from "./section-label";
import { ServicesList } from "./services-list";
import { TextLink } from "@/components/v2/text-link";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="hv2-services-title" className="pb-24 pt-16 sm:pb-32 sm:pt-24">
      <div className="hv2-container">
        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end">
          <div>
            <Reveal>
              <SectionLabel>{SERVICES_INTRO.label}</SectionLabel>
            </Reveal>
            <RevealLines
              id="hv2-services-title"
              lines={SERVICES_INTRO.headingLines}
              className="mt-4 text-[clamp(34px,3.3vw,76px)] leading-[1.04]"
            />
          </div>
          <Reveal delay={0.1} className="md:pb-2">
            <p className="max-w-[30rem] text-[16px] leading-relaxed text-[var(--hv2-ink-soft)]">{SERVICES_INTRO.text}</p>
            <TextLink href={SERVICES_INTRO.link.href} label={SERVICES_INTRO.link.label} className="mt-5" />
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16">
          <ServicesList rows={SERVICE_ROWS} />
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)]">{BUILT_TO_SCALE.label}</span>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {BUILT_TO_SCALE.items.map((item) => (
              <li key={item} className="hv2-mono text-[12px] font-medium text-[var(--hv2-ink-2)]">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
