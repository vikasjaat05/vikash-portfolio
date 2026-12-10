import { cld } from "@/lib/constants/media";

const CLD_UPLOAD = "https://res.cloudinary.com/dh0amtajw/image/upload/";

/**
 * Display copy without long dashes (site rule) for shared data this feature may not edit
 * (src/data/founders.ts, src/data/portfolio.ts). an em dash (U+2014) becomes ", ", an en dash (U+2013) " - ".
 */
export function plainDashes(text: string): string {
  return text
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\s*\u2013\s*/g, " - ");
}

/** Cloudinary original URL to a width-capped delivery URL (never pulls the multi-MB PNG). */
export function cldImage(url: string, width = 1400): string {
  return url.startsWith(CLD_UPLOAD) ? cld(url.slice(CLD_UPLOAD.length), width) : url;
}
