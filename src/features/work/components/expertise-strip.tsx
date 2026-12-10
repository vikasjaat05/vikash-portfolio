import Link from "next/link";
import { EXPERTISE } from "@/data/expertise";
import { Container } from "@/components/v2/container";
import { EXPERTISE_LABEL } from "../data";

/**
 * "What We Do" strip: the expertise links in a slow CSS marquee (paused on hover and focus).
 * The extra copies are hidden from assistive tech and the tab order; with reduced motion the
 * marquee stops and the first copy wraps instead.
 */
export function ExpertiseStrip() {
  // Four copies: the track moves by half its width, and each half must cover a 4K row.
  const copies = [0, 1, 2, 3] as const;
  return (
    <section aria-labelledby="work-expertise-title" className="pb-4 pt-2 sm:pb-8">
      <Container className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <h2
          id="work-expertise-title"
          className="shrink-0 text-[15px] font-medium tracking-[-0.01em] text-[var(--hv2-ink-soft)] min-[2200px]:text-[18px]"
        >
          {EXPERTISE_LABEL}
        </h2>
        <div className="wk-marquee min-w-0 flex-1">
          <div className="wk-marquee__track">
            {copies.map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy > 0 ? "true" : undefined}
                className={copy > 0 ? "wk-marquee__list wk-marquee__copy" : "wk-marquee__list"}
              >
                {EXPERTISE.map((item) => (
                  <li key={item.label} className="shrink-0">
                    <Link
                      href={item.href}
                      tabIndex={copy > 0 ? -1 : undefined}
                      className="v2-chip gap-2 whitespace-nowrap hover:!border-[var(--hv2-dark)] min-[2200px]:min-h-[48px] min-[2200px]:px-5 min-[2200px]:text-[16px]"
                    >
                      <item.icon size={15} strokeWidth={2.1} aria-hidden="true" className="text-[var(--hv2-green-ink)]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
