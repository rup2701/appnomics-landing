import { useState } from "react";
import Image from "next/image";

// ── Process steps ──────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  {
    n: "00",
    label: "Discovery",
    sub: "1–2 days",
    detail: "You submit your idea. Within 48 hours, your entire product is mapped out, sliced into epics,\
    and provisioned live inside your dedicated Studio OS dashboard. No slides, no fluff—you see the complete\
    blueprint before you commit a single cent.",
    icon: "◈",
  },
  {
    n: "01",
    label: "Epic 1",
    sub: "~1 week",
    detail: "Auth, database schema, and the first slice of core functionality. Deployed to staging.\
    You see it working.",
    icon: "▸",
  },
  {
    n: "02",
    label: "Epic 2",
    sub: "~1 week",
    detail: "Core feature loop: the thing your users actually pay for.\
    Integrations, business logic, API contracts.",
    icon: "▸",
  },
  {
    n: "03",
    label: "Epic 3–N",
    sub: "~1 week each",
    detail: "Billing, notifications, admin tools, analytics — each epic ships\
    a vertical slice. Progress every 7 days.",
    icon: "▸",
  },
  {
    n: "04",
    label: "QA & Polish",
    sub: "3–5 days",
    detail: "Full QA pass, production deploy, DNS, monitoring setup, Sentry wired. Everything production-grade.",
    icon: "◉",
  },
  {
    n: "05",
    label: "The Handover",
    sub: "Day 1 artifact",
    detail: "All env vars, credentials, repos, docs, and a handover package — yours to own, transfer, or hand to a dev team.",
    icon: "⬡",
    accent: true,
  },
];

// ── Process Section ────────────────────────────────────────────────────────
export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<string | null>("00");

  return (
    <section id='process' className="py-32">
      <div className="max-w-content mx-auto">
        <h2 className="text-display font-medium tracking-tight text-foreground mb-2 leading-heading font-sans">
          One epic per week.
          <br />
          <span className="text-foreground">Guaranteed launch.</span>
        </h2>
        <p className="text-lg text-muted mb-14 font-sans max-w-intro">
          No month-long sprints. <span className="text-foreground font-medium">No token limits holding your launch back.</span>
        </p>

        {/* Timeline */}
        <div className="relative max-w-intro ml-auto mr-0">
          {/* Connector line */}
          <div className="absolute left-[19px] top-9 bottom-9 w-px bg-gradient-to-b from-brand-glow/53 via-line to-transparent" />

          <div className="flex flex-col gap-3">
            {PROCESS_STEPS.map((step) => {
              const isActive = activeStep === step.n;
              const isLast = !!step.accent;

              return (
                <div
                  key={step.n}
                  onClick={() => setActiveStep(isActive ? null : step.n)}
                  className="group relative flex gap-4 md:gap-5 cursor-pointer"
                >
                  {/* Node */}
                  <div className="relative z-10 flex-shrink-0 w-10 pt-4">
                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center text-fine font-mono transition-all duration-200 ${
                        isLast
                          ? "border-brand bg-brand/8 text-brand shadow-glow"
                          : isActive
                            ? "border-brand bg-brand/7 text-brand shadow-glow-sm"
                            : "border-line-strong bg-white text-subtle group-hover:border-faint group-hover:text-foreground"
                      }`}
                    >
                      {step.n}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`flex-1 border rounded-card px-5 py-4 transition-all duration-200 ${
                      isActive
                        ? "border-brand-glow/40 bg-brand-tint"
                        : "border-transparent group-hover:border-line group-hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-2 mb-1.5">
                      <span
                        className={`text-lead font-normal font-sans ${
                          isLast ? "text-brand" : isActive ? "text-foreground" : "text-ink"
                        }`}
                      >
                        {step.label}
                      </span>
                      <span className="text-label text-muted font-sans border border-line bg-white px-2 py-0.5 rounded-full">
                        {step.sub}
                      </span>
                      {isLast && (
                        <span className="text-micro text-brand border border-brand/27 bg-brand/5 px-2 py-0.5 rounded-tag tracking-label font-sans">
                          INCLUDED FREE
                        </span>
                      )}
                    </div>
                    <p className="lg:text-md text-faint leading-copy font-sans max-w-intro">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* <Image
          src="/capabilities-timeline.png"
          alt="capability blocks and timeline"
          height={650}
          width={1200}
          className="my-4"
          style={{

            maxWidth: "100%",
            height: 'auto',
            filter: 'invert(4)',
            border: "1px solid #ddd"
          }}
        /> */}

        {/* callout bar */}
        <div className="mt-12 border border-line border-l-2 border-l-brand-glow p-5 pl-6 rounded-card bg-line-soft font-mono">
          <p className="text-sm md:text-ui text-ink font-sans leading-normal">
            An epic is a single, fully functional feature block delivered every week. <br/>
            Most MVPs are <span className="text-foreground">5&mdash;6 epics</span> — that&apos;s{" "}
            <span className="text-foreground">5&mdash;6 weeks</span> from intake to production. Every epic is fully laid out and mapped during your free discovery session — so you see the exact roadmap before you commit a cent.
          </p>
        </div>
      </div>
    </section>
  );
}