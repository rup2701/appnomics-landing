// components/Footer.tsx
import Link from "next/link";
import Image from "next/image";
import { docsUrl } from "@/components/docs/urls";

export default function Footer() {
  return (
    <footer className="bg-brand-tint pt-20 pb-8 text-foreground">
      <div className="max-w-site mx-auto px-10">
        <div className="flex flex-col gap-10 pt-10 pb-12 lg:flex-row lg:justify-between">
          {/* Brand */}
          <div>
            <Image
              src="/appnomics-logo.svg"
              alt="Appnomics"
              className="h-7 w-auto mt-1"
              height={44}
              width={132}
            />
            <p className="text-caption text-ink font-sans mt-2">
              {"// Ship. Scale. Own"}
            </p>
          </div>

          {/* Link columns: kept together on the right, not spread across the width */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:flex md:gap-x-12 lg:gap-x-16">
          {/* Core */}
          <div>
            <h2 className="text-small text-foreground font-sans font-medium mb-4">
              Core
            </h2>
            <ul className="space-y-1">
              {[
                { label: "Overview", href: "#" },
                { label: "Pricing", href: "/#pricing" },
                { label: "Appnomics Cloud", href: "/#studio" },
                { label: "Book a Discovery Call", href: "mailto:rupesh@appnomics.dev" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-caption text-muted font-sans hover:text-brand transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h2 className="text-small text-foreground font-sans font-medium mb-4">
              Solutions
            </h2>
            <ul className="space-y-1">
              {[
                { label: "MVP from Idea", href: "#" },
                { label: "No-Code to Production", href: "#" },
                { label: "AI Prototype Hardening", href: "#" },
                { label: "Legacy Migration", href: "#" },
                { label: "API State Refactoring", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-caption text-muted font-sans hover:text-brand transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-small text-foreground font-sans font-medium mb-4">
              Resources
            </h2>
            <ul className="space-y-1">
              {[
                { label: "Docs", href: docsUrl("/builder") },
                { label: "Templates", href: "#" },
                { label: "Gallery", href: "/gallery" },
                { label: "Blog", href: "#" },
                { label: "The MVP Playbook", href: "#" },
                { label: "AI Code-Gen Migration Guide", href: "#" },
                // { label: "Studio OS Walkthrough", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-caption text-muted font-sans hover:text-brand transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-small text-foreground font-sans font-medium mb-4">
              Company
            </h2>
            <ul className="space-y-1">
              {[
                { label: "About", href: "/about" },
                { label: "Contact us", href: "mailto:rupesh@appnomics.dev" },
                { label: "FAQ", href: "/#faq" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-caption text-muted font-sans hover:text-brand transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-line-strong flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption text-subtle font-mono">
            © 2026 Appnomics. Built in San Francisco. Made with ☕.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-micro text-muted tracking-label font-sans uppercase">
              ✦ v1.0
            </span>
            <span className="w-px h-3 bg-faint" />
            <span className="text-micro text-muted font-mono">
              Ship. Scale. Own.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}