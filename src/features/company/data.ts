import { CONTACT } from "@/lib/constants/site";

/**
 * Copy shared by the services, pricing, agency, who-we-are and careers pages. Text is the
 * existing copy, unchanged apart from long dashes replaced (site-wide rule).
 */

/** "Got a project in mind? Let's talk." card that closed the old pages (legacy CTA.tsx). */
export const PROJECT_CTA = {
  title: ["Got a project", "in mind?", "Let's talk."],
  email: CONTACT.email,
  href: `mailto:${CONTACT.email}`,
} as const;

/** Cloudinary originals are multi-MB PNGs: always load them through a width-capped URL. */
const CLD_UPLOAD = "https://res.cloudinary.com/dh0amtajw/image/upload/";

export function cldPath(url: string): string {
  return url.startsWith(CLD_UPLOAD) ? url.slice(CLD_UPLOAD.length) : url;
}

/** Long dashes inside project titles from shared data become a comma (site-wide rule). */
export function plainTitle(title: string): string {
  return title.replace(/\s*[—–]\s*/g, ", ");
}
