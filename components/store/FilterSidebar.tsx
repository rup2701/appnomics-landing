"use client";

import { Search, X } from "lucide-react";
import { PRICE_BANDS, type CatalogFilters } from "./filters";
import type { StoreCollection } from "./types";

type Props = {
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  collections: StoreCollection[];
  counts: Record<string, number>;
  total: number;
};

/** Search, categories with counts, price and stock: the way into a big catalog, in place of a mega menu. */
export default function FilterSidebar({ filters, onChange, collections, counts, total }: Props) {
  const set = (patch: Partial<CatalogFilters>) => onChange({ ...filters, ...patch });
  const toggleBand = (id: string) =>
    set({ bands: filters.bands.includes(id) ? filters.bands.filter((b) => b !== id) : [...filters.bands, id] });

  return (
    <div className="space-y-7 text-sm">
      <div>
        <label htmlFor="store-search" className="sr-only">
          Search products
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400" aria-hidden />
          <input
            id="store-search"
            type="search"
            value={filters.q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder="Search garlands, brass, kumkum…"
            className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-9 pr-9 text-[15px] outline-none placeholder:text-stone-400 focus:border-[var(--store-accent)] focus:ring-2 focus:ring-[var(--store-accent)]/20"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => set({ q: "" })}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Categories">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Categories</h2>
        <ul className="space-y-0.5">
          <CategoryRow label="All products" count={total} active={!filters.collection} onClick={() => set({ collection: "" })} />
          {collections.map((c) => (
            <CategoryRow
              key={c.handle}
              label={c.name}
              count={counts[c.handle] ?? 0}
              active={filters.collection === c.handle}
              onClick={() => set({ collection: filters.collection === c.handle ? "" : c.handle })}
            />
          ))}
        </ul>
      </nav>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Price</legend>
        <div className="space-y-1.5">
          {PRICE_BANDS.map((b) => (
            <label key={b.id} className="flex cursor-pointer items-center gap-2.5 py-0.5 text-stone-700">
              <input
                type="checkbox"
                checked={filters.bands.includes(b.id)}
                onChange={() => toggleBand(b.id)}
                className="size-4 rounded accent-[var(--store-accent)]"
              />
              {b.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Availability</legend>
        <label className="flex cursor-pointer items-center gap-2.5 py-0.5 text-stone-700">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) => set({ inStock: e.target.checked })}
            className="size-4 rounded accent-[var(--store-accent)]"
          />
          In stock only
        </label>
      </fieldset>
    </div>
  );
}

function CategoryRow({ label, count, active, onClick }: { label: string; count: number; active: boolean; onClick: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? "true" : undefined}
        disabled={!active && count === 0}
        className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition-colors disabled:cursor-default disabled:opacity-40 ${
          active ? "bg-[var(--store-accent)]/10 font-semibold text-[var(--store-accent)]" : "text-stone-700 hover:bg-stone-100"
        }`}
      >
        <span>{label}</span>
        <span className={`tabular-nums text-xs ${active ? "" : "text-stone-400"}`}>{count}</span>
      </button>
    </li>
  );
}
