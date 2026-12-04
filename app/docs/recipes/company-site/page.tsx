import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { Callout, DocPage, Related } from "@/components/docs/DocPage";

export const metadata: Metadata = docsMetadata("/recipes/company-site", {
  title: "Company site | Appnomics Docs",
  description: "Give Scout your current website and get a new, designed company site with your own words, ready to keep changing by chat.",
});

const TOC = [
  { id: "best-for", label: "Best for" },
  { id: "start", label: "Start here" },
  { id: "questions", label: "What Scout asks" },
  { id: "words", label: "Your words, kept" },
  { id: "pictures", label: "Your pictures" },
  { id: "after", label: "After launch" },
  { id: "not-yet", label: "Not ready yet" },
  { id: "related", label: "Related" },
];

export default function CompanySitePage() {
  return (
    <DocPage
      badge="Use case"
      title="Company site."
      lead="Give Scout your current website. It reads your content, keeps your own words, and builds a new, designed site from them."
      updated="2026-12-04"
      toc={TOC}
    >
      <section id="best-for">
        <h2>Best for</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li>A small company with a website that feels dated, hard to read or hard to change.</li>
          <li>Pages about what you offer, your team, your partners, how to join and how to reach you.</li>
          <li>Owners who want a good first version quickly, then to keep improving it by chat.</li>
        </ul>
      </section>

      <section id="start">
        <h2>Start here</h2>
        <p>
          On the Builder home page, choose the <strong>Company site</strong> card under Website and add your company&apos;s name where the line is blank. Scout welcomes you and asks for the link to your current site. It reads the site and shows you what it found before anything is built: your pages, sections, contact details and pictures.
        </p>
        <p>
          The reading is best effort. On a tidy site Scout finds almost everything; on an older one some parts, such as panels that open and close, may come through flatter than before. Nothing is lost for good: after launch, you ask Scout to shape any part the way you want.
        </p>
      </section>

      <section id="questions">
        <h2>What Scout asks</h2>
        <p>A few quick questions, one at a time, so the new site fits your company. Each one shows what Scout found on your site, so often you only say yes.</p>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li><strong>What you do,</strong> in a sentence. This steers the design and is not shown on your site.</li>
          <li><strong>Who your customers are.</strong></li>
          <li><strong>What a visitor should do first:</strong> email you, call you or visit you. This sets your main button.</li>
          <li><strong>How the site should sound and feel,</strong> such as calm and expert, or bold and playful.</li>
          <li><strong>The look:</strong> keep the colors and fonts of your current site, or name new ones. A color code such as #122773 and fonts by name are used as given. You can also paste sites whose look you admire.</li>
          <li><strong>Anything to do differently</strong> from your current site, such as &quot;put our case studies first.&quot;</li>
          <li><strong>Your pictures,</strong> if Scout found some. See below.</li>
        </ul>
        <p className="mt-5">
          Then Scout shows a short summary. Say yes to save it, or name the part to change. Until you press <strong>Build my site</strong>, you can still change the look by naming fonts, a color or a style.
        </p>
      </section>

      <section id="words">
        <h2>Your words, kept</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li><strong>Copied as written.</strong> Your headings, descriptions, bios and contact details are copied word for word. Scout decides the pages, the order and the design, not the words.</li>
          <li><strong>Nothing invented.</strong> No made-up results, clients, quotes, numbers, team members or prices. A section with no content on your current site is left out, not filled.</li>
          <li><strong>Checked before it goes live.</strong> Every sentence on the built site is compared with your content. Only short labels, such as menu names and button text, are written new.</li>
          <li><strong>Long titles stay.</strong> A heading or name too long to use as a title is kept with the text it belongs to, never dropped.</li>
        </ul>
      </section>

      <section id="pictures">
        <h2>Your pictures</h2>
        <p>
          If your site has pictures of its own, Scout lists them and asks whether to use them on the new site, in the same places. Say yes, or no to leave them out for now. Logos, icons and stock pictures from your current site are not carried over.
        </p>
        <p>
          Pictures are shown whole, never cropped, except where one is used as a background. Without pictures, the site is designed with type and color, never with empty boxes or placeholder faces.
        </p>
      </section>

      <section id="after">
        <h2>After launch</h2>
        <p>
          Your site is live at its own address. Change it by asking Scout in the chat: name a section by its heading and say what you want. Design changes show a preview first. A company site has no owner area: Scout makes every change.
        </p>
      </section>

      <section id="not-yet">
        <h2>Not ready yet</h2>
        <ul className="list-disc space-y-3 pl-5">
          <li><strong>Starting without a website.</strong> For now Scout needs a site to read. A page anywhere works, such as an old site or a page on another platform.</li>
          <li><strong>Forms, a blog or a newsletter.</strong> Contact and job applications use email links.</li>
        </ul>
        <Callout title="A site for one consultant?">
          <p>
            A site for one person, such as a fractional CTO or CFO, is coming as its own use case. Until then, a company site works well if you already have a website.
          </p>
        </Callout>
      </section>

      <Related
        items={[
          { label: "Writing good requests", href: "/scout/requests", text: "Name a section by its heading for changes after launch." },
          { label: "Making changes", href: "/post-launch/changes", text: "Plans, previews and undo." },
          { label: "Consulting site", href: "/recipes/consulting-site", text: "A site for one consultant, coming soon." },
        ]}
      />
    </DocPage>
  );
}
