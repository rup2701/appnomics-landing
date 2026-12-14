import { Block, Ledger, Note, Phases, Points, ProposalPage, Steps, proposalMetadata } from "@/components/proposal/parts";
import PickForm from "@/components/proposal/PickForm";
import Link from "next/link";

export const metadata = proposalMetadata(
  "jasmines",
  "Wholesale modules for Fresh Jasmines: plan and quote",
  "What we heard on our call with Fresh Jasmines, the first two pieces of work, what each costs and when it is ready.",
);

/**
 * For Fresh Jasmines (jasmines.com.au). First sent before the call on 12 Dec 2026; after the call it became the plan and
 * the quote: two epics at the founding customer price, the first one working in two to three weeks. Unlisted: see
 * components/proposal/parts.tsx.
 */
export default function Jasmines() {
  return (
    <ProposalPage
      eyebrow="For Fresh Jasmines · plan and quote"
      title="Wholesale orders without the errors, then getting paid on time"
      lede="Thank you for the call. Here is what we heard, what we will build first, what it costs and when you can try it. We do not replace Shopify or MYOB: we build the wholesale pieces your team relies on most and connect them to what you keep."
    >
      <Link
        href="/for/jasmines/store"
        className="group -mt-6 flex flex-col gap-4 rounded-2xl border border-[#1f5d3a]/25 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <span className="flex flex-col gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#1f5d3a]">Try it now</span>
          <span className="text-xl leading-snug text-[#171717]">Your sample store is ready</span>
          <span className="text-[15px] leading-[1.55] text-[#555]">54 of your products with search and filters in a sidebar, and a working cart. Built from your own Shopify catalog.</span>
        </span>
        <span className="shrink-0 self-start rounded-full bg-[#1f5d3a] px-5 py-2.5 text-[15px] font-medium text-white transition-[filter] group-hover:brightness-110 sm:self-center">
          Open the store →
        </span>
      </Link>

      <Block eyebrow="What we heard" title="One wrong order costs you four times">
        <Points
          items={[
            { lead: "Orders arrive by WhatsApp", text: "and are typed into a run sheet by hand, here or in India. Mistakes creep in." },
            { lead: "Nobody checks stock when the order is taken,", text: "so the warehouse fixes orders under pressure, and drivers leave late." },
            { lead: "So the invoice is wrong,", text: "the shop pays late, and you pay a collector to chase it." },
            { lead: "Stock is counted on paper", text: "every three to four months, and MYOB and Beat Sales name products differently. That is how coconut oil ran out for eight months." },
          ]}
        />
        <Note>About 4,000 items, warehouses in Melbourne, Sydney, Adelaide and Brisbane, and wholesale as the heart of the business. If we got anything wrong, tell us below.</Note>
      </Block>

      <Block eyebrow="The work" title="Two epics, each one ending in something you use">
        <Phases
          phases={[
            {
              tag: "Epic 1 · working in 2 to 3 weeks",
              now: true,
              title: "Orders without the errors",
              text: "Shops order in one place: by searching products, typing the order as they would on WhatsApp, or uploading their spreadsheet. Stock is checked the moment they send it; anything short is flagged, and the shop approves or declines a swap. The invoice comes from the confirmed order, so it matches what was delivered. Your team sees every order in one admin screen. Plus the sample store from your own Shopify catalog (open it at the top of this page), to try ideas without touching the live one.",
            },
            {
              tag: "Epic 2 · about 3 weeks after Epic 1",
              title: "Paid on time, delivered on time",
              text: "Unpaid invoices are followed up for you at 7, 14 and 30 days, and stop the moment they are paid. Run sheets are made from the day's confirmed orders, with the best delivery route worked out for each driver (stops in the order that saves time and fuel), so drivers leave on time, and each delivery is tracked to the door with a photo.",
            },
          ]}
        />
        <p>Epic 1 removes the retyping and the wrong invoices. Epic 2 removes the collector, the paper run sheets and the guesswork on routes, so part of its price comes back as costs you stop paying.</p>
      </Block>

      <Block eyebrow="When" title="Tested with a few shops before Pongal">
        <Steps
          steps={[
            { title: "Start", text: "When the US$2,000 deposit and your run sheet and inventory spreadsheets arrive. Until your stock data is cleaned, we build against a sample warehouse made from your run sheet." },
            { title: "Two weeks: the core", text: "Ordering, the stock check and invoices working end to end." },
            { title: "Two to three weeks: Epic 1 working", text: "Handed over into your own Appnomics Builder account. A few shops try it first, around Pongal on 15 January, while everyone else keeps ordering the usual way." },
            { title: "Then Epic 2", text: "Once Epic 1 is accepted. You decide when." },
          ]}
        />
      </Block>

      <Block eyebrow="Price" title="Founding customer price">
        <p>Our price is US$5,000 an epic. As our first wholesale customer, you get 20% off.</p>
        <Ledger
          label="Price for the two epics"
          rows={[
            { line: "Epic 1: orders without the errors, plus the sample store", amount: "US$5,000" },
            { line: "Epic 2: paid on time, delivered on time", amount: "US$5,000" },
            { line: "Founding customer discount, 20%", amount: "−US$2,000" },
            { line: "Two epics (about A$12,000)", amount: "US$8,000", total: true },
          ]}
        />
        <Points
          items={[
            { lead: "A US$2,000 deposit starts Epic 1", text: "(about A$3,000). The other US$2,000 is due when you accept it." },
            { lead: "One epic at a time.", text: "Each epic is US$4,000 (about A$6,000), paid the same way: half to start, half on acceptance. You commit to Epic 2 only after you have used Epic 1." },
            { lead: "Running costs are separate", text: "and small: your Builder plan and hosting, and text messages at cost if you want them. In-app order updates are free. We list them before you start." },
            { lead: "After handover,", text: "your team changes things in plain words in the Builder. If you want our help on top, we agree an hourly rate first." },
          ]}
        />
        <Note>Australian dollar amounts are approximate and follow the exchange rate on the day of each invoice.</Note>
      </Block>

      <Block eyebrow="Later, when you are ready" title="Not in these two epics">
        <Points
          items={[
            { lead: "Demand forecasting.", text: "It needs a few months of clean orders and stock first, so it is the natural third epic." },
            { lead: "Moving the retail store.", text: "Shopify keeps running; the sample store shows what a move would look like." },
            { lead: "A warehouse system", text: "with QR codes and aisle locations." },
            { lead: "Phone calls from a call center.", text: "These need a phone provider, priced on its own." },
          ]}
        />
      </Block>

      <Block eyebrow="Your data" title="Kept in Australia, and yours">
        <Points
          items={[
            { lead: "Stored in Australia.", text: "Your database and files are kept in Sydney." },
            { lead: "Nothing changes in Shopify or MYOB without you.", text: "We read from them; anything we write back, you approve first." },
            { lead: "Your data is yours.", text: "You can export all of it at any time." },
            { lead: "What we build for you is yours.", text: "The shared modules we run for you (orders, invoices, reminders, delivery tracking) stay ours, and keep improving for you." },
          ]}
        />
      </Block>

      <Block eyebrow="What we need from you" title="To start">
        <Points
          items={[
            { text: "The run sheet and your inventory spreadsheets." },
            { text: "A few screenshots of shops ordering on WhatsApp." },
            { text: "Links to Beat Sales and the other tools your team uses." },
            { text: "Whether Shopify makes invoices for retail orders today." },
          ]}
        />
      </Block>

      <Block eyebrow="Your answer" title="Shall we start?" id="answer">
        <PickForm
          page="jasmines"
          max={1}
          submitLabel="Send my answer"
          thanks="We will send the deposit invoice and a start date by email."
          groups={[
            {
              id: "decision",
              title: "Your choice",
              options: [
                { value: "Start Epic 1", hint: "US$4,000 (about A$6,000); Epic 2 decided after you use it" },
                { value: "Start both epics", hint: "US$8,000 (about A$12,000), one after the other" },
                { value: "Questions first", hint: "We will set up a short call" },
              ],
            },
          ]}
          extras={[{ id: "notes", label: "Anything to add or correct", rows: 4, placeholder: "For example: a different start date, or something we got wrong above." }]}
        />
      </Block>
    </ProposalPage>
  );
}
