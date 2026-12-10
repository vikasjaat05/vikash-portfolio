import type { ReactNode } from "react";
import clsx from "clsx";
import { Container } from "./container";

interface SectionProps {
  id?: string;
  /** id of the section heading (preferred), or use `label` when the section has no visible heading. */
  labelledBy?: string;
  label?: string;
  /** light: page background. panel: slightly darker band. dark: near-black band with light text. */
  tone?: "light" | "panel" | "dark";
  /** Vertical padding: default (80 to 168px), tight (60%), none. */
  spacing?: "default" | "tight" | "none";
  /** Wrap the content in a Container (default), a narrow one, or none (full-bleed content). */
  container?: "default" | "narrow" | false;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Page section with the v2 vertical rhythm, an optional tone band and the page container. */
export function Section({
  id,
  labelledBy,
  label,
  tone = "light",
  spacing = "default",
  container = "default",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={clsx(
        spacing === "default" && "v2-section",
        spacing === "tight" && "v2-section--tight",
        tone === "panel" && "v2-section--panel",
        tone === "dark" && "v2-section--dark",
        className,
      )}
    >
      {container ? (
        <Container size={container} className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  );
}
