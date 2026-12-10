"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { Container } from "@/components/v2/container";
import { RECENT_PURCHASES } from "../data";
import { StoreControls } from "./store-controls";

/**
 * Top bar of the store: rotating recent-sale ticker on the left, region, currency and the
 * cart button on the right. Sits under the pill navbar, above the hero.
 */
export function StoreBar() {
  const { setIsCartOpen, totalCount, t } = useCart();
  const [purchaseIndex, setPurchaseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPurchaseIndex((prev) => (prev + 1) % RECENT_PURCHASES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = RECENT_PURCHASES[purchaseIndex];

  return (
    <div className="pt-[104px] sm:pt-[120px] lg:pt-[128px] min-[3000px]:pt-[180px]">
      <Container className="flex flex-col-reverse items-start justify-between gap-3 md:flex-row md:items-center">
        <p
          key={current.item}
          className="store-ticker-in inline-flex max-w-full items-center gap-2 rounded-full bg-[var(--hv2-card)] px-3.5 py-2 text-[13px] text-[var(--hv2-ink-2)] shadow-[inset_0_0_0_1px_var(--hv2-line)] min-[2200px]:text-[15px]"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--hv2-lime-2)] opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--hv2-green-ink)]" />
          </span>
          <span className="hv2-mono shrink-0 text-[10px] text-[var(--hv2-ink-soft)]">{current.time}:</span>
          <span className="truncate">
            {current.name} acquired <strong className="font-medium text-[var(--hv2-ink)]">{current.item}</strong>
          </span>
        </p>

        <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-end">
          <StoreControls />
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--hv2-dark)] pl-3.5 pr-2 text-[13px] font-medium text-white transition-colors hover:bg-[var(--hv2-green)] min-[2200px]:h-12 min-[2200px]:text-[15px]"
          >
            <ShoppingBag size={15} aria-hidden="true" />
            <span>{t("cart")}</span>
            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                totalCount > 0 ? "bg-[var(--hv2-lime)] text-[var(--hv2-ink)]" : "bg-white/10 text-white/60"
              }`}
            >
              {totalCount}
            </span>
          </button>
        </div>
      </Container>
    </div>
  );
}
