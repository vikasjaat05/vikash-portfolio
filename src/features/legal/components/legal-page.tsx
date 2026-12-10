import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { ROUTES } from "@/lib/constants/routes";
import type { LegalDocument } from "../data";
import { LegalBody } from "./legal-body";

/**
 * Shared layout of /privacy and /terms: v2 hero, then the text in a comfortable reading
 * measure with a sticky table of contents beside it from 1024px. Server component.
 */
export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHero id={doc.id} title={doc.title} lead={doc.description}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[15px]">
          <Link href={ROUTES.home} className="transition-colors hover:text-[var(--hv2-ink)]">
            Home
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="text-[var(--hv2-ink-2)]">
            {doc.breadcrumb}
          </span>
        </nav>
      </PageHero>

      <Section label={doc.breadcrumb} className="!pt-0">
        <div className="grid grid-cols-1 gap-12 border-t border-[var(--hv2-line)] pt-12 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:gap-16 min-[2200px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)] min-[2200px]:gap-24">
          <nav aria-label={`${doc.breadcrumb} sections`} className="hidden lg:sticky lg:top-[120px] lg:block lg:self-start">
            <ol className="space-y-1 border-l border-[var(--hv2-line)]">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[14px] text-[var(--hv2-ink-soft)] transition-colors hover:border-[var(--hv2-ink)] hover:text-[var(--hv2-ink)] min-[2200px]:text-[16px]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="v2-prose max-w-[68ch] min-[2200px]:text-[19px]">
            {doc.sections.map((s, i) => (
              <Reveal key={s.id} as="section" delay={i === 0 ? 0 : 0.04} className="scroll-mt-28 [&+&]:!mt-12 [&>p]:!mt-3 min-[2200px]:[&+&]:!mt-16">
                <h2 id={s.id} className="!mt-0">
                  {s.title}
                </h2>
                <LegalBody text={s.body} />
              </Reveal>
            ))}
          </article>
        </div>
      </Section>
    </>
  );
}
