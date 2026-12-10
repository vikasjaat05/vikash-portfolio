"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Clock, ShieldCheck, Sparkles } from "lucide-react";
import clsx from "clsx";
import type { Service } from "@/data/services";
import { ServiceCategoryIcon, TechIcon } from "@/components/TechIcons";
import { LimeCta } from "@/components/v2/lime-cta";
import { TextLink } from "@/components/v2/text-link";
import { SERVICE_ROW_COPY as COPY, getInquiryHref, getServiceIcon, getServiceLink, getServicePreview } from "../data";

const TAG = "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] leading-none min-[2200px]:text-[15px]";

/**
 * One service: title, description, key deliverables and stack, with a "Scope" drawer that
 * opens the full deliverables, turnaround, guarantee and a featured case study. On desktop a
 * small project preview fades in on hover (CSS only).
 */
export function ServiceRow({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const preview = getServicePreview(service);
  const href = getServiceLink(service);
  const tech = service.techTags ?? [];

  return (
    <article className="group relative border-t border-[var(--hv2-line)] last:border-b" data-open={open}>
      <div className="grid grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_auto] lg:items-start lg:gap-10">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_1px_0_rgba(18,20,18,0.06)] min-[2200px]:h-16 min-[2200px]:w-16">
            <ServiceCategoryIcon type={getServiceIcon(service)} className="h-6 w-6 min-[2200px]:h-8 min-[2200px]:w-8" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[clamp(26px,2.4vw,56px)] font-medium leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
              <Link href={href} className="transition-colors duration-300 hover:text-[var(--hv2-green)]">
                {service.title}
              </Link>
            </h3>
            {service.subtitle && (
              <p className="hv2-mono mt-2 text-[var(--v2-fs-mono)] uppercase text-[var(--hv2-ink-soft)]">{service.subtitle}</p>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <p className="v2-body max-w-[34rem] min-[2200px]:max-w-[44rem]">{service.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key deliverables">
            {service.points.slice(0, 3).map((point) => (
              <li key={point} className={clsx(TAG, "bg-[rgba(18,20,18,0.05)] text-[var(--hv2-ink-2)]")}>
                <Check size={13} strokeWidth={2.4} aria-hidden="true" className="text-[var(--hv2-green)]" />
                {point}
              </li>
            ))}
          </ul>
          {tech.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Stack">
              {tech.slice(0, 4).map((t) => (
                <li key={t.name} className={clsx(TAG, "bg-white text-[var(--hv2-ink-2)] shadow-[0_1px_0_rgba(18,20,18,0.05)]")}>
                  <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                  {t.name}
                </li>
              ))}
              {tech.length > 4 && <li className={clsx(TAG, "hv2-mono text-[var(--hv2-ink-soft)]")}>{COPY.more(tech.length - 4)}</li>}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
          <span className={clsx(TAG, "hv2-mono uppercase text-[var(--hv2-ink-soft)] ring-1 ring-[var(--hv2-line)]")}>
            {preview.turnaround}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={drawerId}
              className={clsx(
                "inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors duration-300",
                open ? "bg-[var(--hv2-dark)] text-white" : "bg-[var(--hv2-panel)] text-[var(--hv2-ink)] hover:bg-[var(--hv2-lime)]",
              )}
            >
              {open ? COPY.scopeClose : COPY.scopeOpen}
              <ChevronDown size={16} aria-hidden="true" className={clsx("transition-transform duration-300", open && "rotate-180")} />
            </button>
            <Link
              href={href}
              aria-label={COPY.viewProjects(service.title)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--hv2-card)] text-[var(--hv2-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(18,20,18,0.06)] transition-[background-color,color,transform] duration-500 hover:-rotate-45 hover:bg-[var(--hv2-dark)] hover:text-white"
            >
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Hover preview (desktop, fine pointers): fades in while the drawer is closed. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[180px] top-6 z-10 hidden w-64 translate-y-2 overflow-hidden rounded-[16px] bg-[var(--hv2-dark)] opacity-0 shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)] transition-[opacity,transform] duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-data-[open=true]:!opacity-0 xl:block min-[2200px]:w-80"
      >
        <div className="relative aspect-[16/10]">
          <Image src={preview.imageUrl} alt="" fill sizes="320px" className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] text-white/90 backdrop-blur-md">
            {preview.tag}
          </span>
          <span className="absolute inset-x-3 bottom-3 text-white">
            <span className="hv2-mono block text-[10px] text-white/70">{COPY.flagship}</span>
            <span className="block truncate text-[15px] font-medium">{preview.title}</span>
          </span>
        </div>
        <p className="flex items-center gap-1.5 bg-white px-3 py-2.5 text-[12px] text-[var(--hv2-ink-2)]">
          <Sparkles size={12} aria-hidden="true" className="shrink-0 text-[var(--hv2-green)]" />
          <span className="truncate">{preview.metric}</span>
        </p>
      </div>

      {/* Scope drawer */}
      <div
        id={drawerId}
        role="region"
        aria-label={`${service.title}: ${COPY.included}`}
        inert={!open}
        className={clsx(
          "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="mb-8 grid grid-cols-1 gap-6 rounded-[var(--v2-radius-md)] bg-[var(--hv2-panel)] p-5 sm:p-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-8 min-[2200px]:p-12">
            <div className="min-w-0">
              <h4 className="text-[18px] font-medium tracking-[-0.02em] min-[2200px]:text-[22px]">{COPY.included}</h4>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 rounded-[14px] bg-white p-4">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--hv2-lime)]">
                      <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium text-[var(--hv2-ink)]">{point}</span>
                      <span className="v2-small mt-1 block">{COPY.pointNote}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[var(--hv2-ink-2)]">
                <p className="flex items-center gap-2">
                  <Clock size={15} aria-hidden="true" className="text-[var(--hv2-green)]" />
                  <span>
                    {COPY.turnaround} <strong className="font-medium text-[var(--hv2-ink)]">{preview.turnaround}</strong>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={15} aria-hidden="true" className="text-[var(--hv2-green)]" />
                  <span>
                    {COPY.guarantee} <strong className="font-medium text-[var(--hv2-ink)]">{COPY.guaranteeValue}</strong>
                  </span>
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <div className="rounded-[16px] bg-white p-4">
                <div className="flex items-start justify-between gap-3 border-b border-[var(--hv2-line)] pb-3">
                  <div>
                    <p className="hv2-mono text-[10px] uppercase text-[var(--hv2-ink-soft)]">{COPY.featured}</p>
                    <h4 className="mt-1 text-[17px] font-medium">{preview.title}</h4>
                  </div>
                  <span className="rounded-full bg-[var(--hv2-lime)] px-2.5 py-1 text-[11px] font-medium">
                    {preview.tag.split("/")[0].trim()}
                  </span>
                </div>
                <div className="relative mt-3 aspect-[16/8] overflow-hidden rounded-[12px] bg-[var(--hv2-dark)]">
                  <Image
                    src={preview.imageUrl}
                    alt={preview.title}
                    fill
                    sizes="(min-width: 2200px) 600px, (min-width: 768px) 40vw, 90vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 right-3 text-[12px] font-medium text-white">{preview.metric}</span>
                </div>
                <p className="v2-small mt-3">
                  <strong className="font-medium text-[var(--hv2-ink)]">{COPY.idealFor}</strong> {preview.idealFor}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <LimeCta href={getInquiryHref(service)} label={COPY.inquire} size="sm" />
                <TextLink href={preview.slug} label={COPY.viewProject} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
