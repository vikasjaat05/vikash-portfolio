"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { WORK_CATEGORIES } from "@/data/portfolio";
import { ROUTES } from "@/lib/constants/routes";
import { Reveal } from "@/components/v2/reveal";
import { SectionHeading } from "@/components/v2/section-heading";
import { GALLERY, GALLERY_FILTERS, type GalleryFilterId } from "../data";
import { matchesFilter, matchesQuery, type GalleryProject } from "../lib/project-utils";
import { ProjectCard, type ProjectCardLabels } from "./project-card";

const ALL_PROJECTS: GalleryProject[] = WORK_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({ ...item, categorySlug: cat.slug })),
);

const CARD_LABELS: ProjectCardLabels = {
  caseStudy: GALLERY.caseStudy,
  live: GALLERY.live,
  wip: GALLERY.wip,
  passwordPrefix: GALLERY.passwordPrefix,
};

const CARD_SIZES = "(min-width: 3200px) 720px, (min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw";

/**
 * Searchable, filterable gallery of every project (same tabs, counts and search as before).
 * Kept as a grid on phones too: it is a search result list, where a stacked list reads better
 * than a 15-card swipe row.
 */
export function ProjectGallery() {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        GALLERY_FILTERS.map((f) => [f.id, ALL_PROJECTS.filter((p) => matchesFilter(p, f.id)).length]),
      ) as Record<GalleryFilterId, number>,
    [],
  );

  const projects = useMemo(
    () => ALL_PROJECTS.filter((p) => matchesFilter(p, filter) && matchesQuery(p, query)),
    [filter, query],
  );

  const search = (
    <div className="relative w-full max-w-[420px] min-[2200px]:max-w-[540px]">
      <label htmlFor="work-search" className="sr-only">
        {GALLERY.searchLabel}
      </label>
      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)]"
      />
      <input
        id="work-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={GALLERY.searchPlaceholder}
        className="v2-input !rounded-full !pl-11 !pr-20"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="absolute right-2 top-1/2 min-h-[36px] -translate-y-1/2 rounded-full px-3 text-[13px] text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]"
        >
          {GALLERY.clear}
        </button>
      )}
    </div>
  );

  return (
    <>
      <SectionHeading id="work-gallery-title" title={GALLERY.title} action={search} />

      <Reveal className="mt-10 border-b border-[var(--hv2-line)] pb-6 sm:mt-12">
        <div role="group" aria-label={GALLERY.filtersLabel} className="v2-chips">
          {GALLERY_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className="v2-chip gap-2 min-[2200px]:min-h-[50px] min-[2200px]:px-5 min-[2200px]:text-[16px]"
              >
                {tab.label}
                <span
                  className={`hv2-mono rounded-full px-2 py-0.5 text-[11px] ${active ? "bg-white/20 text-white" : "bg-[var(--hv2-panel)] text-[var(--hv2-ink-soft)]"}`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-10 sm:mt-12">
        {projects.length === 0 ? (
          <div className="v2-card v2-card--panel v2-enter px-6 py-16 text-center sm:py-20">
            <p className="v2-lead">{GALLERY.empty}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="v2-btn-dark mt-6"
            >
              {GALLERY.reset}
            </button>
          </div>
        ) : (
          <ul
            key={filter}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3 min-[2200px]:gap-8"
            aria-labelledby="work-gallery-title"
          >
            {projects.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={(i % 3) * 0.06} className="h-full">
                <ProjectCard
                  item={item}
                  href={ROUTES.caseStudy(item.categorySlug, item.slug)}
                  labels={CARD_LABELS}
                  variant="gallery"
                  sizes={CARD_SIZES}
                />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
