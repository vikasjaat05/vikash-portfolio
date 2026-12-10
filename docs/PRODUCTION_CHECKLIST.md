# Production checklist

Everything that must be checked or changed before the redesigned homepage goes live.

## Homepage redesign (branch `redesign/video-style`)

- [ ] **src/features/home-v2/data.ts:132** - Review every line marked `COPY: new` (hero text at 132, work intro at 198, services rows at 281, process intro at 363 and steps at 368, support statement at 490, CTA text at 580) + this is new marketing copy written for the redesign, not taken word for word from Vikash's existing content.
- [ ] **src/features/home-v2/data.ts:442** - Confirm the four testimonials (copied from `src/data/testimonials.ts`) are real client quotes that may be published with the client's name and company + they are shown prominently on the homepage.
- [ ] **src/features/home-v2/data.ts:30** - Replace the ID badge portrait with a dedicated vertical upper-body photo + the badge currently reuses the general avatar / OG image (red background, seated) with a green duotone and a zoomed crop.
- [ ] **src/features/home-v2/data.ts:392** - `VC-0001` on the badge is a decorative placeholder ID + change or remove if it should mean something.
- [ ] **src/features/home-v2/data.ts:167** - Client names in the "Brands I've built for" strip are plain text wordmarks + swap in real SVG logos only if each client allows logo use.
- [ ] **src/features/home-v2/data.ts:51** - Confirm the X profile URL (`x.com/vikasjaat05`, derived from the `@vikasjaat05` creator handle in the layout metadata) + it was not listed as a link anywhere before.
- [ ] **src/app/layout.tsx:128** - Pre-existing: the Instrument Serif Google Fonts stylesheet is blocked by the CSP `style-src 'self' 'unsafe-inline'` in `next.config.ts`, so other pages fall back to Georgia + either self-host it with `next/font` (as the new homepage now does) or allow `https://fonts.googleapis.com` in `style-src`.
- [ ] **src/components/v2/chrome/cookie-banner.tsx** - Cookie banner has only Accept + add Reject and a footer "Cookie settings" link (Consent Mode v2 defaults denied) before any tracking script is added.
- [ ] **src/lib/constants/site.ts** - Location mismatch: contact page says Alwar, Rajasthan while the footer says Jaipur + confirm the right city and use one value.
- [ ] **src/lib/orders.ts:53** - Hard-coded fallback HMAC secret for license signatures + set ORDER_SECURITY_SECRET in production env and remove the literal fallback (fail closed) so signatures cannot be forged from the public repo.
