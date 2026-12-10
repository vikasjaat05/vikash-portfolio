import Link from "next/link";
import clsx from "clsx";
import { EXPERTISE_STRIP } from "../data";

/**
 * Moving strip of expertise links (the old TrustBar marquee). The second copy is only there for
 * the seamless loop: hidden from assistive tech and the tab order, and dropped with reduced motion.
 */
export function ExpertiseStrip() {
  const copies = [0, 1];
  return (
    <section aria-label={EXPERTISE_STRIP.label} className="border-y border-[var(--hv2-line)] py-6 sm:py-8">
      <div className="ab-marquee-wrap ab-fade-x overflow-hidden">
        <div className="ab-marquee">
          {copies.map((copy) => (
            <ul
              key={copy}
              data-copy={copy === 1 ? "" : undefined}
              aria-hidden={copy === 1 ? "true" : undefined}
              className={clsx("flex shrink-0 items-center gap-3 pr-3")}
            >
              {EXPERTISE_STRIP.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="group inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--hv2-card)] px-5 text-[14px] font-medium text-[var(--hv2-ink-2)] shadow-[inset_0_0_0_1px_rgba(18,20,18,0.06)] transition-colors hover:bg-[var(--hv2-dark)] hover:text-white min-[2200px]:h-14 min-[2200px]:text-[17px]"
                  >
                    <item.icon
                      size={16}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="text-[var(--hv2-green-ink)] transition-colors group-hover:text-[var(--hv2-lime)]"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
