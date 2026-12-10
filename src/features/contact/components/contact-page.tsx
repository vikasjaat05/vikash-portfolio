import { CardSlider } from "@/components/v2/card-slider";
import { PageHero } from "@/components/v2/page-hero";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { Reveal } from "@/components/v2/reveal";
import { CONTACT_CHANNELS, CONTACT_FORM, CONTACT_HERO, CONTACT_INTRO } from "../data";
import { ChannelCard } from "./channel-card";
import { ContactForm } from "./contact-form";
import { CONTACT_FORM_ANCHOR, HeroEmailForm } from "./hero-email-form";
import { HeroVideo } from "./hero-video";
import { ContactPrefillProvider } from "./prefill-context";

interface ContactPageProps {
  requestedPlan?: string;
}

/**
 * Contact page (v2 pilot). Server component: only the two forms, the hero clip and the
 * card slider are client components. Navbar, footer and chat come from the site chrome.
 */
export function ContactPage({ requestedPlan }: ContactPageProps) {
  return (
    <ContactPrefillProvider>
      <PageHero
        id="contact-title"
        title={CONTACT_HERO.title}
        lead={CONTACT_HERO.lead}
        actions={<HeroEmailForm />}
        aside={<HeroVideo />}
      >
        <ul className="flex flex-wrap gap-2" aria-label="What I work on">
          {CONTACT_HERO.features.map((feature) => (
            <li
              key={feature}
              className="rounded-full bg-[var(--hv2-panel)] px-3.5 py-1.5 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]"
            >
              {feature}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section id={CONTACT_FORM_ANCHOR} labelledBy="contact-intro-title" className="scroll-mt-24 !pt-[calc(var(--v2-section-y)*0.5)]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16 min-[2200px]:gap-24">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <SectionHeading id="contact-intro-title" size="compact" title={CONTACT_INTRO.title} text={CONTACT_INTRO.text} />
            <div className="mt-10">
              <CardSlider label="Direct contact" colsMd={2} colsLg={1} gap={14}>
                {CONTACT_CHANNELS.map((channel) => (
                  <ChannelCard key={channel.label} channel={channel} />
                ))}
              </CardSlider>
            </div>
          </div>

          <Reveal className="v2-card p-6 sm:p-10 lg:p-12 min-[2200px]:p-16">
            <h3 className="v2-h3">{CONTACT_FORM.title}</h3>
            <p className="v2-small mt-2">{CONTACT_FORM.text}</p>
            <div className="mt-8">
              <ContactForm key={requestedPlan ?? "general"} requestedPlan={requestedPlan} />
            </div>
          </Reveal>
        </div>
      </Section>
    </ContactPrefillProvider>
  );
}
