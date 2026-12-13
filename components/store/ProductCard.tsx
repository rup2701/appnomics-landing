"use client";

import { Check, ImageOff, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "./cart";
import { money } from "./money";
import type { StoreProduct } from "./types";

/** A product in the grid: picture, name, size when there is a choice, price, and one button to add it to the cart. */
export default function ProductCard({ product, currency }: { product: StoreProduct; currency: string }) {
  const { add } = useCart();
  const sizes = product.variants;
  const firstAvailable = Math.max(0, sizes.findIndex((v) => v.available));
  const [pick, setPick] = useState(firstAvailable);
  const [added, setAdded] = useState(false);
  const variant = sizes[pick];
  const soldOut = !variant.available;

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(t);
  }, [added]);

  const onAdd = () => {
    add({ handle: product.handle, title: product.title, variant: variant.title, price: variant.price, image: product.image });
    setAdded(true);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-square bg-stone-50">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.title} loading="lazy" className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-stone-300">
            <ImageOff className="size-8" aria-label="No picture yet" />
          </div>
        )}
        {soldOut && (
          <span className="absolute left-2 top-2 rounded-full bg-stone-800/85 px-2 py-0.5 text-[11px] font-medium text-white">Sold out</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-2 text-[13.5px] leading-snug text-stone-800" title={product.title}>
          {product.title}
        </h3>
        {sizes.length > 1 && (
          <select
            value={pick}
            onChange={(e) => setPick(Number(e.target.value))}
            aria-label={`Size of ${product.title}`}
            className="w-full rounded-md border border-stone-300 bg-white px-2 py-1 text-xs text-stone-700"
          >
            {sizes.map((v, i) => (
              <option key={v.title} value={i}>
                {v.title} · {money(v.price, currency)}
                {v.available ? "" : " (sold out)"}
              </option>
            ))}
          </select>
        )}
        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="font-semibold tabular-nums text-stone-900">{money(variant.price, currency)}</span>
          <button
            type="button"
            onClick={onAdd}
            disabled={soldOut}
            aria-label={soldOut ? `${product.title} is sold out` : `Add ${product.title} to cart`}
            title={soldOut ? "Sold out" : "Add to cart"}
            className={`flex size-9 items-center justify-center rounded-full text-white transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-stone-300 ${
              added ? "bg-emerald-600" : "bg-[var(--store-accent)] hover:brightness-110"
            }`}
          >
            {added ? <Check className="size-4.5" /> : <Plus className="size-4.5" />}
          </button>
        </div>
      </div>
    </article>
  );
}
