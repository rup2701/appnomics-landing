import { useState } from "react";
import Link from "next/link";

export default function CTASection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="intake"
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-[120px] text-center"
      style={{ background: "linear-gradient(115deg, var(--color-brand-tint-strong) 0%, var(--color-background) 52%, var(--color-brand-tint) 100%)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(8, 122, 80, 0.2) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-intro px-6">
        <svg
          className="mx-auto mb-5 block h-12 w-12"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Scout"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="48" height="48" rx="16" fill="var(--color-foreground)" />
          <g transform="translate(10 10) scale(1.1667)" fill="none" stroke="var(--color-background)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.5 8.5l-2 5-5 2 2-5z" />
          </g>
        </svg>
        <h2 className="text-title sm:text-display font-medium tracking-tight text-foreground mb-4 leading-display font-sans">
          Start building today.
        
        </h2>

        <p className="text-lg text-muted mb-12 leading-copy font-sans">
          Bring an idea. Scout helps shape it, and Builder helps turn it into a product.
        </p>

        <Link
          href="https://builder.appnomics.dev"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="inline-block px-12 py-3 border border-brand rounded-full text-lg font-bold tracking-normal font-sans no-underline transition-all duration-150 mb-5"
          style={{
            background: hovered ? "var(--color-foreground)" : "transparent",
            color: hovered ? "var(--color-white)" : "var(--color-brand)",
            boxShadow: hovered ? "0 0 32px #00ff9d44" : "0 0 12px #00ff9d22",
          }}
        >
          Let&apos;s get started
        </Link>

        <p className="text-label text-subtle font-sans">
          No credit card required · Free to start
        </p>
      </div>
    </section>
  );
}