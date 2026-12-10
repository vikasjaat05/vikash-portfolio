"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";

/**
 * Floating cart pill, shown while the cart has items. Sits right above the site's floating
 * chat button so the two never overlap.
 */
export function FloatingCart() {
  const { totalCount, setIsCartOpen, formattedTotal, t } = useCart();
  if (totalCount === 0) return null;

  return (
    <div className="store-pop-in fixed bottom-[80px] right-4 z-40 sm:bottom-[92px] sm:right-6">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="group flex items-center gap-3 rounded-full bg-[var(--hv2-dark)] py-2 pl-2 pr-4 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-transform duration-300 motion-safe:hover:-translate-y-0.5"
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)]">
          <ShoppingBag size={16} aria-hidden="true" />
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-[var(--hv2-ink)]">
            {totalCount}
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[11px] text-white/60">{t("viewCart")}</span>
          <span className="text-[14px] font-medium">{formattedTotal}</span>
        </span>
        <ArrowRight size={15} className="text-white/60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </div>
  );
}
