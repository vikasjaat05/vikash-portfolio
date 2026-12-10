import { HelpCircle, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { TESTIMONIALS } from "@/data/testimonials";
import { CardSlider } from "@/components/v2/card-slider";
import { FaqAccordion } from "@/components/v2/faq-accordion";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { HeroClip } from "@/features/company/components/hero-clip";
import { MarqueeStrip } from "@/features/company/components/marquee-strip";
import { ProjectCta } from "@/features/company/components/project-cta";
import { EXPERTISE_STRIP } from "@/features/services/data";
import { FAQ_HELP, FAQ_INTRO, PRICING_FAQS, PRICING_HERO, REVIEWS_INTRO } from "../data";
import { ReviewCard } from "./review-card";

/**
 * Pricing page (v2): hero clip, expertise strip, client reviews, FAQ and the closing CTA.
 * Server component; the hero clip, card slider and FAQ accordion are the client leaves.
 */
export function PricingPage() {
  return (
    <>
      <PageHero
        id="pricing-title"
        title={PRICING_HERO.title}
        lead={PRICING_HERO.lead}
        actions={<LimeCta href={PRICING_HERO.action.href} label={PRICING_HERO.action.label} />}
        media={
          <HeroClip
            clip={PRICING_HERO.clip}
            background="#000"
            className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
            objectClassName="object-[50%_70%]"
          />
        }
      />

      <MarqueeStrip label={EXPERTISE_STRIP.label} items={EXPERTISE_STRIP.items} />

      <Section id="testimonials" labelledBy="pricing-reviews-title" tone="panel" className="scroll-mt-24">
        <SectionHeading id="pricing-reviews-title" title={REVIEWS_INTRO.title} />
        <Reveal className="mt-10 sm:mt-14">
          <CardSlider label={REVIEWS_INTRO.title} colsMd={2} colsLg={3} gap={16}>
            {TESTIMONIALS.map((t) => (
              <ReviewCard key={t.name} testimonial={t} />
            ))}
          </CardSlider>
        </Reveal>
      </Section>

      <Section labelledBy="pricing-faq-title">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <SectionHeading id="pricing-faq-title" size="compact" title={FAQ_INTRO.title} />
            <Reveal delay={0.1} className="v2-card mt-10 p-6 sm:p-7 min-[2200px]:p-10">
              <span className="v2-icon-chip">
                <HelpCircle size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] min-[2200px]:text-[26px]">{FAQ_HELP.title}</h3>
              <p className="v2-small mt-2">{FAQ_HELP.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={FAQ_HELP.email.href} className="v2-btn-dark">
                  <Mail size={15} aria-hidden="true" />
                  {FAQ_HELP.email.label}
                </a>
                <Link
                  href={FAQ_HELP.contact.href}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--hv2-panel)] px-[18px] text-[14px] font-medium text-[var(--hv2-ink)] transition-colors hover:bg-[var(--hv2-lime)]"
                >
                  <MessageSquare size={15} aria-hidden="true" />
                  {FAQ_HELP.contact.label}
                </Link>
              </div>
            </Reveal>
          </div>
          <FaqAccordion items={[...PRICING_FAQS]} />
        </div>
      </Section>

      <ProjectCta />
    </>
  );
}
