import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Small breadcrumb trail (Home first), the same trail the old PageHeader showed. Sits in the
 * hero under the lead, never above the heading (no eyebrow, rule 1). Candidate for the shared
 * v2 system: /resume and /journal use it too.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[15px]">
        <li>
          <Link href={ROUTES.home} className="transition-colors hover:text-[var(--hv2-ink)]">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex min-w-0 items-center gap-1.5">
            <ChevronRight size={12} aria-hidden="true" className="shrink-0" />
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-[var(--hv2-ink)]">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="min-w-0 text-[var(--hv2-ink-2)]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
