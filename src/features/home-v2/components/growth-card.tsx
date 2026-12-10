import type { CSSProperties } from "react";
import { User } from "lucide-react";
import { SUPPORT } from "../data";
import { LogoMark } from "@/components/v2/icons";

const VISITORS = [
  { left: "18%", top: "18%", tx: "88px", ty: "128px", bg: "#f2d7a8", delay: "0s" },
  { left: "34%", top: "8%", tx: "42px", ty: "138px", bg: "#c9d8f2", delay: "0.6s" },
  { left: "50%", top: "22%", tx: "0px", ty: "110px", bg: "#e3e7df", delay: "1.2s" },
  { left: "66%", top: "6%", tx: "-42px", ty: "142px", bg: "#d4f53c", delay: "1.8s" },
  { left: "80%", top: "20%", tx: "-86px", ty: "122px", bg: "#f2c9c3", delay: "2.4s" },
  { left: "44%", top: "40%", tx: "16px", ty: "64px", bg: "#cfe8d6", delay: "3s" },
];

/** Optional growth service: visitors drop through a funnel into the brand mark as new leads. */
export function GrowthCard() {
  const { growth } = SUPPORT;
  return (
    <article className="h-full rounded-[30px] bg-[linear-gradient(160deg,#d4f53c_0%,rgba(212,245,60,0.25)_30%,rgba(255,255,255,0)_55%)] p-[2px] shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
      <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-[var(--hv2-card)]">
        <div aria-hidden="true" className="relative h-[290px] sm:h-[320px]">
          <div
            className="absolute left-1/2 top-0 h-[64%] w-[86%] -translate-x-1/2"
            style={{
              clipPath: "polygon(0 0, 100% 0, 58% 100%, 42% 100%)",
              background: "linear-gradient(180deg, rgba(18,20,18,0.07), rgba(18,20,18,0.02))",
            }}
          />
          {VISITORS.map((v, i) => (
            <span
              key={i}
              className="hv2-drop absolute flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full text-[var(--hv2-ink)] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.4)]"
              style={
                {
                  left: v.left,
                  top: v.top,
                  background: v.bg,
                  "--tx": v.tx,
                  "--ty": v.ty,
                  "--hv2-delay": v.delay,
                } as CSSProperties
              }
            >
              <User size={15} strokeWidth={2} />
            </span>
          ))}
          <div className="absolute left-1/2 top-[60%] flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#8bd34a,#1d6b2f)] text-white shadow-[0_0_0_6px_rgba(212,245,60,0.25),0_16px_30px_-12px_rgba(11,70,51,0.8)]">
            <LogoMark size={28} />
          </div>
          <div className="absolute left-1/2 top-[84%] -translate-x-1/2 text-center text-[12px]">
            <p className="hv2-lead flex items-center gap-1.5 font-medium text-[var(--hv2-ink)]">
              <User size={12} />
              New lead
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-7 sm:p-9">
          <p className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)]">{growth.label}</p>
          <h3 className="mt-3 text-[clamp(28px,2.6vw,38px)] leading-[1.05]">{growth.title}</h3>
          <p className="mt-4 max-w-[24rem] text-[15px] leading-relaxed text-[var(--hv2-ink-soft)]">{growth.text}</p>
          <p className="mt-auto pt-8 text-[13px] text-[var(--hv2-ink-soft)]">{growth.note}</p>
        </div>
      </div>
    </article>
  );
}
