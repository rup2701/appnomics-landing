import { lowestPrice } from "./money";
import type { StoreProduct } from "./types";

export type PriceBand = { id: string; label: string; min: number; max: number };
export type SortId = "featured" | "price-asc" | "price-desc" | "name";
export type CatalogFilters = { q: string; collection: string; bands: string[]; inStock: boolean; sort: SortId };

export const NO_FILTERS: CatalogFilters = { q: "", collection: "", bands: [], inStock: false, sort: "featured" };

export const PRICE_BANDS: PriceBand[] = [
  { id: "u10", label: "Under $10", min: 0, max: 10 },
  { id: "10-30", label: "$10 to $30", min: 10, max: 30 },
  { id: "30-100", label: "$30 to $100", min: 30, max: 100 },
  { id: "100", label: "$100 and over", min: 100, max: Infinity },
];

export const SORTS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

export const inStock = (p: StoreProduct) => p.variants.some((v) => v.available);

/** Every word typed must appear in the name or the collection name, in any order and any case. */
function matches(p: StoreProduct, q: string, collectionName: string): boolean {
  const hay = `${p.title} ${collectionName}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

/** The products a shopper sees for these filters, in the chosen order. Collection counts ignore the collection picked. */
export function applyFilters(products: StoreProduct[], f: CatalogFilters, collectionNames: Record<string, string>) {
  const bands = PRICE_BANDS.filter((b) => f.bands.includes(b.id));
  const base = products.filter((p) => {
    if (f.q && !matches(p, f.q, collectionNames[p.collection] ?? "")) return false;
    if (f.inStock && !inStock(p)) return false;
    if (bands.length) {
      const price = lowestPrice(p.variants);
      if (!bands.some((b) => price >= b.min && price < b.max)) return false;
    }
    return true;
  });
  const counts: Record<string, number> = {};
  for (const p of base) counts[p.collection] = (counts[p.collection] ?? 0) + 1;

  const shown = base.filter((p) => !f.collection || p.collection === f.collection);
  const sorted = [...shown];
  if (f.sort === "price-asc") sorted.sort((a, b) => lowestPrice(a.variants) - lowestPrice(b.variants));
  if (f.sort === "price-desc") sorted.sort((a, b) => lowestPrice(b.variants) - lowestPrice(a.variants));
  if (f.sort === "name") sorted.sort((a, b) => a.title.localeCompare(b.title));
  return { shown: sorted, counts, total: base.length };
}

export function activeCount(f: CatalogFilters): number {
  return (f.q ? 1 : 0) + (f.collection ? 1 : 0) + f.bands.length + (f.inStock ? 1 : 0);
}
