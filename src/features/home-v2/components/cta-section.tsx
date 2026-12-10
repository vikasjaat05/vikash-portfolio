import { ArrowRight } from "lucide-react";
import { CTA } from "../data";
import { GrowCard } from "@/components/v2/grow-card";
import { LimeCta } from "@/components/v2/lime-cta";
import { TextLink } from "@/components/v2/text-link";
import { TypewriterWord } from "./typewriter-word";

const PILL_COLORS = ["#c9a46a", "#6fb58c", "#d48aa0", "#7d9bc4"];

/** Dark rounded call-to-action card. It opens sideways from a slim card as it scrolls in. */
export function CtaSection() {
  return (
    <section aria-labelledby="hv2-cta-title" className="pb-10 pt-4 sm:pb-16">
      <div className="hv2-container">
        <GrowCard
          variant="narrow"
          className="relative overflow-hidden rounded-[28px] bg-[var(--hv2-dark)] px-5 py-20 text-center text-white sm:rounded-[36px] sm:px-10 sm:py-28 lg:py-36"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-30%] h-[70%] w-[70%] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
            style={{
              background: "radial-gradient(circle, #d4f53c, transparent 70%)",
            }}
          />
          <div className="hv2-growcard__content relative">
            <div className="relative inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-[13px] font-medium text-[var(--hv2-ink)]">
              <span className="flex -space-x-2">
                {CTA.pillInitials.map((initials, i) => (
                  <span
                    key={initials}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[8px] font-semibold text-white"
                    style={{ background: PILL_COLORS[i % PILL_COLORS.length] }}
                  >
                    {initials}
                  </span>
                ))}
              </span>
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="text-[var(--hv2-ink-soft)]"
              />
              {CTA.pill}
            </div>

            <h2
              id="hv2-cta-title"
              className="relative mx-auto mt-8 text-[clamp(40px,6.2vw,150px)] uppercase leading-[0.95] tracking-[-0.045em] text-white"
            >
              <span className="sr-only">
                {CTA.lineOne} {CTA.lineTwoPrefix} {CTA.rotating[0]}
              </span>
              <span aria-hidden="true" className="block">
                {CTA.lineOne}
              </span>
              <span aria-hidden="true" className="block whitespace-nowrap">
                {CTA.lineTwoPrefix}{" "}
                <TypewriterWord words={CTA.rotating} tone="dark" />
              </span>
            </h2>

            <p className="relative mx-auto mt-6 max-w-[24rem] text-[15px] leading-relaxed text-white/60">
              {CTA.text}
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <LimeCta href={CTA.primary.href} label={CTA.primary.label} />
              <TextLink
                href={CTA.secondary.href}
                label={CTA.secondary.label}
                className="text-white"
              />
            </div>
          </div>
        </GrowCard>
      </div>
    </section>
  );
}
