import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FOOTER, NAV_CTA } from "@/lib/constants/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { CONTACT, SOCIALS } from "@/lib/constants/site";
import { LogoMark } from "../icons";
import { LimeCta } from "../lime-cta";
import { DotWordmark } from "./dot-wordmark";

/** Dark footer revealed under the rounded page, ending in the dot-matrix "vikash" wordmark. */
export function SiteFooter() {
  return (
    <footer className="relative z-0 overflow-hidden bg-[#141613] text-white md:sticky md:bottom-0">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[60%] w-[60%] -translate-x-1/2 rounded-full opacity-[0.12] blur-[120px]"
        style={{ background: "radial-gradient(circle, #d4f53c, transparent 70%)" }}
      />
      <div className="hv2-container relative pt-16 sm:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-8">
          <div>
            <Link href={ROUTES.home} aria-label="Vikash Choudhary, home" className="inline-flex text-white">
              <LogoMark size={36} />
            </Link>
            <p className="hv2-mono mt-6 text-[11px] text-white/70">{FOOTER.tagline}</p>
            <p className="hv2-mono mt-2 text-[11px] text-white/35">{FOOTER.base}</p>
          </div>

          <nav aria-label="Footer pages">
            <p className="hv2-mono text-[11px] text-white/35">Pages</p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER.pages.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[15px] text-white/80 transition-colors hover:text-[var(--hv2-lime)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="hv2-mono text-[11px] text-white/35">Connect</p>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.filter((s) => s.icon !== "mail").map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[15px] text-white/80 transition-colors hover:text-[var(--hv2-lime)]"
                  >
                    {s.label}
                    <ArrowUpRight size={13} aria-hidden="true" className="text-white/35 group-hover:text-[var(--hv2-lime)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="hv2-mono text-[11px] text-white/35">Contact</p>
            <a href={`mailto:${CONTACT.email}`} className="mt-4 block text-[15px] text-white/90 hover:text-[var(--hv2-lime)]">
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="mt-1.5 block text-[15px] text-white/70 hover:text-[var(--hv2-lime)]">
              {CONTACT.phoneDisplay}
            </a>
            <LimeCta href={NAV_CTA.href} label={NAV_CTA.label} size="sm" className="mt-6" />
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-5">
          <ul className="flex gap-5">
            {FOOTER.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hv2-mono text-[11px] text-white/50 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href="#top" className="hv2-mono inline-flex items-center gap-1.5 text-[11px] text-white/50 hover:text-white">
            Back to top
            <ArrowUp size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative mt-8 sm:mt-10">
        <DotWordmark text={FOOTER.wordmark} />
      </div>
    </footer>
  );
}
