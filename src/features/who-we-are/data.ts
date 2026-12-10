/**
 * Content of the who-we-are page. Copy is the existing page copy, unchanged apart from long
 * dashes replaced by commas.
 */

export const WHO_HERO = {
  title: ["Building fast, modern digital", "products with craft & code."],
  lead: "Independent web engineering backed by senior attention, no layered agencies, no juniors learning on your budget.",
} as const;

export const WHO_INTRO =
  "Hi, I'm Vikash Choudhary. I work with founders and high-growth brands who need a website, Shopify storefront, or web application that actually converts and performs, backed by senior attention from day one to launch.";

export const WHO_VALUES_TITLE = "What we believe in.";

export const WHO_VALUES = [
  {
    title: "Craft over shortcuts",
    desc: "We'd rather ship something a week later that we're proud of than rush something forgettable.",
  },
  {
    title: "Direct access, always",
    desc: "You work with the people actually building your project, no account managers relaying messages.",
  },
  {
    title: "Data before opinions",
    desc: "Design and marketing decisions are backed by real user behavior, not just taste.",
  },
  {
    title: "Built to scale",
    desc: "Every site, app and campaign is engineered to hold up as your business grows, not just launch day.",
  },
] as const;

/** The "What I build for growing teams" strip (legacy Clients marquee). */
export const FOCUS_STRIP = {
  label: "What I build for growing teams",
  items: [
    { label: "Shopify storefronts" },
    { label: "Custom web apps" },
    { label: "Commerce UX" },
    { label: "Design systems" },
    { label: "Speed optimization" },
  ],
} as const;
