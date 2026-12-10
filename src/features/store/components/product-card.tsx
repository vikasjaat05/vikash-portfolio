"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { Check, Eye, Flame, Plus, ShoppingBag } from "lucide-react";
import type { StoreItem } from "@/data/store-items";
import { STORE_CATALOG, displayTitle, productImage } from "../data";

interface ProductCardProps {
  item: StoreItem;
  priceDisplay: string;
  comparePriceDisplay: string;
  isAdded: boolean;
  onPreview: () => void;
  onAdd: (e: MouseEvent) => void;
  onBuyNow: (e: MouseEvent) => void;
}

/** One catalogue product. Presentational only: prices and handlers come from the catalog. */
export function ProductCard({ item, priceDisplay, comparePriceDisplay, isAdded, onPreview, onAdd, onBuyNow }: ProductCardProps) {
  const title = displayTitle(item.title);
  return (
    <article className="store-product v2-card flex h-full flex-col overflow-hidden p-2 transition-transform duration-500 motion-safe:hover:-translate-y-1">
      <div className="overflow-hidden rounded-[14px] bg-[var(--hv2-panel)]">
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-[var(--hv2-ink-soft)]">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--hv2-ink-faint)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--hv2-ink-faint)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--hv2-ink-faint)]" />
          </span>
          <span className="truncate rounded-full bg-[var(--hv2-card)] px-2.5 py-0.5 text-[11px]">
            {item.category === "shopify" ? STORE_CATALOG.domainShopify : STORE_CATALOG.domainDefault}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-[var(--hv2-green-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--hv2-green-ink)]" aria-hidden="true" />
            {STORE_CATALOG.browserVersion}
          </span>
        </div>

        <div className="group relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={productImage(item.image)}
            alt={title}
            fill
            sizes="(min-width: 3200px) 720px, (min-width: 2560px) 560px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 92vw"
            className="store-product__img object-cover object-top"
          />

          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[var(--hv2-ink)] shadow-sm">
              {item.categoryLabel}
            </span>
            {item.popular && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--hv2-lime)] px-2.5 py-1 text-[12px] font-medium text-[var(--hv2-ink)] shadow-sm">
                <Flame size={12} aria-hidden="true" />
                {STORE_CATALOG.bestseller}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onPreview}
            className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-[var(--hv2-dark)] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7)] transition-[opacity,transform,background-color] duration-300 hover:bg-[var(--hv2-green)] focus-visible:opacity-100 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
          >
            <Eye size={15} className="text-[var(--hv2-lime)]" aria-hidden="true" />
            {STORE_CATALOG.livePreview}
            <span className="sr-only">: {title}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5 sm:px-4">
        <h3 className="text-balance text-[clamp(20px,1.5vw,30px)] leading-[1.15] tracking-[-0.03em] text-[var(--hv2-ink)]">{title}</h3>
        <p className="v2-small mt-2 line-clamp-2">{item.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {item.techStack.map((tag) => (
            <li key={tag} className="rounded-full bg-[var(--hv2-panel)] px-2.5 py-0.5 text-[12px] text-[var(--hv2-ink-2)]">
              {tag}
            </li>
          ))}
        </ul>

        <ul className="mt-5 space-y-2 border-t border-[var(--hv2-line)] pt-4">
          {item.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-center gap-2 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]">
              <Check size={14} className="shrink-0 text-[var(--hv2-green-ink)]" strokeWidth={2.5} aria-hidden="true" />
              <span className="truncate">{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
          <div>
            <p className="flex items-center gap-2">
              <span className="text-[12px] text-[var(--hv2-ink-soft)] line-through">{comparePriceDisplay}</span>
              <span className="rounded-full bg-[var(--hv2-lime)]/40 px-2 py-0.5 text-[11px] font-medium text-[var(--hv2-green-ink)]">
                {STORE_CATALOG.save}
              </span>
            </p>
            <p className="mt-0.5 text-[30px] font-medium leading-none tracking-[-0.04em] text-[var(--hv2-ink)] min-[2200px]:text-[38px]">
              {priceDisplay}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAdd}
              title={STORE_CATALOG.addTitle}
              aria-label={`${STORE_CATALOG.addTitle}: ${title}`}
              className={`inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium transition-colors ${
                isAdded
                  ? "bg-[var(--hv2-green)] text-white"
                  : "bg-[var(--hv2-panel)] text-[var(--hv2-ink)] hover:bg-[var(--hv2-ink-faint)]/50"
              }`}
            >
              {isAdded ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
              <span>{isAdded ? STORE_CATALOG.added : STORE_CATALOG.add}</span>
            </button>
            <button
              type="button"
              onClick={onBuyNow}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--hv2-lime)] px-4 text-[14px] font-medium text-[var(--hv2-ink)] shadow-[0_8px_20px_-10px_rgba(150,190,20,0.9)] transition-colors hover:bg-[var(--hv2-lime-2)]"
            >
              <ShoppingBag size={15} aria-hidden="true" />
              {STORE_CATALOG.buyNow}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
