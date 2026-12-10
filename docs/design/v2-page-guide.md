# v2 page guide (phase 2: redesigning the inner pages)

The homepage design (light background, pill navbar, lime CTAs, dark dot-wordmark footer, line-mask
heading reveals, scroll reveals that reverse on scroll up) is now a shared system. Every page listed
below already sits inside the v2 chrome; your job is to replace the page body with v2 primitives.

Reference page: `/contact` (`src/app/contact/page.tsx` + `src/features/contact/`). Read it first.

## 1. What the chrome already does (do not rebuild it)

`src/components/SiteChrome.tsx` wraps every route where `isV2Route(pathname)` is true
(`src/lib/constants/routes.ts`, `V2_ROUTE_PREFIXES`) in `V2Shell`
(`src/components/v2/chrome/v2-shell.tsx`):

- pill navbar with mega menu and full-screen mobile menu, active item per route
  (`NAV_ITEMS[].match` in `src/lib/constants/navigation.ts`)
- `<main id="main">`: the rounded light sheet that slides over the sticky footer
- dark footer with the dot-matrix "vikash" wordmark (server-rendered, passed in from `app/layout.tsx`)
- floating WhatsApp chat button, v2 cookie banner
- fonts (`--hv2-sans`, `--hv2-mono`, `--hv2-serif`), tokens and `src/styles/v2.css`
- Lenis smooth scroll, scroll restoration, the page fade-in (`app/template.tsx`, CSS only)

The legacy `Navbar` / `Footer` return `null` on v2 routes, so old pages show no double chrome. When
you redesign a page, **delete** the `Navbar`, `Footer` and `FadeSection` imports and the page's own
`<main>` wrapper. Your page returns sections only (a fragment), never `<main>`.

In scope: `/work`, `/work/[slug]`, `/work/[slug]/[project]`, `/services`, `/about`, `/about/[slug]`,
`/contact` (done), `/resume`, `/journal`, `/journal/[slug]`, `/pricing`, `/careers`, `/who-we-are`,
`/buy-portfolio`, `/agency`, `/verify`, `/privacy`, `/terms`.
Out of scope, never touch: `/fashion`, `/lgpsm`, `/vanguard`, `not-found.tsx`.

## 2. Primitives

Import each file directly (no barrel file). All live in `src/components/v2/`.

| Import | What it does |
| --- | --- |
| `Container` from `@/components/v2/container` | Centred page box with the v2 gutter. Max width 1320 / 1520 (1920px+) / 1760 (2560px+) / 2240 (3200px+). `size="narrow"` for long text (880 / 1080 / 1280). |
| `Section` from `@/components/v2/section` | `<section>` with the vertical rhythm (`spacing` default / tight / none), `tone` light / panel / dark, and a Container inside (`container="narrow"` or `false`). Pass `labelledBy` = the heading id. |
| `PageHero` from `@/components/v2/page-hero` | Inner page hero: big balanced `h1` whose lines slide up out of masks at first paint (CSS only, works without JS), then `lead`, `actions`, `children`, optional `aside` (right column from 1024px) and `media` (rounded frame under the text). `align="center"` available. Exactly one per page. |
| `SectionHeading` from `@/components/v2/section-heading` | Section `h2` with the scroll line-mask reveal. `text` goes directly under the heading. Only when you pass an `action` (button/link) do text + action sit on the right (design rule 2). `align="center"`, `tone="dark"`, `as="h3"`, `size="compact"` for a heading in a side column, `titleClassName="v2-h3"` for smaller blocks. |
| `Reveal`, `RevealLines`, `useScrollReveal` from `@/components/v2/reveal` | Scroll reveal (fade up, reverses when scrolled back out below). `Reveal delay={0.1}` for staggering siblings. `RevealLines lines={[...]}` for a custom heading. `useScrollReveal` sets `data-shown` for your own CSS-free patterns (see `grow-card.tsx`). |
| `LimeCta` / `LimeButton` from `@/components/v2/lime-cta` | Primary button: lime pill + round arrow. `LimeCta` is a link (external URLs open in a new tab), `LimeButton` a real `<button>` (`type="submit"`, `disabled`, `icon` for a spinner). `size="sm"`. |
| `TextLink` from `@/components/v2/text-link` | Secondary text link with sliding arrow. |
| `CardSlider` from `@/components/v2/card-slider` | Any group of 3+ cards: grid from 768px (`colsMd`, `colsLg`, `gap`), swipe slider with synced dots below 768px (design rule 5). One child per card. `tone="dark"` on dark sections, `contained` when it must not bleed to the screen edge. |
| `CtaCard` from `@/components/v2/cta-card` | The dark rounded call-to-action card of the homepage (opens sideways on scroll). Use only with copy that already exists on the page. |
| `FaqAccordion` from `@/components/v2/faq-accordion` | Folder-style FAQ (`items: {question, answer}[]`). No numbers by default; `stacked={false}` for long lists. |
| `GrowCard` from `@/components/v2/grow-card` | Dark card that grows from a small shape on scroll (used by `CtaCard`). |
| `FormField`, `ChipGroup` from `@/components/v2/form-field` | Label + control (give inputs/textareas the `v2-input` class), and single-choice pill buttons in a fieldset. |
| `LogoMark`, `SocialIcon` from `@/components/v2/icons` | Monogram and social glyphs. |
| `headingLines`, `keepTail` from `@/components/v2/text-utils` | Keep the last two words of a heading together (rule 8). The heading primitives already do this. |

