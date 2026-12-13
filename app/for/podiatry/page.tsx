import { Block, Compose, Ledger, Note, Phases, Points, ProposalPage, Steps, proposalMetadata } from "@/components/proposal/parts";
import PickForm from "@/components/proposal/PickForm";

export const metadata = proposalMetadata(
  "podiatry",
  "Practice management modules",
  "How the Appnomics Builder would build a multi-doctor podiatry practice the few practice management modules it relies on most, what it costs today, and what we would build first.",
);

/** A proposal for a multi-doctor podiatry practice in Australia (first call 11 Dec 2026). Unlisted: see components/proposal/parts.tsx. */
export default function Podiatry() {
  return (
    <ProposalPage
      eyebrow="For a multi-doctor podiatry practice"
      title="Practice management modules, built from proven workflows"
      lede="We do not rebuild Cliniko or Xero. We build the few modules your practice relies on most, connect them to what you keep, and fit them to how you work. Here is how the Appnomics Builder does it, why it can cost far less than what you pay today, and what we would build first."
    >
      <Block eyebrow="The idea, in accounting terms" title="A subscription pays for the whole company">
        <p>When you pay for practice software or for Xero, you are not only paying for the screens you use. You are helping fund the whole business behind them: engineers building features for thousands of other clinics, sales and marketing, support for every kind of practice, and profit.</p>
        <Ledger
          label="Illustration of what a subscription pays for"
          rows={[
            { line: "Features built for thousands of other practices", amount: "large share", bar: 34 },
            { line: "Sales, marketing and support for everyone", amount: "large share", bar: 28 },
            { line: "Company overhead and profit", amount: "share", bar: 20 },
            { line: "The parts your practice actually uses", amount: "your part", bar: 18, total: true },
          ]}
        />
        <Note>An illustration, not their books. The point is the shape: most of the price is the company, not your part of it.</Note>
        <p>We work the other way round. We take the few parts your practice really relies on, and fit them to how your practice runs. That is called <strong className="font-medium">composition</strong>: putting together parts that are already built and running, instead of renting everything or writing software from scratch.</p>
      </Block>

      <Block eyebrow="How the Builder works" title="Three steps">
        <Steps
          steps={[
            { title: "We talk", text: "You tell us how a day at your practice runs: who books, who sees whom, how you get paid. The Builder writes it down as a short brief you can read and correct." },
            { title: "It puts the parts together", text: "The Builder takes parts we have already built and run for other products (video visits, booking, messages, payments, a link to Xero) and fits them with your name, colors, podiatrists and rules." },
            { title: "You check it and change it", text: "You try it before anyone else does, ask for changes in plain words, and it goes live. Later changes work the same way." },
          ]}
        />
        <Compose
          parts={[
            { name: "Video visits", note: "Waiting room, the doctor lets the patient in" },
            { name: "Booking and reminders" },
            { name: "Reminders and messages", note: "By email and app notifications; SMS as a backup" },
            { name: "Payments" },
            { name: "Xero link" },
          ]}
          appLabel="Your practice's website and app"
          appTitle="Your name and colors"
          appLines={["See a podiatrist tonight", "Book with your own podiatrists", "Reminders and messages", "Payments that land in Xero"]}
        />
        <p>Because the parts already exist, you pay for fitting them to you and for running them, not for another company&apos;s research and sales team. That is where the savings come from.</p>
      </Block>

      <Block eyebrow="See it working" title="The patient app is already running">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#edf3ef] px-5 py-5">
          <p className="min-w-0 flex-[1_1_320px]">The demo we walked through: a patient says what is wrong, picks a doctor and a time, pays, waits to be let in, and sees the doctor on video. On the right of the page, choose <strong className="font-medium">Clinic</strong> to see it as a practice with several doctors. Names, doctors and prices are samples. We will launch it for your practice as a website and an app: patients open your website on a computer or phone with nothing to install, or use your app if they prefer.</p>
          <a href="https://instadr-mobile.appnomics.live" target="_blank" rel="noreferrer" className="whitespace-nowrap rounded-full bg-[#171717] px-5 py-3 text-[15px] font-medium text-white no-underline hover:opacity-85">Open the demo ↗</a>
        </div>
      </Block>

      <Block eyebrow="Where the money goes today" title="Your numbers">
        <Ledger
          rows={[
            { line: "Practice software and tools", amount: "A$9,000 / year" },
            { line: "Each SMS or call to a patient", amount: "about A$0.10" },
            { line: "Example: 500 messages a month at A$0.10", amount: "A$600 / year" },
            { line: "Most of those as email and app notifications", amount: "close to A$0", total: true },
          ]}
        />
        <Note>The first two lines are what you told us. The 500 a month is only an example; tell us your real count below and we will redo the sum. SMS stays for patients who do not get email or notifications, so the saving is most, not all, of that line.</Note>
        <p>Xero stays. We connect to it, so payments and invoices from your app arrive there without typing. We rebuild a part of Xero only when it does not fit how your practice works.</p>
      </Block>

      <Block eyebrow="Your part" title="Pick what matters" id="picks">
        <p>Choose every task in your practice software and in Xero that takes a lot of time or causes mistakes. Pick as many as matter. We will start with the ones that save you the most, and build them as workflows you can adjust to your practice.</p>
        <PickForm
          page="podiatry"
          max={Infinity}
          groups={[
            {
              id: "pms",
              title: "Practice software (Cliniko)",
              options: [
                { value: "After-hours video visits", hint: "Patients reach the podiatrist on call" },
                { value: "Booking and reminders", hint: "Fewer no-shows, fewer phone calls" },
                { value: "Forms before the visit", hint: "History, medications, photos of the foot" },
                { value: "Treatment notes and care plans" },
                { value: "Recalls", hint: "For example, yearly diabetic foot checks" },
                { value: "Referral letters to and from GPs" },
                { value: "Invoicing at checkout" },
              ],
            },
            {
              id: "xero",
              title: "Xero",
              options: [
                { value: "Paying the podiatrists their share", hint: "Worked out from what each one billed" },
                { value: "Matching Medicare and health fund payments to invoices" },
                { value: "Chasing unpaid invoices" },
                { value: "Matching bank deposits" },
                { value: "Month-end reports by doctor or location" },
                { value: "GST and BAS preparation" },
              ],
            },
          ]}
          extras={[
            { id: "notes", label: "For the ones that matter most: who does it today, how many hours a week, and what goes wrong", rows: 5, placeholder: "Example: Paying the podiatrists: our office manager, about 4 hours every fortnight, mistakes when a patient pays late." },
            { id: "sms", label: "Roughly how many SMS and calls you send in a month", placeholder: "For example, 800" },
          ]}
        />
      </Block>

      <Block eyebrow="The plan" title="Three phases, each one paying for itself">
        <Phases
          phases={[
            { tag: "Phase 1 · first", now: true, title: "Your website and app, with after-hours visits", text: "Your name, colors and podiatrists. A patient who needs help late at night or while away opens your website or app, sees whoever is on call by video, and pays in the same place. Reminders move to email and app notifications. To start, we need your logo, colors and the podiatrists who will take visits." },
            { tag: "Phase 2", title: "The tasks you pick", text: "The tasks you choose above, starting with the ones that save the most, built as workflows you can adjust and connected to Xero." },
            { tag: "Phase 3", title: "Moving off your current software, then claims", text: "Your patient records move from Cliniko. Then claims to Medicare and health funds, sent through the approved channels, with item codes suggested and confirmed by a person before anything is sent." },
          ]}
        />
        <p>You do not switch everything on day one. Each phase runs next to what you have today, and you only move a task over once ours works better.</p>
      </Block>

      <Block eyebrow="Your patients' data" title="Kept in Australia, handled by code">
        <Points
          items={[
            { lead: "Stored in Australia.", text: "Your database and files are kept in Sydney." },
            { lead: "No AI reads patient records.", text: "Records move from your current software by code we write and test, not by an AI model." },
            { lead: "A person confirms every claim code.", text: "The system can suggest; it never sends on its own." },
            { lead: "Your data is yours.", text: "You can export all of it at any time." },
            { lead: "Written down first.", text: "Before any record moves, you get a one-page plan of what moves, where it is kept and who can see it, to approve." },
          ]}
        />
      </Block>

      <Block eyebrow="Who owns what" title="Your app is yours, even if you sell it">
        <p>A practice app that works well is something other practices may want too. Here is how ownership works, whether you only run your own practice on it or offer it to others.</p>
        <Points
          items={[
            { lead: "What we build for you is yours.", text: "Everything made for your practice: the screens, the workflows, your brand and the code. Handed over once paid, and you can download it any time." },
            { lead: "The services we run stay ours.", text: "Video visits, secure records and the importer run on our platform; video runs on MediaDance, which any app can use. Your app connects to them, you keep using them on any plan, and you can swap any one for another provider." },
          ]}
        />
        <Phases
          phases={[
            { tag: "Option 1 · you run it", title: "Offer it to other practices, with no share to us", text: "You pay for each piece of work, own the code, and pay only for the services your app uses as it grows. If it reaches hundreds of practices, the upside is yours. You would need your own team to run and maintain it." },
            { tag: "Option 2 · we run it", title: "We run it for you, for a share", text: "We host it, maintain it and keep improving it, so everything runs through us and you do not hire an engineering team of four or five. In place of their salaries, we take a share of the revenue, agreed with you up front." },
          ]}
        />
        <Note>We only take a share when we run the app for you. If you run it, what it earns is yours.</Note>
      </Block>

      <Block eyebrow="Next step" title="What we need from you">
        <Points
          items={[
            { text: "The tasks that matter to you, sent with the form above." },
            { text: "Your logo, your colors, and the names of the podiatrists who would take after-hours visits." },
          ]}
        />
        <p>With those, you will see your own practice in the demo, with your name on it, before we talk again.</p>
      </Block>
    </ProposalPage>
  );
}
