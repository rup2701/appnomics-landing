"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ── Portfolio data ─────────────────────────────────────────────────────────
const PROJECTS = [
  {
    name: "InstaDR",
    image: "/images/instadr-mobile.jpg",
    domain: "instadr-mobile.appnomics.live",
    industry: "TELEHEALTH / MOBILE",
    description: "One patient app for video visits, branded for each practice: a marketplace, a clinic or a solo practitioner. Book, pay, wait to be admitted and see the doctor on video.",
    color: "#1E7FE0",
  },
  {
    name: "DispatchOS",
    image: "/images/dispatchos.png",
    domain: "dispatchos.dev",
    industry: "GENAI / MARKETING",
    description: "DispatchOS turns the work you are already doing into a coherent story your market can understand.",
    epics: 5,
    stack: ["Next.js", "Railway", "Gemini AI", "Vercel"],
    color: "#006987",
  },
  {
    name: "Joyride",
    image: "/images/joyride-mobile.jpg",
    domain: "joyride-mobile.appnomics.live",
    industry: "FITNESS / MOBILE",
    description: "A clickable prototype for cyclists and runners to explore rides, location sharing, meetups, and ride summaries.",
    color: "#087a50",
  },
  {
    name: "InstaRoom",
    image: "/images/instaroom.png",
    domain: "getinstaroom.com",
    industry: "TELEHEALTH",
    description: "On-demand virtual appointment booking for independent practitioners. Auth, scheduling, Stripe paywall, calendar sync — shipped in 12 weeks.",
    epics: 12,
    stack: ["Next.js", "Neon", "Stripe", "Resend", "GenAI", "Node.js", "ML"],
    color: "#087a50",
  },
  {
    name: "Daily12Mins",
    image: "/images/daily12mins-mobile.jpg",
    domain: "daily12mins.appnomics.live",
    industry: "WELLNESS / MOBILE",
    description: "A meditation app for beginners, designed in Figma from a written brief and built for iPhone and Android in a morning. Twelve quiet minutes a day, with no guilt.",
    color: "#5B6F8C",
  },
  {
    name: "EZLinks",
    image: "/images/ezlinks.png",
    domain: "ezlinks.netlify.app",
    industry: "DEVELOPER TOOLS",
    description: "A deep-linking platform that handles the plumbing for links to your app.",
    epics: 16,
    stack: ["Node.js", "Next.js", "Google Cloud Run", "Postgres", "Firebase"],
    color: "#7e22ce",
  },
];

export default function PortfolioSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);

  function updateScrollControls() {
    const carousel = carouselRef.current;
    if (!carousel) return;
    setCanScrollBack(carousel.scrollLeft > 1);
    setCanScrollForward(carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 1);
  }

  useEffect(() => {
    updateScrollControls();
    window.addEventListener("resize", updateScrollControls);
    return () => window.removeEventListener("resize", updateScrollControls);
  }, []);

  function scrollCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const card = carousel?.firstElementChild;
    if (!carousel || !card) return;
    const gap = parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap) });
  }

  return (
    <section id='portfolio' className="py-32">
      <div className="mx-auto max-w-site px-2">
          <h2 className="mb-2 font-sans text-title font-medium leading-heading tracking-tight text-foreground sm:text-display">
            Built. Shipped. Handed over.
          </h2>
          <p className="mb-10 font-sans text-lg text-muted">
            A sample of MVPs we&apos;ve taken from intake to production.
          </p>

          {/* The row runs the full width of the screen. Its side padding lines the first card up with
              the headline, and the last card with the right edge of the content. It is relative so the hidden link text
              in off-screen cards stays inside it and does not widen the page on phones. */}
          <div
            id="portfolio-carousel"
            ref={carouselRef}
            role="region"
            aria-label="Project showcase"
            tabIndex={0}
            onScroll={updateScrollControls}
            className="relative mx-[calc(50%-50vw)] flex snap-x snap-mandatory scroll-px-[max(2rem,calc((100vw-var(--container-site))/2+0.5rem))] gap-5 overflow-x-auto px-[calc(50vw-50%)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {PROJECTS.map((project, index) => (
              <article key={project.name} className={`flex w-[85%] shrink-0 snap-start flex-col rounded-card p-4 sm:w-[46%] md:rounded-card md:p-5 ${index % 2 === 0 ? "bg-warm" : "bg-line-soft"}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-control bg-brand-tint">
                  <Image
                    src={project.image}
                    alt={project.name === "PlaySquares" ? "PlaySquares mobile app screens" : `${project.name} website preview`}
                    fill
                    sizes="(min-width: 1340px) 600px, (min-width: 640px) 46vw, 85vw"
                    className={project.name === "PlaySquares" ? "object-contain" : "object-cover"}
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-6">
                  <p className="mb-3 font-mono text-xs tracking-label" style={{ color: project.color }}>{project.industry}</p>
                  <h3 className="mb-2 font-sans text-2xl font-medium tracking-tight text-foreground">{project.name}</h3>
                  <p className="flex-1 font-sans text-base leading-relaxed text-muted">{project.description}</p>
                  {project.stack && (
                    <p className="mt-4 font-sans text-xs leading-relaxed text-muted">
                      {project.stack.join(" · ")} · {project.epics} epics
                    </p>
                  )}
                  <a href={`https://${project.domain}`} target="_blank" rel="noreferrer" className="mt-5 self-start font-sans text-sm font-medium text-brand underline underline-offset-4">
                    Visit {project.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" aria-label="Previous projects" aria-controls="portfolio-carousel" disabled={!canScrollBack} onClick={() => scrollCarousel(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-tint text-xl text-foreground transition-colors hover:bg-brand-tint-strong disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label="Next projects" aria-controls="portfolio-carousel" disabled={!canScrollForward} onClick={() => scrollCarousel(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-tint text-xl text-foreground transition-colors hover:bg-brand-tint-strong disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link href="/gallery" className="font-sans text-sm font-medium text-brand underline underline-offset-4">
              Explore the gallery <span aria-hidden="true">→</span>
            </Link>
        </div>
      </div>
    </section>
  );
}