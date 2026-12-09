import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface LimeCtaProps {
  href: string;
  label: string;
  size?: "md" | "sm";
  className?: string;
}

/** Lime pill + separate round arrow, the primary button of the design. */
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
