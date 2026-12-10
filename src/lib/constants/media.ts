/**
 * Shared Cloudinary media used by the v2 site chrome and pages.
 * Page-specific images stay with their page data.
 */

const CLD = "https://res.cloudinary.com/dh0amtajw/image/upload";

/** Cloudinary delivery URL capped at a sensible width, so the image optimizer never pulls multi-MB PNG originals. */
export const cld = (path: string, width = 1400) => `${CLD}/c_limit,w_${width},q_auto,f_jpg/${path}`;

export const IMAGES = {
  maisonNagi: cld("v1783577413/eda9108d-48f3-4060-878a-234360ddd785_toe3tv.png"),
  solax: cld("v1783577279/25b3c37a-add8-4e2e-920a-fa6239df736b_jyz3ni.png"),
  flaneur: cld("v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png"),
  karaGold: cld("v1783577189/b67930ea-cd12-4142-b068-f009683ec548_p1nex0.png"),
  unphltered: cld("v1783577098/e8164b24-b97f-42ef-a48f-e5dfb63aded4_w5xeyx.png"),
  sagHarbor: cld("v1783577015/e7e8aa79-c5bd-4a65-b0ae-06dc47b98be7_rmq3nb.png"),
  qudrat: cld("v1783576527/556aed7f-c087-46f1-801c-c8c3b753af25_qzqgo3.png"),
  pta: cld("v1783576359/aa6dfd4f-b3ac-4bf6-9fa1-4c5f97cfa778_f1dhyt.png"),
  onePill: cld("v1783576141/c4d153ce-3542-4d18-b23c-db08ab437ff1_x5afk7.png"),
  qudratStudio: cld("v1783576020/4c21a91e-61b4-43be-93f0-737063ae7c70_ylkfat.png"),
  americanBullion: cld("v1783575671/3b583671-ecd8-4b41-b2da-7e6ad7a929bd_abvu7r.png"),
  avara: cld("v1787134027/Screenshot_2026-08-18_at_6.09.38_PM_tbjwvk.png"),
  khushbu: cld("v1788502321/Screenshot_2026-09-04_at_11.40.24_AM_idfmxf.png"),
  /** Portrait used on the hanging ID badge (same image as the founder avatar / OG image). */
  portrait: cld("v1783076813/ChatGPT_Image_Jul_3_2026_12_25_31_PM_t7giml.png", 900),
} as const;
