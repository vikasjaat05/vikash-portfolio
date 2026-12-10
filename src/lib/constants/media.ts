/**
 * Shared media (Cloudinary and local /images/projects) used by the v2 site chrome and pages.
 * Page-specific images stay with their page data.
 */

const CLD = "https://res.cloudinary.com/dh0amtajw/image/upload";

/** Cloudinary delivery URL capped at a sensible width, so the image optimizer never pulls multi-MB PNG originals. */
export const cld = (path: string, width = 1400) => `${CLD}/c_limit,w_${width},q_auto,f_jpg/${path}`;

export const IMAGES = {
  flaneur: cld("v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png"),
  karaGold: cld("v1783577189/b67930ea-cd12-4142-b068-f009683ec548_p1nex0.png"),
  sagHarbor: cld("v1783577015/e7e8aa79-c5bd-4a65-b0ae-06dc47b98be7_rmq3nb.png"),
  qudrat: cld("v1783576527/556aed7f-c087-46f1-801c-c8c3b753af25_qzqgo3.png"),
  onePill: cld("v1783576141/c4d153ce-3542-4d18-b23c-db08ab437ff1_x5afk7.png"),
  qudratStudio: cld("v1783576020/4c21a91e-61b4-43be-93f0-737063ae7c70_ylkfat.png"),
  americanBullion: cld("v1783575671/3b583671-ecd8-4b41-b2da-7e6ad7a929bd_abvu7r.png"),
  avara: cld("v1787134027/Screenshot_2026-08-18_at_6.09.38_PM_tbjwvk.png"),
  /** Local device mockups of the projects added in Dec 2026 (public/images/projects/<slug>/). */
  uniqMotors: "/images/projects/uniq-motors/cover.webp",
  rigx: "/images/projects/rigx/cover.webp",
  evBuyingCo: "/images/projects/ev-buying-co/cover.webp",
  neope: "/images/projects/neope/cover.webp",
  newYorkCafe: "/images/projects/new-york-cafe/cover.webp",
  kelpie: "/images/projects/kelpie-build/cover.webp",
  arlo: "/images/projects/arlo-fulfilment/cover.webp",
  fishhawk: "/images/projects/fishhawk-insurance/cover.webp",
  eagle: "/images/projects/eagle-electrolysis/cover.webp",
  thrillpay: "/images/projects/thrillpay/cover.webp",
  khushbu: cld("v1788502321/Screenshot_2026-09-04_at_11.40.24_AM_idfmxf.png"),
  /** Portrait used on the hanging ID badge (same image as the founder avatar / OG image). */
  portrait: cld("v1783076813/ChatGPT_Image_Jul_3_2026_12_25_31_PM_t7giml.png", 900),
} as const;
