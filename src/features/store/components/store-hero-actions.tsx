"use client";

import { useState, type MouseEvent } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { LimeCta } from "@/components/v2/lime-cta";
import { STORE_ITEMS } from "@/data/store-items";
import { STORE_HERO } from "../data";

/** Hero buttons: jump to the catalog, and quick-add the flagship item (same behaviour as before). */
export function StoreHeroActions() {
  const { addToCart, formatPrice, t } = useCart();
  const [addedFlagship, setAddedFlagship] = useState(false);
  const flagshipItem = STORE_ITEMS[0];

  const handleAddFlagship = (e?: MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(flagshipItem);
    setAddedFlagship(true);
    setTimeout(() => setAddedFlagship(false), 2000);
  };

  return (
    <>
      <LimeCta href="#catalog" label={STORE_HERO.exploreCatalog} />
      <button
        type="button"
        onClick={handleAddFlagship}
        className={`inline-flex h-12 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors min-[2200px]:h-14 min-[2200px]:text-[16px] ${
          addedFlagship
            ? "bg-[var(--hv2-green)] text-white"
            : "bg-[var(--hv2-card)] text-[var(--hv2-ink)] shadow-[inset_0_0_0_1px_var(--hv2-line)] hover:bg-white"
        }`}
      >
        {addedFlagship ? (
          <>
            <Check size={16} aria-hidden="true" />
            <span>{t("added")}</span>
          </>
        ) : (
          <>
            <Plus size={16} aria-hidden="true" />
            <span>
              {t("quickAdd")} ({formatPrice(flagshipItem.priceUsd, flagshipItem.priceInr)})
            </span>
          </>
        )}
      </button>
    </>
  );
}
