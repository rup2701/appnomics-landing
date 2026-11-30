import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { DocPage, Prompt, Related } from "@/components/docs/DocPage";
import Shot from "@/components/docs/Shot";

export const metadata: Metadata = docsMetadata("/recipes/online-store", {
  title: "Online store | Appnomics Docs",
  description: "Describe your shop and Appnomics builds an online store for it, starting from a tested foundation.",
});

const TOC = [
  { id: "best-for", label: "Best for" },
  { id: "prompt", label: "Start here" },
  { id: "owner-area", label: "Your owner area" },
  { id: "examples", label: "Live examples" },
  { id: "speed", label: "Speed" },
  { id: "related", label: "Related" },
];

export default function OnlineStorePage() {
  return (
    <DocPage
      badge="Use case"
      title="Online store."
      lead="Describe the shop you want to launch, and our agents build it, starting from a tested foundation."
      updated="2026-11-30"
      toc={TOC}
    >
      <section id="best-for">
        <h2>Best for</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li>A small shop selling handmade goods, fashion or similar products.</li>
          <li>A store you want to see live quickly, then adjust.</li>
        </ul>
      </section>

      <section id="prompt">
        <h2>Start here</h2>
        <p>On the Builder home page, choose Online store. You can start from a template or describe your own. For example:</p>
        <div className="mt-6 space-y-4">
          <Prompt>A handmade ceramics store with mugs, bowls and custom engraving</Prompt>
          <Prompt>A boutique clothing shop with seasonal drops and local pickup</Prompt>
        </div>
      </section>

      <section id="owner-area">
        <h2>Your owner area</h2>
        <p>
          Your store comes with a private owner area where you sign in and look after your catalog: add and edit products, upload photos, set stock, publish or hide a product, and sort products into categories. Products that need attention, such as ones that have sold out, are listed at the top.
        </p>
        <Shot id="storeOwner" className="mt-7" caption="Products with their photo, category, price, stock and status." />
        <p className="mt-6">
          Orders are not managed there yet, and checkout is a demo: no real payment is taken.
        </p>
      </section>

      <section id="examples">
        <h2>Live examples</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li><a className="text-[#087a50] underline underline-offset-4 hover:no-underline" href="https://fernhollow.store" target="_blank" rel="noopener noreferrer">Fernhollow</a>, handmade goods</li>
          <li><a className="text-[#087a50] underline underline-offset-4 hover:no-underline" href="https://aldervale.appnomics.live" target="_blank" rel="noopener noreferrer">Alder &amp; Vale</a>, designer fashion</li>
        </ul>
      </section>

      <section id="speed">
        <h2>Speed</h2>
        <p>
          Stores are built to load fast and to work for everyone. On 30 November 2026, Google PageSpeed Insights scored Alder &amp; Vale:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li><strong>On a phone:</strong> 95 for performance, and 100 for accessibility, best practices and SEO.</li>
          <li><strong>On a computer:</strong> 100 in all four.</li>
        </ul>
        <p className="mt-6">
          <a className="text-[#087a50] underline underline-offset-4 hover:no-underline" href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Faldervale.appnomics.live" target="_blank" rel="noopener noreferrer">Run the test yourself</a>. Scores move a few points from one run to the next. Your own store&apos;s score depends mostly on your photos: very large ones slow a page down.
        </p>
      </section>

      <Related
        items={[
          { label: "How the builder works", href: "/builder", text: "From first question to live site." },
          { label: "Engineering partner", href: "/plans/engineering-partner", text: "For a store that needs custom features." },
        ]}
      />
    </DocPage>
  );
}
