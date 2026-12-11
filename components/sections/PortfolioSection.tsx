"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ── Portfolio data ─────────────────────────────────────────────────────────
const PROJECTS = [
  {
    name: "Joyride",
    image: "/images/joyride-mobile.jpg",
    domain: "joyride-mobile.appnomics.live",
    industry: "FITNESS / MOBILE",
    description: "A clickable prototype for cyclists and runners to explore rides, location sharing, meetups, and ride summaries.",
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
    name: "InstaDR",
    image: "/images/instadr-mobile.jpg",
    domain: "instadr-mobile.appnomics.live",
    industry: "TELEHEALTH / MOBILE",
    description: "One patient app for video visits, branded for each practice: a marketplace, a clinic or a solo practitioner. Book, pay, wait to be admitted and see the doctor on video.",
    color: "#1E7FE0",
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
    name: "PlaySquares",
    image: "/images/playsquares-mobile-group.png",
    domain: "playsquares.webflow.io",
    industry: "SPORTSECH",
    description: "PlaySquares is a mobile app that modernizes the classic pen-and-paper squares game with automated live scoring, instant winner notifications, and custom leaderboards.",
    epics: 16,
    stack: ["Swift", "Node.js", "Postgres", "Firebase", 'Google Cloud'],
    color: "#8a5300",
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
      <div className="mx-auto max-w-[1340px] px-2">
          <h2 className="mb-2 font-sans text-[32px] font-medium leading-[1.15] tracking-tight text-[#171717] sm:text-[42px]">
            Built. Shipped. Handed over.
          </h2>
          <p className="mb-10 font-sans text-lg text-[#555]">
            A sample of MVPs we&apos;ve taken from intake to production.
          </p>

          <div
            id="portfolio-carousel"
            ref={carouselRef}
            role="region"
            aria-label="Project showcase"
            tabIndex={0}
            onScroll={updateScrollControls}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a50]"
          >
            {PROJECTS.map((project, index) => (
              <article key={project.name} className={`flex w-[85%] shrink-0 snap-start flex-col rounded-[20px] p-4 sm:w-[calc((100%-1.25rem)/2)] md:rounded-[30px] md:p-5 ${index % 2 === 0 ? "bg-[#f5f1eb]" : "bg-[#f0eeee]"}`}>
                <div className={`relative aspect-[4/3] overflow-hidden rounded-[10px] ${project.name === "PlaySquares" ? "bg-transparent" : "bg-[#edf3ef]"}`}>
                  <Image
                    src={project.image}
                    alt={project.name === "PlaySquares" ? "PlaySquares mobile app screens" : `${project.name} website preview`}
                    fill
                    sizes="(min-width: 1340px) 660px, (min-width: 640px) 50vw, 85vw"
                    className={project.name === "PlaySquares" ? "object-contain" : "object-cover"}
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-6">
                  <p className="mb-3 font-mono text-xs tracking-[0.12em]" style={{ color: project.color }}>{project.industry}</p>
                  <h3 className="mb-2 font-sans text-2xl font-medium tracking-tight text-[#171717]">{project.name}</h3>
                  <p className="flex-1 font-sans text-base leading-relaxed text-[#555]">{project.description}</p>
                  {project.stack && (
                    <p className="mt-4 font-sans text-xs leading-relaxed text-[#555]">
                      {project.stack.join(" · ")} · {project.epics} epics
                    </p>
                  )}
                  <a href={`https://${project.domain}`} target="_blank" rel="noreferrer" className="mt-5 self-start font-sans text-sm font-medium text-[#087a50] underline underline-offset-4">
                    Visit {project.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" aria-label="Previous projects" aria-controls="portfolio-carousel" disabled={!canScrollBack} onClick={() => scrollCarousel(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8eee9] text-xl text-[#171717] transition-colors hover:bg-[#dce7df] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a50]">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label="Next projects" aria-controls="portfolio-carousel" disabled={!canScrollForward} onClick={() => scrollCarousel(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8eee9] text-xl text-[#171717] transition-colors hover:bg-[#dce7df] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a50]">
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link href="/gallery" className="font-sans text-sm font-medium text-[#087a50] underline underline-offset-4">
              Explore the gallery <span aria-hidden="true">→</span>
            </Link>
        </div>
      </div>
    </section>
  );
}