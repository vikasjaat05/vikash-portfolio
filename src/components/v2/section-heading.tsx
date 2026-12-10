import type { ReactNode } from "react";
import clsx from "clsx";
import { Reveal, RevealLines } from "./reveal";
import { headingLines, type HeadingLines } from "./text-utils";

interface SectionHeadingProps {
  /** id of the heading element, used by the section's aria-labelledby. */
  id: string;
  /** One line, or explicit lines (each slides up out of its own mask). */
  title: HeadingLines;
  as?: "h1" | "h2" | "h3";
  /** Supporting text. Sits directly under the heading unless there is an `action`. */
  text?: ReactNode;
  /**
   * Button or link that belongs to the heading. With an action, the text and the action sit
   * together on the right from 768px (design rule 2); without one, nothing goes on the right.
   */
  action?: ReactNode;
  align?: "left" | "center";
  /** compact: smaller title for a heading in a side column (contact page). */
  size?: "default" | "compact";
  /** Light text for dark sections. */
  tone?: "light" | "dark";
  className?: string;
  /** Override the heading size, e.g. "v2-h3" for a smaller block. */
  titleClassName?: string;
}

/**
 * Section heading block: balanced heading with the line-mask scroll reveal, optional text and
 * optional action. No eyebrow label above the heading (design rule 1).
 */
export function SectionHeading({
  id,
  title,
  as = "h2",
  text,
  action,
  align = "left",
  size = "default",
  tone = "light",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const split = Boolean(action) && align === "left";
  const textNode =
    text === undefined ? null : typeof text === "string" ? (
      <p className={clsx("v2-heading__text v2-lead", tone === "dark" && "!text-white/60")}>{text}</p>
    ) : (
      <div className="v2-heading__text">{text}</div>
    );

  const heading = (
    <RevealLines
      as={as}
      id={id}
      lines={headingLines(title)}
      className={clsx("v2-heading__title", tone === "dark" && "text-white", titleClassName)}
    />
  );

  if (split) {
    return (
      <div className={clsx("v2-heading v2-heading--split", size === "compact" && "v2-heading--compact", className)}>
        {heading}
        <Reveal delay={0.1} className="v2-heading__aside">
          {textNode}
          {action}
        </Reveal>
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "v2-heading",
        align === "center" && "v2-heading--center",
        size === "compact" && "v2-heading--compact",
        className,
      )}
    >
      {heading}
      {(textNode || action) && (
        <Reveal delay={0.1} className={clsx("v2-heading__aside", align === "center" && "justify-items-center")}>
          {textNode}
          {action}
        </Reveal>
      )}
    </div>
  );
}
