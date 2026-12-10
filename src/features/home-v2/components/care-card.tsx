import { Check } from "lucide-react";
import { SUPPORT } from "../data";
import { LogoMark } from "@/components/v2/icons";

/** "I don't disappear after launch" card with status rows passing a lime brand band. */
export function CareCard() {
  const { care } = SUPPORT;
  const top = care.statusRows.slice(0, 3);
  const bottom = care.statusRows.slice(3);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-[var(--hv2-card)] shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
      <div aria-hidden="true" className="relative h-[290px] overflow-hidden bg-[#0f4a2c] sm:h-[320px]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 60% at 20% 50%, #c6ee2f 0%, #57a82a 45%, #0d4a2a 100%)",
          }}
        />
        {/* top paper with fading rows */}
        <div className="absolute inset-x-0 top-0 h-[40%] overflow-hidden rounded-b-[30px] bg-[var(--hv2-card)]">
          <ul className="hv2-status-track px-10 pt-4">
            {[...top, ...top].map((row, i) => (
              <li key={i} className="flex h-12 items-center gap-3 border-b border-[var(--hv2-line)] text-[13px] text-[#a7aca4]">
                <span className="h-4 w-4 rounded-full border border-[#c9cdc5]" />
                {row.label} · {row.value}
              </li>
            ))}
          </ul>
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--hv2-card)] via-transparent to-transparent" />
        </div>
        {/* brand band */}
        <div className="absolute inset-x-0 top-[40%] flex h-[20%] items-center justify-center gap-2 text-white">
          <LogoMark size={20} />
          <span className="hv2-mono text-[13px] tracking-[0.3em]">VIKASH</span>
        </div>
        {/* bottom paper with checked rows */}
        <div className="absolute inset-x-0 bottom-0 h-[40%] overflow-hidden rounded-t-[30px] bg-[var(--hv2-card)]">
          <ul className="hv2-status-track px-10 pt-3" style={{ animationDuration: "14s" }}>
            {[...bottom, ...bottom].map((row, i) => (
              <li key={i} className="flex h-12 items-center gap-3 border-b border-[var(--hv2-line)] text-[13px] font-medium text-[var(--hv2-ink-2)]">
                <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-[var(--hv2-lime)] text-[var(--hv2-ink)]">
                  <Check size={11} strokeWidth={3} />
                </span>
                {row.label} · <span className="font-normal text-[var(--hv2-ink-soft)]">{row.value}</span>
              </li>
            ))}
          </ul>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--hv2-card)]" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)]">{care.label}</p>
        <h3 className="mt-3 text-[clamp(28px,2.6vw,38px)] leading-[1.05]">
          {care.headingLines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h3>
        <p className="mt-4 max-w-[26rem] text-[15px] leading-relaxed text-[var(--hv2-ink-soft)]">{care.text}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {care.tags.map((t) => (
            <li key={t} className="hv2-tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
