import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { cldUrl, plainDashes, projectDomain } from "../lib/project-utils";
import { ProjectBadges } from "./project-badges";

export interface ProjectCardLabels {
  caseStudy: string;
  live: string;
  wip: string;
  passwordPrefix: string;
}

interface ProjectCardProps {
  item: PortfolioItem;
  /** Case study URL (from ROUTES.caseStudy). */
  href: string;
  labels: ProjectCardLabels;
  /** Gallery style: domain bar above the image and the first result as a highlight. */
  variant?: "gallery" | "category";
  /** next/image sizes for the screenshot. */
  sizes: string;
}

/**
 * One project: screenshot, client, title, description, tags, case study link and live link.
 * Server-safe (no hooks), so it renders inside both the client gallery and server grids.
 */
export function ProjectCard({ item, href, labels, variant = "category", sizes }: ProjectCardProps) {
  const title = plainDashes(item.title);
  const gallery = variant === "gallery";
  const badges = { item, wipLabel: labels.wip, passwordPrefix: labels.passwordPrefix };

  return (
    <article className="wk-card v2-card flex h-full flex-col p-2 sm:p-2.5 min-[2200px]:p-3.5">
      {gallery && (
        <div className="flex min-h-[40px] items-center justify-between gap-3 px-2.5 pb-2 pt-0.5">
          <span className="hv2-mono flex min-w-0 items-center gap-2 text-[11px] !normal-case !tracking-normal text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hv2-green-ink)]" />
            <span className="truncate">{projectDomain(item)}</span>
          </span>
          <ProjectBadges {...badges} className="shrink-0 justify-end" />
        </div>
      )}

      <Link
        href={href}
        tabIndex={-1}
        className="wk-card__media relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-[var(--hv2-dark)] min-[2200px]:rounded-[18px]"
      >
        {item.imageUrl ? (
          <Image src={cldUrl(item.imageUrl)} alt={title} fill sizes={sizes} className="object-cover object-top" />
        ) : (
          <span
            className="absolute inset-0 flex items-center justify-center p-8 text-center text-[24px] font-medium tracking-[-0.03em] text-white min-[2200px]:text-[32px]"
            style={{ background: `linear-gradient(150deg, ${item.color}, #2a2e28)` }}
          >
            {title}
          </span>
        )}
        {!gallery && <ProjectBadges {...badges} size="md" className="absolute left-3 top-3 right-3" />}
      </Link>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-5 sm:px-4 sm:pb-4 sm:pt-6 min-[2200px]:px-5 min-[2200px]:pt-8">
        <p className="v2-small">{item.client}</p>
        <h3 className="mt-1.5 text-[22px] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[26px] min-[2200px]:text-[34px]">
          <Link href={href} className="transition-colors duration-300 hover:text-[var(--hv2-green-ink)]">
            {title}
          </Link>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]">{item.description}</p>

        {gallery && item.results[0] && (
          <p className="v2-note mt-5 flex items-start gap-2 self-start !py-2 !text-[13px] min-[2200px]:!text-[15px]">
            <CheckCircle2 size={15} aria-hidden="true" className="mt-[2px] shrink-0 text-[var(--hv2-green-ink)]" />
            <span>{item.results[0]}</span>
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-[var(--hv2-panel)] px-3 py-1 text-[12px] text-[var(--hv2-ink-2)] min-[2200px]:px-4 min-[2200px]:py-1.5 min-[2200px]:text-[14px]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hv2-line)] pt-5">
          <Link href={href} className="hv2-link text-[14px] min-[2200px]:text-[17px]" aria-label={`${labels.caseStudy}: ${title}`}>
            {labels.caseStudy}
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-btn-dark min-[2200px]:h-[52px] min-[2200px]:px-6 min-[2200px]:text-[16px]"
              aria-label={`${labels.live}: ${title} (opens in a new tab)`}
            >
              {labels.live}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          </div>
        </div>
      </div>
    </article>
  );
}
