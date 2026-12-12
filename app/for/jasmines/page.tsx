import { Block, Compose, Note, Phases, Points, ProposalPage, Steps, proposalMetadata } from "@/components/proposal/parts";
import PickForm from "@/components/proposal/PickForm";

export const metadata = proposalMetadata(
  "jasmines",
  "Wholesale modules for Fresh Jasmines",
  "What we know so far about Fresh Jasmines, how the Appnomics Builder would build the wholesale modules they asked for, and what we would build first.",
);

/** For Fresh Jasmines (jasmines.com.au), sent before the first call (12 Dec 2026). Unlisted: see components/proposal/parts.tsx. */
export default function Jasmines() {
  return (
    <ProposalPage
      eyebrow="For Fresh Jasmines"
      title="Wholesale modules, built around how you already work"
      lede="We do not replace your Shopify store or your accounting. We build the few wholesale modules your team relies on most, connect them to what you keep, and fit them to how you work. Here is what we know so far, how we would do it, and what we would build first."
    >
      <Block eyebrow="What we know so far" title="From your website and your request">
        <Points
          items={[
            { lead: "Since 2007,", text: "you import fresh jasmine and rose garlands and loose flowers from India, plus pooja goods, with locations in Victoria, New South Wales and South Australia." },
            { lead: "Two businesses in one.", text: "Retail through your Shopify store, with pickup at partner shops and orders placed well ahead of an event. And wholesale, supplying Indian grocery shops across the major cities." },
            { lead: "Fresh stock on a clock.", text: "Air shipments several times a month and sea containers, so flowers have to reach shops before they spoil." },
          ]}
        />
        <p>Someone on your team tried our Builder and listed what you need a platform to do:</p>
        <ol className="grid gap-2 sm:grid-cols-2">
          {["Take orders", "Create invoices", "Check inventory", "Forecast demand", "Follow up customers for unpaid invoices", "Track deliveries"].map((x, i) => (
            <li key={x} className="flex items-center gap-3 rounded-xl border border-[#e2e2e2] bg-white px-4 py-3 text-[15px]">
              <span className="font-mono text-[13px] text-[#006987]">{i + 1}</span>{x}
            </li>
          ))}
        </ol>
        <Note>All six are about the wholesale side. If we got any of this wrong, tell us on the call.</Note>
      </Block>

      <Block eyebrow="We already looked" title="Your store, read in three seconds">
        <p>To check that we can work with your real data, we read your public Shopify catalog: 723 products, 1,102 variants and 46 collections, in about three seconds. Nothing was changed. A few small things came up worth tidying:</p>
        <Points
          items={[
            { text: "6 products share a name with another product." },
            { text: "The “Other Pooja Products” collection appears twice." },
            { text: "7 collections are empty, including “Garlands”." },
            { text: "A pickup option is listed as a product, so it shows up among the things to buy." },
          ]}
        />
        <Note>Small on their own, but they are the kind of thing that confuses a customer or a stock count. Fixing them is quick.</Note>
      </Block>

      <Block eyebrow="How the Builder works" title="Three steps">
        <Steps
          steps={[
            { title: "We talk", text: "You tell us how a wholesale day runs: how a shop places an order, who packs it, who delivers, how invoices go out and who chases them. The Builder writes it down as a short brief you can read and correct." },
            { title: "It puts the parts together", text: "The Builder takes parts we have already built and run for other products (orders and invoices, reminders, delivery tracking, a link to Shopify and to your accounting) and fits them with your name, your products and your rules." },
            { title: "You check it and change it", text: "Your team tries it first, asks for changes in plain words, and it goes live. Later changes work the same way." },
          ]}
        />
        <Compose
          parts={[
            { name: "Orders and invoices" },
            { name: "Stock levels", note: "From your shipments and what has sold" },
            { name: "Reminders", note: "For unpaid invoices, by email and text" },
            { name: "Delivery tracking", note: "Live location, arrival time, a photo at the door" },
            { name: "Shopify and accounting links" },
          ]}
          appLabel="Your wholesale app"
          appTitle="Fresh Jasmines"
          appLines={["Shops order in one place", "Invoices go out the same day", "Unpaid invoices followed up for you", "Every delivery tracked to the door"]}
        />
        <p>Because the parts already exist, you pay for fitting them to you and for running them, not for a software company&apos;s research and sales team.</p>
      </Block>

      <Block eyebrow="Your part" title="Pick two" id="picks">
        <p>Of your six, choose the two that would save your team the most time or money this month. If you like, also pick what matters for the retail store. We will start there.</p>
        <PickForm
          page="jasmines"
          groups={[
            {
              id: "wholesale",
              title: "Wholesale",
              options: [
                { value: "Take orders", hint: "Shops order in one place, not by phone or message" },
                { value: "Create invoices", hint: "From the order, the same day" },
                { value: "Check inventory", hint: "What is in stock, and what is about to spoil" },
                { value: "Forecast demand", hint: "What to order before festivals and weddings" },
                { value: "Follow up unpaid invoices", hint: "Reminders that go out on their own" },
                { value: "Track deliveries", hint: "Where each driver is, and proof of delivery" },
              ],
            },
            {
              id: "retail",
              title: "Retail store (optional)",
              options: [
                { value: "Keep Shopify as it is", hint: "Connect to it, change nothing" },
                { value: "Tidy the catalog", hint: "Duplicates, empty collections" },
                { value: "Pickup at partner shops", hint: "Choose the shop at checkout" },
                { value: "Delivery date for an event", hint: "Pick the day when ordering" },
              ],
            },
          ]}
          extras={[
            { id: "notes", label: "For each one: who does it today, how, and what goes wrong", rows: 5, placeholder: "Example: Unpaid invoices: our office calls shops every Monday, about 3 hours, and some get missed." },
            { id: "tools", label: "What you use today for invoices and accounting", placeholder: "For example, Xero, MYOB, spreadsheets" },
          ]}
        />
      </Block>

      <Block eyebrow="The plan" title="Three phases, each one paying for itself">
        <Phases
          phases={[
            { tag: "Phase 1 · first", now: true, title: "Wholesale orders and invoices", text: "Shops order in one place, invoices go out from the order, and unpaid ones are followed up for you. Connected to your accounting, so nothing is typed twice." },
            { tag: "Phase 2", title: "Your next picks", text: "Stock levels and delivery tracking, in the order you choose. Forecasting comes once a few months of real orders are in, because it needs them." },
            { tag: "Phase 3", title: "The store, if you want it", text: "A private preview of your store built from your own catalog. Shopify keeps running until ours does better, and only then do you move." },
          ]}
        />
        <p>You do not switch everything on day one. Each phase runs next to what you have today, and you only move a task over once ours works better.</p>
      </Block>

      <Block eyebrow="Your data" title="Kept in Australia, and yours">
        <Points
          items={[
            { lead: "Stored in Australia.", text: "Your database and files are kept in Sydney." },
            { lead: "Nothing changes in Shopify without you.", text: "We read from it; anything we write back, you approve first." },
            { lead: "Your data is yours.", text: "You can export all of it at any time." },
          ]}
        />
      </Block>

      <Block eyebrow="Next step" title="On our call">
        <p>We will walk through a wholesale day with you and agree on the first module. If you have a minute before the call, pick your two above. Otherwise we will do it together.</p>
      </Block>
    </ProposalPage>
  );
}
