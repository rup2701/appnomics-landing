"use client";

import { useState } from "react";
import CheckLine from "../CheckLine";
import Link from "next/link";

const BUILD_FEATURES = [
  "1 epic per week (avg)",
  "Cloud dashboard access",
  "Weekly async progress updates",
  "Full codebase + repo ownership",
  "90-day QA warranty on delivered epics",
];

const BUILDER_TIERS = [
  {
    name: "Launch",
    audience: "ONE WEBSITE, LIVE",
    monthlyPrice: "$19",
    annualPrice: "$180",
    description:
      "Get your website built, live and looked after. Ideal for local businesses, consultants, and studios.",
    features: [
      "1 website (online stores need Builder)",
      "Your first build included",
      "Hosting included",
      "10 changes a month with Scout",
      "Standard automated checks (lint, types, tests)",
    ],
  },
  {
    name: "Builder",
    audience: "STARTER PROFESSIONAL",
    monthlyPrice: "$49",
    annualPrice: "$470",
    features: [
      "14-day free trial",
      "1 active live project / workspace",
      "Online stores included",
      "Standard preview & deploy queue",
      "Standard automated checks (lint, types, tests)",
    ],
    description:
      "A focused workspace to build and iterate on one product with Scout. Ideal for creators and small businesses building one product.",
  },
  {
    name: "Pro Builder",
    audience: "HEAVY ITERATION & MULTI-APP",
    monthlyPrice: "$99",
    annualPrice: "$950",
    features: [
      "14-day free trial",
      "Go beyond templates with custom workflows or integrations",
      "Access to more powerful AI models",
      "Up to 3 active projects / workspaces",
      "Priority worker queue (skips general line)",
      "Enhanced checks + deeper diagnostic logging",
    ],
    description:
      "More room for multiple products, with priority builds and powerful AI models. Ideal for agencies, freelancers, and founders.",
  },
];

/** Each card has four parts: heading, description, features, button. The parts share rows (subgrid), so they line up across cards. */
const CARD = "row-span-4 grid grid-rows-subgrid gap-y-5 p-7 xl:p-8";
const BUTTON =
  "mt-3 block rounded-full border border-brand/27 bg-brand/5 px-4 py-[11px] text-center font-sans text-xs font-bold tracking-label text-brand-deep no-underline transition-colors hover:bg-brand/10";

function PlanHeading({ tag, name, audience, price, unit }: { tag: string; name: string; audience: string; price: string; unit?: string }) {
  return (
    <div>
      <span className="mb-3 inline-block rounded-full bg-brand/5 px-2.5 py-1 font-sans text-tiny tracking-label text-brand-deep">{tag}</span>
      <h3 className="text-left font-sans text-2xl font-semibold text-foreground">{name}</h3>
      <p className="mt-1 font-sans text-tiny tracking-label text-muted">{audience}</p>
      <p className="mt-5 whitespace-nowrap font-sans text-title-lg font-medium leading-none text-brand">
        {price}
        {unit && <span className="ml-1 text-sm font-medium">{unit}</span>}
      </p>
    </div>
  );
}

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-32">
      <div className="mx-auto block max-w-pricing px-2">
        <svg
          aria-hidden="true"
          className="mx-auto mb-4 h-[60px] w-[60px] text-foreground"
          viewBox="0 0 60 60"
          fill="none"
        >
          <path
            d="M31.2 10.2A4.2 4.2 0 0 0 28.3 9H13.2A4.2 4.2 0 0 0 9 13.2V28.3a4.2 4.2 0 0 0 1.2 2.9l18.3 18.3a5.1 5.1 0 0 0 7.2 0l13.8-13.8a5.1 5.1 0 0 0 0-7.2L31.2 10.2Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="20.5" r="3" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        <h2 className="mb-2 text-center font-sans text-title sm:text-display font-medium leading-heading tracking-tight text-foreground">
          Plans for every way you build.
        </h2>
        <p className="mb-8 text-center font-sans text-lg text-muted">
          Build and iterate yourself with our AI Builder, or partner with us to ship your product.
        </p>

        <fieldset className="mb-10 flex justify-center">
          <legend className="sr-only">Self-serve billing period</legend>
          <div className="inline-flex rounded-full bg-brand-tint p-1 font-sans text-sm">
            {(["monthly", "yearly"] as const).map((period) => (
              <label
                key={period}
                className={`cursor-pointer rounded-full px-4 py-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                  billingPeriod === period ? "bg-white font-medium text-foreground shadow-sm" : "text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="billing-period"
                  value={period}
                  checked={billingPeriod === period}
                  onChange={() => setBillingPeriod(period)}
                  className="sr-only"
                />
                {period === "monthly" ? "Monthly" : "Yearly"}
                {period === "yearly" && <span className="ml-1.5 text-brand">Save ~20%</span>}
              </label>
            ))}
          </div>
        </fieldset>

        {/* One joined panel: the 1px gaps show the line color behind, and only the outside corners are round. */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {BUILDER_TIERS.map((tier) => (
            <article key={tier.name} className={`${CARD} ${tier.name === "Pro Builder" ? "bg-line-soft" : "bg-surface"}`}>
              <PlanHeading
                tag="SELF-SERVE"
                name={tier.name}
                audience={tier.audience}
                price={billingPeriod === "monthly" ? tier.monthlyPrice : tier.annualPrice}
                unit={billingPeriod === "monthly" ? "/mo" : "/yr"}
              />
              <p className="font-sans text-md text-muted">{tier.description}</p>
              <div>
                {tier.features.map((feature) => (
                  <CheckLine key={feature} text={feature} />
                ))}
              </div>
              <Link href="https://builder.appnomics.dev" className={BUTTON}>
                START BUILDING
              </Link>
            </article>
          ))}

          <article className={`${CARD} bg-surface`}>
            <PlanHeading tag="ENGINEERING PARTNER" name="Custom Build" audience="FIXED PRICE PER EPIC" price="Let's talk" />
            <p className="font-sans text-md text-muted">
              Production-ready full-stack MVP with optional ongoing run support (15% rev share).
            </p>
            <div>
              {BUILD_FEATURES.map((feature) => (
                <CheckLine key={feature} text={feature} />
              ))}
              <p className="mt-4 rounded-xl bg-brand-tint px-4 py-2 font-sans text-sm leading-relaxed text-ink">
                An epic is one scoped feature or product slice, typically delivered in about a week.
              </p>
            </div>
            <a href="mailto:rupesh@appnomics.dev" className={BUTTON}>
              BOOK A CALL
            </a>
          </article>
        </div>

        <p className="mt-7 text-center font-sans text-label text-muted">
          {billingPeriod === "yearly" && "Annual plans are billed upfront · "}
          Discovery is free ·{" "}
          <span className="text-foreground">We scope before you commit.</span>
        </p>
      </div>
    </section>
  );
}
