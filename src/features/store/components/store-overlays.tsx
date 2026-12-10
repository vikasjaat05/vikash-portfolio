"use client";

import CheckoutModal from "@/components/CheckoutModal";
import LicenseCertificateModal from "@/components/LicenseCertificateModal";
import { AddToCartToast } from "./add-to-cart-toast";
import { CartDrawer } from "./cart-drawer";
import { CountrySelectorModal } from "./country-selector-modal";
import { StorePortal } from "./store-portal";

/**
 * Store overlays, portalled out of <main> (see StorePortal). CheckoutModal and
 * LicenseCertificateModal are the original components, untouched: they own the order calls
 * (/api/orders/create) and the certificate, so only their stacking changes.
 */
export function StoreOverlays() {
  return (
    <StorePortal>
      <AddToCartToast />
      <CountrySelectorModal />
      <CartDrawer />
      <CheckoutModal />
      <LicenseCertificateModal />
    </StorePortal>
  );
}
