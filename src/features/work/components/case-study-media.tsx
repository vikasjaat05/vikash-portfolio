import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";
import { CASE_STUDY } from "../data";
import { cldUrl, plainDashes } from "../lib/project-utils";
import { ProjectBadges } from "./project-badges";

/** Case study banner: the project screenshot (first-screen image, preloaded) or a colour panel, with badges. */
export function CaseStudyMedia({ item }: { item: PortfolioItem }) {
  const title = plainDashes(item.title);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--v2-radius-lg)] bg-[var(--hv2-dark)] sm:aspect-[16/9] lg:aspect-[21/9]">
      {item.imageUrl ? (
        <Image
          src={cldUrl(item.imageUrl, 2400)}
          alt={title}
          fill
          preload
          sizes="(min-width: 3200px) 2240px, (min-width: 2560px) 1760px, (min-width: 1920px) 1520px, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center p-8 text-center"
          style={{ background: `linear-gradient(150deg, ${item.color}, #2a2e28)` }}
        >
          <span className="text-[clamp(36px,5vw,110px)] font-medium tracking-[-0.045em] text-white">{title}</span>
        </div>
      )}
      <ProjectBadges
        item={item}
        wipLabel={CASE_STUDY.wip}
        passwordPrefix={CASE_STUDY.passwordPrefix}
        size="md"
        className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6"
      />
    </div>
  );
}
