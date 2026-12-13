import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProposalPage } from "@/components/proposal/parts";
import { SITE_ORIGIN } from "@/components/docs/urls";

/**
 * Terms of Service, PRELIMINARY DRAFT (13 Dec 2026) for review by an IP lawyer. Not linked from the footer and not indexed
 * until the lawyer approves it. Words in [brackets] are for RP or the lawyer to fill in or confirm. The ownership sections
 * follow the vault note Next/Pro product area and pricing.md ("Who owns what").
 */
export const metadata: Metadata = {
  title: "Terms of Service (draft) | Appnomics",
  description: "Preliminary draft of the Appnomics Terms of Service, for legal review.",
  alternates: { canonical: `${SITE_ORIGIN}/terms` },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Terms() {
  return (
    <ProposalPage
      eyebrow="Terms of Service · preliminary draft"
      title="Terms of Service"
      lede="These terms explain what you can expect from Appnomics and what we expect from you, in plain words where we can. The short version: what we build for you is yours, your data is yours, and the services we run for you stay ours."
    >
      <div role="note" className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-[15px] leading-relaxed text-amber-950">
        <strong className="font-medium">Draft for legal review, not in effect.</strong> This page is a preliminary draft and does not yet govern any use of Appnomics. Words in [brackets] are still to be filled in or confirmed.
      </div>

      <Section n="1" title="Who we are and these terms">
        <p>Appnomics is operated by [legal entity name], [entity type and state of incorporation], [registered address] (&ldquo;Appnomics&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). These terms apply when you use appnomics.dev, the Appnomics Builder, sites and apps we host for you, and any work we do for you (together, the &ldquo;Services&rdquo;).</p>
        <p>By creating an account, accepting a quote or using the Services, you agree to these terms. If you use them for a business, you agree for that business and confirm you can. A signed quote or order form for custom work (an &ldquo;Order&rdquo;) is part of these terms; if the two differ, the Order wins for that work.</p>
      </Section>

      <Section n="2" title="What we provide">
        <Items
          items={[
            ["The Builder.", "Self-serve tools to make and change websites and apps by talking with our assistant, on the plan you choose."],
            ["Custom work.", "Pieces of work we build for you by hand and with the Builder, priced per piece (an “epic”) in an Order."],
            ["Hosted services.", "Services we run for your sites and apps, such as hosting, sign-in, payments connections, reminders, records, importers and video visits. Some are run by companies we work with, such as MediaDance for video."],
          ]}
        />
      </Section>

      <Section n="3" title="Your account">
        <p>Keep your sign-in details safe and tell us at [contact email] if you think someone else has used your account. You are responsible for what happens in your account. You must be at least 18, or the age of majority where you live.</p>
      </Section>

      <Section n="4" title="Prices and payment">
        <Items
          items={[
            ["Plans.", "Plans are billed in advance each month or year, as shown when you choose one, and renew until you cancel. Cancelling stops the next renewal."],
            ["Custom work.", "The price, currency and payment schedule are in your Order. Unless the Order says otherwise, half of each epic is due before we start (the deposit) and half when you accept the work."],
            ["Acceptance.", "You accept an epic when you confirm it in writing or [10] business days after we deliver it, whichever comes first, unless you tell us before then what does not match the Order. We fix what does not match before asking again."],
            ["Taxes.", "Prices do not include taxes such as sales tax or GST, which are added where the law requires."],
            ["Late payment.", "If a payment is more than [30] days late, we may pause work and hosted services after telling you and giving you [14] days to pay."],
            ["Refunds.", "Deposits cover work that starts right away and are [not refundable once work has started]. [Refund terms for plans to be confirmed.]"],
          ]}
        />
      </Section>

      <Section n="5" title="Who owns what" id="ownership">
        <p>This section is the heart of these terms. There are four kinds of material in what we deliver, and each has its own owner.</p>
        <Sub title="5.1 Your content and data">
          <p>Everything you give us or put into the Services (text, images, product lists, customer records and other data) stays yours. You give us permission to host, copy, process and show it only as needed to run the Services for you. You can export your data at any time.</p>
        </Sub>
        <Sub title="5.2 What we make for you">
          <p>Everything made specifically for your site or app, whether by us or by the Builder at your direction (its screens, workflows, data model, words, design and source code, together the &ldquo;Your Work&rdquo;), belongs to you once you have paid for it in full. On that payment we assign to you all rights we have in Your Work, and we will sign any papers reasonably needed to confirm it. We will never claim Your Work as ours.</p>
          <p>Some of Your Work is produced with the help of AI. The law on who can own AI-generated material is still developing, and in some countries such material may not be protected by copyright. Our promise is therefore about our rights: whatever rights we have, we give to you, and we will not assert any against you.</p>
          <p>Custom work paid for in an Order includes all the source code made in that work, which you can download at any time.</p>
        </Sub>
        <Sub title="5.3 Building blocks we already had">
          <p>To build quickly, we reuse common building blocks we made before your work began, such as a contact form, an invoice layout or reminder logic (&ldquo;Building Blocks&rdquo;). When a Building Block is part of the source code we deliver, we keep ownership of it and give you a permanent, worldwide, royalty-free, non-exclusive license to use, copy and change it as part of your sites and apps, including apps you sell or offer to others. The license continues if you stop using Appnomics. You may not sell, license or publish a Building Block on its own, apart from your site or app.</p>
        </Sub>
        <Sub title="5.4 Services we run">
          <p>Some capabilities are not delivered as source code but run on our platform or a partner&apos;s, and your site or app connects to them (&ldquo;Hosted Services&rdquo;). These include video visits (run by MediaDance), secure records, our importers and site readers, the Builder itself, and our interview guides and templates. They remain owned by us or the partner. Your code includes the small connector that calls them. You may use them while you have an active plan, and you may replace any of them with another provider at any time.</p>
          <p>[If Appnomics stops operating, the source code of the Hosted Services your app depends on will be released to you through an escrow arrangement described at [link]. To be confirmed.]</p>
        </Sub>
        <Sub title="5.5 Other people's software">
          <p>Your code may include open-source software and connect to other companies&apos; services (for example Stripe, Shopify, Xero or MYOB). Those are covered by their own licenses and terms.</p>
        </Sub>
        <Sub title="5.6 Showing our work">
          <p>Sites made on the Builder show a small &ldquo;Powered by Appnomics&rdquo; credit, which you can turn off. We may mention you as a customer or show your site in our gallery only with your permission.</p>
        </Sub>
      </Section>

      <Section n="6" title="No share of your revenue">
        <p>Unless you sign a separate agreement for us to run and maintain your app for you, we do not take any share of what your site or app earns. If your app grows, the upside is yours. You pay only your plan, your Orders and the use of Hosted Services, at the prices shown.</p>
      </Section>

      <Section n="7" title="What you may not do">
        <Items
          items={[
            ["", "Break the law, infringe anyone's rights, or publish content that is deceptive, hateful, or harmful."],
            ["", "Import, copy or rebuild a site or content you do not have the right to use."],
            ["", "Copy, reverse engineer or try to extract the source code of the Hosted Services, or use the Services or anything you download to build a competing website or app builder."],
            ["", "Use the Services, or code or output from them, to train or improve AI models, other than for your own site or app."],
            ["", "Disrupt the Services, get around usage limits or access controls, or access another customer's data."],
          ]}
        />
      </Section>

      <Section n="8" title="Health, payment and other sensitive data">
        <p>If your site or app handles health information, payment details or other regulated data, you are responsible for meeting the laws that apply to you, such as HIPAA in the United States or the Privacy Act 1988 and the Australian Privacy Principles in Australia. Where the law requires a written agreement with us (such as a business associate agreement or a data processing agreement), we sign one before you put that data in. Without it, do not use the Services for that data. Text messages and push notifications sent through the Services must not contain health details.</p>
        <p>[Where customer data is stored, such as Sydney for Australian customers, is to be listed in a data processing addendum.]</p>
      </Section>

      <Section n="9" title="AI and what it writes">
        <p>Our assistant uses AI to draft words, designs and code. We design it not to invent facts about your business, such as prices, hours, reviews or claims, but AI can still be wrong. Check what is shown before you publish it. You are responsible for what your site or app says once you publish it.</p>
      </Section>

      <Section n="10" title="Leaving, and ending these terms">
        <p>You can stop using the Services and close your account at any time. We may suspend or end your account if you seriously or repeatedly break these terms, after telling you why where we can. Either way, you can export your data and download Your Work for [30] days after your account ends, after which we may delete it. Sections 5, 6 and 11 to 14 continue after these terms end.</p>
      </Section>

      <Section n="11" title="Warranties">
        <p>We build with care and fix what does not match an Order. Apart from that, and to the extent the law allows, the Services are provided &ldquo;as is&rdquo;, and we do not promise they will be uninterrupted or error-free or meet every need you have.</p>
        <p>If you are in Australia, nothing in these terms excludes, restricts or changes any consumer guarantee or right you have under the Australian Consumer Law that cannot be excluded. [Similar consumer-law wording for other countries to be confirmed.]</p>
      </Section>

      <Section n="12" title="Limits on liability">
        <p>To the extent the law allows, neither of us is liable to the other for indirect or consequential loss, or for lost profits, revenue or data, and each party&apos;s total liability under these terms is limited to the amounts you paid us in the [12] months before the claim. These limits do not apply to [fraud, a party&apos;s indemnity obligations, or your payment obligations]. [To be confirmed by counsel.]</p>
      </Section>

      <Section n="13" title="Claims by others">
        <p>You will defend us against claims by others that arise from your content, your data or your breach of these terms, and cover the resulting costs. We will defend you against claims that Your Work as we delivered it, or the Hosted Services, infringe someone else&apos;s intellectual property, and cover the resulting costs, except where the claim comes from your content or changes not made by us. [To be confirmed by counsel.]</p>
      </Section>

      <Section n="14" title="Law and disputes">
        <p>These terms are governed by the laws of [the State of California, United States], and disputes go to the courts of [San Francisco County, California], unless the law where you live gives you the right to use your local courts. [Governing law for Australian customers to be confirmed.]</p>
      </Section>

      <Section n="15" title="Changes and contact">
        <p>We may update these terms. If a change matters, we tell you at least [30] days before it takes effect, by email or in the Builder. Questions: [contact email].</p>
        <p className="text-sm text-[#666]">Draft of 13 December 2026.</p>
      </Section>
    </ProposalPage>
  );
}

function Section({ n, title, id, children }: { n: string; title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-4 text-[16px] leading-[1.7] text-[#333] [&_p]:max-w-[68ch]">
      <h2 className="text-[clamp(22px,3vw,28px)] font-normal leading-[1.2] text-[#171717]">
        <span className="mr-3 font-mono text-[15px] text-[#006987]">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[18px] font-medium text-[#171717]">{title}</h3>
      {children}
    </div>
  );
}

function Items({ items }: { items: [string, string][] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map(([lead, text]) => (
        <li key={text} className="grid grid-cols-[16px_1fr] gap-3">
          <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 rounded-full bg-[#006987]" />
          <span>{lead && <strong className="font-medium text-[#171717]">{lead} </strong>}{text}</span>
        </li>
      ))}
    </ul>
  );
}
