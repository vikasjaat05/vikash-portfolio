import type { ReactNode } from "react";
import { Container } from "./container";
import { GrowCard } from "./grow-card";
import { LimeCta } from "./lime-cta";
import { TextLink } from "./text-link";
import { toLines, type HeadingLines } from "./text-utils";

interface CtaLink {
  label: string;
  href: string;
}

interface CtaCardProps {
  /** id of the heading, used for aria-labelledby. */
  id: string;
  /** Big uppercase heading, one line or explicit lines. */
  title: HeadingLines;
  text?: string;
  primary?: CtaLink;
  secondary?: CtaLink;
  /** Extra content under the buttons. */
  children?: ReactNode;
}

/**
 * Dark rounded call-to-action card (same card as the homepage CTA). It opens sideways from a
 * slim card as it scrolls in and closes again when scrolled back out below the viewport.
 * Put it at the end of a page, right before the footer.
 */
export function CtaCard({ id, title, text, primary, secondary, children }: CtaCardProps) {
  return (
    <section aria-labelledby={id} className="pb-10 pt-4 sm:pb-16">
      <Container>
        <GrowCard
          variant="narrow"
          className="relative overflow-hidden rounded-[28px] bg-[var(--hv2-dark)] px-5 py-20 text-center text-white sm:rounded-[36px] sm:px-10 sm:py-28 lg:py-36"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-30%] h-[70%] w-[70%] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
            style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
          />
          <div className="hv2-growcard__content relative">
            <h2
              id={id}
              className="relative mx-auto max-w-[18ch] text-[clamp(40px,6.2vw,150px)] uppercase leading-[0.95] tracking-[-0.045em] text-white"
            >
              {toLines(title).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            {text && (
              <p className="relative mx-auto mt-6 max-w-[26rem] text-[15px] leading-relaxed text-white/60 min-[2200px]:max-w-[34rem] min-[2200px]:text-[19px]">
                {text}
              </p>
            )}
            {(primary || secondary) && (
              <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
                {primary && <LimeCta href={primary.href} label={primary.label} />}
                {secondary && <TextLink href={secondary.href} label={secondary.label} className="text-white" />}
              </div>
            )}
            {children}
          </div>
        </GrowCard>
      </Container>
    </section>
  );
}
