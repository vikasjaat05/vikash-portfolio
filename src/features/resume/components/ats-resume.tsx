import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { ATS, EDUCATION, EXPERIENCES, TECHNICAL_SKILLS } from "../data";

/** ATS-friendly digital CV: same content as the PDF, as real text. */
export function AtsResume() {
  return (
    <article className="v2-card p-6 sm:p-10 md:p-14 min-[2200px]:p-16" aria-label={ATS.name}>
      <header className="border-b-2 border-[var(--hv2-ink)] pb-6">
        <h2 className="text-[clamp(30px,3.4vw,64px)] uppercase leading-[1] tracking-[-0.04em]">{ATS.name}</h2>
        <p className="mt-3 text-[16px] font-medium text-[var(--hv2-green-ink)] sm:text-[18px] min-[2200px]:text-[22px]">
          {ATS.headline}
        </p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--hv2-ink-2)] min-[2200px]:text-[17px]">
          <li className="inline-flex items-center gap-1.5">
            <Phone size={13} aria-hidden="true" className="text-[var(--hv2-green-ink)]" />
            <a href={ATS.phone.href} className="hover:underline">
              {ATS.phone.label}
            </a>
          </li>
          <li className="inline-flex min-w-0 items-center gap-1.5">
            <Mail size={13} aria-hidden="true" className="shrink-0 text-[var(--hv2-green-ink)]" />
            <a href={ATS.email.href} className="break-all hover:underline">
              {ATS.email.label}
            </a>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <MapPin size={13} aria-hidden="true" className="text-[var(--hv2-green-ink)]" />
            {ATS.location}
          </li>
        </ul>
      </header>

      <AtsBlock title={ATS.headings.summary}>
        <p className="text-[15px] leading-relaxed text-[var(--hv2-ink-2)] sm:text-[16px] min-[2200px]:text-[19px]">
          {ATS.summary}
        </p>
      </AtsBlock>

      <AtsBlock title={ATS.headings.skills}>
        <dl className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {TECHNICAL_SKILLS.map((s) => (
            <div key={s.category} className="rounded-[var(--v2-radius-sm)] bg-[var(--hv2-bg)] p-4 text-[14px] min-[2200px]:text-[17px]">
              <dt className="font-medium text-[var(--hv2-ink)]">{s.category}:</dt>
              <dd className="mt-0.5 text-[var(--hv2-ink-2)]">{s.skills}</dd>
            </div>
          ))}
        </dl>
      </AtsBlock>

      <AtsBlock title={ATS.headings.experience}>
        <div className="space-y-7">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <h4 className="text-[17px] tracking-[-0.02em] sm:text-[19px] min-[2200px]:text-[23px]">{exp.role}</h4>
                <span className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">{exp.duration}</span>
              </div>
              <p className="mt-1 text-[13px] font-medium text-[var(--hv2-ink-soft)] min-[2200px]:text-[16px]">{exp.company}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[var(--hv2-ink-2)] sm:text-[15px] min-[2200px]:text-[18px]">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AtsBlock>

      <AtsBlock title={ATS.headings.education}>
        <ul className="space-y-3 text-[14px] sm:text-[15px] min-[2200px]:text-[18px]">
          {EDUCATION.map((edu) => (
            <li key={edu.degree} className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <span className="text-[var(--hv2-ink-2)]">
                <span className="font-medium text-[var(--hv2-ink)]">{edu.degree}</span>, {edu.institution}
              </span>
              <span className="hv2-mono shrink-0 text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">{edu.year}</span>
            </li>
          ))}
        </ul>
      </AtsBlock>

      <AtsBlock title={ATS.headings.additional}>
        <dl className="space-y-1.5 text-[14px] text-[var(--hv2-ink-2)] sm:text-[15px] min-[2200px]:text-[18px]">
          {ATS.additional.map((row) => (
            <div key={row.label}>
              <dt className="inline font-medium text-[var(--hv2-ink)]">{row.label}:</dt> <dd className="inline">{row.value}</dd>
            </div>
          ))}
        </dl>
      </AtsBlock>
    </article>
  );
}

function AtsBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h3 className="hv2-mono border-b border-[var(--hv2-line)] pb-2 text-[11px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[13px]">
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}
