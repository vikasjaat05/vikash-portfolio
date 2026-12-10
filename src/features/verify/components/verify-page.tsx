import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, ArrowRight, Award, CheckCircle2, Clock, FileCheck, MessageCircle } from "lucide-react";
import { LimeCta } from "@/components/v2/lime-cta";
import { PageHero } from "@/components/v2/page-hero";
import { TextLink } from "@/components/v2/text-link";
import type { OrderRecord } from "@/lib/orders";
import { DEMO_HREF, DEMO_LICENSE, VERIFY_COPY, confirmPaymentHref, displayTitle } from "../data";
import { DetailList } from "./detail-list";
import { VerifyForm } from "./verify-form";

interface VerifyPageProps {
  /** Trimmed ?lic= value ("" when nothing was searched). */
  cleanLic: string;
  /** ?buyer= value, the fallback licensee name. */
  buyer: string;
  /** Result of the server-side lookup (undefined when not searched or not found). */
  order: OrderRecord | undefined;
}

type Tone = "ok" | "wait" | "bad" | "neutral";

const TONES: Record<Tone, string> = {
  ok: "bg-[var(--hv2-lime)]/45 text-[var(--hv2-green-ink)]",
  wait: "bg-[#f6e7b8] text-[#7a5200]",
  bad: "bg-[#f8dcd8] text-[#9a2a1c]",
  neutral: "bg-[var(--hv2-panel)] text-[var(--hv2-ink-2)]",
};

function StatusChip({ tone, icon, children }: { tone: Tone; icon: ReactNode; children: ReactNode }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium min-[2200px]:text-[15px] ${TONES[tone]}`}>
      {icon}
      {children}
    </p>
  );
}

/**
 * License verification (/verify), v2 design. Server component: it only renders the result of
 * the lookup done by the route (paid, pending, not found, not searched). One PageHero whose
 * title and lead follow the state; the record, form and links sit under it.
 */
export function VerifyPage({ cleanLic, buyer, order }: VerifyPageProps) {
  const isPaid = order && order.status === "PAID";
  const isPending = order && order.status === "PENDING";
  const isNotFound = cleanLic.length > 0 && !order;
  const hasSearched = cleanLic.length > 0;

  const c = VERIFY_COPY;
  let title: string = c.search.title;
  let lead: ReactNode = c.search.lead;
  if (isPaid) {
    title = c.paid.title;
    lead = c.paid.lead;
  } else if (isPending) {
    title = c.pending.title;
    lead = c.pending.lead;
  } else if (isNotFound) {
    title = c.notFound.title;
    lead = (
      <p>
        {c.notFound.leadBefore}{" "}
        <code className="break-all rounded-[8px] bg-[var(--hv2-panel)] px-2 py-0.5 font-[family-name:var(--hv2-mono)] text-[0.9em] text-[var(--hv2-ink)]">
          {cleanLic}
        </code>{" "}
        {c.notFound.leadAfter}
      </p>
    );
  } else if (hasSearched) {
    // A record in another state (cancelled / refunded): the old page showed no state block either.
    title = c.search.title;
    lead = undefined;
  }

  return (
    <PageHero id="verify-title" align="center" className="min-h-[78vh]" title={title} lead={lead}>
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-7 min-[2200px]:max-w-3xl">
        {isPaid && order && (
          <>
            <StatusChip tone="ok" icon={<Award size={15} aria-hidden="true" />}>
              {c.paid.status}
            </StatusChip>
            <DetailList
              rows={[
                {
                  label: c.paid.rows.status,
                  value: (
                    <span className="inline-flex items-center gap-1.5 text-[var(--hv2-green-ink)]">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      {c.paid.rows.statusValue}
                    </span>
                  ),
                },
                {
                  label: c.paid.rows.key,
                  value: (
                    <span className="rounded-[8px] bg-[var(--hv2-panel)] px-2.5 py-1 font-[family-name:var(--hv2-mono)] text-[13px]">
                      {order.licenseKey}
                    </span>
                  ),
                },
                { label: c.paid.rows.licensee, value: order.customer.name || buyer || c.paid.rows.licenseeFallback },
                ...(order.customer.company ? [{ label: c.paid.rows.company, value: order.customer.company }] : []),
                { label: c.paid.rows.rights, value: c.paid.rows.rightsValue },
                ...(order.items && order.items.length > 0
                  ? [
                      {
                        label: c.paid.rows.products,
                        value: (
                          <ul className="space-y-1">
                            {order.items.map((it) => (
                              <li key={it.id}>{displayTitle(it.title)}</li>
                            ))}
                          </ul>
                        ),
                      },
                    ]
                  : []),
              ]}
            />
          </>
        )}

        {isPending && order && (
          <>
            <StatusChip tone="wait" icon={<Clock size={15} aria-hidden="true" />}>
              {c.pending.status}
            </StatusChip>
            <DetailList
              rows={[
                { label: c.pending.rows.order, value: <span className="font-[family-name:var(--hv2-mono)]">{order.orderNumber}</span> },
                { label: c.pending.rows.licensee, value: order.customer.name },
                { label: c.pending.rows.total, value: order.formattedTotal },
                { label: c.pending.rows.status, value: <span className="text-[#7a5200]">{c.pending.rows.statusValue}</span> },
              ]}
            />
            <LimeCta href={confirmPaymentHref(order.orderNumber, order.licenseKey)} label={c.pending.confirm} />
          </>
        )}

        {isNotFound && (
          <>
            <StatusChip tone="bad" icon={<AlertTriangle size={15} aria-hidden="true" />}>
              {c.notFound.status}
            </StatusChip>
            <VerifyForm placeholder={c.notFound.placeholder} defaultValue={cleanLic} />
          </>
        )}

        {!hasSearched && (
          <>
            <StatusChip tone="neutral" icon={<FileCheck size={15} aria-hidden="true" />}>
              {c.search.status}
            </StatusChip>
            <VerifyForm placeholder={c.search.placeholder} />
            <p className="text-[13px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[15px]">
              {c.search.demoText}{" "}
              <Link
                href={DEMO_HREF}
                className="font-[family-name:var(--hv2-mono)] font-medium text-[var(--hv2-ink)] underline underline-offset-4 hover:text-[var(--hv2-green-ink)]"
              >
                {DEMO_LICENSE}
              </Link>
            </p>
          </>
        )}

        <nav
          aria-label="Next steps"
          className="mt-2 flex w-full flex-col items-center justify-center gap-x-6 gap-y-4 border-t border-[var(--hv2-line)] pt-8 sm:flex-row"
        >
          <Link href={c.actions.store.href} className="v2-btn-dark">
            {c.actions.store.label}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <TextLink href={c.actions.home.href} label={c.actions.home.label} />
          <a
            href={c.actions.support.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--hv2-card)] px-4 text-[14px] font-medium text-[var(--hv2-ink)] shadow-[inset_0_0_0_1px_var(--hv2-line)] transition-colors hover:bg-white"
          >
            <MessageCircle size={15} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
            {c.actions.support.label}
          </a>
        </nav>
      </div>
    </PageHero>
  );
}
