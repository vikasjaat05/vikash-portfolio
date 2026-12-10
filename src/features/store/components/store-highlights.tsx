import Image from "next/image";
import { Award } from "lucide-react";
import { CardSlider } from "@/components/v2/card-slider";
import { Section } from "@/components/v2/section";
import { cld } from "@/lib/constants/media";
import { HERO_HIGHLIGHTS, MARQUEE_ITEMS } from "../data";

const card = "flex h-full min-h-[200px] flex-col justify-between gap-6 rounded-[var(--v2-radius-md)] p-5 min-[2200px]:min-h-[260px] min-[2200px]:p-7";
const meta = "hv2-mono text-[10px] min-[2200px]:text-[12px]";

/** Feature ribbon + the five preview cards that sat under the old hero. Server component. */
export function StoreHighlights() {
  const h = HERO_HIGHLIGHTS;
  return (
    <>
      <div className="store-marquee border-y border-[var(--hv2-line)] py-4">
        <ul className="store-marquee__track" aria-label="Store features">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <li
              key={`${text}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="hv2-mono flex shrink-0 items-center gap-3 pr-8 text-[12px] text-[var(--hv2-ink-2)] min-[2200px]:text-[14px]"
            >
              <span className="text-[var(--hv2-green-ink)]" aria-hidden="true">
                ✦
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <Section label="Store highlights" spacing="tight">
        <CardSlider label="Store highlights" colsMd={3} colsLg={5} gap={16}>
          <div className={`${card} v2-card`}>
            <ul className="flex flex-wrap gap-1.5">
              {h.tech.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-[var(--hv2-panel)] px-2.5 py-1 text-[12px] text-[var(--hv2-ink-2)]">
                  {tag}
                </li>
              ))}
            </ul>
            <p className="flex items-center justify-between border-t border-[var(--hv2-line)] pt-3">
              <span className={`${meta} text-[var(--hv2-ink-soft)]`}>{h.tech.metricLabel}</span>
              <span className="text-[15px] font-medium text-[var(--hv2-green-ink)]">{h.tech.metricValue}</span>
            </p>
          </div>

          <div className={`${card} relative justify-end overflow-hidden bg-[var(--hv2-dark)] p-3`}>
            <Image
              src={cld(h.storefront.image, 900)}
              alt={h.storefront.alt}
              fill
              sizes="(min-width: 3200px) 420px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, 84vw"
              className="object-cover object-top"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
            <dl className="relative grid grid-cols-2 gap-2 rounded-[14px] bg-black/70 p-3 text-white backdrop-blur-md">
              {h.storefront.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[11px] text-white/60">{s.label}</dt>
                  <dd className="text-[14px] font-medium text-[var(--hv2-lime)]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`${card} v2-card--dark`}>
            <p className={`${meta} flex items-center gap-2 text-[var(--hv2-lime)]`}>
              <span className="h-2 w-2 rounded-full bg-[var(--hv2-lime)]" aria-hidden="true" />
              {h.cms.label}
            </p>
            <h3 className="text-[19px] leading-snug tracking-[-0.02em] min-[2200px]:text-[24px]">{h.cms.title}</h3>
            <p className={`${meta} text-white/45`}>{h.cms.note}</p>
          </div>

          <div className={`${card} v2-card`}>
            <div>
              <p className={`${meta} text-[var(--hv2-green-ink)]`}>{h.certificate.label}</p>
              <h3 className="mt-2 text-[19px] leading-snug tracking-[-0.02em] min-[2200px]:text-[24px]">{h.certificate.title}</h3>
              <p className="v2-small mt-1">{h.certificate.text}</p>
            </div>
            <p className="flex items-center gap-2 border-t border-[var(--hv2-line)] pt-3 text-[13px] text-[var(--hv2-green-ink)]">
              <Award size={15} aria-hidden="true" />
              {h.certificate.note}
            </p>
          </div>

          <div className={`${card} bg-[var(--hv2-lime)] text-[var(--hv2-ink)]`}>
            <div>
              <p className={`${meta} text-[var(--hv2-ink)]/70`}>{h.delivery.label}</p>
              <h3 className="mt-2 text-[19px] leading-snug tracking-[-0.02em] min-[2200px]:text-[24px]">{h.delivery.title}</h3>
            </div>
            <ul className="space-y-1.5">
              {h.delivery.items.map((item) => (
                <li key={item} className="flex items-center gap-2 rounded-[10px] bg-white/45 px-2.5 py-1.5 text-[13px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--hv2-green-ink)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </CardSlider>
      </Section>
    </>
  );
}
