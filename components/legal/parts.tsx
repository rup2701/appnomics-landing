import type { ReactNode } from "react";

/** Parts shared by the Terms of Service and the Privacy Policy. */

/** Shown at the top of a legal page until the lawyer approves it. */
export function DraftNote() {
  return (
    <div role="note" className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-ui leading-relaxed text-amber-950">
      <strong className="font-medium">Draft for legal review, not in effect.</strong> This page is a preliminary draft and does not yet govern any use of Appnomics. Words in [brackets] are still to be filled in or confirmed.
    </div>
  );
}

export function Section({ n, title, id, children }: { n: string; title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-4 text-body leading-copy text-ink [&_p]:max-w-measure">
      <h2 className="text-h3 font-normal leading-heading text-foreground">
        <span className="mr-3 font-mono text-ui text-accent">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lead font-medium text-foreground">{title}</h3>
      {children}
    </div>
  );
}

export function Items({ items }: { items: [string, string][] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map(([lead, text]) => (
        <li key={text} className="grid grid-cols-[16px_1fr] gap-3">
          <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{lead && <strong className="font-medium text-foreground">{lead} </strong>}{text}</span>
        </li>
      ))}
    </ul>
  );
}
