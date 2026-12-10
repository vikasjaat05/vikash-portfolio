import Link from "next/link";
import { ArrowUpRight, Check, LockKeyhole } from "lucide-react";
import clsx from "clsx";
import type { AgencyPlan } from "@/data/agencyPlans";
import { PLANS } from "../data";

/** One studio plan. The action links to the contact form with the exact ?plan= value. */
export function PlanCard({ plan }: { plan: AgencyPlan }) {
  const featured = plan.slug === "pro";

  return (
    <article
      className={clsx(
        "v2-card flex h-full flex-col p-6 sm:p-7 min-[2200px]:p-10",
        featured && "v2-card--dark",
        plan.slug === "custom" && "v2-card--panel",
      )}
    >
      <span
        className={clsx(
          "hv2-mono self-end rounded-full px-2.5 py-1 text-[10px] uppercase min-[2200px]:text-[12px]",
          featured ? "bg-[var(--hv2-lime)] text-[var(--hv2-ink)]" : "bg-white text-[var(--hv2-ink-soft)]",
        )}
      >
        {PLANS.audience(plan.slug)}
      </span>

      <p className={clsx("mt-8 text-[13px] min-[2200px]:text-[16px]", featured ? "text-white/60" : "text-[var(--hv2-ink-soft)]")}>
        {plan.subtitle}
      </p>
      <h3 className="mt-2 text-[clamp(34px,2.6vw,60px)] font-medium leading-none tracking-[-0.05em]">
        {plan.name}
        <span className={featured ? "text-[var(--hv2-lime)]" : "text-[var(--hv2-green)]"}>.</span>
      </h3>
      <p
        className={clsx(
          "mt-4 text-[15px] leading-relaxed min-[2200px]:text-[18px]",
          featured ? "text-white/70" : "text-[var(--hv2-ink-2)]",
        )}
      >
        {plan.description}
      </p>

      <p
        className={clsx(
          "mt-6 inline-flex w-fit items-center gap-2 rounded-[10px] px-3 py-2 text-[12px] font-medium min-[2200px]:text-[14px]",
          featured ? "bg-white/10 text-white" : "bg-white text-[var(--hv2-ink)]",
        )}
      >
        <LockKeyhole size={14} strokeWidth={1.8} aria-hidden="true" />
        {PLANS.quote}
      </p>

      <div className={clsx("mt-7 border-t pt-5", featured ? "border-white/15" : "border-[var(--hv2-line)]")}>
        <p className={clsx("hv2-mono text-[var(--v2-fs-mono)] uppercase", featured ? "text-white/50" : "text-[var(--hv2-ink-soft)]")}>
          {PLANS.focus}
        </p>
        <ul className="mt-4 space-y-3">
          {plan.focus.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug min-[2200px]:text-[17px]">
              <Check
                size={16}
                aria-hidden="true"
                className={clsx("mt-0.5 shrink-0", featured ? "text-[var(--hv2-lime)]" : "text-[var(--hv2-green)]")}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-8">
        <Link
          href={PLANS.href(plan.slug)}
          className={clsx(
            "flex h-12 w-full items-center justify-between gap-3 rounded-full pl-5 pr-1.5 text-[14px] font-medium transition-colors duration-300 min-[2200px]:h-14 min-[2200px]:text-[16px]",
            featured
              ? "bg-[var(--hv2-lime)] text-[var(--hv2-ink)] hover:bg-white"
              : "bg-[var(--hv2-dark)] text-white hover:bg-[var(--hv2-green)]",
          )}
        >
          {PLANS.discuss(plan.name)}
          <span
            aria-hidden="true"
            className={clsx(
              "flex h-9 w-9 items-center justify-center rounded-full min-[2200px]:h-11 min-[2200px]:w-11",
              featured ? "bg-[var(--hv2-ink)] text-[var(--hv2-lime)]" : "bg-white/10",
            )}
          >
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </article>
  );
}
