import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CartProvider } from "@/components/store/cart";
import StoreShell, { type StoreNavLink } from "@/components/store/StoreShell";
import { SITE_ORIGIN } from "@/components/docs/urls";

export const metadata: Metadata = {
  title: "Fresh Jasmines sample store | Appnomics",
  description: "A sample of the Fresh Jasmines store with a sidebar catalog and a working cart, built by Appnomics.",
  alternates: { canonical: `${SITE_ORIGIN}/for/jasmines/store` },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const STORE_HOME = "/for/jasmines/store";

const LINKS: StoreNavLink[] = [
  { label: "All products" },
  { label: "Rose garlands", collection: "rose-petal-garlands" },
  { label: "Loose flowers", collection: "loose-flowers" },
  { label: "Brass", collection: "brass-pooja-products" },
  { label: "Pooja powders", collection: "pooja-powders" },
  { label: "Photo frames", collection: "god-photo-frame" },
];

/**
 * A sample store for Fresh Jasmines (13 Dec 2026), built from the reusable pieces in components/store: a sidebar catalog
 * in place of a mega menu, add to cart from the grid, and a real cart page. No product pages and no checkout yet.
 * Unlisted, like the proposal pages.
 */
export default function JasminesStoreLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider storeKey="fresh-jasmines-sample">
      <StoreShell
        name="Fresh Jasmines"
        home={STORE_HOME}
        accent="#1f5d3a"
        links={LINKS}
        notice="A sample store built by Appnomics for Fresh Jasmines: 54 of your products. Checkout is turned off."
      >
        {children}
      </StoreShell>
    </CartProvider>
  );
}
