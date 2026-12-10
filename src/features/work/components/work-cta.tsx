import { CtaCard } from "@/components/v2/cta-card";
import { WORK_CTA } from "../data";

/** Closing call to action of every work page (the old red CTA block, same copy and email link). */
export function WorkCta({ id }: { id: string }) {
  return <CtaCard id={id} title={WORK_CTA.title} text={WORK_CTA.text} primary={WORK_CTA.primary} />;
}
