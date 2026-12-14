'use client';

import ImageCarousel from "@/components/ImageCarousel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Link from "next/link";

export default function GunnerPicksCaseStudy() {
  return (
    <>
      <Navbar/>
      <section className="py-24 bg-background text-foreground">
        <div className="max-w-site mx-auto px-10">
          {/* Back link */}
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-fine text-muted font-sans hover:text-foreground transition-colors no-underline mb-12"
          >
            ← Back to Portfolio
          </Link>

          {/* Hero */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-tiny text-accent font-sans tracking-eyebrow bg-accent/5 border border-accent/20 px-3 py-1 rounded-tag">
                CASE STUDY
              </span>
              <span className="text-tiny text-subtle font-sans">/</span>
              <span className="text-tiny text-muted font-sans">SPORTS / ANALYTICS</span>
            </div>

            <h1 className="text-section font-normal text-foreground leading-display font-sans mb-4">
              GunnerWins
            </h1>
            <p className="text-lg text-muted font-sans leading-copy max-w-intro">
              Sports prediction platform with subscription tiers, live feed ingestion, and a picks leaderboard.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-6">
              <a
                href="https://gunnerwins.com"
                target="_blank"
                rel="noreferrer"
                className="text-caption text-accent font-sans border-b border-accent/33 hover:border-accent transition-colors no-underline"
              >
                gunnerpicks.com ↗
              </a>
              <span className="w-px h-4 bg-line-strong" />
              <span className="text-label text-muted font-sans">5 epics</span>
              <span className="w-px h-4 bg-line-strong" />
              <span className="text-label text-muted font-sans">5 weeks</span>
              <span className="w-px h-4 bg-line-strong" />
              <span className="text-label text-brand font-sans">● PAUSED</span>
            </div>
          </div>

          <ImageCarousel />

          {/* Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-lg font-medium text-foreground uppercase tracking-eyebrow font-sans mb-4">
                The Challenge
              </h3>
              <div className="space-y-4">
                <p className="text-MD text-ink font-sans leading-airy">
                  Gunner came to us as a professional sports handicapper with a proven track record but no way to monetize his picks at scale.
                </p>
                <ul className="space-y-2">
                  {[
                    "No technical expertise to build a monetized platform",
                    "Webflow and Squarespace couldn't handle paywalls at the time",
                    "Needed to see MRR/ARR at a glance",
                    "Wanted a marketing-friendly platform to grow his audience",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 text-md text-ink font-sans leading-copy">
                      <span className="text-danger mt-1">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-foreground uppercase tracking-eyebrow font-sans mb-4">
                The Solution
              </h3>
              <ul className="space-y-2">
                {[
                  "Built a responsive, branded website highlighting the value proposition",
                  "Integrated Stripe + PayPal for subscription payments",
                  "User accounts with profile, email, and SMS delivery of picks",
                  "Subscription and billing system in the cloud",
                  "Admin dashboard with MRR/ARR metrics",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-md text-ink font-sans leading-copy">
                    <span className="text-brand mt-1">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            <div className="border border-line rounded-tag p-6 text-center bg-white">
              <p className="text-title-sm font-bold text-accent font-sans">5</p>
              <p className="text-tiny text-muted font-sans tracking-label mt-1">EPICS</p>
            </div>
            <div className="border border-line rounded-tag p-6 text-center bg-white">
              <p className="text-title-sm font-bold text-accent font-sans">5</p>
              <p className="text-tiny text-muted font-sans tracking-label mt-1">WEEKS TO LAUNCH</p>
            </div>
            <div className="border border-line rounded-tag p-6 text-center bg-white">
              <p className="text-title-sm font-bold text-accent font-sans">100%</p>
              <p className="text-tiny text-muted font-sans tracking-label mt-1">CODE OWNERSHIP</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-16">
            <h3 className="text-label font-bold text-ink uppercase tracking-eyebrow font-sans mb-4">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "Railway", "OpenAI", "Loops", "Stripe", "Tailwind"].map((tech) => (
                <span
                  key={tech}
                  className="text-label text-ink font-sans border border-line px-3 py-1.5 rounded-tag bg-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="border-l-2 border-accent pl-6 py-2 mb-16 bg-line rounded-r-tag p-6">
            <p className="text-caption text-ink font-sans leading-airy italic">
              "Appnomics took my idea and turned it into a real business in 5 weeks. 
              I went from zero to paying subscribers without touching a line of code. 
              The dashboard lets me see exactly what's working."
            </p>
            <p className="text-label text-muted font-sans mt-4">— Gunner Picks</p>
          </div>

          {/* CTA */}
          <div className="border border-line rounded-tag p-8 text-center bg-line">
            <h4 className="text-lead font-medium text-foreground font-sans mb-2">
              Ready to build your MVP?
            </h4>
            <p className="text-fine text-ink font-sans mb-6">
              Let's scope your project in 24 hours.
            </p>
            <a
              href="/#intake"
              className="inline-block px-8 py-3 border border-brand rounded-full text-fine font-bold text-brand font-sans no-underline hover:bg-brand hover:text-white transition-all duration-200"
            >
              START BUILDING
            </a>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
}