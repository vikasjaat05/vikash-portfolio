import { TESTIMONIALS, TESTIMONIALS_LABEL } from "../data";
import { GrowCard } from "@/components/v2/grow-card";
import { SectionLabel } from "./section-label";
import { TestimonialSlider } from "./testimonial-slider";

export function TestimonialsSection() {
  return (
    <section aria-label={TESTIMONIALS_LABEL} className="py-10 sm:py-16">
      <div className="hv2-container">
        <GrowCard
          variant="square"
          className="rounded-[28px] bg-[var(--hv2-dark)] px-5 py-14 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.7)] sm:rounded-[36px] sm:px-10 sm:py-20 lg:py-24"
        >
          <div className="hv2-growcard__content">
            <div className="flex justify-center">
              <SectionLabel tone="dark">{TESTIMONIALS_LABEL}</SectionLabel>
            </div>
            <div className="mt-10">
              <TestimonialSlider items={TESTIMONIALS} />
            </div>
          </div>
        </GrowCard>
      </div>
    </section>
  );
}
