import { KeyRound, Sparkles } from "lucide-react";
import clsx from "clsx";
import type { PortfolioItem } from "@/data/portfolio";

interface ProjectBadgesProps {
  item: Pick<PortfolioItem, "isWip" | "password">;
  wipLabel: string;
  passwordPrefix: string;
  /** sm: inline in a card header. md: over an image. */
  size?: "sm" | "md";
  className?: string;
}

/** "In development" and storefront password badges of a project (renders nothing when neither applies). */
export function ProjectBadges({ item, wipLabel, passwordPrefix, size = "sm", className }: ProjectBadgesProps) {
  if (!item.isWip && !item.password) return null;
  const base = clsx(
    "inline-flex items-center gap-1.5 rounded-full font-medium",
    size === "sm" ? "px-2.5 py-1 text-[11px] min-[2200px]:text-[13px]" : "px-3.5 py-2 text-[12px] sm:text-[13px] min-[2200px]:text-[15px]",
  );
  const icon = size === "sm" ? 12 : 14;

  return (
    <div className={clsx("flex flex-wrap items-center gap-1.5", className)}>
      {item.isWip && (
        <span className={clsx(base, "bg-[var(--hv2-lime)] text-[var(--hv2-ink)]")}>
          <Sparkles size={icon} aria-hidden="true" />
          {wipLabel}
        </span>
      )}
      {item.password && (
        <span className={clsx(base, "bg-[var(--hv2-dark)] text-white")}>
          <KeyRound size={icon} aria-hidden="true" className="text-[var(--hv2-lime)]" />
          {passwordPrefix} {item.password}
        </span>
      )}
    </div>
  );
}
