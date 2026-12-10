import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/v2/container";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Breadcrumbs } from "@/features/about/components/breadcrumbs";
import { TalkCta } from "@/features/about/components/talk-cta";
import { articleTone, formatArticleDate, JOURNAL_POST, type Article } from "../data";

/**
 * /journal/[slug] (v2): hero with category and date, the colour panel of the old post, then the
 * full article in a comfortable reading measure (about 65 characters, 1.75 line height).
 */
export function ArticlePage({ article }: { article: Article }) {
  const tone = articleTone(article.color);
  const date = formatArticleDate(article.date);

  return (
    <>
      <PageHero
        id="article-title"
        title={article.title}
        lead={article.excerpt}
        media={
          <div
            aria-hidden="true"
            className={clsx(
              "relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]",
              tone === "green" ? "bg-[var(--hv2-green)]" : "bg-[var(--hv2-dark)]",
            )}
          >
            <span
              className="absolute -right-[10%] -top-[40%] h-[120%] w-[55%] rounded-full opacity-30 blur-[90px]"
              style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
            />
            <span
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "linear-gradient(90deg, transparent 20%, #000 100%)",
                WebkitMaskImage: "linear-gradient(90deg, transparent 20%, #000 100%)",
              }}
            />
          </div>
        }
      >
        <div className="space-y-4">
          <p className="hv2-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">
            <span className="text-[var(--hv2-green-ink)]">{article.category}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={article.date}>{date}</time>
          </p>
          <Breadcrumbs items={[JOURNAL_POST.breadcrumbParent, { label: article.title }]} />
        </div>
      </PageHero>

      <section aria-label={article.title} className="pb-[var(--v2-section-y)] pt-[calc(var(--v2-section-y)*0.5)]">
        <Container size="narrow">
          <article className="v2-prose mx-auto max-w-[36em] text-[17px] sm:text-[19px] min-[2200px]:text-[22px]">
            {article.content.map((paragraph) => (
              <Reveal as="p" key={paragraph}>
                {paragraph}
              </Reveal>
            ))}
          </article>
          <Reveal className="mx-auto mt-14 max-w-[36em] border-t border-[var(--hv2-line)] pt-7 text-[17px] sm:text-[19px] min-[2200px]:text-[22px]">
            <Link href={JOURNAL_POST.back.href} className="hv2-link">
              <ArrowLeft size={16} aria-hidden="true" />
              {JOURNAL_POST.back.label}
            </Link>
          </Reveal>
        </Container>
      </section>

      <TalkCta id="article-cta-title" />
    </>
  );
}
