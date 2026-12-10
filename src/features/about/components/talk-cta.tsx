import { CtaCard } from "@/components/v2/cta-card";
import { TALK_CTA } from "../data";

/**
 * Closing "Got a project in mind? Let's talk." card with the email button (was the red CTA
 * block). Used by /about, /about/[slug] and /journal/[slug].
 */
export function TalkCta({ id }: { id: string }) {
  return <CtaCard id={id} title={TALK_CTA.title} text={TALK_CTA.text} primary={TALK_CTA.primary} />;
}
