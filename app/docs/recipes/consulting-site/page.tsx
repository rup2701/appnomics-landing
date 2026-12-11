import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { Callout, DocPage, Related } from "@/components/docs/DocPage";

export const metadata: Metadata = docsMetadata("/recipes/consulting-site", {
  title: "Consulting site (coming soon) | Appnomics Docs",
  description: "A multi-page website for one independent consultant, such as a fractional CTO or CFO. Coming soon to Appnomics Builder.",
});

const TOC = [
  { id: "what", label: "What it will be" },
  { id: "how", label: "How it will work" },
  { id: "now", label: "If you need one now" },
  { id: "related", label: "Related" },
];

export default function ConsultingSitePage() {
  return (
    <DocPage
      badge="Coming soon"
      title="Consulting site."
      lead="A website for one independent consultant, such as a fractional CTO, CFO, CEO or CSO."
      updated="2026-12-04"
      toc={TOC}
    >
      <section id="what">
        <h2>What it will be</h2>
        <p>A site with a few pages that show how you work and make it easy to book a call:</p>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li><strong>Home,</strong> with who you help and how.</li>
          <li><strong>Work,</strong> with a page for each case study.</li>
          <li><strong>Playbook,</strong> how you run an engagement, and your writing.</li>
          <li><strong>Plans</strong> and <strong>Contact,</strong> with your booking link.</li>
        </ul>
        <p className="mt-5">You turn pages on or off to suit your practice. There is no owner area: Scout makes every change.</p>
      </section>

      <section id="how">
        <h2>How it will work</h2>
        <p>
          Scout asks about you and the look you want, then builds every page in that look with sample text for your role, each marked <strong>Sample</strong>. You replace the samples with your own words, which are copied onto the site as written. Nothing is invented: no figures, client names, quotes or prices you did not give.
        </p>
      </section>

      <section id="now">
        <h2>If you need one now</h2>
        <Callout title="Already have a website?">
          <p>
            Start a company site. Scout reads your current site, keeps your own words and builds a new design from them. You can shape it further by chat after launch.
          </p>
          <a
            href="mailto:support@appnomics.dev?subject=Consulting%20site"
            className="mt-5 inline-block rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-[#333]"
          >
            Tell us you are interested <span aria-hidden="true">&rarr;</span>
          </a>
        </Callout>
      </section>

      <Related
        items={[
          { label: "Company site", href: "/recipes/company-site", text: "Built from your current website, available today." },
          { label: "Engineering partner", href: "/plans/engineering-partner", text: "A custom build, delivered one epic at a time." },
        ]}
      />
    </DocPage>
  );
}
