import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import { Container } from "./container";
import { headingLines, type HeadingLines } from "./text-utils";

interface PageHeroProps {
  /** id of the h1, used for the section's aria-labelledby. */
  id?: string;
  /** Page title: one line or explicit lines. Each line slides up out of its own mask on load. */
  title: HeadingLines;
  /** Lead paragraph under the title. */
  lead?: ReactNode;
  /** Buttons under the lead (LimeCta, TextLink, ...). */
  actions?: ReactNode;
  /** Anything else under the actions (chips, a small form, meta line). */
  children?: ReactNode;
  /** Right-hand column from 1024px (facts, quick links). Stacks under the text on smaller screens. */
  aside?: ReactNode;
  /**
   * Large visual under the hero text, in a rounded frame. Pass next/image with `priority`
   * and `sizes`, or a video with a poster. It fades in without blur.
   */
  media?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

const LINE_GAP = 0.13;

/**
 * Hero for inner pages: big balanced h1 with the line-mask reveal of the homepage hero, then
 * lead, actions, optional aside and media. The intro is CSS only, so it plays at first paint
 * and the content is visible without JavaScript.
 */
export function PageHero({
  id = "page-title",
  title,
  lead,
  actions,
  children,
  aside,
  media,
  align = "left",
  className,
}: PageHeroProps) {
  const lines = headingLines(title);
  const after = 0.3 + lines.length * LINE_GAP;
  const delay = (step: number) => ({ "--v2-delay": `${(after + step * 0.12).toFixed(2)}s` }) as CSSProperties;

  return (
    <section aria-labelledby={id} className={clsx("v2-hero", align === "center" && "v2-hero--center", className)}>
      <Container>
        <div className={clsx("v2-hero__grid", aside !== undefined && "v2-hero__grid--aside")}>
          <div className="v2-hero__main">
            <h1 id={id} className="v2-hero__title">
              {lines.map((line, i) => (
                <span className="v2-hero-line" key={`${i}-${line}`}>
                  <span style={{ "--v2-i": i } as CSSProperties}>{line}</span>
                </span>
              ))}
            </h1>
            {lead !== undefined &&
              (typeof lead === "string" ? (
                <p className="v2-hero__lead v2-lead v2-hero-in" style={delay(0)}>
                  {lead}
                </p>
              ) : (
                <div className="v2-hero__lead v2-lead v2-hero-in" style={delay(0)}>
                  {lead}
                </div>
              ))}
            {actions !== undefined && (
              <div className="v2-hero__actions v2-hero-in" style={delay(1)}>
                {actions}
              </div>
            )}
            {children !== undefined && (
              <div className="v2-hero-in mt-6" style={delay(2)}>
                {children}
              </div>
            )}
          </div>
          {aside !== undefined && (
            <div className="v2-hero-in" style={delay(2)}>
              {aside}
            </div>
          )}
        </div>
        {media !== undefined && (
          <div className="v2-hero__media v2-hero-in v2-hero-in--plain" style={delay(2)}>
            {media}
          </div>
        )}
      </Container>
    </section>
  );
}
