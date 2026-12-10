import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, KeyRound, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";
import type { PortfolioItem } from "@/data/portfolio";
import { MEMBER } from "../data";
import { cldImage, plainDashes } from "../utils";

interface ProjectCardProps {
  item: PortfolioItem;
  categorySlug: string;
}

/** Project tile for the member page (was PortfolioGrid's card): image, badges, text, tags, links. */
export function ProjectCard({ item, categorySlug }: ProjectCardProps) {
  const title = plainDashes(item.title);
  return (
    <article className="group v2-card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--hv2-dark)]">
        {item.imageUrl ? (
          <Image
            src={cldImage(item.imageUrl, 1200)}
            alt={title}
            fill
            sizes="(min-width: 2200px) 700px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 85vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-8 text-white">
            <span className="text-[24px] tracking-[-0.03em]">{title}</span>
          </div>
        )}
        {(item.isWip || item.password) && (
          <div className="pointer-events-none absolute left-3 right-3 top-3 flex flex-wrap items-center gap-2">
            {item.isWip && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-lime)] px-3 py-1 text-[12px] font-medium text-[var(--hv2-ink)]">
                <Sparkles size={13} aria-hidden="true" />
                {MEMBER.project.wip}
              </span>
            )}
            {item.password && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1 text-[12px] font-medium text-white">
                <KeyRound size={13} aria-hidden="true" className="text-[var(--hv2-lime)]" />
                {MEMBER.project.password} {item.password}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex grow flex-col p-6 sm:p-7 min-[2200px]:p-9">
        <p className="v2-small">{item.client}</p>
        <h3 className="v2-h3 mt-2">{title}</h3>
        <p className="v2-small mt-3 min-[2200px]:text-[17px]">{plainDashes(item.description)}</p>
        <ul className="mb-6 mt-5 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-[var(--hv2-panel)] px-3 py-1 text-[12px] text-[var(--hv2-ink-2)] min-[2200px]:text-[14px]"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hv2-line)] pt-5">
          <Link href={ROUTES.caseStudy(categorySlug, item.slug)} className="hv2-link text-[14px]">
            {MEMBER.project.caseStudy}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="v2-btn-dark !h-10 !text-[13px]">
              {MEMBER.project.live}
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
