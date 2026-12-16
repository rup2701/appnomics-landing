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
    name: "Builder",
    audience: "STARTER PROFESSIONAL",
    monthlyPrice: "$49",
    annualPrice: "$470",
    projects: "1 active live project / workspace",
    deployment: "Standard preview & deploy queue",
    checks: "Standard automated checks (lint, types, tests)",
    extraFeatures: [],
    description:
      "A focused workspace to build and iterate on one product with Scout. Ideal for creators and small businesses building one product.",
  },
  {
    name: "Pro Builder",
    audience: "HEAVY ITERATION & MULTI-APP",
    monthlyPrice: "$99",
    annualPrice: "$950",
    projects: "Up to 3 active projects / workspaces",
    deployment: "Priority worker queue (skips general line)",
    checks: "Enhanced checks + deeper diagnostic logging",
    extraFeatures: ["Go beyond templates with custom workflows or integrations", "Access to more powerful AI models"],
    description:
      "More room for multiple products, with priority builds and powerful AI models. Ideal for agencies, freelancers, and founders.",
  },
];

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-32">
      <div className="mx-auto block max-w-section px-2">
        <svg
          aria-hidden="true"
          className="mx-auto mb-4 h-[60px] w-[72px] text-foreground"
          viewBox="0 0 60 60"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M15 9h30v42l-5-3-5 3-5-3-5 3-5-3-5 3V9Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 21h16M22 29h16m-16 8h7m5 3 3 3 6-7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {BUILDER_TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col rounded-card p-7 sm:p-8 ${
                tier.name === "Pro Builder" ? "bg-line-soft" : "bg-surface"
              }`}
            >
              <div className="mb-5">
                <div>
                  <span className="mb-3 inline-block rounded-full bg-brand/5 px-2.5 py-1 font-sans text-tiny tracking-label text-brand-deep">
                    SELF-SERVE
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-left font-sans text-2xl font-semibold text-foreground">
                      {tier.name}
                    </h3>
                    <span className="whitespace-nowrap font-sans text-title-lg font-medium leading-none text-brand">
                      {billingPeriod === "monthly" ? tier.monthlyPrice : tier.annualPrice}
                      <span className="ml-0.5 text-sm font-medium">{billingPeriod === "monthly" ? "/mo" : "/yr"}</span>
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-tiny tracking-label text-muted">
                    {tier.audience}
                  </p>
                </div>
              </div>

              <p className="mb-6 py-3 font-sans text-md text-muted">
                {tier.description}
              </p>

              <div className="mb-3 flex-1">
                <CheckLine text="14-day free trial" />
                {tier.extraFeatures.map((feature) => (
                  <CheckLine key={feature} text={feature} />
                ))}
                <CheckLine text={tier.projects} />
                <CheckLine text={tier.deployment} />
                <CheckLine text={tier.checks} />
              </div>

              <Link
                href="https://builder.appnomics.dev"
                className="block rounded-full border border-brand/27 bg-brand/5 px-4 py-[11px] text-center font-sans text-xs font-bold tracking-label text-brand-deep no-underline transition-colors hover:bg-brand/10"
              >
                START BUILDING
              </Link>
            </article>
          ))}

          <article className="flex flex-col rounded-card bg-surface p-7 sm:p-8">
            <div className="mb-5">
              <div>
                <span className="mb-3 inline-block rounded-full bg-line-soft px-2.5 py-1 font-sans text-tiny tracking-label text-muted">
                  ENGINEERING PARTNER
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-left font-sans text-2xl font-semibold text-foreground">
                    Build
                  </h3>
                  <span className="whitespace-nowrap font-sans text-title-lg font-medium leading-none text-brand">
                    $5K<span className="ml-1 text-sm font-medium">/ epic</span>
                  </span>
                </div>
                <p className="mt-1 font-sans text-tiny tracking-label text-muted">
                  FIXED PRICE PER EPIC
                </p>
              </div>
            </div>

            <p className="mb-6 max-w-[32ch] py-3 font-sans text-md leading-relaxed text-muted">
              Production-ready full-stack MVP with optional ongoing run support (15% rev share).
            </p>

            <div className="mb-2 flex-1">
              {BUILD_FEATURES.map((feature) => (
                <CheckLine key={feature} text={feature} />
              ))}
            </div>

            <p className="mb-3 rounded-xl bg-brand-tint px-4 py-2 font-sans text-sm leading-relaxed text-ink">
              An epic is one scoped feature or product slice, typically delivered in about a week.
            </p>

            <a
              href="mailto:rupesh@appnomics.dev"
              className="block w-full rounded-full border border-brand/27 bg-brand/5 px-4 py-[11px] text-center font-sans text-xs font-bold tracking-label text-brand transition-colors hover:bg-brand/10"
            >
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
