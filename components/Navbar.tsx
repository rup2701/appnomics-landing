"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { docsUrl, siteHref } from "@/components/docs/urls";

// ── Navigation ─────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Pricing", href: "/#pricing" },
  { label: "Docs", href: docsUrl("/builder") },
  { label: "Cloud", href: "/#studio" },
  { label: "Platform", href: "/#product-proof" },
  { label: "Case Studies", href: "/#portfolio" },
];

/** docs: shown on a docs page, which may be on its own subdomain, so links back to the main site are made full. */
export default function Navbar({ docs = false }: { docs?: boolean }) {
  const navItems = docs ? NAV_ITEMS.map((item) => ({ ...item, href: siteHref(item.href) })) : NAV_ITEMS;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false);
    if (window.location.pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.querySelector(href.slice(1));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 overflow-x-clip transition-all  duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="w-full mx-auto max-w-site px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={docs ? siteHref("/") : "/"}
          className="flex items-center gap-2 no-underline group"
          onClick={(e) => {
            if (window.location.pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Image
            src="/appnomics-logo.svg"
            alt="Appnomics"
            height={36}
            width={102}
            className="h-6 
             w-auto"
          />
          <span className="text-tiny text-brand font-mono font-bold tracking-label opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            / STUDIO
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-caption text-ink font-medium font-sans hover:text-brand transition-colors duration-200 no-underline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="https://builder.appnomics.dev/signin"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="text-sm font-sans font-medium no-underline text-white hover:text-line-soft border border-brand rounded-full hover:border-foreground px-6 py-3 transition-all duration-150"
            style={{
              background: hovered ? "var(--color-line-soft)" : "black",
              color: hovered ? "var(--color-foreground)" : "var(--color-white)",
              boxShadow: hovered ? "0 0 32px #00ff9d44" : "0 0 12px #00ff9d22",
            }}>
            Start building
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 text-foreground hover:text-brand transition-colors"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-background border-t border-line px-6 py-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-caption text-ink font-sans hover:text-brand transition-colors duration-200 no-underline py-1"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="https://builder.appnomics.dev"
            onClick={() => setIsMobileMenuOpen(false)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="text-sm font-sans font-medium text-center no-underline text-brand hover:text-foreground border border-brand rounded-full hover:border-foreground px-6 py-3 transition-all duration-150"
            style={{
              background: hovered ? "var(--color-neon)" : "transparent",
              color: hovered ? "var(--color-foreground)" : "var(--color-brand)",
              boxShadow: hovered ? "0 0 32px #00ff9d44" : "0 0 12px #00ff9d22",
            }}>
            Start building
          </Link>
        </div>
      </div>
    </nav>
  );
}