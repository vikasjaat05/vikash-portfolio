import Link from "next/link";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import type { JobOpening } from "@/data/careers";

/** One open position: title, department, location and type; the whole row links to apply. */
export function JobRow({ job, href }: { job: JobOpening; href: string }) {
  return (
    <Link
      href={href}
      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-[var(--hv2-line)] py-7 sm:py-9"
    >
      <div className="min-w-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
        <h3 className="text-[clamp(24px,2.2vw,52px)] font-medium leading-[1.08] tracking-[-0.04em] [text-wrap:balance]">{job.title}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[14px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[17px]">
          <span className="inline-flex items-center gap-1.5">
            <Briefcase size={14} aria-hidden="true" /> {job.department}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" /> {job.location}
          </span>
          <span className="rounded-full bg-[var(--hv2-lime)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--hv2-ink)] min-[2200px]:text-[14px]">
            {job.type}
          </span>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hv2-card)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(18,20,18,0.06)] transition-[background-color,color,transform] duration-500 group-hover:-rotate-45 group-hover:bg-[var(--hv2-dark)] group-hover:text-white min-[2200px]:h-16 min-[2200px]:w-16"
      >
        <ArrowRight size={20} strokeWidth={1.8} />
      </span>
    </Link>
  );
}
