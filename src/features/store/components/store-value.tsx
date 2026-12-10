import { CheckCircle2, Clock, Globe2, ShieldCheck } from "lucide-react";
import { CardSlider } from "@/components/v2/card-slider";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { REAL_CLIENTS, STORE_VALUE } from "../data";

const card = "flex h-full min-h-[300px] flex-col justify-between gap-8 rounded-[var(--v2-radius-md)] p-7 sm:p-9 min-[2200px]:min-h-[380px] min-[2200px]:p-12";
const meta = "hv2-mono text-[10px] min-[2200px]:text-[12px]";
const title = "text-[clamp(28px,2.6vw,56px)] leading-[1.02] tracking-[-0.04em]";

/** Why the store: four value cards and the live client codebases. Server component. */
export function StoreValue() {
  const c = STORE_VALUE.cards;
  return (
    <Section id="why-us" labelledBy="store-value-title">
      <SectionHeading id="store-value-title" title={STORE_VALUE.title} titleClassName="max-w-[22ch]" />

      <div className="mt-[var(--v2-stack)]">
        <CardSlider label="Why buy from this store" colsMd={2} colsLg={2} gap={20}>
          <div className={`${card} v2-card--dark`}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className={`${meta} text-white/50`}>{c.tech.label}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-lime)]/15 px-3 py-1 text-[12px] text-[var(--hv2-lime)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--hv2-lime)]" aria-hidden="true" />
                  {c.tech.badge}
                </span>
              </div>
              <h3 className={`${title} mt-6 max-w-[16ch] text-white`}>{c.tech.title}</h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 min-[2200px]:text-[18px]">{c.tech.text}</p>
            </div>
            <ul className="flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {c.tech.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/85">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${card} v2-card`}>
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className={`${meta} text-[var(--hv2-ink-soft)]`}>{c.license.label}</p>
                <ShieldCheck size={20} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
              </div>
              <h3 className={`${title} mt-6`}>{c.license.title}</h3>
              <p className="v2-body mt-4 max-w-xl">{c.license.text}</p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--hv2-line)] pt-5 text-[14px] text-[var(--hv2-ink-2)]">
              {c.license.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${card} v2-card`}>
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className={`${meta} text-[var(--hv2-ink-soft)]`}>{c.setup.label}</p>
                <Clock size={19} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
              </div>
              <h3 className={`${title} mt-6`}>{c.setup.title}</h3>
              <p className="v2-body mt-4 max-w-xl">{c.setup.text}</p>
            </div>
            <p className="flex flex-wrap items-center gap-2 border-t border-[var(--hv2-line)] pt-5 text-[13px] text-[var(--hv2-ink-soft)]">
              <span>{c.setup.noteLabel}</span>
              <span className="font-medium text-[var(--hv2-green-ink)]">{c.setup.note}</span>
            </p>
          </div>

          <div className={`${card} bg-[var(--hv2-green)] text-white`}>
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className={`${meta} text-white/60`}>{c.record.label}</p>
                <Globe2 size={19} className="text-[var(--hv2-lime)]" aria-hidden="true" />
              </div>
              <h3 className={`${title} mt-6 text-white`}>{c.record.title}</h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 min-[2200px]:text-[18px]">{c.record.text}</p>
            </div>
            <ul className="flex flex-wrap justify-between gap-2 border-t border-white/15 pt-5 text-[13px] text-white/85">
              {c.record.stats.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </CardSlider>
      </div>

      <div className="mt-[var(--v2-stack)] border-t border-[var(--hv2-line)] pt-10">
        <Reveal className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <h3 className="text-[17px] tracking-[-0.02em] text-[var(--hv2-ink)] min-[2200px]:text-[21px]">{STORE_VALUE.clientsTitle}</h3>
          <p className="flex items-center gap-2 text-[13px] text-[var(--hv2-green-ink)]">
            <span className="h-2 w-2 rounded-full bg-[var(--hv2-green-ink)] motion-safe:animate-pulse" aria-hidden="true" />
            {STORE_VALUE.clientsStatus}
          </p>
        </Reveal>
        <CardSlider label="Live client codebases" colsMd={3} colsLg={5} gap={14}>
          {REAL_CLIENTS.map((client) => (
            <div key={client.name} className="v2-card h-full p-5 min-[2200px]:p-7">
              <p className="text-[16px] font-medium tracking-[-0.02em] text-[var(--hv2-ink)] min-[2200px]:text-[19px]">{client.name}</p>
              <p className="mt-1 text-[13px] text-[var(--hv2-ink-soft)]">{client.location}</p>
              <p className="mt-4 inline-block rounded-full bg-[var(--hv2-panel)] px-2.5 py-1 text-[12px] text-[var(--hv2-ink-2)]">{client.tag}</p>
            </div>
          ))}
        </CardSlider>
      </div>
    </Section>
  );
}
