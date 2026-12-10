import { Fragment } from "react";
import { CheckCircle2, Crown, Zap } from "lucide-react";
import { LimeCta } from "@/components/v2/lime-cta";
import { BESPOKE } from "../data";

/** Full-width dark card at the end of the catalogue grid: custom 1-of-1 builds via WhatsApp. */
export function BespokeCard() {
  return (
    <article className="v2-card--dark relative col-span-full overflow-hidden rounded-[var(--v2-radius-lg)] p-7 sm:p-10 lg:p-12 min-[2200px]:p-16">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-[90px]"
        style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
      />
      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <h3 className="text-balance text-[clamp(28px,2.6vw,56px)] leading-[1.04] tracking-[-0.04em] text-white">{BESPOKE.title.split("1-of-1").map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="whitespace-nowrap">1-of-1</span>}
                {part}
              </Fragment>
            ))}
          </h3>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65 min-[2200px]:text-[18px]">{BESPOKE.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] text-white">
              <Crown size={13} className="text-[var(--hv2-lime)]" aria-hidden="true" />
              {BESPOKE.badge}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-lime)]/15 px-3 py-1 text-[12px] text-[var(--hv2-lime)]">
              <Zap size={13} aria-hidden="true" />
              {BESPOKE.turnaround}
            </li>
          </ul>
          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BESPOKE.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2.5 text-[14px] text-white/85 min-[2200px]:text-[17px]">
                <CheckCircle2 size={16} className="shrink-0 text-[var(--hv2-lime)]" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[var(--v2-radius-md)] bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-8">
          <p className="hv2-mono text-[10px] text-white/45 min-[2200px]:text-[12px]">{BESPOKE.boxLabel}</p>
          <p className="mt-2 text-[22px] tracking-[-0.03em] text-white min-[2200px]:text-[28px]">{BESPOKE.boxTitle}</p>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-[var(--hv2-lime)]">
            <span className="h-2 w-2 rounded-full bg-[var(--hv2-lime)] motion-safe:animate-pulse" aria-hidden="true" />
            {BESPOKE.boxStatus}
          </p>
          <div className="mt-6">
            <LimeCta href={BESPOKE.href} label={BESPOKE.cta} />
          </div>
        </div>
      </div>
    </article>
  );
}