Shared content: `ROUTES`, `isActiveRoute` (`@/lib/constants/routes`), `CONTACT`, `SOCIALS`
(`@/lib/constants/site`), `NAV_ITEMS`, `NAV_CTA`, `FOOTER` (`@/lib/constants/navigation`),
`IMAGES`, `cld()` (`@/lib/constants/media`).

### CSS classes and tokens (all in `src/styles/v2.css`)

- Colours: `var(--hv2-bg)` page, `--hv2-panel`, `--hv2-card`, `--hv2-ink`, `--hv2-ink-2`,
  `--hv2-ink-soft`, `--hv2-ink-faint`, `--hv2-line`, `--hv2-lime`, `--hv2-lime-2`, `--hv2-green`,
  `--hv2-green-ink`, `--hv2-dark`. Use them through Tailwind arbitrary values, e.g.
  `text-[var(--hv2-ink-soft)]`, `bg-[var(--hv2-panel)]`.
- Type: `v2-display`, `v2-h2`, `v2-h3`, `v2-lead`, `v2-body`, `v2-small`, `hv2-mono`, `v2-prose`
  (legal pages, journal posts). Sizes step up at 2200px and 3000px by themselves.
- Surfaces: `v2-card`, `v2-card--panel`, `v2-card--dark`, `v2-icon-chip`, `v2-btn-dark`.
- Forms: `v2-input` (`v2-input--dark`), `v2-chip`, `v2-note`, `v2-error`.
- Motion helpers: `v2-enter` (content swapped in place, e.g. a success message).
- Spacing tokens: `--v2-gutter`, `--v2-section-y`, `--v2-stack`, `--v2-radius-lg|md|sm`.

## 3. Page skeleton (from the contact pilot)

```tsx
// src/app/<route>/page.tsx: metadata + data loading only, then one feature component
export default async function Page({ searchParams }: Props) {
  const requestedPlan = getAgencyPlanName(/* validate params here */);
  return <ContactPage requestedPlan={requestedPlan} />;
}

// src/features/<route>/components/<route>-page.tsx (server component)
export function ContactPage({ requestedPlan }: { requestedPlan?: string }) {
  return (
    <>
      <PageHero
        id="contact-title"
        title={CONTACT_HERO.title}
        lead={CONTACT_HERO.lead}
        actions={<HeroEmailForm />}          // client leaf
        aside={<HeroVideo />}                // poster first, video on idle + in view
      >
        <ul>{/* feature pills */}</ul>
      </PageHero>

      <Section id="contact-form" labelledBy="contact-intro-title">
        <SectionHeading id="contact-intro-title" title={CONTACT_INTRO.title} text={CONTACT_INTRO.text} />
        <CardSlider label="Direct contact" colsMd={2} colsLg={1}>
          {CONTACT_CHANNELS.map((c) => <ChannelCard key={c.label} channel={c} />)}
        </CardSlider>
        <Reveal className="v2-card p-6 sm:p-10">
          <ContactForm requestedPlan={requestedPlan} />   {/* client leaf */}
        </Reveal>
      </Section>
    </>
  );
}
```

Folder layout per page: `src/features/<route>/data.ts` (all copy and lists, moved out of the JSX),
`src/features/<route>/components/*.tsx` (kebab-case files, PascalCase exports). Server components by
default; `"use client"` only on the leaves that need state or browser APIs.

Two layout traps found in the pilot:

- A grid that stacks on phones needs `grid-cols-1` (= `minmax(0, 1fr)`), not an implicit column,
  or wide content (nowrap text, a slider, a long URL) makes the column wider than the screen.
- The last two words of a heading are kept together (non-breaking space), so a big `h2` in a
  narrow column can overflow at 2560 / 3840px. Use `size="compact"` there and check the widest
  screens.

## 4. Rules (all mandatory)

