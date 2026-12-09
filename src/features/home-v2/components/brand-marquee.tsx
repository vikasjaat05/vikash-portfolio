import type { CSSProperties } from "react";
import { BRANDS, BRANDS_LABEL, type BrandMark } from "../data";

const STYLE: Record<BrandMark["style"], string> = {
  serif: "font-[family-name:var(--hv2-serif)] text-[26px] tracking-[-0.01em] italic",
  wide: "text-[17px] font-semibold uppercase tracking-[0.18em]",
  bold: "text-[21px] font-semibold tracking-[-0.04em]",
  mono: "hv2-mono text-[15px]",
  light: "text-[24px] font-normal tracking-[-0.02em]",
};

/** Client names as greyscale wordmarks (no client logo files exist in the repo). */
export function BrandMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div className="mt-20 sm:mt-24">
      <div className="hv2-container">
        <p className="hv2-label">{BRANDS_LABEL}</p>
      </div>
      <div className="hv2-marquee-wrap hv2-fade-x mt-6 overflow-hidden">
        <ul className="hv2-marquee items-center" style={{ "--hv2-speed": "48s" } as CSSProperties}>
          {row.map((brand, i) => (
            <li
              key={`${brand.name}-${i}`}
              aria-hidden={i >= BRANDS.length ? "true" : undefined}
              className={`flex h-14 shrink-0 items-center px-8 text-[#8d928a] sm:px-12 ${STYLE[brand.style]}`}
            >
              {brand.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
