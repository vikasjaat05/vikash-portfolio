import { CardSlider } from "@/components/v2/card-slider";
import { PageHero } from "@/components/v2/page-hero";
import { Section } from "@/components/v2/section";
import { Breadcrumbs } from "@/features/about/components/breadcrumbs";
import { ARTICLES, JOURNAL_HERO } from "../data";
import { ArticleCard } from "./article-card";

/** /journal (v2): hero and the article cards (swipe slider on phones, design rule 5). */
export function JournalPage() {
  return (
    <>
      <PageHero id="journal-title" title={JOURNAL_HERO.title} lead={JOURNAL_HERO.lead}>
        <Breadcrumbs items={[{ label: JOURNAL_HERO.breadcrumb }]} />
      </PageHero>

      <Section label="Articles" className="!pt-0">
        <CardSlider label="Articles" colsMd={2} colsLg={2} gap={20}>
          {ARTICLES.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </CardSlider>
      </Section>
    </>
  );
}
