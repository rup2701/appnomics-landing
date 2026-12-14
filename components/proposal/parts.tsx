import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_ORIGIN } from "@/components/docs/urls";

/**
 * Pages we send to one person or business, at appnomics.dev/for/<page>: a proposal in plain words, often with a form whose
 * answers go to the Builder (POST /api/responses) and show on the founders page. Unlisted: search engines are told not to
 * index or follow them, and they are not in the sitemap. Build a new one from these parts, like app/for/podiatry.
 */
export function proposalMetadata(page: string, title: string, description: string): Metadata {
  return {
    title: `${title} | Appnomics`,
    description,
    alternates: { canonical: `${SITE_ORIGIN}/for/${page}` },
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  };
}

export function ProposalPage({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="bg-background text-foreground">
        <div className="mx-auto flex max-w-reading flex-col gap-16 px-5 pb-24 pt-28 sm:px-8 md:pt-36">
          <header className="flex flex-col gap-4">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="text-balance text-h1 font-normal leading-display">{title}</h1>
            <p className="max-w-measure text-lg leading-copy text-muted">{lede}</p>
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-label font-medium uppercase tracking-eyebrow text-accent">{children}</span>;
}

export function Block({ eyebrow, title, id, children }: { eyebrow?: string; title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-5 text-body leading-copy [&_p]:max-w-measure">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance text-h2 font-normal leading-heading">{title}</h2>
      {children}
    </section>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-copy text-subtle">{children}</p>;
}

/** Rows of a ledger: a line, an amount, and an optional bar (0 to 100) to show a share. The last row can be the total. */
export function Ledger({ rows, label }: { rows: { line: string; amount: string; bar?: number; total?: boolean }[]; label?: string }) {
  return (
    <div aria-label={label} className="rounded-2xl border border-line bg-white px-5 py-2">
      {rows.map((r) => (
        <div key={r.line} className={`grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 ${r.total ? "border-t-2 border-foreground" : "border-b border-dashed border-line last:border-b-0"}`}>
          <span className={r.total ? "font-medium" : ""}>
            {r.line}
            {r.bar !== undefined && (
              <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-line-soft" aria-hidden="true">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${r.bar}%` }} />
              </span>
            )}
          </span>
          <span className={`text-right font-mono text-small tabular-nums ${r.total ? "text-accent" : "text-subtle"}`}>{r.amount}</span>
        </div>
      ))}
    </div>
  );
}

/** A real sequence, so it is numbered. */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[40px_1fr] gap-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/8 font-mono text-ui text-accent">{i + 1}</span>
          <span className="flex min-w-0 flex-col gap-1 pt-1.5">
            <span className="text-lead leading-snug">{s.title}</span>
            <span className="text-muted">{s.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Ready-made parts on the left become the person's own app on the right. */
export function Compose({ parts, appLabel = "Your practice's app", appTitle, appLines }: { parts: { name: string; note?: string }[]; appLabel?: string; appTitle: string; appLines: string[] }) {
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-label font-medium uppercase tracking-label text-subtle">Parts already built</span>
        {parts.map((p) => (
          <span key={p.name} className="rounded-xl border border-line bg-white px-4 py-2.5 text-ui">
            {p.name}
            {p.note && <span className="block text-caption text-subtle">{p.note}</span>}
          </span>
        ))}
      </div>
      <span aria-hidden="true" className="justify-self-center text-3xl text-accent max-sm:rotate-90">→</span>
      <div className="flex min-w-0 flex-col gap-2 rounded-card border-[3px] border-foreground bg-white p-5">
        <span className="text-label font-medium uppercase tracking-label text-subtle">{appLabel}</span>
        <span className="text-lead">{appTitle}</span>
        {appLines.map((l) => <span key={l} className="rounded-lg bg-brand-tint px-3 py-2 text-small">{l}</span>)}
      </div>
    </div>
  );
}

export function Phases({ phases }: { phases: { tag: string; title: string; text: string; now?: boolean }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {phases.map((p) => (
        <div key={p.title} className={`flex flex-col gap-1.5 rounded-2xl border bg-white px-5 py-4 ${p.now ? "border-accent" : "border-line"}`}>
          <span className="self-start rounded-md bg-brand/8 px-2 py-0.5 font-mono text-fine text-brand">{p.tag}</span>
          <span className="text-lead leading-snug">{p.title}</span>
          <span className="text-muted">{p.text}</span>
        </div>
      ))}
    </div>
  );
}

export function Points({ items }: { items: { lead?: string; text: string }[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((it) => (
        <li key={it.text} className="grid grid-cols-[16px_1fr] gap-3">
          <span aria-hidden="true" className="mt-[10px] h-2 w-2 rounded-full bg-accent" />
          <span>{it.lead && <strong className="font-medium">{it.lead} </strong>}{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Every request from a call, grouped, each with where it lands (an epic, later, already done). A record of what was
 * asked, not a pitch: one row per ask, in the client's terms.
 */
export function Asks({ groups }: { groups: { title: string; items: { text: string; where: string; done?: boolean }[] }[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((g) => (
        <div key={g.title} className="flex flex-col gap-2">
          <h3 className="text-small font-medium uppercase tracking-label text-subtle">{g.title}</h3>
          <ul className="divide-y divide-line-soft rounded-2xl border border-line bg-white">
            {g.items.map((it) => (
              <li key={it.text} className="flex flex-col gap-1.5 px-5 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <span className="text-ui leading-normal text-ink">{it.text}</span>
                <span
                  className={`shrink-0 self-start rounded-md px-2 py-0.5 font-mono text-fine ${
                    it.done ? "bg-brand text-white" : it.where.startsWith("Epic") ? "bg-brand/8 text-brand" : "bg-line-soft text-subtle"
                  }`}
                >
                  {it.where}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
