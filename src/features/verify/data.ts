import { ROUTES } from "@/lib/constants/routes";

/**
 * Copy of the license verification page (/verify), unchanged from the old page. The lookup
 * itself stays in src/app/verify/page.tsx.
 */

export const DEMO_LICENSE = "VK-2026-DEMO-VALID-01";
export const DEMO_HREF = `${ROUTES.verify}?lic=${DEMO_LICENSE}`;

const SUPPORT_WHATSAPP = "918000165311";

/** Order item titles can contain long dashes ("Victor <long dash> ..."); shown with a colon. */
export const displayTitle = (title: string) => title.replace(/\s+[\u2014\u2013]\s+/g, ": ");

/** WhatsApp link to confirm a pending payment (same message as before). */
export const confirmPaymentHref = (orderNumber: string, licenseKey: string) =>
  `https://wa.me/${SUPPORT_WHATSAPP}?text=Hi%20Vikash,%20I%20have%20completed%20payment%20for%20order%20${orderNumber}%20(License%20${licenseKey}).%20Please%20verify%20and%20activate%20my%20license.`;

export const VERIFY_COPY = {
  paid: {
    status: "Cryptographically Verified Certificate",
    title: "Official Commercial License",
    lead: "This digital certificate confirms legitimate commercial ownership, lifetime deployment rights, and source code provenance issued directly by Vikash Choudhary.",
    rows: {
      status: "License Status",
      statusValue: "ACTIVE • VERIFIED AUTHENTIC",
      key: "License Key",
      licensee: "Licensed Licensee",
      licenseeFallback: "Authorized Commercial Licensee",
      company: "Organization / Brand",
      rights: "Production Rights",
      rightsValue: "Perpetual Commercial Single-Seat License",
      products: "Licensed Products",
    },
  },
  pending: {
    status: "Order Registered • Pending Payment",
    title: "Payment Verification Pending",
    lead: "Your order inquiry has been securely recorded on our server. Full commercial rights and asset downloads activate immediately once payment confirmation is logged.",
    rows: {
      order: "Order Reference",
      licensee: "Licensee",
      total: "Total Due",
      status: "Status",
      statusValue: "AWAITING PAYMENT CONFIRMATION",
    },
    confirm: "Confirm Payment via WhatsApp (+91 8000165311)",
  },
  notFound: {
    status: "Unverified License Key",
    title: "License Record Not Found",
    leadBefore: "The key",
    leadAfter: "could not be verified in our official registry. Please check for typos or enter a different key below.",
    placeholder: "Enter License Key (e.g. VK-2026-...)",
  },
  search: {
    status: "Provenance & Authenticity Portal",
    title: "License Verification Registry",
    lead: "Enter your official license key below to verify commercial authenticity, check deployment rights, and confirm legitimate source code provenance.",
    placeholder: `Enter License Key (e.g. ${DEMO_LICENSE})`,
    demoText: "Want to test? Try demo license:",
  },
  form: {
    label: "License key",
    submit: "Verify",
  },
  actions: {
    store: { label: "Browse Portfolio Store", href: ROUTES.shop },
    home: { label: "Back to Home", href: ROUTES.home },
    support: { label: "Support Desk", href: `https://wa.me/${SUPPORT_WHATSAPP}` },
  },
} as const;
