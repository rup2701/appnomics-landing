import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { DocPage, Related } from "@/components/docs/DocPage";
import { docsHref } from "@/components/docs/urls";

export const metadata: Metadata = docsMetadata("/who-its-for", {
  title: "Who Builder is for | Appnomics Docs",
  description: "Who the Appnomics Builder suits today, which use case to start with, and when to talk to us about a custom build.",
});

const TOC = [
  { id: "start-ups", label: "Start-ups and MVPs" },
  { id: "pick", label: "Which use case to start with" },
  { id: "not-yet", label: "Not a fit yet" },
  { id: "related", label: "Related" },
];

export default function WhoItsForPage() {
  return (
    <DocPage
      badge="Builder beta"
      title="Who Builder is for."
      lead="Founders and small teams who want a live website for a product or an idea, without writing code or hiring a designer first."
      updated="2026-12-04"
      toc={TOC}
    >
      <section id="start-ups">
        <h2>Start-ups and MVPs</h2>
        <p>
          If you are testing an idea or launching a first version, Builder gets you a live site from a conversation, and you keep refining it by chatting with Scout. You do not need to write code or design anything.
        </p>
        <p>
          When you need something Builder does not do yet, such as a custom app, the engineering partner plan builds it for a fixed price per epic.
        </p>
      </section>

      <section id="pick">
        <h2>Which use case to start with</h2>
        <div className="mt-2 space-y-4">
          {[
            { title: "You have an idea and want to see if people care", text: "Start with a waitlist site. It collects sign-ups so you can see interest before you build more.", href: "/recipes/waitlist-site" },
            { title: "You have a product and need a website for it", text: "Start with a product showcase: features, pricing, how it works and an FAQ.", href: "/recipes/product-showcase" },
            { title: "You sell things", text: "Start with an online store.", href: "/recipes/online-store" },
            { title: "Your company has a website that needs a new look", text: "Start with a company site. Scout reads your current site, keeps your own words and builds a new design from them.", href: "/recipes/company-site" },
          ].map((row) => (
            <a key={row.title} href={docsHref(row.href)} className="block rounded-[20px] bg-[#e8eee9] p-6 no-underline transition-colors hover:bg-[#edf3ef]">
              <h3>{row.title}</h3>
              <p>{row.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="not-yet">
        <h2>Not a fit yet</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li><strong>Apps with sign-in and payments.</strong> The creator and membership app is coming. Until then, the engineering partner plan can build one.</li>
          <li><strong>A site for one consultant, built from scratch.</strong> The consulting site is coming. If you already have a website, a company site works today.</li>
          <li><strong>Changes to owner sign-in, the database or payments by chat.</strong> Scout changes the public page only.</li>
        </ul>
      </section>

      <Related
        items={[
          { label: "How the builder works", href: "/builder", text: "The four steps from first question to live site." },
          { label: "Engineering partner", href: "/plans/engineering-partner", text: "A custom build, delivered one epic at a time." },
        ]}
      />
    </DocPage>
  );
}
