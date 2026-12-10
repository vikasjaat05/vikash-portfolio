import "../work.css";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { PortfolioItem, WorkCategory } from "@/data/portfolio";
import { ROUTES } from "@/lib/constants/routes";
import { CardSlider } from "@/components/v2/card-slider";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { BREADCRUMB, CASE_STUDY } from "../data";
import { plainDashes } from "../lib/project-utils";
import { CaseStudyMedia } from "./case-study-media";
import { WorkBreadcrumb } from "./work-breadcrumb";
import { WorkCta } from "./work-cta";

interface CaseStudyPageProps {
  category: WorkCategory;
  item: PortfolioItem;
}

/**
 * /work/[slug]/[project]: hero with the screenshot, live site bar, challenge and solution,
 * deliverables, tags, back link, closing CTA.
 */
export function CaseStudyPage({ category, item }: CaseStudyPageProps) {
  const title = plainDashes(item.title);
  const categoryHref = ROUTES.workCategory(category.slug);

  return (
    <>
      <PageHero id="case-study-title" title={title} lead={item.description} media={<CaseStudyMedia item={item} />}>
        <div className="flex flex-col items-start gap-5">
          <p className="rounded-full bg-[var(--hv2-panel)] px-3.5 py-1.5 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]">
            {item.client}
          </p>
          <WorkBreadcrumb
            items={[
              { label: BREADCRUMB.work, href: ROUTES.work },
              { label: category.label, href: categoryHref },
              { label: title },
            ]}
          />
        </div>
      </PageHero>

      <Section labelledBy="case-study-challenge" spacing="tight" className="!pt-0">
        {item.liveUrl && (
          <Reveal className="v2-card v2-card--panel flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center lg:p-10 min-[2200px]:p-14">
            <div>
              <h2 className="v2-h3">{CASE_STUDY.liveTitle}</h2>
              <p className="v2-small mt-2">{CASE_STUDY.liveText}</p>
            </div>
            <LimeCta href={item.liveUrl} label={CASE_STUDY.liveCta} />
          </Reveal>
        )}

        <div className="mt-[var(--v2-stack)] grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 min-[2200px]:gap-24">
          <Reveal>
            <h2 id="case-study-challenge" className="v2-h3">
              {CASE_STUDY.challenge}
            </h2>
            <p className="v2-lead mt-4 max-w-[38rem] min-[2200px]:max-w-[48rem]">{item.challenge}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="v2-h3">{CASE_STUDY.solution}</h2>
            <p className="v2-lead mt-4 max-w-[38rem] min-[2200px]:max-w-[48rem]">{item.solution}</p>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="case-study-results" spacing="tight">
        <SectionHeading id="case-study-results" title={CASE_STUDY.results} titleClassName="v2-h2" />
        <div className="mt-10 sm:mt-12">
          <CardSlider label={CASE_STUDY.results} colsMd={3} colsLg={3} gap={20}>
            {item.results.map((result) => (
              <article key={result} className="v2-card flex h-full flex-col justify-between gap-10 p-6 sm:p-7 min-[2200px]:p-10">
                <span aria-hidden="true" className="block h-1.5 w-10 rounded-full bg-[var(--hv2-lime)]" />
                <p className="text-[20px] font-medium leading-snug tracking-[-0.03em] sm:text-[22px] min-[2200px]:text-[30px]">{result}</p>
              </article>
            ))}
          </CardSlider>
        </div>

        <Reveal className="mt-12">
          <ul className="v2-chips" aria-label={CASE_STUDY.tagsLabel}>
            {item.tags.map((tag) => (
              <li key={tag} className="v2-chip min-[2200px]:min-h-[48px] min-[2200px]:px-5 min-[2200px]:text-[16px]">
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-12 border-t border-[var(--hv2-line)] pt-8">
          <Link href={categoryHref} className="hv2-link text-[15px] min-[2200px]:text-[18px]">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" className="!transform-none" />
            {CASE_STUDY.backPrefix} {category.label}
          </Link>
        </Reveal>
      </Section>

      <WorkCta id="case-study-cta-title" />
    </>
  );
}
