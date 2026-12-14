import type { ReactNode } from "react";
import Link from "next/link";
import { DocsPager } from "./DocsFooter";
import { docsHref } from "./urls";

export type TocItem = { id: string; label: string };

/** The frame every docs page uses: a header, the article, and "On this page" in a right column on wide screens. */
export function DocPage({
  badge,
  title,
  lead,
  updated,
  toc,
  children,
}: {
  badge?: string;
  title: string;
  lead: string;
  /** ISO date, for example 2026-11-08 */
  updated?: string;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_190px] xl:gap-14">
      <div className="min-w-0">
        <header className="rounded-card bg-brand-tint px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs tracking-eyebrow text-brand">APPNOMICS DOCS</p>
            {badge ? <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-muted">{badge}</span> : null}
          </div>
          <h1 className="mt-5 max-w-3xl text-h1 leading-display tracking-tight">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>
          {updated ? (
            <p className="mt-6 text-sm text-muted">
              Updated <time dateTime={updated}>{new Date(`${updated}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
            </p>
          ) : null}
        </header>
        <article className="mt-12 min-w-0 space-y-16 text-ui leading-[26px] text-ink [&_h2]:mb-6 [&_h2]:text-title-sm [&_h2]:leading-tight [&_h2]:tracking-tight sm:[&_h2]:text-title-lg [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground [&_p+p]:mt-4 [&_strong]:font-medium [&_strong]:text-foreground">
          {children}
        </article>
        <DocsPager />
      </div>
      <aside className="hidden xl:block">
        <nav aria-label="On this page" className="sticky top-24">
          <p className="mb-4 font-mono text-xs tracking-label text-muted">ON THIS PAGE</p>
          <ul className="space-y-3">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-sm text-muted no-underline transition-colors hover:text-brand hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

/** Links to other docs pages, shown as cards at the end of a page. */
export function Related({ items }: { items: { label: string; href: string; text: string }[] }) {
  return (
    <section id="related">
      <h2>Related</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Link key={item.href} href={docsHref(item.href)} className="block rounded-card bg-brand-tint p-6 no-underline transition-colors hover:bg-brand-tint">
            <p className="text-lg font-medium text-foreground">{item.label} <span aria-hidden="true">&rarr;</span></p>
            <p className="mt-2 text-sm">{item.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-card bg-brand-tint p-6 sm:p-8">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function Prompt({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-card bg-brand-tint p-6 sm:p-8">
      <p className="mb-3 font-mono text-xs tracking-label text-brand">PASTE THIS</p>
      <p className="text-lg leading-relaxed text-foreground">{children}</p>
    </div>
  );
}
