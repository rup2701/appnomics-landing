import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_ORIGIN } from "@/components/docs/urls";

const title = "About Appnomics | Product Craft for the AGI Era";
const description = "Since 2013, Appnomics has built products from zero to one. We bring that product craft into the AGI era with Builder, agentic workflows, Appnomics Cloud, and human expertise.";
const url = `${SITE_ORIGIN}/about`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

type PrincipleIconName = "person" | "untangle" | "loop";

const PRINCIPLES: {
  icon: PrincipleIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "person",
    title: "Design for people",
    description:
      "Good software starts with understanding people and the work they need to do. Design and UX are part of the product foundation, not a finishing pass.",
  },
  {
    icon: "untangle",
    title: "Make the hard parts easier",
    description:
      "AI can generate quickly. Architecture, integrations, data, and edge cases are what make a product dependable as real users arrive.",
  },
  {
    icon: "loop",
    title: "Keep human ingenuity in the loop",
    description:
      "Agents handle repeatable work; people bring context, taste, and judgment to the decisions that shape a product and its experience.",
  },
];

/* Both icon sets share this frame. The small size is 40px with a heavier line, so it
   does not look thinner than the 56px one. */
function LineIcon({ small = false, children }: { small?: boolean; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={small ? "h-10 w-10" : "h-14 w-14"}
      fill="none"
      stroke="currentColor"
      strokeWidth={small ? 2.75 : 2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/* Line drawings for the principles: a person at the center of the orbits, a tangle that
   straightens out, and a loop that joins a human spark to an agent. */
function PrincipleIcon({ name }: { name: PrincipleIconName }) {
  return (
    <LineIcon>
      {name === "person" ? (
        <>
          <circle cx="32" cy="26" r="5.5" />
          <path d="M21.5 43a10.5 10.5 0 0 1 21 0" />
          <path d="M32 5a27 27 0 0 1 27 27M32 59A27 27 0 0 1 5 32" />
          <path d="M12.9 12.9A27 27 0 0 1 22 6.9M51.1 51.1a27 27 0 0 1-9.1 6" opacity="0.45" />
          <circle cx="32" cy="5" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="59" cy="32" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="32" cy="59" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="5" cy="32" r="2.5" fill="currentColor" stroke="none" />
        </>
      ) : name === "untangle" ? (
        <>
          <path d="M5 51C5 16 33 0 33 25.5S9 57.5 9 29 37 9.5 37 35 13 64 13 41.5 27 32 37 32h16" />
          <path d="M43 18h7M43 46h7" opacity="0.45" />
          <circle cx="57" cy="32" r="4" />
          <circle cx="56" cy="18" r="2" fill="currentColor" stroke="none" />
          <circle cx="56" cy="46" r="2" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <path d="M32 32C26 23 22 18 17 18a14 14 0 0 0 0 28c5 0 9-5 15-14s10-14 15-14a14 14 0 0 1 0 28c-5 0-9-5-15-14Z" />
          <path d="m17 25.5 1.7 4.8 4.8 1.7-4.8 1.7-1.7 4.8-1.7-4.8-4.8-1.7 4.8-1.7 1.7-4.8Z" />
          <circle cx="47" cy="32" r="4" />
          <path d="M26 9a24 24 0 0 1 12 0M26 55a24 24 0 0 0 12 0" opacity="0.45" />
        </>
      )}
    </LineIcon>
  );
}

type ProductIconName = "sparkles" | "cloud" | "people";

const PRODUCTS: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  action: string;
  icon: ProductIconName;
}[] = [
  {
    eyebrow: "SELF-SERVE",
    title: "Builder + Scout",
    icon: "sparkles",
    description:
      "Start with a business idea. Scout helps shape the intent, while Builder and its agents turn it into a working app you can make your own.",
    href: "https://builder.appnomics.dev",
    action: "Explore Builder",
  },
  {
    eyebrow: "YOUR PRODUCT WORKSPACE",
    title: "Appnomics Cloud",
    icon: "cloud",
    description:
      "Keep the product’s roadmap, artifacts, deployments, environment details, team access, and handover together in one place.",
    href: "/#studio",
    action: "See Appnomics Cloud",
  },
  {
    eyebrow: "HUMAN-IN-THE-LOOP",
    title: "Engineering partnership",
    icon: "people",
    description:
      "When a product needs a hands-on team, we bring product and engineering experience to the architecture, workflows, and details that matter.",
    href: "mailto:rupesh@appnomics.dev",
    action: "Talk about your product",
  },
];

/* Line drawings for the products: a spark inside a build frame, a cloud with the product's
   parts connected to it, and two people joined by the same orbit. */
function ProductIcon({ name }: { name: ProductIconName }) {
  return (
    <LineIcon small>
      {name === "sparkles" ? (
        <>
          <path d="m32 17 4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" />
          <path d="M40 7h9a8 8 0 0 1 8 8v9M24 57h-9a8 8 0 0 1-8-8v-9" />
          <path d="M7 24v-5M19 7h5M57 40v5M45 57h-5" opacity="0.45" />
          <circle cx="40" cy="7" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="57" cy="24" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="24" cy="57" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="7" cy="40" r="2.5" fill="currentColor" stroke="none" />
        </>
      ) : name === "cloud" ? (
        <>
          <path d="M18 39h29a10.5 10.5 0 0 0 1.5-20.9A16 16 0 0 0 18.2 15 12 12 0 0 0 18 39Z" />
          <path d="M32 29v22M20 47v4a4 4 0 0 0 4 4h4M44 47v4a4 4 0 0 1-4 4h-4" />
          <path d="M8 55h6M50 55h6" opacity="0.45" />
          <circle cx="32" cy="55" r="4" />
          <circle cx="32" cy="27" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="20" cy="46" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="44" cy="46" r="2.5" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <circle cx="21" cy="27" r="5" />
          <path d="M11.5 42.5a9.5 9.5 0 0 1 19 0" />
          <circle cx="43" cy="27" r="5" />
          <path d="M33.5 42.5a9.5 9.5 0 0 1 19 0" />
          <path d="M11 15a27 27 0 0 1 42 0M53 49a27 27 0 0 1-42 0" />
          <path d="M5.5 28a27 27 0 0 0 0 8M58.5 28a27 27 0 0 1 0 8" opacity="0.45" />
          <circle cx="11" cy="15" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="53" cy="15" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="53" cy="49" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="11" cy="49" r="2.5" fill="currentColor" stroke="none" />
        </>
      )}
    </LineIcon>
  );
}

const WORK = [
  {
    name: "InstaRoom",
    context: "Healthcare · Telehealth",
    description:
      "Virtual appointment booking for independent practitioners, with scheduling, payments, and calendar sync.",
    href: "https://getinstaroom.com/",
  },
  {
    name: "DispatchOS",
    context: "Generative AI · Marketing",
    description:
      "A product that helps turn the work you’re already doing into a coherent story your market can understand.",
    href: "https://dispatchos.dev/",
  },
  {
    name: "PlaySquares",
    context: "Mobile · SportsTech",
    description:
      "A mobile experience for live scoring, winner notifications, and custom leaderboards.",
    href: "https://playsquares.webflow.io/",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="mt-16 grid md:min-h-[calc(100vh-4rem-1.875rem)] md:grid-cols-2">
          <div
            aria-hidden="true"
            className="min-h-[45vh] bg-foreground bg-[url(/images/starfield.svg)] bg-cover bg-center"
          />
          <div className="flex items-center justify-center px-6 py-24 sm:px-12">
            <div className="max-w-md space-y-6 text-body leading-copy">
              <p className="text-brand">Appnomics · Building since 2013</p>
              <h1 className="font-medium! tracking-normal!">
                A decade of product craft. Built for the AGI era.
              </h1>
              <p className="text-muted">
                We’ve spent more than a decade taking products from zero to one.
                Now we’re bringing that experience into a new way to build—with
                AI Builder, agentic workflows, and people in the loop where
                judgment matters most.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 sm:py-32 xl:p-48">
          <div className="mx-auto grid max-w-content gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="mb-4 font-mono text-xs tracking-eyebrow text-brand">
                THE SHIFT
              </p>
              <h2 className="text-title font-medium leading-tight tracking-tight sm:text-display">
                When code gets easier, craft matters more.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                AI changes the economics of making software. It doesn&apos;t remove
                the need to understand the people using it, make sound product
                decisions, or design an experience that feels right.
              </p>
              <p>
                We believe more of the meaningful work will happen at the
                edges: clarifying intent, shaping UX, connecting real-world
                workflows, and knowing which details will matter when a
                product meets its users.
              </p>
              <p className="font-medium text-foreground">
                That’s the point of view we’re building into the Appnomics
                platform—not just generating more code, but helping turn good
                ideas into thoughtful products.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-24 sm:py-32 xl:p-48">
          <div className="mx-auto max-w-content">
            <div className="mb-12 max-w-2xl">
              <p className="mb-4 font-mono text-xs tracking-eyebrow text-brand">
                WHAT WE’RE BUILDING
              </p>
              <h2 className="text-title font-medium leading-tight tracking-tight sm:text-display">
                One platform. More than one way to build.
              </h2>
            </div>
            <div className="flex flex-col gap-5 md:gap-6">
              {PRODUCTS.map((product, index) => (
                <article
                  key={product.title}
                  className={`relative flex w-full flex-col rounded-card bg-background p-8 sm:p-10 md:w-[45%] md:max-w-intro ${
                    index % 2 === 1 ? "md:ml-auto" : ""
                  }`}
                >
                  <span className="absolute right-8 top-8 text-brand sm:right-10 sm:top-10">
                    <ProductIcon name={product.icon} />
                  </span>
                  <p className="mb-4 pr-20 font-mono text-tiny tracking-eyebrow text-brand">
                    {product.eyebrow}
                  </p>
                  <h3 className="pr-20 text-2xl font-medium tracking-tight">
                    {product.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                    {product.description}
                  </p>
                  <Link
                    href={product.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-brand underline underline-offset-4"
                  >
                    {product.action} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 sm:py-32 xl:p-48">
          <div className="mx-auto max-w-content">
            <div className="mb-12 max-w-2xl">
              <p className="mb-4 font-mono text-xs tracking-eyebrow text-brand">
                WHAT GUIDES THE WORK
              </p>
              <h2 className="text-title font-medium leading-tight tracking-tight sm:text-display">
                Automation with intention. Craft at every layer.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <article
                  key={principle.title}
                  className="rounded-card bg-brand-tint p-6 sm:p-7"
                >
                  <div className="mb-8 text-brand">
                    <PrincipleIcon name={principle.icon} />
                  </div>
                  <h3 className="text-xl font-medium tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-tint px-6 py-24 sm:py-32 xl:p-48">
          <div className="mx-auto max-w-content">
            <div className="mb-12 max-w-2xl">
              <p className="mb-4 font-mono text-xs tracking-eyebrow text-brand">
                BUILT IN THE REAL WORLD
              </p>
              <h2 className="text-title font-medium leading-tight tracking-tight sm:text-display">
                Product craft comes from shipping.
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Our experience spans consumer apps, healthcare, generative AI,
                and the infrastructure behind digital products.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {WORK.map((item) => (
                <article
                  key={item.name}
                  className="rounded-card bg-white p-6 sm:p-7"
                >
                  <p className="font-mono text-tiny tracking-label text-brand">
                    {item.context}
                  </p>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight">
                    {item.name}
                  </h3>
                  <p className="mt-3 min-h-20 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand underline underline-offset-4"
                  >
                    Visit {item.name} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </article>
              ))}
            </div>
            <Link
              href="/gallery"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand underline underline-offset-4"
            >
              Explore the Gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="px-6 py-24 text-center sm:py-32 xl:p-48">
          <div className="mx-auto max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-eyebrow text-brand">
              THE NEXT CHAPTER
            </p>
            <h2 className="text-title font-medium leading-tight tracking-tight sm:text-display-lg">
              Build what matters. Bring the craft with you.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Start with Builder, or work with us to bring your product from
              idea to launch.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://builder.appnomics.dev"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-brand"
              >
                Start with Builder
              </a>
              <a
                href="mailto:rupesh@appnomics.dev"
                className="rounded-full bg-brand-tint px-6 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:text-brand"
              >
                Book a discovery call
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
