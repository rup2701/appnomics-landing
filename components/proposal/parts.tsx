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
      <main className="bg-[#f5f5f5] text-[#171717]">
        <div className="mx-auto flex max-w-[760px] flex-col gap-16 px-5 pb-24 pt-28 sm:px-8 md:pt-36">
          <header className="flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-balance text-[clamp(34px,5vw,52px)] font-normal leading-[1.08]">{title}</h1>
            <p className="max-w-[65ch] text-lg leading-[1.6] text-[#555]">{lede}</p>
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#006987]">{children}</span>;
}

export function Block({ eyebrow, title, id, children }: { eyebrow: string; title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-5 text-[17px] leading-[1.65] [&_p]:max-w-[65ch]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance text-[clamp(26px,3.5vw,34px)] font-normal leading-[1.15]">{title}</h2>
      {children}
    </section>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-[1.6] text-[#666]">{children}</p>;
}

/** Rows of a ledger: a line, an amount, and an optional bar (0 to 100) to show a share. The last row can be the total. */
export function Ledger({ rows, label }: { rows: { line: string; amount: string; bar?: number; total?: boolean }[]; label?: string }) {
  return (
    <div aria-label={label} className="rounded-2xl border border-[#e2e2e2] bg-white px-5 py-2">
      {rows.map((r) => (
        <div key={r.line} className={`grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 ${r.total ? "border-t-2 border-[#171717]" : "border-b border-dashed border-[#e2e2e2] last:border-b-0"}`}>
          <span className={r.total ? "font-medium" : ""}>
            {r.line}
            {r.bar !== undefined && (
              <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#ececec]" aria-hidden="true">
                <span className="block h-full rounded-full bg-[#006987]" style={{ width: `${r.bar}%` }} />
              </span>
            )}
          </span>
          <span className={`text-right font-mono text-[14px] tabular-nums ${r.total ? "text-[#006987]" : "text-[#666]"}`}>{r.amount}</span>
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
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#00698714] font-mono text-[15px] text-[#006987]">{i + 1}</span>
          <span className="flex min-w-0 flex-col gap-1 pt-1.5">
            <span className="text-[19px] leading-snug">{s.title}</span>
            <span className="text-[#555]">{s.text}</span>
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
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#777]">Parts already built</span>
        {parts.map((p) => (
          <span key={p.name} className="rounded-xl border border-[#e2e2e2] bg-white px-4 py-2.5 text-[15px]">
            {p.name}
            {p.note && <span className="block text-[13px] text-[#777]">{p.note}</span>}
          </span>
        ))}
      </div>
      <span aria-hidden="true" className="justify-self-center text-3xl text-[#006987] max-sm:rotate-90">→</span>
      <div className="flex min-w-0 flex-col gap-2 rounded-[26px] border-[3px] border-[#171717] bg-white p-5">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#777]">{appLabel}</span>
        <span className="text-[18px]">{appTitle}</span>
        {appLines.map((l) => <span key={l} className="rounded-lg bg-[#edf3ef] px-3 py-2 text-[14px]">{l}</span>)}
      </div>
    </div>
  );
}

export function Phases({ phases }: { phases: { tag: string; title: string; text: string; now?: boolean }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {phases.map((p) => (
        <div key={p.title} className={`flex flex-col gap-1.5 rounded-2xl border bg-white px-5 py-4 ${p.now ? "border-[#006987]" : "border-[#e2e2e2]"}`}>
          <span className="self-start rounded-md bg-[#087a5014] px-2 py-0.5 font-mono text-[12px] text-[#087a50]">{p.tag}</span>
          <span className="text-[19px] leading-snug">{p.title}</span>
          <span className="text-[#555]">{p.text}</span>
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
          <span aria-hidden="true" className="mt-[10px] h-2 w-2 rounded-full bg-[#006987]" />
          <span>{it.lead && <strong className="font-medium">{it.lead} </strong>}{it.text}</span>
        </li>
      ))}
    </ul>
  );
}
