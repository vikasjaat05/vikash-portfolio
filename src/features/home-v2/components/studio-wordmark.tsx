import { STUDIO } from "../data";
import { LogoMark } from "@/components/v2/icons";

const LAYERS = [-6, -4, -2, 0, 2, 4, 6];

/** Big "Vikash [spinning mark] Studio" line that sits above the call-to-action card. */
export function StudioWordmark() {
  return (
    <section aria-label="Vikash Studio" className="overflow-hidden pb-10 pt-16 sm:pt-24">
      <div className="hv2-container">
        <div className="flex items-center justify-between gap-4 text-[clamp(48px,10.5vw,230px)] font-medium leading-[0.9] tracking-[-0.06em]">
          <span>{STUDIO.left}</span>
          <span aria-hidden="true" className="relative inline-flex h-[0.8em] w-[0.6em] shrink-0 items-center justify-center [perspective:600px]">
            <span className="hv2-spin3d relative block h-full w-full">
              {LAYERS.map((z) => (
                <span
                  key={z}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `translateZ(${z}px)`,
                    color: z === 6 ? "#d4f53c" : z === -6 ? "#9fd23a" : "#4f9f2e",
                  }}
                >
                  <LogoMark size={120} className="h-[0.62em] w-[0.62em]" />
                </span>
              ))}
            </span>
          </span>
          <span>{STUDIO.right}</span>
        </div>
        <div className="mt-6 flex justify-between gap-4">
          <span className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)]">{STUDIO.captionLeft}</span>
          <span className="hv2-mono text-right text-[11px] text-[var(--hv2-ink-soft)]">{STUDIO.captionRight}</span>
        </div>
      </div>
    </section>
  );
}
