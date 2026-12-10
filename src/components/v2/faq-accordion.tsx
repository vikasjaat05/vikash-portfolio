"use client";

import { useId, useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";
import { LogoMark } from "./icons";

export interface FaqAccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
  /** Show "01", "02" before each question. Off by default (design rule 3); the homepage uses it. */
  numbered?: boolean;
  /** Stack the folders as you scroll on desktop. Turn off for long lists or narrow columns. */
  stacked?: boolean;
  /** Index opened on first render, or null for all closed. */
  defaultOpen?: number | null;
}

/**
 * Folder-style FAQ: a dark folder back with a light tabbed card in front. Opening an item
 * slides the answer up out of the folder. On desktop the folders stack as you scroll.
 */
export function FaqAccordion({ items, numbered = false, stacked = true, defaultOpen = 0 }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <ol className="space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${baseId}-faq-${i}`;
        return (
          <li
            key={item.question}
            className={stacked ? "lg:sticky" : undefined}
            style={stacked ? ({ top: `calc(104px + ${i * 14}px)`, zIndex: i + 1 } as CSSProperties) : undefined}
          >
            <div className="rounded-[18px] bg-[var(--hv2-dark)] pt-[24px] shadow-[0_26px_40px_-28px_rgba(0,0,0,0.65)]">
              <div
                id={id}
                role="region"
                aria-label={item.question}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mx-2 mb-3 -mt-2 rounded-[14px] bg-white px-5 pb-5 pt-4">
                    <p className="flex items-center gap-2 text-[12px] font-medium text-[var(--hv2-ink)]">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--hv2-dark)] text-white">
                        <LogoMark size={12} />
                      </span>
                      Vikash
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--hv2-ink-2)]">{item.answer}</p>
                  </div>
                </div>
              </div>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="hv2-tabbed flex w-full items-center gap-4 bg-[linear-gradient(180deg,#f6f7f4,#e7e9e3)] px-5 py-5 text-left [--body-r:18px] [--tab-h:18px] [--tab-r:9px] [--tab-w:34%] sm:gap-5 sm:px-6"
                >
                  {numbered && (
                    <span className="text-[24px] font-medium tracking-[-0.03em] text-[var(--hv2-ink)] sm:text-[28px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span className="flex-1 text-[16px] font-medium tracking-[-0.02em] text-[var(--hv2-ink)] sm:text-[18px]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                      isOpen
                        ? "rotate-45 bg-[var(--hv2-lime)] text-[var(--hv2-ink)] shadow-[0_6px_16px_-6px_rgba(190,230,30,0.9)]"
                        : "bg-[var(--hv2-dark)] text-white"
                    }`}
                  >
                    <Plus size={18} strokeWidth={2.2} />
                  </span>
                </button>
              </h3>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
