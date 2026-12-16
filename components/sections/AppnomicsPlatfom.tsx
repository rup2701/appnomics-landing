export default function AppnomicsPlatfom() {
  return (
    <section id="product-proof" className="py-32">
      <div className="mx-auto max-w-site px-2">
        <div className="mb-12 text-center">
          <svg
            aria-hidden="true"
            className="mx-auto mb-4 h-[60px] w-[60px] text-foreground"
            viewBox="0 0 60 60"
            fill="none"
          >
            <path
              d="m30 8 20 11v22L30 52 10 41V19L30 8Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="m10 19 20 12 20-12M30 31v21M20 13.5l20 11v8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h2 className="mb-3 font-sans text-title sm:text-display font-medium leading-heading tracking-tight text-foreground">
            The Appnomics platform.
          </h2>
          {/* <p className="mx-auto max-w-intro font-sans text-lg text-muted">
            Builder and our product work share the code and capabilities shaped by shipping real apps.
          </p> */}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="flex flex-col rounded-card bg-white p-5">
            <p className="mb-3 font-sans text-tiny font-semibold tracking-eyebrow text-brand">YOUR AI BUILDING PARTNER</p>
            <h3 className="font-sans text-xl font-medium text-foreground">Meet Scout</h3>
            <div aria-hidden="true" className="my-5 flex min-h-40 flex-1 flex-col justify-center gap-3 rounded-lg bg-brand-tint p-4">
              <div className="self-start rounded-lg border border-brand-tint-strong bg-white px-3 py-2 font-sans text-xs text-muted">I want to bring my business idea to life</div>
              <div className="flex items-center gap-2 self-end rounded-lg bg-brand px-3 py-2 font-sans text-xs text-white">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 font-semibold">S</span>
                Scout
              </div>
              <div className="flex items-center justify-between font-mono text-micro tracking-wide text-subtle">
                <span>IDEA</span><span className="h-px flex-1 bg-brand-line mx-1" /><span>BUILD</span><span className="h-px flex-1 bg-brand-line mx-1" /><span>LIVE</span>
              </div>
            </div>
            <p className="font-sans text-base leading-relaxed text-muted">
              Scout turns business intent into a build plan, then helps take the app from idea to live.
            </p>
          </article>

          <article className="flex flex-col rounded-card bg-brand-tint p-5">
            <p className="mb-3 font-sans text-tiny font-semibold tracking-eyebrow text-brand">SHARED PRODUCT FOUNDATION</p>
            <h3 className="font-sans text-xl font-medium text-foreground">Built once. Reused intelligently.</h3>
            <div aria-hidden="true" className="my-5 flex min-h-40 flex-1 flex-col items-center justify-center">
              <div className="flex w-full items-center justify-between gap-2">
                <span className="rounded-full border border-brand-line bg-white px-3 py-2 font-mono text-micro tracking-wide text-ink">BUILDER</span>
                <span className="rounded-full border border-brand-line bg-white px-3 py-2 font-mono text-micro tracking-wide text-ink">0→1 APPS</span>
              </div>
              <div className="h-5 w-px bg-brand-line" />
              <div className="w-full rounded-lg border border-brand bg-white px-3 py-3 text-center font-mono text-micro tracking-wide text-brand">
                REUSABLE CODE + PRODUCT PATTERNS
              </div>
            </div>
            <p className="font-sans text-base leading-relaxed text-muted">
              The code and capabilities we build for zero-to-one products also strengthen Builder&apos;s foundation.
            </p>
          </article>

          <article className="flex flex-col rounded-card bg-line-soft p-5">
            <p className="mb-3 font-sans text-tiny font-semibold tracking-eyebrow text-brand">PROVEN IN REAL PRODUCTS</p>
            <h3 className="font-sans text-xl font-medium text-foreground">AI that moves work forward.</h3>
            <div aria-hidden="true" className="my-5 flex min-h-40 flex-1 flex-col items-center justify-center gap-2">
              <div className="w-full rounded-lg border border-line bg-white px-3 py-2 font-mono text-micro tracking-wide text-muted">USER REQUEST</div>
              <span className="text-xs text-faint">↓</span>
              <div className="flex w-full items-center gap-2">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-foreground font-mono text-xs font-semibold text-white">AI</div>
                <div className="flex-1 rounded-lg border border-line bg-white px-3 py-2 font-mono text-micro tracking-wide text-muted">AUTOMATED WORKFLOW</div>
              </div>
              <span className="text-xs text-faint">↓</span>
              <div className="w-full rounded-lg border border-line bg-white px-3 py-2 font-mono text-micro tracking-wide text-muted">USEFUL OUTCOME</div>
            </div>
            <p className="font-sans text-base leading-relaxed text-muted">
              We&apos;ve implemented AI features and end-to-end workflows in two of our apps.
            </p>
          </article>

          <article className="flex flex-col rounded-card bg-warm p-5">
            <p className="mb-3 font-sans text-tiny font-semibold tracking-eyebrow text-brand">HEALTHCARE + FINTECH</p>
            <h3 className="font-sans text-xl font-medium text-foreground">Built with care for sensitive data.</h3>
            <div aria-hidden="true" className="my-5 flex min-h-40 flex-1 flex-col items-center justify-center gap-4">
              <svg viewBox="0 0 64 72" className="h-16 w-16" fill="none">
                <path d="M32 4 56 13v19c0 16-10 27-24 36C18 59 8 48 8 32V13L32 4Z" stroke="#087a50" strokeWidth="2" />
                <path d="m22 35 7 7 14-15" stroke="#087a50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="rounded-full border border-warm-line bg-white px-2.5 py-1 font-mono text-micro tracking-wide text-muted">HIPAA-ALIGNED SAFEGUARDS</span>
                <span className="rounded-full border border-warm-line bg-white px-2.5 py-1 font-mono text-micro tracking-wide text-muted">SOC 2 CONTROLS</span>
              </div>
            </div>
            <p className="font-sans text-base leading-relaxed text-muted">
              Healthcare and fintech product experience, including implementation of relevant safeguards and SOC 2 controls.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}