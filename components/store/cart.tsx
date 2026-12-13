"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { CartLine } from "./types";

type Cart = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (line: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
export const MAX_QTY = 99;

const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; lines: CartLine[] }>();

/** Saved lines for a store, parsed once per change so React sees the same array until the cart changes. */
function readLines(storageKey: string): CartLine[] {
  const raw = localStorage.getItem(storageKey);
  const hit = cache.get(storageKey);
  if (hit && hit.raw === raw) return hit.lines;
  let lines = EMPTY;
  try {
    const parsed = JSON.parse(raw ?? "[]");
    if (Array.isArray(parsed)) lines = parsed;
  } catch {}
  cache.set(storageKey, { raw, lines });
  return lines;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // another tab changed the cart
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const noSubscribe = () => () => {};

/** The cart lives in the browser (localStorage), one per store, so it survives a reload, other tabs and moving between pages. */
export function CartProvider({ storeKey, children }: { storeKey: string; children: ReactNode }) {
  const storageKey = `appnomics-cart:${storeKey}`;
  const lines = useSyncExternalStore(subscribe, () => readLines(storageKey), () => EMPTY);
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);

  const setLines = useCallback(
    (change: (now: CartLine[]) => CartLine[]) => {
      localStorage.setItem(storageKey, JSON.stringify(change(readLines(storageKey))));
      listeners.forEach((l) => l());
    },
    [storageKey],
  );

  const add = useCallback<Cart["add"]>((line, qty = 1) => {
    const key = `${line.handle}::${line.variant}`;
    setLines((now) => {
      const found = now.find((l) => l.key === key);
      if (found) return now.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
      return [...now, { ...line, key, qty: Math.min(MAX_QTY, qty) }];
    });
  }, [setLines]);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((now) => (qty < 1 ? now.filter((l) => l.key !== key) : now.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))));
  }, [setLines]);
  const remove = useCallback((key: string) => setLines((now) => now.filter((l) => l.key !== key)), [setLines]);
  const clear = useCallback(() => setLines(() => []), [setLines]);

  const value = useMemo<Cart>(
    () => ({
      lines,
      ready,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, ready, add, setQty, remove, clear],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart needs a CartProvider around it");
  return cart;
}
