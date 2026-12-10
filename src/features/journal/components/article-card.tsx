import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { ROUTES } from "@/lib/constants/routes";
import { articleTone, type Article } from "../data";

/** Journal index card (was ArticleRow): tone panel with category, then title, excerpt, read time. */
export function ArticleCard({ article }: { article: Article }) {
  const tone = articleTone(article.color);
  return (
    <Link href={ROUTES.journalPost(article.slug)} className="group v2-card flex h-full flex-col overflow-hidden !rounded-[var(--v2-radius-md)]">
      <div
        className={clsx(
          "relative flex aspect-[16/8] flex-col justify-between overflow-hidden p-5 sm:p-6",
          tone === "green" ? "bg-[var(--hv2-green)]" : "bg-[var(--hv2-dark)]",
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full opacity-30 blur-[60px] transition-transform duration-700 group-hover:scale-125 motion-reduce:transition-none"
          style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
        />
        <span className="hv2-mono relative text-[11px] text-[var(--hv2-lime)] min-[2200px]:text-[13px]">{article.category}</span>
        <span className="relative flex items-end justify-between gap-3">
          <span className="text-[13px] text-white/60 min-[2200px]:text-[15px]">{article.readTime}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)] transition-transform duration-500 group-hover:rotate-45 motion-reduce:transition-none">
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="flex grow flex-col p-6 sm:p-7 min-[2200px]:p-9">
        <h3 className="v2-h3 transition-colors group-hover:text-[var(--hv2-green-ink)]">{article.title}</h3>
        <p className="v2-small mt-3 min-[2200px]:text-[17px]">{article.excerpt}</p>
      </div>
    </Link>
  );
}
