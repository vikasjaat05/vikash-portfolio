import { CtaCard } from "@/components/v2/cta-card";
import { PROJECT_CTA } from "../data";

/** Closing call to action of the services, pricing, who-we-are and careers pages. */
export function ProjectCta({ id = "project-cta-title" }: { id?: string }) {
  return <CtaCard id={id} title={PROJECT_CTA.title} primary={{ label: PROJECT_CTA.email, href: PROJECT_CTA.href }} />;
}
