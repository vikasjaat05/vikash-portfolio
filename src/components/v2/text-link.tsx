import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TextLinkProps {
  href: string;
  label: string;
  className?: string;
}

/** Plain text link with a sliding arrow (secondary action next to a LimeCta). External URLs open in a new tab. */
export function TextLink({ href, label, className = "" }: TextLinkProps) {
  const external = href.startsWith("http");
  const inner = (
    <>
      {label}
      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`hv2-link ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`hv2-link ${className}`}>
      {inner}
    </Link>
  );
}
