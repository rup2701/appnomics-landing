import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { Callout, DocPage, Related } from "@/components/docs/DocPage";

export const metadata: Metadata = docsMetadata("/plans/self-serve", {
  title: "Self-serve plans | Appnomics Docs",
  description: "Builder and Pro Builder: the self-serve plans for the Appnomics Builder.",
});

const TOC = [
  { id: "plans", label: "The plans" },
  { id: "beta", label: "During the beta" },
  { id: "related", label: "Related" },
];

const PLANS = [
  {
    name: "Launch",
    tagline: "ONE WEBSITE, LIVE",
    month: "$19",
    year: "$180",
    text: "Get your website built, live and looked after. Ideal for local businesses, consultants, and studios.",
    features: ["1 website (online stores need Builder)", "Your first build included", "Hosting included", "10 changes a month with Scout", "Standard automated checks"],
    highlight: false,
  },
  {
    name: "Builder",
    tagline: "STARTER PROFESSIONAL",
    month: "$49",
    year: "$470",
    text: "A focused workspace to build and iterate on one product with Scout. Ideal for creators and small businesses building one product.",
    features: ["14-day free trial", "1 active live project / workspace", "Online stores included", "Standard preview & deploy queue", "Standard automated checks"],
    highlight: false,
  },
  {
    name: "Pro Builder",
    tagline: "HEAVY ITERATION & MULTI-APP",
    month: "$99",
    year: "$950",
    text: "More room for multiple products, with priority builds and deeper diagnostics. Ideal for agencies, freelancers, and founders managing multiple projects.",
    features: ["14-day free trial", "Go beyond templates with custom workflows or integrations", "Access to more powerful AI models", "Up to 3 active projects / workspaces", "Priority worker queue (skips general line)", "Enhanced checks + deeper diagnostic logging"],
    highlight: true,
  },
];

export default function SelfServePlansPage() {
  return (
    <DocPage
      badge="Plans"
      title="Self-serve plans."
      lead="Three plans for building and changing your own sites with Scout."
      updated="2026-12-16"
      toc={TOC}
    >
      <section id="plans">
        <h2>The plans</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`rounded-card bg-brand-tint p-6 sm:p-8 ${plan.highlight ? "sm:col-span-2" : ""}`}>
              <p className="font-mono text-xs tracking-label text-brand">SELF-SERVE</p>
              <h3 className="mt-3 text-2xl!">{plan.name}</h3>
              <p className="mt-1 font-mono text-xs tracking-label">{plan.tagline}</p>
              <p className="mt-5 text-3xl text-brand">
                {plan.month}<span className="text-base"> / mo</span>
                <span className="mx-2 text-faint">/</span>
                {plan.year}<span className="text-base"> / yr</span>
              </p>
              <p className="mt-4">{plan.text}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm">Paying yearly is about 20% less than paying monthly.</p>
      </section>

      <section id="beta">
        <h2>During the beta</h2>
        <Callout title="What is live today">
          <p>
            Builder is in beta. Testers use an access code, and each site can take five changes. The free trial, plan limits and priority queue start with paid plans.
          </p>
        </Callout>
      </section>

      <Related
        items={[
          { label: "Engineering partner", href: "/plans/engineering-partner", text: "A custom build at a fixed price per epic." },
          { label: "How the builder works", href: "/builder", text: "What Builder does, and its beta limits." },
        ]}
      />
    </DocPage>
  );
}
