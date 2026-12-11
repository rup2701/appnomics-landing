import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { DocPage, Related } from "@/components/docs/DocPage";
import Shot, { type ShotKey } from "@/components/docs/Shot";
import JsonLd from "@/components/JsonLd";
import { docsUrl, SITE_ORIGIN } from "@/components/docs/urls";

export const metadata: Metadata = docsMetadata("/builder", {
  title: "How the Appnomics Builder Works | Appnomics Docs",
  description: "Meet Scout, build a product website, review your brief and change the live site by chat. How the Appnomics Builder beta works.",
});

const TOC = [
  { id: "overview", label: "What Builder does" },
  { id: "first-build", label: "Your first build" },
  { id: "beta", label: "Beta limits" },
  { id: "feedback", label: "Report a problem" },
  { id: "related", label: "Related" },
];

const STEPS = [
  {
    title: "Interview",
    text: 'Scout asks about your product, who it is for, what you want visitors to do, and the look you want. Answer in your own words. Say "use your best guess" for any question you would rather skip.',
    shot: "plan",
    caption: "The interview, with the page plan to switch sections on or off.",
  },
  {
    title: "Brief",
    text: "Read the brief in the panel next to the chat. Drafted wording and unconfirmed claims are flagged. Approve it or change a line.",
    shot: "brief",
    caption: "The brief, with drafted wording and unconfirmed claims flagged.",
  },
  {
    title: "Build",
    text: 'Click "Build my site". Builder writes the site, checks that it works, and polishes the design.',
    shot: "build",
    caption: "The build in progress. You can close the tab.",
  },
  {
    title: "Live",
    text: 'Get your live site address, owner sign-in, and a list titled "Check these before you share it": drafted wording, unconfirmed claims, and placeholder images.',
    shot: "ready",
    caption: "Your live address and the list to check before you share it.",
  },
] satisfies { title: string; text: string; shot: ShotKey; caption: string }[];

export default function BuilderGuidePage() {
  return (
    <DocPage
      badge="Builder beta"
      title="How the Appnomics Builder works."
      lead="Describe your product to Scout. Approve a brief. Get a live website, then keep shaping it in the same conversation."
      updated="2026-11-08"
      toc={TOC}
    >
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "Your first build",
        url: `${new URL(docsUrl("/builder"), SITE_ORIGIN)}#first-build`,
        step: STEPS.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.text,
        })),
      }} />
      <section id="overview">
        <h2>What Builder does</h2>
        <p>
          The Appnomics Builder turns a short conversation into a live website for your product, then lets you change that site by asking for changes in the same chat.
        </p>
        <p>
          You describe your product to Scout, our AI guide. Scout writes up a brief, you approve it, and Builder creates the site, puts it online at its own address, and gives you a private owner sign-in. The site has a sign-up form that collects email addresses. After it is live, keep talking to Scout to change the page.
        </p>
        <a
          href="https://builder.appnomics.dev"
          className="mt-6 inline-block rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-[#333]"
        >
          Open Builder <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      <section id="first-build">
        <h2>Your first build</h2>
        <p>
          A first build takes about 20 to 30 minutes in our tests, so allow up to 45. You can close the tab while it runs; Scout keeps going.
        </p>
        <ol className="mt-7 space-y-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div className="flex gap-4 rounded-[20px] bg-[#e8eee9] p-6 sm:gap-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#edf3ef] font-mono text-sm text-[#087a50]" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
              <Shot id={step.shot} caption={step.caption} className="mt-4" />
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm">
          During testing, new sites display a short &quot;This site is a demonstration&quot; notice at the top of the page.
        </p>
      </section>

      <section id="beta">
        <h2>What to expect in beta</h2>
        <p>Builder works end to end, but it is new. These are the limits you will notice.</p>
        <ul className="mt-6 list-disc space-y-4 pl-5">
          <li><strong>Five changes per site.</strong> Failed, cancelled, or removed changes do not count. Neither do rounds of &quot;Ask for changes.&quot;</li>
          <li><strong>One change at a time.</strong> While a change is being made, wait for its preview. Once you approve it, you can ask for the next change while the first one is checked and made permanent. A preview waiting on your approval must be approved, revised, or removed before you start another change.</li>
          <li><strong>Sample content.</strong> New sites include sign-ups labelled as samples. Delete them in the owner area before using the site for real. Images start as designed placeholders.</li>
          <li><strong>Page changes only.</strong> Owner sign-in, the sign-up form&apos;s behavior, and the database cannot be changed through chat. Changing a live restaurant site from the chat is not ready yet; restaurant menus are edited in the owner area.</li>
          <li><strong>Build time.</strong> First builds take about 20 to 30 minutes in our tests; allow up to 45.</li>
        </ul>
        <div className="mt-8 rounded-[20px] bg-[#e8eee9] p-6 sm:p-8">
          <h3>What we have tested</h3>
          <p>
            We have built and changed real sites end to end, including small edits, design previews, removing a change, and undoing a published one. Most testing is on a small number of sites, so expect rough edges, especially with unusual products. The &quot;Ask for changes&quot; step on a preview has had the least testing, and so have the automatic fix and the failure messages after approval.
          </p>
        </div>
      </section>

      <section id="feedback" className="rounded-[20px] bg-[#edf3ef] p-6 sm:p-8">
        <h2>Tell us what breaks</h2>
        <p>
          Send a short report: what you typed, what you expected, and what happened instead. A screenshot of the chat helps. Include your site name and roughly when it happened so we can find it in the logs.
        </p>
        <a
          href="mailto:support@appnomics.dev?subject=Builder%20beta%20feedback"
          className="mt-6 inline-block rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-[#333]"
        >
          Email support <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      <Related
        items={[
          { label: "Meet Scout", href: "/scout", text: "What Scout does, and what it will not do." },
          { label: "Making changes", href: "/post-launch/changes", text: "How a change goes from your request to your live site." },
          { label: "Waitlist site", href: "/recipes/waitlist-site", text: "Test an idea with a sign-up page." },
          { label: "Product showcase", href: "/recipes/product-showcase", text: "A website for a product that exists." },
          { label: "Restaurant site", href: "/recipes/restaurant-site", text: "A website and owner area for a restaurant." },
        ]}
      />
    </DocPage>
  );
}
