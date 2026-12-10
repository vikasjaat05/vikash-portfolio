"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { STICKY_PROJECTS, type StickyProject } from "@/data/stickyProjects";
import { LimeCta } from "@/components/v2/lime-cta";
import { SHOWCASE } from "../data";
import { cldUrl, plainDashes } from "../lib/project-utils";

/**
 * The old sticky project stack, restyled: each card pins under the navbar and shrinks a little
 * as the next one slides over it (the motion the old page defined, kept as is). Reduced motion
 * keeps the pinning but drops the scaling.
 */
export function ShowcaseStack() {
  return (
    <ul className="relative mt-10 sm:mt-14" aria-labelledby="work-showcase-title">
      {STICKY_PROJECTS.map((project, i) => (
        <StackCard key={project.number} project={project} index={i} total={STICKY_PROJECTS.length} />
      ))}
    </ul>
  );
}

interface StackCardProps {
  project: StickyProject;
  index: number;
  total: number;
}

function StackCard({ project, index, total }: StackCardProps) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : targetScale]);
  const name = plainDashes(project.name);

  return (
    <li ref={ref} className="h-[78vh] last:h-auto sm:h-[85vh]">
      <motion.article
        style={{ scale, top: `calc(96px + ${index * 24}px)` }}
        className="wk-stack__card sticky mx-auto w-full origin-top rounded-[var(--v2-radius-lg)] bg-[var(--hv2-dark-2)] p-3 sm:p-6 lg:p-8 min-[2200px]:p-10"
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4 px-1 sm:mb-6 sm:px-0">
          <div className="min-w-0">
            <p className="text-[13px] text-white/50 min-[2200px]:text-[16px]">{project.category}</p>
            <h3 className="mt-1 text-[24px] font-medium leading-tight tracking-[-0.035em] text-white sm:text-[32px] lg:text-[40px] min-[2200px]:text-[54px]">
              {name}
            </h3>
          </div>
          {project.liveUrl ? (
            <LimeCta href={project.liveUrl} label={SHOWCASE.liveLabel} size="sm" />
          ) : (
            <span className="rounded-full px-4 py-2 text-[13px] text-white/60 ring-1 ring-white/20">{SHOWCASE.noLinkLabel}</span>
          )}
        </div>

        <div className="flex gap-2 sm:gap-3 min-[2200px]:gap-4">
          <div className="flex w-[40%] flex-col gap-2 sm:gap-3 min-[2200px]:gap-4">
            <Shot src={project.col1[0]} alt={`${name} detail 1`} sizes="(min-width: 3200px) 860px, 40vw" className="h-[clamp(110px,16vw,420px)]" />
            <Shot src={project.col1[1]} alt={`${name} detail 2`} sizes="(min-width: 3200px) 860px, 40vw" className="h-[clamp(140px,22vw,560px)]" />
          </div>
          <Shot src={project.col2} alt={`${name} main`} sizes="(min-width: 3200px) 1300px, 60vw" className="w-[60%]" />
        </div>
      </motion.article>
    </li>
  );
}

interface ShotProps {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}

function Shot({ src, alt, sizes, className }: ShotProps) {
  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-black/40 sm:rounded-[var(--v2-radius-md)] min-[2200px]:rounded-[28px] ${className}`}>
      <Image src={cldUrl(src, 1600)} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
