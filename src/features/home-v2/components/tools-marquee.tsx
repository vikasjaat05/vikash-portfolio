import type { CSSProperties, ReactNode } from "react";
import {
  Css3Icon,
  FigmaIcon,
  Html5Icon,
  JavaScriptIcon,
  LiquidIcon,
  NextjsIcon,
  NodejsIcon,
  ReactIcon,
  ShopifyIcon,
  TailwindIcon,
  TypeScriptIcon,
} from "@/components/TechIcons";
import { TOOLS, TOOLS_LABEL, type ToolIcon } from "../data";
import { WordPressIcon } from "./icons";

const ICON_CLASS = "h-6 w-6";

const ICONS: Record<ToolIcon, ReactNode> = {
  shopify: <ShopifyIcon className={ICON_CLASS} />,
  liquid: <LiquidIcon className={ICON_CLASS} />,
  nextjs: <NextjsIcon className={ICON_CLASS} />,
  react: <ReactIcon className={ICON_CLASS} />,
  typescript: <TypeScriptIcon className={ICON_CLASS} />,
  javascript: <JavaScriptIcon className={ICON_CLASS} />,
  tailwind: <TailwindIcon className={ICON_CLASS} />,
  wordpress: <WordPressIcon className={ICON_CLASS} />,
  figma: <FigmaIcon className={ICON_CLASS} />,
  html5: <Html5Icon className={ICON_CLASS} />,
  css3: <Css3Icon className={ICON_CLASS} />,
  nodejs: <NodejsIcon className={ICON_CLASS} />,
};

/** Greyscale tool tiles that regain their colour on hover. */
export function ToolsMarquee() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <div className="mt-16 lg:mt-10">
      <div className="hv2-container">
        <p className="hv2-label">{TOOLS_LABEL}</p>
      </div>
      <div className="hv2-marquee-wrap hv2-fade-x mt-5 overflow-hidden">
        <ul className="hv2-marquee gap-3 pr-3" style={{ "--hv2-speed": "36s" } as CSSProperties}>
          {row.map((tool, i) => (
            <li
              key={`${tool.name}-${i}`}
              aria-hidden={i >= TOOLS.length ? "true" : undefined}
              title={tool.name}
              className="group flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-[var(--hv2-card)] shadow-[inset_0_0_0_1px_rgba(18,20,18,0.05)]"
            >
              <span className="opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0">
                {ICONS[tool.icon]}
              </span>
              <span className="sr-only">{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
