export type StickyProject = {
  number: string;
  category: string;
  name: string;
  liveUrl: string;
  col1: [string, string];
  col2: string;
};

export const STICKY_PROJECTS: StickyProject[] = [
  {
    number: "01",
    category: "WordPress / Automotive",
    name: "UNIQ Motors",
    liveUrl: "https://uniqmotors.com/",
    col1: ["/images/projects/uniq-motors/desktop.webp", "/images/projects/uniq-motors/section.webp"],
    col2: "/images/projects/uniq-motors/cover.webp",
  },
  {
    number: "02",
    category: "WordPress / 3D WebGL Product Site",
    name: "RigX",
    liveUrl: "https://rigxdigital.com/",
    col1: ["/images/projects/rigx/desktop.webp", "/images/projects/rigx/section.webp"],
    col2: "/images/projects/rigx/cover.webp",
  },
  {
    number: "03",
    category: "Shopify Plus / Custom Configurator",
    name: "Flâneur Global",
    liveUrl: "https://www.flaneurglobal.com/",
    col1: [
      "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png",
      "https://res.cloudinary.com/dh0amtajw/image/upload/v1783577189/b67930ea-cd12-4142-b068-f009683ec548_p1nex0.png",
    ],
    col2: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png",
  },
  {
    number: "04",
    category: "WordPress + WooCommerce / Hospitality",
    name: "New York Cafe",
    liveUrl: "https://newyorkcafe.co.uk/",
    col1: ["/images/projects/new-york-cafe/desktop.webp", "/images/projects/new-york-cafe/section.webp"],
    col2: "/images/projects/new-york-cafe/cover.webp",
  },
];
