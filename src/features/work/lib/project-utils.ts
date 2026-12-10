import type { PortfolioItem } from "@/data/portfolio";
import type { GalleryFilterId } from "../data";

/** A project together with the slug of the category it belongs to. */
export type GalleryProject = PortfolioItem & { categorySlug: string };

/** Replaces long dashes (U+2014, U+2013) in data-driven titles with a colon, e.g. "Avara: Sound of Emotion". */
export function plainDashes(text: string): string {
  return text.replace(/\s*[–—]\s*/g, ": ");
}

/**
 * Cloudinary delivery URL capped at `width`, so the image optimizer never pulls the multi-MB
 * PNG originals (same idea as cld() in lib/constants/media, but for full URLs from the data).
 */
export function cldUrl(url: string, width = 1400): string {
  const marker = "/image/upload/";
  if (!url.includes("res.cloudinary.com") || !url.includes(marker)) return url;
  return url.replace(marker, `${marker}c_limit,w_${width},q_auto,f_jpg/`);
}

/** "https://www.maisonnagi.com/" -> "www.maisonnagi.com" (falls back to the slug). */
export function projectDomain(item: PortfolioItem): string {
  return item.liveUrl ? item.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : item.slug;
}

const hasTag = (item: PortfolioItem, ...needles: string[]) =>
  item.tags.some((t) => needles.some((n) => t.toLowerCase().includes(n)));

/** Tab rules of the gallery (WooCommerce counts as e-commerce; WordPress has its own tab). */
export function matchesFilter(item: GalleryProject, filter: GalleryFilterId): boolean {
  switch (filter) {
    case "shopify":
      return hasTag(item, "shopify", "e-commerce", "woocommerce") || Boolean(item.liveUrl?.includes("shopify.com"));
    case "wordpress":
      return hasTag(item, "wordpress");
    case "web":
      return hasTag(item, "next.js", "react", "web platform", "cleantech");
    case "app":
      return item.categorySlug === "app" || hasTag(item, "app", "audio");
    default:
      return true;
  }
}

/** Search over title, client, description and tags (case-insensitive), as before. */
export function matchesQuery(item: PortfolioItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    item.title.toLowerCase().includes(q) ||
    item.client.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.tags.some((t) => t.toLowerCase().includes(q))
  );
}
