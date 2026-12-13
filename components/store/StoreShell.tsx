"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useCart } from "./cart";

export type StoreNavLink = { label: string; collection?: string };

type Props = {
  name: string;
  tagline?: string;
  home: string;
  accent: string;
  links: StoreNavLink[];
  notice?: ReactNode;
  children: ReactNode;
};

/**
 * Header (name, a few top categories, the cart), page and footer of a store. The header lists only a handful of
 * categories: the full list is in the catalog sidebar, never in a mega menu.
 */
export default function StoreShell({ name, tagline, home, accent, links, notice, children }: Props) {
  const { count, ready } = useCart();
  const path = usePathname();
  const onCatalog = path === home;

  // On the catalog page a category link filters in place; the catalog listens for store:navigate.
  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onCatalog || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.history.pushState(null, "", href);
    window.dispatchEvent(new Event("store:navigate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900" style={{ "--store-accent": accent } as CSSProperties}>
      {notice && <div className="bg-stone-900 px-4 py-2 text-center text-xs text-stone-200">{notice}</div>}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link href={home} className="shrink-0 leading-tight">
            <span className="block font-[family-name:var(--font-sora)] text-lg font-semibold text-[var(--store-accent)]">{name}</span>
            {tagline && <span className="hidden text-[11px] text-stone-500 sm:block">{tagline}</span>}
          </Link>
          <nav aria-label="Top categories" className="hidden flex-1 items-center gap-1 overflow-x-auto md:flex">
            {links.map((l) => {
              const href = l.collection ? `${home}?c=${l.collection}` : home;
              return (
                <Link key={l.label} href={href} onClick={(e) => go(e, href)} className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 hover:text-stone-900">
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href={`${home}/cart`}
            className="relative ml-auto flex items-center gap-2 rounded-full border border-stone-300 px-3.5 py-2 text-sm font-medium text-stone-800 hover:border-stone-400"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="size-4.5" />
            <span className="hidden sm:inline">Cart</span>
            {ready && count > 0 && (
              <span className="min-w-5 rounded-full bg-[var(--store-accent)] px-1.5 text-center text-xs font-semibold tabular-nums text-white">{count}</span>
            )}
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs text-stone-500 sm:px-6">
          <span>© {name}</span>
          <a href="https://www.appnomics.dev" className="hover:text-stone-800">
            Powered by Appnomics
          </a>
        </div>
      </footer>
    </div>
  );
}
