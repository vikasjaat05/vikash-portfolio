"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { ALL_CURRENCIES, useCart } from "@/components/CartContext";

/**
 * Region pill (opens the country selector) and currency dropdown with live search.
 * Same state and handlers as the old StoreControlBar; restyled for the light v2 store bar.
 */
export function StoreControls() {
  const { currency, setCurrency, selectedCountry, setIsCountryModalOpen } = useCart();

  const [currOpen, setCurrOpen] = useState(false);
  const [currSearch, setCurrSearch] = useState("");
  const currRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (currRef.current && !currRef.current.contains(e.target as Node)) {
        setCurrOpen(false);
        setCurrSearch("");
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCurrOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const activeCurrency = ALL_CURRENCIES.find((c) => c.code === currency) || ALL_CURRENCIES[0];

  const filteredCurrencies = useMemo(() => {
    if (!currSearch.trim()) return ALL_CURRENCIES;
    const q = currSearch.toLowerCase().trim();
    return ALL_CURRENCIES.filter(
      (c) => c.code.toLowerCase().includes(q) || c.label.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q),
    );
  }, [currSearch]);

  const pill =
    "inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--hv2-card)] px-3.5 text-[13px] text-[var(--hv2-ink)] shadow-[inset_0_0_0_1px_var(--hv2-line)] transition-colors hover:bg-white min-[2200px]:h-12 min-[2200px]:px-5 min-[2200px]:text-[15px]";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setIsCountryModalOpen(true)}
        title="Select Country & Auto-Configure Currency"
        className={pill}
      >
        <MapPin size={14} className="text-[var(--hv2-green-ink)]" aria-hidden="true" />
        <span className="hidden font-medium sm:inline">
          {selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : "🌍 Region"}
        </span>
        <span className="sm:hidden">{selectedCountry ? selectedCountry.flag : "🌍"}</span>
      </button>

      <div ref={currRef} className="relative">
        <button
          type="button"
          aria-expanded={currOpen}
          aria-haspopup="listbox"
          onClick={() => {
            setCurrOpen((prev) => !prev);
            setCurrSearch("");
          }}
          className={pill}
        >
          <span aria-hidden="true">{activeCurrency.flag}</span>
          <span className="font-medium">{activeCurrency.code}</span>
          <span className="text-[var(--hv2-ink-soft)]">({activeCurrency.symbol})</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`text-[var(--hv2-ink-soft)] transition-transform duration-200 ${currOpen ? "rotate-180" : ""}`}
          />
        </button>

        {currOpen && (
          <div className="store-pop-in absolute right-0 top-full z-30 mt-2 w-64 rounded-[18px] bg-[var(--hv2-dark)] p-2.5 text-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <div className="relative mb-2">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={currSearch}
                onChange={(e) => setCurrSearch(e.target.value)}
                placeholder="Search currency..."
                aria-label="Search currency"
                className="w-full rounded-full bg-white/10 py-2 pl-8 pr-8 text-[13px] text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-[var(--hv2-lime)]"
              />
              {currSearch && (
                <button
                  type="button"
                  onClick={() => setCurrSearch("")}
                  aria-label="Clear currency search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <p className="hv2-mono px-2 py-1 text-[10px] text-white/40">Select Currency</p>

            <div className="mt-1 max-h-60 space-y-0.5 overflow-y-auto" role="listbox" aria-label="Currency">
              {filteredCurrencies.length > 0 ? (
                filteredCurrencies.map((curr) => {
                  const isSelected = currency === curr.code;
                  return (
                    <button
                      key={curr.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setCurrency(curr.code);
                        setCurrOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-[12px] px-3 py-2 text-[13px] transition-colors ${
                        isSelected ? "bg-white/[0.12] text-white" : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base" aria-hidden="true">
                          {curr.flag}
                        </span>
                        <span className="font-medium">{curr.code}</span>
                        <span className="text-[12px] text-white/50">({curr.symbol})</span>
                      </span>
                      {isSelected && <Check size={14} className="text-[var(--hv2-lime)]" aria-hidden="true" />}
                    </button>
                  );
                })
              ) : (
                <p className="py-3 text-center text-[13px] text-white/40">No currency found</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
