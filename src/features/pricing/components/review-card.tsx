import { CheckCircle2, Globe2, Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

/** One client review: project, country, rating, quote and author. */
export function ReviewCard({ testimonial }: { testimonial: Testimonial }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < testimonial.rating);

  return (
    <figure className="v2-card flex h-full flex-col p-6 sm:p-7 min-[2200px]:p-10">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[var(--hv2-line)] pb-4">
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[var(--hv2-ink-2)] min-[2200px]:text-[14px]">
          <CheckCircle2 size={13} aria-hidden="true" className="shrink-0 text-[var(--hv2-green)]" />
          <span>{testimonial.company}</span>
        </span>
        <span className="hv2-mono inline-flex shrink-0 items-center gap-1 text-[11px] text-[var(--hv2-ink-soft)]">
          <Globe2 size={12} aria-hidden="true" />
          {testimonial.country}
        </span>
      </div>

      <div role="img" className="mt-5 flex items-center gap-1" aria-label={`${testimonial.rating.toFixed(1)} / 5`}>
        {stars.map((on, i) => (
          <Star
            key={i}
            size={14}
            aria-hidden="true"
            className={on ? "fill-[var(--hv2-ink)] text-[var(--hv2-ink)]" : "fill-[var(--hv2-ink-faint)] text-[var(--hv2-ink-faint)]"}
          />
        ))}
        <span className="ml-1.5 text-[12px] font-medium text-[var(--hv2-ink-soft)]" aria-hidden="true">
          {testimonial.rating.toFixed(1)} / 5
        </span>
      </div>

      <blockquote className="mt-4 flex-1">
        <p className="text-[17px] leading-[1.5] tracking-[-0.01em] text-[var(--hv2-ink)] min-[2200px]:text-[21px]">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--hv2-line)] pt-4">
        <span className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white"
            style={{ background: testimonial.color }}
          >
            {testimonial.name.charAt(0)}
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-medium text-[var(--hv2-ink)]">{testimonial.name}</span>
            <span className="v2-small block">
              {testimonial.role}, {testimonial.company}
            </span>
          </span>
        </span>
        <Quote size={18} aria-hidden="true" className="shrink-0 text-[var(--hv2-ink-faint)]" />
      </figcaption>
    </figure>
  );
}
