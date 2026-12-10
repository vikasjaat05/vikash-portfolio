import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/v2/container";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Breadcrumbs } from "@/features/about/components/breadcrumbs";
import { RESUME_HERO, RESUME_NAV } from "../data";
import { ExperienceSection } from "./experience-section";
import { ResumeViewer } from "./resume-viewer";

/** /resume (v2): PDF / ATS viewer, the experience section and the closing links. */
export function ResumePage() {
  return (
    <>
      <PageHero id="resume-title" title={RESUME_HERO.title} lead={RESUME_HERO.lead}>
        <Breadcrumbs items={[{ label: RESUME_HERO.breadcrumb }]} />
      </PageHero>

      <section aria-label={RESUME_HERO.breadcrumb} className="pb-[calc(var(--v2-section-y)*0.6)]">
        <Container>
          <div className="mx-auto w-full max-w-[1040px] min-[2200px]:max-w-[1220px]">
            <ResumeViewer />
          </div>
        </Container>
      </section>

      <ExperienceSection idPrefix="resume" tone="panel" />

      <section aria-label="Page links" className="py-[calc(var(--v2-section-y)*0.6)]">
        <Container>
          <Reveal className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
            <Link href={RESUME_NAV.back.href} className="hv2-link">
              <ArrowLeft size={16} aria-hidden="true" />
              {RESUME_NAV.back.label}
            </Link>
            <LimeCta href={RESUME_NAV.contact.href} label={RESUME_NAV.contact.label} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
