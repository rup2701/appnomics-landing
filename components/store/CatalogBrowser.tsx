"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { NO_FILTERS, SORTS, activeCount, applyFilters, type CatalogFilters, type SortId } from "./filters";
import type { StoreCatalog } from "./types";

/** Read ?c= (category) and ?q= (search) so header links and shared links open the catalog already filtered. */
function fromUrl(valid: Set<string>): CatalogFilters {
  const params = new URLSearchParams(window.location.search);
  const c = params.get("c") ?? "";
  return { ...NO_FILTERS, q: params.get("q") ?? "", collection: valid.has(c) ? c : "" };
}

/**
 * The catalog page of a big store: a sidebar (search, categories, price, stock) beside the product grid. On a phone the
 * sidebar opens as a Filters sheet. Works on a static site: everything is filtered in the browser.
 */
export default function CatalogBrowser({ catalog }: { catalog: StoreCatalog }) {
  const names = useMemo(() => Object.fromEntries(catalog.collections.map((c) => [c.handle, c.name])), [catalog]);
  const [filters, setFilters] = useState<CatalogFilters>(NO_FILTERS);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const valid = new Set(catalog.collections.map((c) => c.handle));
    const read = () => setFilters(fromUrl(valid));
    read();
    // Header category links change the address without a reload.
    window.addEventListener("popstate", read);
    window.addEventListener("store:navigate", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("store:navigate", read);
    };
  }, [catalog]);

  const update = (next: CatalogFilters) => {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.collection) params.set("c", next.collection);
    if (next.q) params.set("q", next.q);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  };

  const { shown, counts, total } = applyFilters(catalog.products, filters, names);
  const heading = filters.collection ? names[filters.collection] : "All products";
  const nActive = activeCount(filters);

  const sidebar = <FilterSidebar filters={filters} onChange={update} collections={catalog.collections} counts={counts} total={total} />;

  return (
    <div className="flex gap-8 lg:gap-10">
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6 pr-1">{sidebar}</div>
      </aside>

      <section className="min-w-0 flex-1" aria-labelledby="catalog-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 id="catalog-heading" className="font-[family-name:var(--font-sora)] text-2xl font-semibold text-stone-900">
              {heading}
            </h1>
            <p className="mt-1 text-sm text-stone-500" aria-live="polite">
              {shown.length} {shown.length === 1 ? "product" : "products"}
              {filters.q ? ` for “${filters.q}”` : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSheet(true)}
              className="flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 lg:hidden"
            >
              <SlidersHorizontal className="size-4" /> Filters
              {nActive > 0 && <span className="rounded-full bg-[var(--store-accent)] px-1.5 text-xs text-white">{nActive}</span>}
            </button>
            <label className="sr-only" htmlFor="store-sort">
              Sort by
            </label>
            <select
              id="store-sort"
              value={filters.sort}
              onChange={(e) => update({ ...filters, sort: e.target.value as SortId })}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-700"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {nActive > 0 && (
          <div className="mb-5 flex flex-wrap gap-2">
            {filters.q && <Chip label={`Search: ${filters.q}`} onClear={() => update({ ...filters, q: "" })} />}
            {filters.collection && <Chip label={names[filters.collection]} onClear={() => update({ ...filters, collection: "" })} />}
            {filters.inStock && <Chip label="In stock only" onClear={() => update({ ...filters, inStock: false })} />}
            {filters.bands.length > 0 && <Chip label={`${filters.bands.length} price ${filters.bands.length === 1 ? "range" : "ranges"}`} onClear={() => update({ ...filters, bands: [] })} />}
            <button type="button" onClick={() => update({ ...NO_FILTERS, sort: filters.sort })} className="px-1 text-sm text-stone-500 underline-offset-2 hover:underline">
              Clear all
            </button>
          </div>
        )}

        {shown.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.handle} product={p} currency={catalog.currency} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
            <p className="font-medium text-stone-800">Nothing matches these filters.</p>
            <p className="mt-1 text-sm text-stone-500">Try another word, or clear a filter.</p>
            <button type="button" onClick={() => update({ ...NO_FILTERS, sort: filters.sort })} className="mt-4 rounded-lg bg-[var(--store-accent)] px-4 py-2 text-sm font-medium text-white">
              Show all products
            </button>
          </div>
        )}
      </section>

      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-black/40" onClick={() => setSheet(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col bg-stone-50 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
              <span className="font-semibold text-stone-900">Filters</span>
              <button type="button" onClick={() => setSheet(false)} aria-label="Close filters" className="rounded p-1 text-stone-500">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-5">{sidebar}</div>
            <div className="border-t border-stone-200 p-4">
              <button type="button" onClick={() => setSheet(false)} className="w-full rounded-lg bg-[var(--store-accent)] py-2.5 text-sm font-semibold text-white">
                Show {shown.length} {shown.length === 1 ? "product" : "products"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="flex items-center gap-1 rounded-full border border-stone-300 bg-white py-1 pl-3 pr-1.5 text-sm text-stone-700">
      {label}
      <button type="button" onClick={onClear} aria-label={`Remove ${label}`} className="rounded-full p-0.5 text-stone-400 hover:text-stone-700">
        <X className="size-3.5" />
      </button>
    </span>
  );
}
