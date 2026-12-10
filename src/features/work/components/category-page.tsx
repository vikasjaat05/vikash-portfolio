import "../work.css";
import type { WorkCategory } from "@/data/portfolio";
import { ROUTES } from "@/lib/constants/routes";
import { CardSlider } from "@/components/v2/card-slider";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { BREADCRUMB, CATEGORY_CARD } from "../data";
import { ProjectCard } from "./project-card";
import { WorkBreadcrumb } from "./work-breadcrumb";
import { WorkCta } from "./work-cta";

const CARD_SIZES = "(min-width: 3200px) 720px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 86vw";

/** /work/[slug]: category hero, the category's projects (swipe slider on phones), closing CTA. */
export function CategoryPage({ category }: { category: WorkCategory }) {
  const cards = category.items.map((item) => (
    <ProjectCard
      key={item.slug}
      item={item}
      href={ROUTES.caseStudy(category.slug, item.slug)}
      labels={CATEGORY_CARD}
      sizes={CARD_SIZES}
    />
  ));

  return (
    <>
      <PageHero id="work-category-title" title={`${category.label} work.`} lead={category.description}>
        <div className="flex flex-col items-start gap-5">
          <p className="rounded-full bg-[var(--hv2-panel)] px-3.5 py-1.5 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]">
            {category.tagline}
          </p>
          <WorkBreadcrumb items={[{ label: BREADCRUMB.work, href: ROUTES.work }, { label: category.label }]} />
        </div>
      </PageHero>

      <Section label={`${category.label} projects`} spacing="tight" className="!pt-0">
        {cards.length >= 3 ? (
          <CardSlider label={`${category.label} projects`} colsMd={2} colsLg={3} gap={24}>
            {cards}
          </CardSlider>
        ) : (
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 min-[2200px]:gap-8">
            {cards.map((card, i) => (
              <Reveal as="li" key={card.key} delay={i * 0.06} className="h-full">
                {card}
              </Reveal>
            ))}
          </ul>
        )}
      </Section>

      <div className="pt-[calc(var(--v2-section-y)*0.6)]">
        <WorkCta id="work-category-cta-title" />
      </div>
    </>
  );
}
