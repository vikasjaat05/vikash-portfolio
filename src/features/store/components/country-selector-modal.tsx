"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Coins, Search, ShieldCheck, X } from "lucide-react";
import { ALL_COUNTRIES, useCart, type CountryInfo } from "@/components/CartContext";
import { POPULAR_COUNTRIES } from "../data";

/**
 * First-visit country / currency selector. Same state and handlers as the old
 * CountrySelectorModal (selectCountry stores the choice); v2 styling, Esc closes it.
 */
export function CountrySelectorModal() {
  const { isCountryModalOpen, setIsCountryModalOpen, selectCountry, selectedCountry } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return ALL_COUNTRIES;
    const q = searchQuery.toLowerCase().trim();
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q) ||
        c.currencyLabel.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  useEffect(() => {
    if (!isCountryModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCountryModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCountryModalOpen, setIsCountryModalOpen]);

  const handleSelect = (country: CountryInfo) => {
    selectCountry(country);
  };

  if (!isCountryModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div
        className="store-fade-in fixed inset-0 bg-black/55 backdrop-blur-sm"
        onClick={() => setIsCountryModalOpen(false)}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="country-modal-title"
        className="store-pop-in relative z-10 my-8 w-full max-w-lg rounded-[28px] bg-[var(--hv2-bg)] p-6 text-[var(--hv2-ink)] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] sm:p-8"
      >
        <button
          type="button"
          onClick={() => setIsCountryModalOpen(false)}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--hv2-panel)] text-[var(--hv2-ink-2)] transition-colors hover:bg-[var(--hv2-ink-faint)]/50"
        >
          <X size={16} />
        </button>

        <div className="mb-6 pr-10">
          <h3 id="country-modal-title" className="text-[clamp(26px,2vw,34px)] leading-tight tracking-[-0.04em]">
            Select Your Country
          </h3>
          <p className="v2-small mt-2">
            Prices and checkout will automatically update in your local currency. You can adjust this anytime from the top bar.
          </p>
        </div>

        <div className="relative mb-4">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your country or currency (e.g. India, USA, INR, GBP)..."
            aria-label="Search your country or currency"
            className="v2-input !rounded-full !pl-11 !pr-10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {!searchQuery && (
          <div className="mb-4">
            <p className="v2-small mb-2">Popular Regions</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_COUNTRIES.filter((c) => POPULAR_COUNTRIES.includes(c.code)).map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelect(c)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-card)] px-3 py-1.5 text-[13px] shadow-[inset_0_0_0_1px_var(--hv2-line)] transition-colors hover:bg-white"
                >
                  <span aria-hidden="true">{c.flag}</span>
                  <span className="font-medium">{c.name}</span>
                  <span className="text-[11px] text-[var(--hv2-green-ink)]">{c.currency}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => {
              const isSelected = selectedCountry?.code === country.code;
              return (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleSelect(country)}
                  className={`flex w-full items-center justify-between rounded-[16px] p-3 text-left transition-colors ${
                    isSelected ? "bg-[var(--hv2-dark)] text-white" : "bg-[var(--hv2-card)] hover:bg-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="shrink-0 text-2xl" aria-hidden="true">
                      {country.flag}
                    </span>
                    <span>
                      <span className="block text-[14px] font-medium">{country.name}</span>
                      <span className={`mt-0.5 flex items-center gap-1.5 text-[12px] ${isSelected ? "text-white/60" : "text-[var(--hv2-ink-soft)]"}`}>
                        <Coins size={11} aria-hidden="true" />
                        <span>Currency:</span>
                        <strong className={`font-medium ${isSelected ? "text-white" : "text-[var(--hv2-ink)]"}`}>{country.currencyLabel}</strong>
                      </span>
                    </span>
                  </span>
                  {isSelected ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)]">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--hv2-panel)] text-[var(--hv2-ink-soft)]">
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })
          ) : (
            <p className="py-8 text-center text-[14px] text-[var(--hv2-ink-soft)]">No country matched &ldquo;{searchQuery}&rdquo;</p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--hv2-line)] pt-4 text-[12px] text-[var(--hv2-ink-soft)]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
            Live Currency Conversion
          </span>
          <button
            type="button"
            onClick={() => setIsCountryModalOpen(false)}
            className="text-[var(--hv2-ink-2)] underline underline-offset-2 transition-colors hover:text-[var(--hv2-ink)]"
          >
            Continue with USD ($)
          </button>
        </div>
      </div>
    </div>
  );
}
