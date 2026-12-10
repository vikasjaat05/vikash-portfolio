import { PROCESS_INTRO, PROCESS_STEPS } from "../data";
import { ProcessPath } from "./process-path";
import { Reveal, RevealLines } from "@/components/v2/reveal";
import { SectionLabel } from "./section-label";
import { TextLink } from "@/components/v2/text-link";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="hv2-process-title"
      className="relative overflow-hidden bg-[var(--hv2-green)] text-white"
      style={{
        backgroundImage:
          "radial-gradient(80% 50% at 85% 10%, rgba(255,255,255,0.06), transparent 70%), radial-gradient(70% 40% at 10% 90%, rgba(0,0,0,0.25), transparent 70%)",
      }}
    >
      <ProcessPath steps={PROCESS_STEPS}>
        <div className="hv2-container">
          <div className="max-w-[34rem]">
            <Reveal>
              <SectionLabel tone="dark">{PROCESS_INTRO.label}</SectionLabel>
            </Reveal>
            <RevealLines
              id="hv2-process-title"
              lines={PROCESS_INTRO.headingLines}
              className="mt-4 text-[clamp(36px,3.9vw,84px)] leading-[1.04] text-white"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[26rem] text-[16px] leading-relaxed text-white/65">{PROCESS_INTRO.text}</p>
              <TextLink
                href={PROCESS_INTRO.link.href}
                label={PROCESS_INTRO.link.label}
                className="mt-6 text-[var(--hv2-lime)]"
              />
            </Reveal>
          </div>
        </div>
      </ProcessPath>
    </section>
  );
}
