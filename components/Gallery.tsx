"use client";

import { useState } from "react";
import Image from "next/image";

import { APPS, BUILD_PATHS, CATEGORIES, type Category } from "./gallery-data";

export default function Gallery() {
  const [path, setPath] = useState<(typeof BUILD_PATHS)[number]>("All");
  const [category, setCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const available = APPS.filter((app) => path === "All" || app.path === path);
  const results = available.filter((app) =>
    (!category || app.categories.includes(category)) &&
    [app.name, app.description, app.path, ...app.categories, ...app.tags].join(" ").toLowerCase().includes(search)
  );

  function reset() {
    setPath("All");
    setCategory(null);
    setQuery("");
  }

  return (
    <div className="mx-auto max-w-content px-6 pb-32 pt-32 font-sans">
      <header className="mb-12 text-center">
        <h1 className="mb-4 text-h1 leading-tight">Anything&apos;s possible.</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted">
          Explore apps built with Builder and products shipped with our engineering team.
          Find inspiration, try a live example, or start with a proven idea.
        </p>
        <a
          href="mailto:info@appnomics.dev?subject=Appnomics%20Gallery%20submission"
          className="mt-6 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Add your app
        </a>
      </header>

      <div className="mb-6 flex flex-col gap-5 border-b border-line sm:flex-row sm:items-end sm:justify-between">
        <div role="group" aria-label="Build path" className="flex">
          {BUILD_PATHS.map((value) => (
            <button
              key={value} type="button" aria-pressed={path === value}
              onClick={() => { setPath(value); setCategory(null); }}
              className={`border-b-2 px-4 py-4 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-lg ${
                path === value ? "border-foreground text-foreground" : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <label className="mb-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2">
          <svg aria-hidden="true" className="h-5 w-5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />
          </svg>
          <span className="sr-only">Search gallery</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search apps" className="min-w-0 w-full bg-transparent text-sm outline-offset-4 sm:w-48" />
        </label>
      </div>

      <div role="group" aria-label="App type" className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((value) => {
          const count = available.filter((app) => app.categories.includes(value)).length;
          if (!count) return null;
          return (
            <button key={value} type="button" aria-pressed={category === value}
              onClick={() => setCategory(category === value ? null : value)}
              className={`rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                category === value ? "bg-foreground text-white" : "bg-white text-muted hover:bg-brand-tint-strong"
              }`}>
              {value} <span className="ml-1 text-xs">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="mb-6 flex items-center justify-between gap-4">
        <p role="status" className="text-sm text-muted">{results.length} {results.length === 1 ? "app" : "apps"}</p>
        {(path !== "All" || category || query) && (
          <button type="button" onClick={reset} className="text-sm text-brand underline underline-offset-4">Clear filters</button>
        )}
      </div>

      {results.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((app) => (
            <article key={app.name} className="flex flex-col overflow-hidden rounded-card bg-white">
              {app.image ? (
                <div className="relative aspect-[4/3]">
                  <Image src={app.image} alt={`${app.name} app preview`} fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <div aria-hidden="true" className="flex aspect-[4/3] flex-col justify-center gap-4 bg-brand-tint p-8 text-foreground">
                  <span className="font-mono text-xs uppercase tracking-widest">{app.categories[0]}</span>
                  <span className="text-3xl font-medium tracking-tight">{app.name}</span>
                  <div className="h-1.5 w-2/3 rounded-full bg-brand/20" />
                  <div className="h-1.5 w-1/2 rounded-full bg-brand/10" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-brand-tint px-3 py-1 text-xs text-brand">
                    {app.path === "Builder" ? "Self-serve Builder" : `Engineering Partner · ${app.path}`}
                  </span>
                  {app.tags.map((tag) => <span key={tag} className="rounded-full bg-background px-3 py-1 text-xs text-muted">{tag}</span>)}
                </div>
                <h3 className="mb-2 text-xl font-medium tracking-tight">{app.name}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{app.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-3 text-sm">
                  {app.liveUrl && <a href={app.liveUrl} target="_blank" rel="noreferrer" className="text-muted underline underline-offset-4">{app.categories.includes("Online store") ? "View store" : `View live ${app.name === "PlaySquares" || app.name === "CreativeGray" || app.tags.includes("Waitlist") ? "site" : "app"}`} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
                  {app.idea && <a href={`https://builder.appnomics.dev/?${app.categories.includes("Online store") ? "" : "kind=site&"}${app.sitePack ? `pack=${app.sitePack}&` : ""}idea=${encodeURIComponent(app.idea)}`}
                    className="text-brand underline underline-offset-4">Start with this idea <span aria-hidden="true">→</span></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-card bg-white p-12 text-center">
          <h2 className="mb-3 text-xl">No matching apps.</h2>
          <p className="mb-5 text-muted">Try another app type or search term.</p>
          <button type="button" onClick={reset} className="rounded-lg bg-foreground px-5 py-2 text-sm text-white">Reset gallery</button>
        </div>
      )}
      <section aria-labelledby="gallery-cta-title" className="mt-20 rounded-card bg-highlight px-6 py-14 text-center sm:px-12 sm:py-16">
        <h2 id="gallery-cta-title" className="text-title font-medium leading-tight tracking-tight sm:text-display">
          Your idea could be next.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Start a conversation with Scout and turn your idea into something live.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://builder.appnomics.dev"
            className="w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            Start building
          </a>
          <a
            href="mailto:rupesh@appnomics.dev"
            className="w-full rounded-full border border-faint px-6 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            Talk about your product
          </a>
        </div>
      </section>
    </div>
  );
}
