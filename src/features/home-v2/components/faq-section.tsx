import { CONTACT } from "@/lib/constants/site";
import { FAQS, FAQ_INTRO } from "../data";
import { FaqAccordion } from "@/components/v2/faq-accordion";
import { Reveal, RevealLines } from "@/components/v2/reveal";
import { SectionLabel } from "./section-label";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="hv2-faq-title" className="py-20 sm:py-28">
      <div className="hv2-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <Reveal>
            <SectionLabel>{FAQ_INTRO.label}</SectionLabel>
          </Reveal>
          <RevealLines
            id="hv2-faq-title"
            lines={FAQ_INTRO.headingLines}
            className="mt-4 text-[clamp(38px,4vw,88px)] leading-[1.02]"
          />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[22rem] text-[15px] leading-relaxed text-[var(--hv2-ink-soft)]">
              {FAQ_INTRO.text}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[14px] font-medium">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--hv2-ink)] px-4 py-2 text-white transition-colors hover:bg-[var(--hv2-green)]"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded-full bg-[var(--hv2-panel)] px-4 py-2 text-[var(--hv2-ink)] transition-colors hover:bg-[var(--hv2-lime)]"
              >
                Email
              </a>
            </div>
          </Reveal>
        </div>
        <FaqAccordion items={FAQS} numbered />
      </div>
    </section>
  );
}
