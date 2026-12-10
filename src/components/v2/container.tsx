import { createElement, type ReactNode } from "react";
import clsx from "clsx";

type ContainerTag = "div" | "section" | "header" | "footer" | "article" | "nav" | "aside";

interface ContainerProps {
  as?: ContainerTag;
  /** default: page width (1320 / 1520 / 1760 / 2240px). narrow: long-form text (880 / 1080 / 1280px). */
  size?: "default" | "narrow";
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Centred page container with the v2 gutter and 4K max widths. */
export function Container({ as = "div", size = "default", id, className, children }: ContainerProps) {
  return createElement(
    as,
    { id, className: clsx("v2-container", size === "narrow" && "v2-container--narrow", className) },
    children,
  );
}
