import Link from "next/link";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";
import { Container } from "@/components/v2/container";
import styles from "./marquee-strip.module.css";

export interface MarqueeItem {
  label: string;
  href?: string;
  icon?: LucideIcon;
}

interface MarqueeStripProps {
  /** Short label for the strip (shown beside it from 768px, used as the list name). */
  label: string;
  items: readonly MarqueeItem[];
  /** Seconds for one loop. */
  duration?: number;
}

/** Copies of the list inside one scrolling group, so a group is wider than a 4K screen. */
const ROUNDS = 3;

const PILL =
  "inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--hv2-card)] px-4 text-[14px] font-medium text-[var(--hv2-ink-2)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(18,20,18,0.04)] min-[2200px]:h-14 min-[2200px]:px-6 min-[2200px]:text-[17px]";

function Pill({ item, hidden }: { item: MarqueeItem; hidden: boolean }) {
  const Icon = item.icon;
  const inner = (
    <>
      {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" className="text-[var(--hv2-green)]" />}
      {item.label}
    </>
  );
  if (!item.href) return <span className={PILL}>{inner}</span>;
  return (
    <Link
      href={item.href}
      tabIndex={hidden ? -1 : undefined}
      className={clsx(PILL, "transition-colors duration-300 hover:bg-[var(--hv2-lime)] hover:text-[var(--hv2-ink)]")}
    >
      {inner}
    </Link>
  );
}

function Group({ items, label, copy }: { items: readonly MarqueeItem[]; label?: string; copy: boolean }) {
  return (
    <ul className={clsx(styles.group, copy && styles.copy)} aria-label={copy ? undefined : label} aria-hidden={copy || undefined}>
      {Array.from({ length: ROUNDS }, (_, round) =>
        items.map((item) => {
          const hidden = copy || round > 0;
          return (
            <li
              key={`${round}-${item.label}`}
              aria-hidden={!copy && hidden ? true : undefined}
              className={hidden ? styles.copy : undefined}
            >
              <Pill item={item} hidden={hidden} />
            </li>
          );
        }),
      )}
    </ul>
  );
}

/**
 * Label + endless pill strip. Replaces the legacy TrustBar ("What We Do") and Clients
 * ("What I build for growing teams") marquees. CSS only; pauses on hover, stops and wraps
 * under reduced motion. Only the first copy of the list is exposed to assistive tech.
 */
export function MarqueeStrip({ label, items, duration = 40 }: MarqueeStripProps) {
  return (
    <section aria-label={label} className="py-6 sm:py-8">
      <Container className="grid grid-cols-1 items-center gap-4 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
        <p className="hv2-mono text-[var(--v2-fs-mono)] uppercase text-[var(--hv2-ink-soft)]">{label}</p>
        <div className={styles.viewport}>
          <div className={styles.track} style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
            <Group items={items} label={label} copy={false} />
            <Group items={items} copy />
          </div>
        </div>
      </Container>
    </section>
  );
}
