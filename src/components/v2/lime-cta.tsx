import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface LimeCtaProps {
  href: string;
  label: string;
  size?: "md" | "sm";
  className?: string;
}

/** Lime pill + separate round arrow, the primary button of the design. Links only; use LimeButton in forms. */
export function LimeCta({ href, label, size = "md", className = "" }: LimeCtaProps) {
  const external = href.startsWith("http");
  const classes = `hv2-cta ${size === "sm" ? "hv2-cta--sm" : ""} ${className}`;
  const inner = (
    <>
      <span className="hv2-cta__label">{label}</span>
      <span className="hv2-cta__icon" aria-hidden="true">
        <ArrowRight size={size === "sm" ? 16 : 18} strokeWidth={2.2} />
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

interface LimeButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label: string;
  size?: "md" | "sm";
  /** Replaces the arrow in the round part, e.g. a spinner while a form is sending. */
  icon?: ReactNode;
}

/** The lime CTA as a real <button> (form submit, actions). Same look as LimeCta. */
export function LimeButton({ label, size = "md", icon, className = "", type = "button", ...rest }: LimeButtonProps) {
  return (
    <button type={type} className={`hv2-cta ${size === "sm" ? "hv2-cta--sm" : ""} ${className}`} {...rest}>
      <span className="hv2-cta__label">{label}</span>
      <span className="hv2-cta__icon" aria-hidden="true">
        {icon ?? <ArrowRight size={size === "sm" ? 16 : 18} strokeWidth={2.2} />}
      </span>
    </button>
  );
}
