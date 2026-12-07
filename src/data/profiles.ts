/**
 * Vikash Choudhary's verified public profiles (confirmed by Vikash, Dec 2026).
 * Used for schema.org `sameAs` and the visible footer links — keep both in sync
 * by only editing this list. Never add a profile that isn't his.
 */
export const PROFILES = {
  linkedin: "https://www.linkedin.com/in/vikash-choudhary-2492162a7",
  github: "https://github.com/vikasjaat05",
  instagram: "https://www.instagram.com/vikas12_20/",
} as const;

export const SAME_AS: string[] = [PROFILES.linkedin, PROFILES.github, PROFILES.instagram];
