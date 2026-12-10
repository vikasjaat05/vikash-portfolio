import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { LimeCta } from "@/components/v2/lime-cta";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { ADDITIONAL_INFO, EDUCATION, EXPERIENCE_SECTION, EXPERIENCES, TECHNICAL_SKILLS, type Experience } from "../data";

interface ExperienceSectionProps {
  /** Prefix for the heading ids, so the section can sit on several pages without id clashes. */
  idPrefix?: string;
  tone?: "light" | "panel";
}

/**
 * Work experience timeline, education, technical skills, additional information and the PDF
 * card. Shared by /about, /about/[slug] and /resume. Timelines stay stacked (design rule 5).
 */
export function ExperienceSection({ idPrefix = "resume", tone = "light" }: ExperienceSectionProps) {
  const ids = {
    experience: `${idPrefix}-experience-title`,
    education: `${idPrefix}-education-title`,
    skills: `${idPrefix}-skills-title`,
  };

  return (
    <Section labelledBy={ids.experience} tone={tone}>
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16 min-[2200px]:gap-24">
        <div>
          <SectionHeading id={ids.experience} size="compact" title={EXPERIENCE_SECTION.experienceTitle} />
          <div className="relative mt-10 sm:mt-12">
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[21px] top-4 hidden w-px bg-[var(--hv2-ink-faint)] sm:block"
            />
            <ol className="relative space-y-5 sm:space-y-6">
              {EXPERIENCES.map((exp) => (
                <ExperienceItem key={exp.company} exp={exp} />
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-14">
          <div>
            <SectionHeading id={ids.education} size="compact" title={EXPERIENCE_SECTION.educationTitle} />
            <Reveal className="v2-card mt-8 px-5 sm:px-7">
              <ul className="divide-y divide-[var(--hv2-line)]">
                {EDUCATION.map((edu) => (
                  <li key={edu.degree} className="py-5 first:pt-6 last:pb-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--hv2-green-ink)] min-[2200px]:text-[15px]">
                        <GraduationCap size={15} aria-hidden="true" />
                        {edu.status}
                      </span>
                      <span className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">
                        {edu.year}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[18px] tracking-[-0.02em] text-[var(--hv2-ink)] min-[2200px]:text-[22px]">
                      {edu.degree}
                    </h3>
                    <p className="v2-small mt-1">{edu.institution}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <SectionHeading id={ids.skills} size="compact" title={EXPERIENCE_SECTION.skillsTitle} titleClassName="v2-h3 !text-[clamp(26px,2.2vw,48px)]" />
            <Reveal className="v2-card mt-8 px-5 sm:px-7">
              <dl className="divide-y divide-[var(--hv2-line)]">
                {TECHNICAL_SKILLS.map((item) => (
                  <div key={item.category} className="py-4 first:pt-6 last:pb-6">
                    <dt className="hv2-mono text-[11px] text-[var(--hv2-green-ink)] min-[2200px]:text-[13px]">
                      {item.category}
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]">
                      {item.skills}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="v2-card v2-card--panel p-6 sm:p-7">
            <h3 className="text-[18px] tracking-[-0.02em] min-[2200px]:text-[22px]">{ADDITIONAL_INFO.title}</h3>
            <dl className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]">
              {ADDITIONAL_INFO.rows.map((row) => (
                <div key={row.label}>
                  <dt className="inline font-medium text-[var(--hv2-ink)]">{row.label}:</dt>{" "}
                  <dd className="inline">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="v2-card v2-card--dark relative overflow-hidden p-7 sm:p-9 min-[2200px]:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-25 blur-[70px]"
              style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
            />
            <h3 className="v2-h3 relative text-white">{EXPERIENCE_SECTION.pdfCard.title}</h3>
            <p className="relative mt-3 text-[15px] leading-relaxed text-white/65 min-[2200px]:text-[18px]">
              {EXPERIENCE_SECTION.pdfCard.text}
            </p>
            <div className="relative mt-7">
              <LimeCta href={EXPERIENCE_SECTION.pdfCard.href} label={EXPERIENCE_SECTION.pdfCard.cta} size="sm" />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <li className="relative sm:pl-16">
      <span
        aria-hidden="true"
        className="absolute left-0 top-7 hidden h-11 w-11 items-center justify-center rounded-full bg-[var(--hv2-dark)] text-[var(--hv2-lime)] ring-[6px] ring-[var(--hv2-bg)] sm:flex"
      >
        <Briefcase size={17} />
      </span>
      <Reveal className="v2-card p-6 sm:p-8 min-[2200px]:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-lime)] px-3 py-1 text-[12px] font-medium text-[var(--hv2-ink)] min-[2200px]:text-[14px]">
            <Briefcase size={12} aria-hidden="true" className="sm:hidden" />
            {exp.type}
          </span>
          <span className="hv2-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">
            <Calendar size={12} aria-hidden="true" />
            {exp.duration}
          </span>
        </div>
        <h3 className="v2-h3 mt-4">{exp.role}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[var(--hv2-ink-2)] min-[2200px]:text-[17px]">
          <MapPin size={14} aria-hidden="true" className="mt-[3px] shrink-0 text-[var(--hv2-green-ink)]" />
          {exp.company}
        </p>
        <ul className="mt-5 space-y-2.5">
          {exp.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] min-[2200px]:text-[18px]"
            >
              <CheckCircle2 size={16} aria-hidden="true" className="mt-[3px] shrink-0 text-[var(--hv2-green-ink)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </li>
  );
}
