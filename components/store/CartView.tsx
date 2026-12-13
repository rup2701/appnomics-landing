"use client";

import { ImageOff, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MAX_QTY, useCart } from "./cart";
import { money } from "./money";

/**
 * The cart page: lines with size, quantity and line total, the summary, and the buttons a shopper expects. Checkout is
 * a stand-in (checkoutNote) until payments are part of the build.
 */
export default function CartView({ home, currency, checkoutNote }: { home: string; currency: string; checkoutNote: string }) {
  const { lines, count, subtotal, ready, setQty, remove, clear } = useCart();
  const [note, setNote] = useState(false);

  if (!ready) return <div className="h-64" aria-busy="true" />;

  if (!lines.length)
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white px-6 py-14 text-center">
        <ShoppingBag className="mx-auto size-10 text-stone-300" />
        <h1 className="mt-4 font-[family-name:var(--font-sora)] text-xl font-semibold">Your cart is empty</h1>
        <p className="mt-1 text-sm text-stone-500">Add something from the catalog with the + button.</p>
        <Link href={home} className="mt-6 inline-block rounded-lg bg-[var(--store-accent)] px-5 py-2.5 text-sm font-semibold text-white">
          Browse products
        </Link>
      </div>
    );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-[family-name:var(--font-sora)] text-2xl font-semibold">
          Your cart <span className="text-base font-normal text-stone-500">({count} {count === 1 ? "item" : "items"})</span>
        </h1>
        <Link href={home} className="text-sm font-medium text-[var(--store-accent)] hover:underline">
          ← Continue shopping
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-3 p-4 sm:gap-4">
              <div className="size-16 shrink-0 overflow-hidden rounded-lg bg-stone-50 sm:size-20">
                {l.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.image} alt="" className="size-full object-cover" />
                ) : (
                  <ImageOff className="m-auto mt-6 size-6 text-stone-300" />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-800">{l.title}</p>
                  {l.variant && <p className="mt-0.5 text-xs text-stone-500">Size: {l.variant}</p>}
                  <p className="mt-0.5 text-xs tabular-nums text-stone-500">{money(l.price, currency)} each</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:flex-col sm:items-end sm:gap-2">
                  <div className="flex items-center rounded-lg border border-stone-300">
                    <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`One less ${l.title}`} className="p-2 text-stone-600 hover:text-stone-900">
                      <Minus className="size-3.5" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={MAX_QTY}
                      value={l.qty}
                      onChange={(e) => {
                        const n = Number.parseInt(e.target.value, 10);
                        if (Number.isFinite(n) && n >= 1) setQty(l.key, n);
                      }}
                      aria-label={`Quantity of ${l.title}`}
                      className="w-10 bg-transparent text-center text-sm tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= MAX_QTY} aria-label={`One more ${l.title}`} className="p-2 text-stone-600 hover:text-stone-900 disabled:opacity-30">
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="font-semibold tabular-nums sm:w-20 sm:text-right">{money(l.price * l.qty, currency)}</span>
                  <button type="button" onClick={() => remove(l.key)} className="flex items-center gap-1 text-xs text-stone-500 hover:text-red-700">
                    <Trash2 className="size-3.5" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-24">
          <h2 className="font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-600">Subtotal</dt>
              <dd className="tabular-nums">{money(subtotal, currency)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-600">Delivery</dt>
              <dd className="text-stone-500">Worked out at checkout</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{money(subtotal, currency)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-xs text-stone-500">Prices include GST.</p>
          <button type="button" onClick={() => setNote(true)} className="mt-5 w-full rounded-lg bg-[var(--store-accent)] py-3 text-sm font-semibold text-white hover:brightness-110">
            Go to checkout
          </button>
          {note && (
            <p role="status" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
              {checkoutNote}
            </p>
          )}
          <Link href={home} className="mt-3 block w-full rounded-lg border border-stone-300 py-2.5 text-center text-sm font-medium text-stone-700 hover:border-stone-400">
            Continue shopping
          </Link>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Empty your cart?")) clear();
            }}
            className="mt-3 w-full text-center text-xs text-stone-500 hover:text-red-700"
          >
            Empty cart
          </button>
        </aside>
      </div>
    </div>
  );
}
