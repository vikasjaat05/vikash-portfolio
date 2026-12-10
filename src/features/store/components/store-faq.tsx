import { FaqAccordion } from "@/components/v2/faq-accordion";
import { LimeCta } from "@/components/v2/lime-cta";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { STORE_FAQ } from "../data";

/** Buyer FAQ with the WhatsApp help card in a sticky side column. Server component. */
export function StoreFaq() {
  const help = STORE_FAQ.help;
  return (
    <Section id="store-faq" labelledBy="store-faq-title">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16 min-[2200px]:gap-24">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <SectionHeading id="store-faq-title" size="compact" title={STORE_FAQ.title} text={STORE_FAQ.text} />
          <Reveal delay={0.1} className="v2-card--dark mt-10 rounded-[var(--v2-radius-md)] p-6 sm:p-8 min-[2200px]:p-10">
            <p className="flex items-center gap-2 text-[13px] text-[var(--hv2-lime)]">
              <span className="h-2 w-2 rounded-full bg-[var(--hv2-lime)] motion-safe:animate-pulse" aria-hidden="true" />
              {help.status}
            </p>
            <h3 className="mt-4 text-[clamp(22px,1.7vw,34px)] leading-tight tracking-[-0.03em] text-white">{help.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/60 min-[2200px]:text-[17px]">{help.text}</p>
            <div className="mt-6">
              <LimeCta href={help.href} label={help.cta} size="sm" />
            </div>
          </Reveal>
        </div>
        <FaqAccordion items={[...STORE_FAQ.items]} stacked={false} />
      </div>
    </Section>
  );
}
