import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturedProject } from "../data";

interface ProjectFolderCardProps {
  project: FeaturedProject;
}

/** Glass folder with three crops of the project mockup fanned out behind it. */
export function ProjectFolderCard({ project }: ProjectFolderCardProps) {
  return (
    <Link
      href={project.href}
      draggable={false}
      className="hv2-folder group"
      aria-label={`${project.title}: ${project.subtitle}. Open case study`}
    >
      <div className="hv2-folder__stage">
        {project.crops.map((pos, i) => (
          <div className="hv2-folder__sheet" key={pos + i}>
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                draggable={false}
                sizes="(max-width: 768px) 40vw, (max-width: 2200px) 260px, 360px"
                className="object-cover"
                style={{ objectPosition: pos }}
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-[22px] font-medium tracking-[-0.04em] text-[var(--hv2-ink)]/60"
                style={{ background: `linear-gradient(150deg, #f4f5f1, ${project.tint})` }}
              >
                {i === 1 ? project.title : ""}
              </span>
            )}
          </div>
        ))}

        <div className="hv2-folder__front hv2-tabbed flex flex-col">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-6 top-10 rounded-[40px] opacity-70 blur-2xl"
            style={{ background: `radial-gradient(60% 70% at 70% 40%, ${project.tint}, transparent 70%)` }}
          />
          <div className="relative -mt-[22px]">
            <h3 className="text-[18px] leading-tight tracking-[-0.03em] sm:text-[20px]">{project.title}</h3>
            <p className="mt-1 text-[13px] text-[var(--hv2-ink-soft)]">{project.subtitle}</p>
          </div>
          <div className="relative mt-auto flex items-end justify-between">
            <span className="hv2-mono text-[11px] text-[var(--hv2-ink-soft)]">{project.year}</span>
            <span className="hv2-folder__arrow" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
