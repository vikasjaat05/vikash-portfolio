import { SAME_AS } from "@/data/profiles";

/**
 * Site-wide structured data: the canonical "Vikash Choudhary" entity.
 *
 * Rules for editing (entity SEO):
 * - Only facts that are verifiable on this site or on the linked profiles.
 * - `sameAs` = profiles Vikash has confirmed as his own. Never add a profile you
 *   haven't verified — a wrong sameAs merges you with someone else's identity.
 * - Keep name, jobTitle and image identical to LinkedIn / GitHub / Instagram.
 */
export const PERSON_ID = "https://vikash.website/#person";
export const WEBSITE_ID = "https://vikash.website/#website";


const PERSON_IMAGE =
  "https://res.cloudinary.com/dh0amtajw/image/upload/v1783076813/ChatGPT_Image_Jul_3_2026_12_25_31_PM_t7giml.png";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Vikash Choudhary",
        givenName: "Vikash",
        familyName: "Choudhary",
        jobTitle: "Shopify Developer & Frontend Developer",
        description:
          "Vikash Choudhary is a Shopify and frontend developer from Rajasthan, India, building custom Shopify Liquid themes, eCommerce stores and responsive web experiences since January 2025.",
        url: "https://vikash.website/",
        mainEntityOfPage: "https://vikash.website/about/vikash-choudhary",
        image: PERSON_IMAGE,
        sameAs: SAME_AS,
        email: "mailto:vikkijaat800@gmail.com",
        nationality: { "@type": "Country", name: "India" },
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Alwar",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
        },
        worksFor: {
          "@type": "Organization",
          name: "Flaneur Global Silver & Gold",
          url: "https://www.flaneurglobal.com/",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Shopify Developer",
          occupationLocation: { "@type": "Country", name: "India" },
          skills:
            "Shopify Liquid, Shopify theme development, HTML, CSS, JavaScript, React, Next.js, WordPress, responsive web design",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Raj Rishi Bhartrihari Matsya University",
          address: { "@type": "PostalAddress", addressLocality: "Alwar", addressCountry: "IN" },
        },
        knowsAbout: [
          "Shopify Development",
          "Shopify Liquid",
          "Shopify Theme Customization",
          "eCommerce Development",
          "Frontend Development",
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Next.js",
          "WordPress",
          "Responsive Web Design",
          "Website Performance Optimization",
        ],
        knowsLanguage: ["en", "hi"],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: "https://vikash.website/",
        name: "Vikash Choudhary",
        alternateName: ["Vikash Choudhary Portfolio", "vikash.website"],
        description:
          "Official website and portfolio of Vikash Choudhary, Shopify and frontend developer from India.",
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://vikash.website/#service",
        name: "Vikash Choudhary — Web & Shopify Development",
        url: "https://vikash.website/services",
        image: PERSON_IMAGE,
        description:
          "Freelance Shopify store development, custom Liquid theme work, Next.js websites and speed optimization.",
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Alwar",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
        founder: { "@id": PERSON_ID },
        provider: { "@id": PERSON_ID },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web & Shopify Development Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Shopify Store Development",
                description:
                  "Custom Shopify Liquid theme development and customization, store setup and conversion-focused layouts.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Next.js Websites",
                description: "Responsive websites and web apps built with Next.js, React and TypeScript.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Speed Optimization",
                description: "Image optimization, code splitting and Core Web Vitals improvements.",
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
