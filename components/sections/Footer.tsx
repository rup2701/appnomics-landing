// components/Footer.tsx
import Link from "next/link";
import Image from "next/image";
import { docsUrl } from "@/components/docs/urls";

/** Every link here must lead to a real page: no "#" placeholders. */
const COLUMNS = [
  {
    title: "Build",
    links: [
      { label: "Online store", href: docsUrl("/recipes/online-store") },
      { label: "Company site", href: docsUrl("/recipes/company-site") },
      { label: "Restaurant site", href: docsUrl("/recipes/restaurant-site") },
      { label: "Product showcase", href: docsUrl("/recipes/product-showcase") },
      { label: "Waitlist site", href: docsUrl("/recipes/waitlist-site") },
      { label: "Mobile apps and custom work", href: docsUrl("/plans/engineering-partner") },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "How it works", href: docsUrl("/builder") },
      { label: "Pricing", href: "/#pricing" },
      { label: "Gallery", href: "/gallery" },
      { label: "Docs", href: docsUrl("/who-its-for") },
      { label: "Start building", href: "https://builder.appnomics.dev/signin" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case study: GunnerWins", href: "/gunner-wins-case" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact us", href: "mailto:rupesh@appnomics.dev" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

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
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-small text-foreground font-sans font-medium mb-4">
                  {column.title}
                </h2>
                <ul className="space-y-1">
                  {column.links.map((item) => (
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
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-line-strong">
          <p className="text-caption text-subtle font-mono">
            © {new Date().getFullYear()} Appnomics. Built in the Bay Area. Made with ☕.
          </p>
        </div>
      </div>
    </footer>
  );
}
