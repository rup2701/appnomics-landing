"use client";

import { useState, type FormEvent } from "react";

/**
 * Pick up to `max` options in each group, add notes, and send. Answers go to the Builder (POST /api/responses), which keeps
 * them in the founders database and emails them to us. Only appnomics.dev (and localhost while developing) may post there.
 */
const BUILDER = (process.env.NEXT_PUBLIC_BUILDER_URL || "https://builder.appnomics.dev").replace(/\/$/, "");

export type PickGroup = { id: string; title: string; options: { value: string; hint?: string }[] };
type Extra = { id: string; label: string; placeholder?: string; rows?: number };

export default function PickForm({ page, groups, max = 2, extras, submitLabel = "Send my answers", thanks = "We will come back to you by email with your own version of the demo." }: { page: string; groups: PickGroup[]; max?: number; extras: Extra[]; submitLabel?: string; thanks?: string }) {
  const [picked, setPicked] = useState<Record<string, string[]>>({});
  const [state, setState] = useState<{ kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string }>({ kind: "idle" });

  function toggle(group: string, value: string) {
    setPicked((p) => {
      const now = p[group] ?? [];
      // With one choice allowed, a new pick replaces the old one.
      if (max === 1) return { ...p, [group]: now.includes(value) ? [] : [value] };
      return { ...p, [group]: now.includes(value) ? now.filter((v) => v !== value) : now.length >= max ? now : [...now, value] };
    });
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const answers = [
      ...groups.map((g) => ({ label: g.title, value: (picked[g.id] ?? []).join("\n") })),
      ...extras.map((x) => ({ label: x.label, value: String(f.get(x.id) ?? "") })),
    ];
    setState({ kind: "sending" });
    try {
      const r = await fetch(`${BUILDER}/api/responses`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ page, name: f.get("name"), email: f.get("email"), website: f.get("website"), answers }),
      });
      const body = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(body.error || "That did not go through. Please reply by email instead.");
      setState({ kind: "sent" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error && err.message !== "Failed to fetch" ? err.message : "That did not go through. Please reply by email instead." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-brand-tint px-5 py-5">
        <p className="text-lead">Thank you. Your answers are with us.</p>
        <p className="mt-1 text-muted">{thanks}</p>
      </div>
    );
  }

  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-ui outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20";
  return (
    <form onSubmit={send} className="flex flex-col gap-5">
      <div className={`grid gap-5 ${groups.length > 1 ? "md:grid-cols-2" : ""}`}>
        {groups.map((g) => {
          const mine = picked[g.id] ?? [];
          return (
            <fieldset key={g.id} className="flex min-w-0 flex-col rounded-2xl border border-line bg-white px-5 pb-4 pt-3">
              <legend className="px-1.5 text-body">{g.title}</legend>
              {max > 1 && <span className="mb-2 text-caption text-subtle" aria-live="polite">{Number.isFinite(max) ? `${mine.length} of ${max} chosen` : `${mine.length} chosen`}</span>}
              {g.options.map((o) => {
                const on = mine.includes(o.value);
                const id = `${g.id}-${o.value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                return (
                  <label key={o.value} htmlFor={id} className={`grid cursor-pointer grid-cols-[22px_1fr] gap-2.5 py-2 text-ui leading-snug ${max > 1 && !on && mine.length >= max ? "opacity-50" : ""}`}>
                    <input id={id} type="checkbox" checked={on} disabled={max > 1 && !on && mine.length >= max} onChange={() => toggle(g.id, o.value)} className="mt-0.5 h-[18px] w-[18px] accent-accent" />
                    <span>{o.value}{o.hint && <span className="block text-caption text-subtle">{o.hint}</span>}</span>
                  </label>
                );
              })}
            </fieldset>
          );
        })}
      </div>

      {extras.map((x) => (
        <label key={x.id} htmlFor={x.id} className="flex flex-col gap-2">
          <span className="text-small font-medium">{x.label}</span>
          {x.rows ? <textarea id={x.id} name={x.id} rows={x.rows} placeholder={x.placeholder} className={input} /> : <input id={x.id} name={x.id} placeholder={x.placeholder} className={input} />}
        </label>
      ))}

      <div className="grid gap-5 md:grid-cols-2">
        <label htmlFor="name" className="flex flex-col gap-2"><span className="text-small font-medium">Your name</span><input id="name" name="name" required autoComplete="name" className={input} /></label>
        <label htmlFor="email" className="flex flex-col gap-2"><span className="text-small font-medium">Your email</span><input id="email" name="email" type="email" required autoComplete="email" className={input} /></label>
      </div>
      {/* People never see this box; bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.kind === "sending"} className="rounded-full bg-foreground px-6 py-3 text-ui font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-50">
          {state.kind === "sending" ? "Sending…" : submitLabel}
        </button>
        {state.kind === "error" && <span role="alert" className="text-small text-danger">{state.message}</span>}
      </div>
      <p className="text-caption text-subtle">Your answers come to the Appnomics team only.</p>
    </form>
  );
}
