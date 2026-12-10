import "../store.css";
import { CartProvider } from "@/components/CartContext";
import { CtaCard } from "@/components/v2/cta-card";
import { PageHero } from "@/components/v2/page-hero";
import { STORE_CTA, STORE_HERO } from "../data";
import { StoreBar } from "./store-bar";
import { StoreCatalog } from "./store-catalog";
import { StoreFaq } from "./store-faq";
import { StoreHeroActions } from "./store-hero-actions";
import { StoreHeroVideo } from "./store-hero-video";
import { StoreHighlights } from "./store-highlights";
import { StoreOverlays } from "./store-overlays";
import { StoreValue } from "./store-value";

/**
 * Portfolio store (/buy-portfolio), v2 design. Server component; the cart provider wraps the
 * whole page as before (it was inside BuyPortfolioStoreClient), so every client leaf, the
 * drawer, the checkout and the certificate share one cart. Overlays are portalled out of
 * <main> so they sit above the pill navbar and the floating chat.
 */
export function StorePage() {
  return (
    <CartProvider>
      <StoreBar />
      <PageHero
        id="store-title"
        className="!pt-10 sm:!pt-12 lg:!pt-14 min-[1800px]:[&_.v2-hero\_\_title]:!text-[min(5.2vw,108px)] min-[3200px]:[&_.v2-hero\_\_title]:!text-[132px]"
        title={[...STORE_HERO.titleLines]}
        lead={STORE_HERO.lead}
        actions={<StoreHeroActions />}
        aside={<StoreHeroVideo />}
      >
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[var(--hv2-ink-2)] min-[2200px]:text-[15px]">
          <li className="flex items-center gap-2">
            <span className="flex gap-0.5 text-[var(--hv2-ink)]" aria-hidden="true">
              {"★★★★★"}
            </span>
            {STORE_HERO.ratedBy}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hv2-lime)]/40 px-3 py-1 text-[var(--hv2-green-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--hv2-green-ink)] motion-safe:animate-pulse" aria-hidden="true" />
            {STORE_HERO.liveShoppers}
          </li>
        </ul>
      </PageHero>

      <StoreHighlights />
      <StoreValue />
      <StoreCatalog />
      <StoreFaq />
      <CtaCard id="store-cta" title={[...STORE_CTA.title]} primary={{ label: STORE_CTA.email, href: STORE_CTA.href }} />

      <StoreOverlays />
    </CartProvider>
  );
}
