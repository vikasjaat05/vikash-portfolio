"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { ChevronDown, Search, ShieldCheck, Star, X, Zap } from "lucide-react";
import DualDevicePreviewModal from "@/components/DualDevicePreviewModal";
import { useCart } from "@/components/CartContext";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { STORE_CATEGORIES, STORE_ITEMS, type StoreCategory, type StoreItem } from "@/data/store-items";
import { STORE_CATALOG, type SortKey } from "../data";
import { BespokeCard } from "./bespoke-card";
import { FloatingCart } from "./floating-cart";
import { ProductCard } from "./product-card";
import { StorePortal } from "./store-portal";

const parseNum = (priceStr: string) => {
  const num = parseFloat(priceStr.replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num;
};

const isItemInCat = (item: StoreItem, catKey: StoreCategory) => {
  if (catKey === "all") return true;
  if (catKey === "theme") return item.category === "theme" || item.category === "marketing";
  if (catKey === "marketing") return item.category === "marketing" || item.categoryLabel.toLowerCase().includes("marketing");
  return item.category === catKey;
};

const SORT_KEYS: readonly SortKey[] = ["featured", "price-asc", "price-desc"];
const toSortKey = (value: string): SortKey => SORT_KEYS.find((k) => k === value) ?? "featured";

/**
 * Store catalogue: category chips, search, sort, product grid, the bespoke card and the
 * device preview. Filtering, prices, add to cart and buy now behave exactly as before.
 * Grid: 1 column on phones (cards carry a lot of buying detail), 2 from 640px, 3 from 1024px.
 */
export function StoreCatalog() {
  const { addToCart, setIsCheckoutOpen, formatPrice } = useCart();
  const [activeCategory, setActiveCategory] = useState<StoreCategory>("all");
  const [previewItem, setPreviewItem] = useState<StoreItem | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  const [internalSearch, setInternalSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("featured");

  const filteredItems = useMemo(() => {
    const q = internalSearch.trim().toLowerCase();
    let result = STORE_ITEMS.filter((item) => {
      const matchCat = isItemInCat(item, activeCategory);
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.techStack.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => parseNum(a.priceUsd) - parseNum(b.priceUsd));
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => parseNum(b.priceUsd) - parseNum(a.priceUsd));
    }
    return result;
  }, [activeCategory, internalSearch, sortBy]);

  const handleAddToCart = (item: StoreItem, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  const handleBuyNow = (item: StoreItem, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(item);
    setIsCheckoutOpen(true);
  };

  const t = STORE_CATALOG.trust;

  return (
    <Section id="catalog" labelledBy="catalog-title" tone="panel" className="scroll-mt-24">
      <SectionHeading id="catalog-title" title={STORE_CATALOG.title} text={STORE_CATALOG.text} />

      <Reveal as="ul" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]">
        <li className="flex items-center gap-1.5">
          <Star size={14} className="fill-[var(--hv2-ink)] text-[var(--hv2-ink)]" aria-hidden="true" />
          <span className="font-medium text-[var(--hv2-ink)]">{t.rating}</span> {t.ratingNote}
        </li>
        <li className="flex items-center gap-1.5">
          <Zap size={14} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
          {t.delivery}
        </li>
        <li className="flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
          {t.freedom}
        </li>
      </Reveal>

      <div className="mt-10 flex flex-col gap-2 rounded-[22px] bg-[var(--hv2-card)] p-2 shadow-[inset_0_0_0_1px_var(--hv2-line)] md:rounded-[28px] min-[1700px]:flex-row min-[1700px]:items-center min-[1700px]:justify-between min-[1700px]:rounded-full">
        <div className="store-chips flex items-center gap-1.5 overflow-x-auto p-0.5 md:flex-wrap md:overflow-visible" role="group" aria-label="Filter by category">
          {STORE_CATEGORIES.map((cat) => {
            const count = STORE_ITEMS.filter((i) => isItemInCat(i, cat.key)).length;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13px] font-medium transition-colors min-[2200px]:h-12 min-[2200px]:text-[15px] ${
                  isActive ? "bg-[var(--hv2-dark)] text-white" : "text-[var(--hv2-ink-2)] hover:bg-[var(--hv2-panel)]"
                }`}
              >
                {cat.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                    isActive ? "bg-[var(--hv2-lime)] text-[var(--hv2-ink)]" : "bg-[var(--hv2-panel)] text-[var(--hv2-ink-soft)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 p-0.5 md:justify-end">
          <div className="relative min-w-0 flex-1 md:w-72 md:flex-none min-[2200px]:w-80">
            <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)]" aria-hidden="true" />
            <input
              type="text"
              value={internalSearch}
              onChange={(e) => setInternalSearch(e.target.value)}
              placeholder={STORE_CATALOG.searchPlaceholder}
              aria-label={STORE_CATALOG.searchPlaceholder}
              className="v2-input !h-10 !rounded-full !pl-10 !pr-9 !text-[13px] min-[2200px]:!h-12 min-[2200px]:!text-[15px]"
            />
            {internalSearch && (
              <button
                type="button"
                onClick={() => setInternalSearch("")}
                title={STORE_CATALOG.clearSearch}
                aria-label={STORE_CATALOG.clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(toSortKey(e.target.value))}
              aria-label={STORE_CATALOG.sortLabel}
              className="h-10 cursor-pointer appearance-none rounded-full bg-[var(--hv2-panel)] pl-4 pr-9 text-[13px] font-medium text-[var(--hv2-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--hv2-ink)] min-[2200px]:h-12 min-[2200px]:text-[15px]"
            >
              {STORE_CATALOG.sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 min-[2200px]:gap-8">
          {filteredItems.map((item) => {
            const originalUsdNum = Math.round(parseNum(item.priceUsd) * 1.5);
            const comparePriceDisplay = formatPrice(
              `$${originalUsdNum}`,
              item.priceInr ? `₹${Math.round(parseNum(item.priceInr) * 1.5).toLocaleString("en-IN")}` : undefined,
            );
            return (
              <ProductCard
                key={item.id}
                item={item}
                priceDisplay={formatPrice(item.priceUsd, item.priceInr)}
                comparePriceDisplay={comparePriceDisplay}
                isAdded={!!addedItemIds[item.id]}
                onPreview={() => setPreviewItem(item)}
                onAdd={(e) => handleAddToCart(item, e)}
                onBuyNow={(e) => handleBuyNow(item, e)}
              />
            );
          })}
          <BespokeCard />
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="v2-h3">{STORE_CATALOG.emptyTitle}</h3>
          <p className="v2-small mt-2">{STORE_CATALOG.emptyText}</p>
        </div>
      )}

      <StorePortal>
        <DualDevicePreviewModal
          item={previewItem}
          onClose={() => setPreviewItem(null)}
          onAddToCart={(item) => handleAddToCart(item)}
          onBuyNow={(item) => {
            handleAddToCart(item);
            setPreviewItem(null);
            setIsCheckoutOpen(true);
          }}
          formatPrice={formatPrice}
          isAdded={previewItem ? !!addedItemIds[previewItem.id] : false}
        />
        <FloatingCart />
      </StorePortal>
    </Section>
  );
}
