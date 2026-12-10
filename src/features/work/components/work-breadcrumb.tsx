import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";
import { BREADCRUMB } from "../data";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb trail (Home > Work > ...). The last crumb is the current page. */
export function WorkBreadcrumb({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: BREADCRUMB.home, href: ROUTES.home }, ...items];
  return (
    <nav aria-label={BREADCRUMB.label}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[16px]">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={13} aria-hidden="true" className="text-[var(--hv2-ink-faint)]" />}
              {crumb.href && !last ? (
                <Link href={crumb.href} className="transition-colors hover:text-[var(--hv2-ink)]">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className="text-[var(--hv2-ink-2)]">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
