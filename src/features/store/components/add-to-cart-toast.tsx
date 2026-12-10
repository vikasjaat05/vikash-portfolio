"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { displayTitle, productImage } from "../data";

/** "Added to bag" toast. Same state as the old AddToCartToast; v2 styling. */
export function AddToCartToast() {
  const { toast, dismissToast, setIsCartOpen, totalCount } = useCart();
  if (!toast) return null;
  const title = displayTitle(toast.item.title);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-[80px] z-[70] flex justify-center sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2"
    >
      <div
        key={toast.item.id}
        className="store-pop-in pointer-events-auto flex w-full max-w-[440px] items-center gap-3 rounded-[20px] bg-[var(--hv2-dark)] py-2 pl-2 pr-2.5 text-white shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/10 sm:w-auto"
      >
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[12px] bg-white/10">
          <Image src={productImage(toast.item.image, 200)} alt="" fill sizes="44px" className="object-cover object-top" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="flex items-center gap-1.5 text-[12px] text-[var(--hv2-lime)]">
            <CheckCircle2 size={13} aria-hidden="true" />
            Added to Bag
          </span>
          <span className="block truncate text-[13px] font-medium text-white sm:max-w-[240px]">{title}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            dismissToast();
            setIsCartOpen(true);
          }}
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[var(--hv2-lime)] px-3.5 text-[13px] font-medium text-[var(--hv2-ink)] transition-colors hover:bg-[var(--hv2-lime-2)]"
        >
          View Bag ({totalCount})
          <ArrowRight size={13} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss"
          className="p-1 text-white/45 transition-colors hover:text-white"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
