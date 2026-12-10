"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag, Sparkles, Tag, Trash2, X, Zap } from "lucide-react";
import { ALL_CURRENCIES, useCart } from "@/components/CartContext";
import { displayTitle, productImage } from "../data";

/**
 * Cart drawer. Same state, promo logic, quantity handling and checkout hand-off as the old
 * CartDrawer; v2 styling. Esc and the backdrop close it.
 */
export function CartDrawer() {
  const {
    items,
    removeFromCart,
    addToCart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    currency,
    setCurrency,
    discountCode,
    discountPercent,
    applyDiscount,
    removeDiscount,
    totalCount,
    formattedSubtotal,
    formattedTotal,
    formatPrice,
    t,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ text: string; success: boolean } | null>(null);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCartOpen, setIsCartOpen]);

  const handleApplyPromoCode = (code: string) => {
    const res = applyDiscount(code);
    if (res.success) {
      setPromoMsg({ text: `Code ${code} applied successfully! 🎉`, success: true });
      setPromoInput("");
    } else {
      setPromoMsg({ text: res.error || "Invalid code. Try LAUNCH20 or VIKASH10", success: false });
    }
  };

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    handleApplyPromoCode(promoInput);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const activeCurrency = ALL_CURRENCIES.find((c) => c.code === currency) || ALL_CURRENCIES[0];

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="store-fade-in fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} aria-hidden="true" />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          className="store-drawer-in flex w-screen max-w-md flex-col justify-between bg-[var(--hv2-bg)] text-[var(--hv2-ink)] shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.5)] min-[2200px]:max-w-lg"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--hv2-line)] px-5 py-5 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="v2-icon-chip !h-10 !w-10">
                <ShoppingBag size={17} aria-hidden="true" />
              </span>
              <div>
                <h3 id="cart-drawer-title" className="text-[20px] leading-tight tracking-[-0.03em]">
                  {t("yourCart")}
                </h3>
                <p className="text-[12px] text-[var(--hv2-ink-soft)]">
                  {totalCount} {totalCount === 1 ? "item" : "items"} selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={currencyDropdownOpen}
                  aria-label={`Currency: ${activeCurrency.code}`}
                  onClick={() => setCurrencyDropdownOpen((prev) => !prev)}
                  className="flex h-9 items-center gap-1 rounded-full bg-[var(--hv2-card)] px-3 text-[12px] font-medium shadow-[inset_0_0_0_1px_var(--hv2-line)] transition-colors hover:bg-white"
                >
                  <span aria-hidden="true">{activeCurrency.flag}</span>
                  <span>{activeCurrency.code}</span>
                  <ChevronDown size={12} className="text-[var(--hv2-ink-soft)]" aria-hidden="true" />
                </button>

                {currencyDropdownOpen && (
                  <div className="absolute right-0 top-full z-50 mt-1.5 max-h-56 w-40 overflow-y-auto rounded-[14px] bg-[var(--hv2-dark)] p-1 text-[12px] text-white shadow-2xl ring-1 ring-white/10">
                    {ALL_CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCurrency(c.code);
                          setCurrencyDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-[10px] px-2.5 py-1.5 text-left transition-colors ${
                          currency === c.code ? "bg-white/15 font-medium text-white" : "text-white/70 hover:bg-white/10"
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span aria-hidden="true">{c.flag}</span>
                          <span>{c.code}</span>
                        </span>
                        <span className="text-[11px] text-white/50">{c.symbol}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--hv2-panel)] text-[var(--hv2-ink-2)] transition-colors hover:bg-[var(--hv2-ink-faint)]/50"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-5 sm:p-6">
            {items.length > 0 ? (
              items.map(({ item, quantity }) => {
                const title = displayTitle(item.title);
                return (
                  <div key={item.id} className="v2-card flex items-center gap-3.5 p-3">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[12px] bg-[var(--hv2-panel)]">
                      <Image src={productImage(item.image, 240)} alt={title} fill sizes="64px" className="object-cover object-top" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="truncate text-[14px] font-medium">{title}</h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          title="Remove"
                          aria-label={`Remove ${title}`}
                          className="p-1 text-[var(--hv2-ink-soft)] transition-colors hover:text-[#b42318]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-[11px] text-[var(--hv2-ink-soft)]">{item.categoryLabel}</p>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[15px] font-medium">{formatPrice(item.priceUsd)}</span>
                        <div className="flex items-center gap-1 rounded-full bg-[var(--hv2-panel)] px-1.5 py-0.5">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => {
                              if (quantity > 1) {
                                removeFromCart(item.id);
                                for (let i = 0; i < quantity - 1; i++) addToCart(item);
                              } else {
                                removeFromCart(item.id);
                              }
                            }}
                            className="p-1 text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="min-w-[16px] px-1 text-center text-[12px] font-medium">{quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => addToCart(item)}
                            className="p-1 text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-16 text-center">
                <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--hv2-panel)] text-[var(--hv2-ink-soft)]">
                  <ShoppingBag size={26} aria-hidden="true" />
                </span>
                <h4 className="text-[17px] font-medium">{t("cartEmpty")}</h4>
                <p className="v2-small mb-5 mt-1">Explore themes, Figma designs, and Shopify storefronts below.</p>
                <button type="button" onClick={() => setIsCartOpen(false)} className="v2-btn-dark">
                  {t("browseStore")}
                </button>
              </div>
            )}

            {items.length > 0 && (
              <div className="space-y-2.5 border-t border-[var(--hv2-line)] pt-4">
                {discountCode ? (
                  <div className="flex items-center justify-between rounded-[14px] bg-[var(--hv2-lime)]/35 p-2.5 text-[12px] text-[var(--hv2-green-ink)]">
                    <div className="flex items-center gap-2">
                      <Tag size={14} aria-hidden="true" />
                      <span className="font-semibold uppercase">{discountCode}</span>
                      <span className="rounded-full bg-white/60 px-2 py-0.5 text-[11px] font-medium">-{discountPercent}% OFF applied</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeDiscount();
                        setPromoMsg(null);
                      }}
                      title="Remove Coupon"
                      aria-label="Remove Coupon"
                      className="p-1 transition-colors hover:text-[#b42318]"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag size={13} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)]" aria-hidden="true" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (e.g. LAUNCH20)"
                          aria-label="Promo code"
                          className="v2-input !h-10 !rounded-full !pl-9 !text-[12px] uppercase"
                        />
                      </div>
                      <button type="submit" className="v2-btn-dark !h-10">
                        Apply
                      </button>
                    </form>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-[var(--hv2-ink-soft)]">
                      <span>Coupons:</span>
                      <button
                        type="button"
                        onClick={() => handleApplyPromoCode("LAUNCH20")}
                        className="rounded-full bg-[var(--hv2-lime)] px-2.5 py-0.5 font-medium text-[var(--hv2-ink)] transition-colors hover:bg-[var(--hv2-lime-2)]"
                      >
                        LAUNCH20 (-20%)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPromoCode("VIKASH10")}
                        className="rounded-full bg-[var(--hv2-panel)] px-2.5 py-0.5 font-medium text-[var(--hv2-ink-2)] transition-colors hover:bg-[var(--hv2-ink-faint)]/50"
                      >
                        VIKASH10 (-10%)
                      </button>
                    </div>

                    <p className="flex items-center gap-1.5 rounded-[10px] bg-[var(--hv2-panel)] px-2.5 py-1.5 text-[11px] text-[var(--hv2-ink-2)]">
                      <Sparkles size={12} className="shrink-0 text-[var(--hv2-green-ink)]" aria-hidden="true" />
                      Special offers apply only on orders above ₹5,999 ($72)
                    </p>
                  </>
                )}

                {promoMsg && (
                  <p className={`pl-1 text-[12px] font-medium ${promoMsg.success ? "text-[var(--hv2-green-ink)]" : "text-[#b42318]"}`}>
                    {promoMsg.text}
                  </p>
                )}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="space-y-4 border-t border-[var(--hv2-line)] bg-[var(--hv2-card)] p-5 sm:p-6">
              <dl className="space-y-1.5 text-[13px] text-[var(--hv2-ink-2)]">
                <div className="flex justify-between">
                  <dt>{t("subtotal")}</dt>
                  <dd className="font-medium">{formattedSubtotal}</dd>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between font-medium text-[var(--hv2-green-ink)]">
                    <dt>
                      {t("discount")} ({discountCode} - {discountPercent}%)
                    </dt>
                    <dd>-{discountPercent}%</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-[var(--hv2-line)] pt-2.5 text-[15px] font-medium text-[var(--hv2-ink)]">
                  <dt>{t("totalDue")}</dt>
                  <dd className="text-[26px] tracking-[-0.04em]">{formattedTotal}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--hv2-lime)] px-6 text-[14px] font-medium text-[var(--hv2-ink)] shadow-[0_10px_24px_-12px_rgba(150,190,20,0.9)] transition-colors hover:bg-[var(--hv2-lime-2)]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{t("proceedCheckout")}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <p className="flex items-center justify-center gap-4 text-[11px] text-[var(--hv2-ink-soft)]">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={13} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
                  {t("officialCert")}
                </span>
                <span aria-hidden="true">•</span>
                <span className="flex items-center gap-1">
                  <Zap size={13} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
                  {t("instantDelivery")}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
