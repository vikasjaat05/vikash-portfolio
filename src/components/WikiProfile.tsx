import Link from "next/link";
import { WORK_CATEGORIES } from "@/data/portfolio";
import { PROFILES } from "@/data/profiles";

/**
 * Encyclopedia-style profile for /about/vikash-choudhary.
 *
 * Every fact here comes from Vikash's resume / site data — nothing invented.
 * Written in neutral third person so it can answer "Who is Vikash Choudhary?"
 * directly in search. Update the facts here when they change (new job, etc.).
 */

const INFOBOX: { label: string; value: React.ReactNode }[] = [
  { label: "Name", value: "Vikash Choudhary" },
  { label: "Nationality", value: "Indian" },
  { label: "Home town", value: "Alwar, Rajasthan, India" },
  { label: "Occupation", value: "Shopify Developer, Frontend Developer" },
  { label: "Years active", value: "2025 – present" },
  {
    label: "Employer",
    value: (
      <>
        Flâneur Global Silver &amp; Gold
        <br />
        <span className="text-black/50">(since June 2025)</span>
      </>
    ),
  },
  {
    label: "Education",
    value: (
      <>
        B.A., Raj Rishi Bhartrihari Matsya University, Alwar
        <br />
        <span className="text-black/50">(2021 – 2024)</span>
      </>
    ),
  },
  { label: "Known for", value: "Custom Shopify themes and eCommerce frontends" },
  {
    label: "Skills",
    value: "Shopify Liquid, HTML, CSS, JavaScript, React, Next.js, WordPress",
  },
  {
    label: "Website",
    value: (
      <a href="https://vikash.website" className="text-[#a84436] hover:underline">
        vikash.website
      </a>
    ),
  },
];

const CAREER = [
  {
    period: "January 2025 – June 2025",
    text: (
      <>
        Vikash Choudhary began his professional career as a <strong>Web Developer at Qudrat Studio</strong>{" "}
        in Jaipur, working on WordPress website design and social media optimisation.
      </>
    ),
  },
  {
    period: "June 2025 – present",
    text: (
      <>
        He joined <strong>Flâneur Global Silver &amp; Gold</strong>, a fine-jewellery brand in Jaipur, as a{" "}
        <strong>Frontend &amp; E-commerce Developer</strong>. His work there includes Shopify theme development,
        a custom colour-palette selector integrated with product variants and checkout bundles, and managing
        product catalogues across Shopify, Amazon, Flipkart, eBay and Etsy.
      </>
    ),
  },
  {
    period: "March 2026 – August 2026",
    text: (
      <>
        Alongside his main role, he worked part-time as a <strong>Shopify Developer at Digital Heroes</strong>,
        customising themes and building Liquid features for multiple client stores.
      </>
    ),
  },
];

export default function WikiProfile() {
  const projects = WORK_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      title: item.title,
      href: `/work/${cat.slug}/${item.slug}`,
      note: item.tags.slice(0, 2).join(" · "),
    }))
  );

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="px-6 md:px-10 py-16 md:py-24 border-b border-black/10 bg-white"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-start">
        {/* Article */}
        <article className="text-[#1f1f1f] leading-relaxed">
          <h2
            id="profile-heading"
            className="font-display text-3xl md:text-4xl font-bold pb-3 mb-6 border-b border-black/15"
          >
            Who is Vikash Choudhary?
          </h2>

          <p className="text-lg mb-4">
            <strong>Vikash Choudhary</strong> is an Indian <strong>Shopify developer</strong> and{" "}
            <strong>frontend developer</strong> from Alwar, Rajasthan. Since January 2025 he has built and customised
            eCommerce websites, mainly custom Shopify themes, along with Next.js and WordPress sites for brands
            in India, the United States, the United Kingdom and Europe.
          </p>
          <p className="mb-10 text-black/70">
            He currently works as a Frontend &amp; E-commerce Developer at Flâneur Global Silver &amp; Gold and
            takes on freelance Shopify and frontend projects through{" "}
            <Link href="/" className="text-[#a84436] hover:underline">
              vikash.website
            </Link>
            .
          </p>

          <h3 className="font-display text-2xl font-bold pb-2 mb-4 border-b border-black/10">
            Early life and education
          </h3>
          <p className="mb-10 text-black/70">
            Choudhary is from Alwar, Rajasthan. He completed his secondary (2019) and senior secondary (2021)
            schooling at Harikishan Sr. Sec. School, Alwar, and earned a Bachelor of Arts from Raj Rishi Bhartrihari
            Matsya University, Alwar (2021–2024).
          </p>

          <h3 className="font-display text-2xl font-bold pb-2 mb-4 border-b border-black/10">Career</h3>
          <ul className="mb-10 flex flex-col gap-5">
            {CAREER.map((c) => (
              <li key={c.period}>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#a84436] mb-1">{c.period}</p>
                <p className="text-black/70">{c.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="font-display text-2xl font-bold pb-2 mb-4 border-b border-black/10">Selected work</h3>
          <ul className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {projects.map((p) => (
              <li key={p.href} className="text-black/70">
                <Link href={p.href} className="text-[#a84436] hover:underline font-medium">
                  {p.title}
                </Link>{" "}
                <span className="text-black/45 text-sm">— {p.note}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-display text-2xl font-bold pb-2 mb-4 border-b border-black/10">External links</h3>
          <ul className="flex flex-col gap-1.5 text-black/70">
            <li>
              Official website:{" "}
              <a href="https://vikash.website" className="text-[#a84436] hover:underline">
                vikash.website
              </a>
            </li>
            <li>
              <a href={PROFILES.linkedin} rel="me noopener" target="_blank" className="text-[#a84436] hover:underline">
                Vikash Choudhary on LinkedIn
              </a>
            </li>
            <li>
              <a href={PROFILES.github} rel="me noopener" target="_blank" className="text-[#a84436] hover:underline">
                Vikash Choudhary on GitHub
              </a>
            </li>
            <li>
              <a href={PROFILES.instagram} rel="me noopener" target="_blank" className="text-[#a84436] hover:underline">
                Vikash Choudhary on Instagram
              </a>
            </li>
            <li>
              <Link href="/resume" className="text-[#a84436] hover:underline">
                Resume
              </Link>
            </li>
          </ul>

          <p className="mt-10 text-xs text-black/40">Last updated: December 2026.</p>
        </article>

        {/* Infobox */}
        <aside
          aria-label="Vikash Choudhary — quick facts"
          className="lg:sticky lg:top-28 border border-black/15 rounded-xl bg-[#faf8f5] text-sm overflow-hidden"
        >
          <p className="font-display text-lg font-bold text-center py-3 bg-[#efe9df] border-b border-black/10">
            Vikash Choudhary
          </p>
          <p className="text-center text-xs text-black/55 py-2 border-b border-black/10">
            Shopify &amp; Frontend Developer
          </p>
          <table className="w-full">
            <tbody>
              {INFOBOX.map((row) => (
                <tr key={row.label} className="border-b border-black/5 last:border-0 align-top">
                  <th scope="row" className="text-left font-semibold px-4 py-2.5 w-[38%] text-black/80">
                    {row.label}
                  </th>
                  <td className="px-4 py-2.5 text-black/70">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      </div>
    </section>
  );
}