1. **Keep all content and functionality.** Every heading, paragraph, list item, link, image, form
   field, validation, API call, query param and analytics hook stays. Only the design changes. Move
   copy into `data.ts` unchanged.
2. **No new copy.** Do not write new headings, taglines or CTA text. If a layout seems to need
   text that does not exist, leave the slot out and report it.
3. **No em or en dashes** (U+2014, U+2013) in any copy you touch. Replace them with a comma, colon,
   period or plain hyphen (`2-4 hours`, `$5k - $15k`). Check form option values that are posted to an
   API still pass its validation.
4. **No eyebrow labels** above headings (no small uppercase kicker, no dot + label pill). Drop the
   ones the old page had; the heading carries the meaning. (`SectionLabel` in home-v2 is homepage
   only.)
5. **Text beside a heading only with an action** (`SectionHeading` handles it). No numbering
   ("01, 02") unless the order is the content, and then in one place only.
6. **Card groups of 3+ use `CardSlider`** (swipe + dots on phones). Exceptions: step-by-step
   processes and FAQ accordions stay stacked.
7. **Headings balanced**, never one word alone on the last line. `PageHero` / `SectionHeading` /
   `CtaCard` handle it. For a custom heading use `headingLines()` and check 390 to 3840px.
8. **4K**: use `Container` / `Section`, never a raw full-width text block. Check 390, 768, 1440,
   2560, 3840. Text sizes come from the type classes; images need `sizes` that cover big screens.
9. **Images**: `next/image` everywhere. Only the hero image gets `priority`; everything else lazy
   with correct `sizes`. Videos: poster first (next/image or `poster`), `preload="none"`, start on
   scroll into view (see `src/features/contact/components/hero-video.tsx`), smaller encode for phones.
   Cloudinary URLs through `cld()` so originals are never pulled.
10. **Reduced motion**: use the primitives (they already respect it). Any motion you add yourself
    must stop under `prefers-reduced-motion: reduce`. Motion an old page defined on purpose may be
    kept, never stacked with a primitive on the same element.
11. **Works without JS**: content must be visible with JavaScript off. Reveals and the hero do this
    already; do not add wrappers that start at `opacity: 0` inline.
12. **No inline `<main>`, navbar or footer** in pages, no `FadeSection`, no `CustomCursor` hooks
    (`data-cursor-hover` attributes can go).
13. **Every internal link through `ROUTES`.** A route missing there is a shared change: see rule 14.
14. **Do not edit shared files.** That is: anything in `src/components/v2/`, `src/styles/v2.css`,
    `src/lib/constants/*`, `src/app/layout.tsx`, `src/app/template.tsx`, `src/app/globals.css`,
    `src/components/SiteChrome.tsx`, `src/features/home-v2/`. Several agents work in parallel. If
    you need a new primitive, a new token or a new route constant, build it inside your own feature
    folder (`src/features/<route>/components/`, styles as Tailwind classes there) and list it in
    your report so it can be promoted to the shared system later.
15. Code rules from `~/claude-config/rules/nextjs-fullstack.md` apply: strict TS, no `any`, Zod at
    every boundary, no hardcoded paths, small components.

## 5. Pages with risky logic (change the markup, never the behaviour)

- `/verify`: server page (noindex) that reads `?lic=` and `?buyer=` and does an authoritative
  server-side lookup with `getOrderByLicenseKey` (`src/lib/orders`). Keep it a server component,
  keep the lookup, the PAID / PENDING / not found / not searched states and the GET search form
  exactly; only restyle.
- `/buy-portfolio`: cart (`CartContext`, `CartDrawer`, `AddToCartToast`), checkout
  (`CheckoutModal`, `/api/orders/create`, `/api/orders/verify`, payment webhook), country selector,
  device preview modal. Restyle around them; do not change cart state, prices, currency logic or the
  order calls. Test add to cart and opening checkout after the redesign.
- `/agency`: plan buttons link to `/contact?plan=...`; the contact form reads that param. Keep the
  exact query values.
- `/resume`: PDF viewer / download (`/Vikash_Chaudhry_Resume.pdf`).
- `/work/[slug]`, `/work/[slug]/[project]`, `/about/[slug]`, `/journal/[slug]`: keep
  `generateStaticParams`, `generateMetadata`, `notFound()` handling and JSON-LD.

## 6. Checks before you report

- `npx tsc --noEmit`, `npm run lint` (no new errors against `.tmp/lint-baseline.txt`).
- Screenshots at 390, 768, 1440, 2560, 3840 (viewport steps, not only a full-page capture: the
  sticky footer does not show in full-page captures), JS off once, reduced motion once.
- No horizontal scroll at any width. Navbar active item correct. Old content all present.
- Temp files only in `.tmp/<date>-<task>/`. Do not commit or push unless told to.
