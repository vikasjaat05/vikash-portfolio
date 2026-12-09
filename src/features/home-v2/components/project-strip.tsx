import type { CSSProperties } from "react";
import { PROJECT_STRIP } from "../data";
import { StripTile } from "./strip-tile";

/** Endless strip of project mockups under the call-to-action card. */
export function ProjectStrip() {
  return (
    <section aria-label="More projects" className="pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="hv2-marquee-wrap overflow-hidden">
        <div className="hv2-marquee h-[210px] gap-2 pr-2 sm:h-[300px]" style={{ "--hv2-speed": "60s" } as CSSProperties}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex h-full gap-2" aria-hidden={copy === 1 ? "true" : undefined}>
              {PROJECT_STRIP.map((tile) => (
                <StripTile key={`${copy}-${tile.src}`} tile={tile} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
