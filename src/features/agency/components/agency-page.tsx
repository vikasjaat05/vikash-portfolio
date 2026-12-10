import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { CardSlider } from "@/components/v2/card-slider";
import { Container } from "@/components/v2/container";
import { CtaCard } from "@/components/v2/cta-card";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { TextLink } from "@/components/v2/text-link";
import { keepTail } from "@/components/v2/text-utils";
import { AGENCY_CTA, AGENCY_HERO, DISCIPLINES, ORBIT_PROJECTS, PLANS, PROCESS, SELECTED_WORK, STUDIO, WHAT_WE_DO } from "../data";
import { AgencyOrbit } from "./agency-orbit";
import { PlanCard } from "./plan-card";

/**
 * Agency (Vikash Studio) page in the v2 design. Server component; the orbit visual and the
 * card sliders are the only client leaves.
 */
export function AgencyPage() {
  return (
    <>
      <PageHero
        id="agency-hero-title"
        align="center"
        title={AGENCY_HERO.title}
        lead={
          <p>
            <strong className="font-medium text-[var(--hv2-ink)]">{AGENCY_HERO.leadStrong}</strong>
            {AGENCY_HERO.leadRest}
          </p>
        }
        actions={
          <>
            <LimeCta href={AGENCY_HERO.primary.href} label={AGENCY_HERO.primary.label} />
            <TextLink href={AGENCY_HERO.secondary.href} label={AGENCY_HERO.secondary.label} />
          </>
        }
        media={<AgencyOrbit projects={ORBIT_PROJECTS} featured={ORBIT_PROJECTS[0]} />}
      />

      <Container>
        <Reveal>
          <ul
            className="grid grid-cols-2 gap-x-6 gap-y-3 py-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8"
            aria-label="Studio disciplines"
          >
            {DISCIPLINES.map((item) => (
              <li key={item} className="hv2-mono flex items-center gap-2.5 text-[var(--v2-fs-mono)] uppercase text-[var(--hv2-ink-2)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--hv2-green)]" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      {/* The studio */}
      <Section labelledBy="agency-studio-title">
        <SectionHeading
          id="agency-studio-title"
          title={STUDIO.title}
          text={
            <div className="space-y-5">
              <p className="text-[clamp(20px,1.7vw,36px)] font-medium leading-[1.3] tracking-[-0.025em] text-[var(--hv2-ink)]">
                {STUDIO.statement}
              </p>
              {STUDIO.paragraphs.map((p) => (
                <p key={p} className="v2-small">
                  {p}
                </p>
              ))}
            </div>
          }
          action={<TextLink href={STUDIO.link.href} label={STUDIO.link.label} />}
        />
      </Section>

      {/* What we do */}
      <Section labelledBy="agency-services-title" tone="panel">
        <SectionHeading
          id="agency-services-title"
          title={WHAT_WE_DO.title}
          action={
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {WHAT_WE_DO.links.map((link) => (
                <TextLink key={link.label} href={link.href} label={link.label} />
              ))}
            </div>
          }
        />
        <Reveal className="mt-10 sm:mt-14">
          <CardSlider label="Services" colsMd={2} colsLg={4} gap={16}>
            {WHAT_WE_DO.services.map((service, i) => {
              const Icon = service.icon;
              const featured = i === 0;
              return (
                <Link
                  key={service.title}
                  href={WHAT_WE_DO.serviceHref}
                  className={clsx(
                    "v2-card group flex h-full min-h-[320px] flex-col p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-7 min-[2200px]:min-h-[440px] min-[2200px]:p-10",
                    featured && "v2-card--dark",
                  )}
                >
                  <span className={clsx("v2-icon-chip", !featured && "bg-white text-[var(--hv2-ink)]")}>
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="v2-h3 mt-auto pt-10">{service.title}</h3>
                  <p
                    className={clsx(
                      "mt-3 text-[15px] leading-relaxed min-[2200px]:text-[18px]",
                      featured ? "text-white/70" : "text-[var(--hv2-ink-2)]",
                    )}
                  >
                    {service.detail}
                  </p>
                  <span
                    className={clsx(
                      "mt-6 flex items-end justify-between gap-3 border-t pt-4",
                      featured ? "border-white/15 text-white/55" : "border-[var(--hv2-line)] text-[var(--hv2-ink-soft)]",
                    )}
                  >
                    <span className="hv2-mono text-[10px] uppercase min-[2200px]:text-[12px]">{service.tags}</span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              );
            })}
          </CardSlider>
        </Reveal>
      </Section>

      {/* Selected work */}
      <Section id="selected-work" labelledBy="agency-work-title" tone="dark" className="scroll-mt-20">
        <SectionHeading
          id="agency-work-title"
          tone="dark"
          title={SELECTED_WORK.title}
          action={<TextLink href={SELECTED_WORK.link.href} label={SELECTED_WORK.link.label} className="text-[var(--hv2-lime)]" />}
        />
        <Reveal className="mt-10 sm:mt-14">
          <CardSlider label="Selected work" colsMd={2} colsLg={2} gap={16} tone="dark" className="md:[&_ul>li:first-child]:col-span-2">
            {SELECTED_WORK.projects.map((project, i) => (
              <Link
                key={project.slug}
                href={project.href}
                className={clsx(
                  "group relative block overflow-hidden rounded-[var(--v2-radius-md)] bg-[#2c3336]",
                  i === 0 ? "aspect-[4/5] sm:aspect-[1.55] lg:aspect-[2.18]" : "aspect-[4/5] sm:aspect-[1.42]",
                )}
              >
                <Image
                  src={i === 0 ? project.imageLarge : project.image}
                  alt={SELECTED_WORK.alt(project.title)}
                  fill
                  sizes={
                    i === 0
                      ? "(max-width: 767px) 84vw, (min-width: 3200px) 2240px, (min-width: 2560px) 1760px, (min-width: 1920px) 1520px, 100vw"
                      : "(max-width: 767px) 84vw, (min-width: 3200px) 1120px, (min-width: 2560px) 880px, 50vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1.5 text-[12px] text-white backdrop-blur-md sm:left-7 sm:top-7">
                  {project.tag}
                </span>
                <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white sm:inset-x-7 sm:bottom-7">
                  <span>
                    <span className="hv2-mono block text-[10px] uppercase text-white/65">{SELECTED_WORK.caption}</span>
                    <strong className="mt-1 block text-[clamp(26px,2.6vw,60px)] font-medium leading-none tracking-[-0.045em]">
                      {project.title}
                    </strong>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)] transition-transform duration-500 group-hover:-rotate-45 min-[2200px]:h-14 min-[2200px]:w-14">
                    <ArrowUpRight size={20} aria-hidden="true" className="rotate-45" />
                  </span>
                </span>
              </Link>
            ))}
          </CardSlider>
        </Reveal>
      </Section>

      {/* Process: a real step-by-step order, so it stays stacked and keeps its numbers */}
      <Section labelledBy="agency-process-title">
        <SectionHeading id="agency-process-title" title={PROCESS.title} text={PROCESS.text} />
        <Reveal className="mt-12 sm:mt-16">
          <ol className="grid grid-cols-1 border-t border-[rgba(18,20,18,0.14)] md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.steps.map((step) => (
              <li
                key={step.number}
                className="border-b border-[rgba(18,20,18,0.14)] py-7 md:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <span className="hv2-mono text-[var(--v2-fs-mono)] text-[var(--hv2-green)]">{step.number}</span>
                <h3 className="v2-h3 mt-8 lg:mt-16">
                  {step.title}
                  <span className="text-[var(--hv2-green)]">.</span>
                </h3>
                <p className="v2-small mt-3 max-w-[18rem] min-[2200px]:max-w-[24rem]">{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      {/* Plans */}
      <Section id="agency-plans" labelledBy="agency-plans-title" tone="panel" className="scroll-mt-20">
        <SectionHeading id="agency-plans-title" title={PLANS.title} text={PLANS.text} />
        <Reveal className="mt-10 sm:mt-14">
          <CardSlider label="Plans" colsMd={2} colsLg={4} gap={16}>
            {PLANS.plans.map((plan) => (
              <PlanCard key={plan.slug} plan={plan} />
            ))}
          </CardSlider>
        </Reveal>
        <p className="v2-small mt-8">
          {PLANS.helpBefore}
          <Link href={PLANS.helpLink.href} className="font-medium text-[var(--hv2-ink)] underline underline-offset-4">
            {PLANS.helpLink.label}
          </Link>
          {PLANS.helpAfter}
        </p>
      </Section>

      <div className="h-[calc(var(--v2-section-y)*0.5)]" aria-hidden="true" />
      <CtaCard id="agency-cta-title" title={AGENCY_CTA.title.map(keepTail)} primary={AGENCY_CTA.primary} />
    </>
  );
}
