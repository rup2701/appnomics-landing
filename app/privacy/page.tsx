import type { Metadata } from "next";
import { ProposalPage } from "@/components/proposal/parts";
import { DraftNote, Items, Section } from "@/components/legal/parts";
import { SITE_ORIGIN } from "@/components/docs/urls";

/**
 * Privacy Policy, PRELIMINARY DRAFT (16 Dec 2026) for review by a lawyer. Linked from the footer as a draft; search engines are
 * told not to index it until the lawyer approves it. Words in [brackets] are for RP or the lawyer to fill in or confirm.
 * What it says we collect follows the Builder's code (src/auth.ts, src/db/schema.ts, the contact, reserve and responses
 * routes). When the Builder collects something new or uses a new provider, change this page too.
 */
export const metadata: Metadata = {
  title: "Privacy Policy (draft) | Appnomics",
  description: "Preliminary draft of the Appnomics Privacy Policy, for legal review.",
  alternates: { canonical: `${SITE_ORIGIN}/privacy` },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Privacy() {
  return (
    <ProposalPage
      eyebrow="Privacy Policy · preliminary draft"
      title="Privacy Policy"
      lede="What we collect, why we need it, who helps us handle it, and what you can ask us to do with it. The short version: we use your information to build and run what you asked for, and we never sell it or train AI models with it."
    >
      <DraftNote />

      <Section n="1" title="Who we are and what this covers">
        <p>Appnomics is operated by [legal entity name], [registered address] (&ldquo;Appnomics&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy covers appnomics.dev, the Appnomics Builder, and the forms on sites we host for our customers.</p>
      </Section>

      <Section n="2" title="What we collect">
        <Items
          items={[
            ["Your account.", "Your name and email address, from Google when you sign in. We never see your Google password. We also keep which team and projects you belong to."],
            ["What you give Scout.", "Your chat messages, the pictures and files you attach, and the details of your business that go into your site or app."],
            ["Your existing website.", "If you give us its address, we read its public pages to bring over your words and pictures."],
            ["Our record of the work.", "Builds, changes, errors, and how much AI each step used, so we can run the service and fix problems."],
            ["Messages to us.", "What you send by email or through a form on our site, with your name and email address."],
            ["Technical details.", "Our hosting providers log ordinary request details, such as IP address and browser, to run and protect the service."],
          ]}
        />
      </Section>

      <Section n="3" title="If you visit a site we host">
        <p>When you send a contact form, a table request or a waitlist sign-up on a site made with Appnomics, what you type is stored for the business that owns the site. Contact messages and table requests are also emailed to that business. It decides how to use your details, so please ask it first about them.</p>
        <p>To limit spam, contact and table request forms also keep a scrambled code made from your IP address, not the address itself.</p>
      </Section>

      <Section n="4" title="What we use it for">
        <Items
          items={[
            ["", "To build, change, host and support your site or app."],
            ["", "To sign you in and keep accounts safe."],
            ["", "To email you about your builds, changes and requests."],
            ["", "To find and fix problems and improve the Builder."],
            ["", "To meet our legal duties."],
          ]}
        />
        <p>We will never sell your information, and we do not use it for advertising.</p>
      </Section>

      <Section n="5" title="AI">
        <p>Scout and our build tools use AI models from Anthropic. Your messages, files, website content and code are sent to Anthropic when they are needed to answer you or build your site.</p>
        <p><strong className="font-medium text-foreground">We will never use your information or content to train AI models.</strong> [What our agreement with Anthropic says about training is to be confirmed and added here.]</p>
      </Section>

      <Section n="6" title="Who helps us handle it">
        <p>We share information only with the companies that help us run the service, and only as needed for their part:</p>
        <Items
          items={[
            ["Google:", "signing you in."],
            ["Anthropic:", "the AI behind Scout and builds."],
            ["Vercel:", "hosting our site, the Builder and customer sites."],
            ["Neon:", "databases."],
            ["Fly.io:", "the servers that build and change sites."],
            ["Resend:", "sending email."],
          ]}
        />
        <p>We may also share information when the law requires it, or with a new owner if Appnomics is sold or merged. Custom work can use other companies, such as a payment or video provider. [Where those are listed for the customer is to be confirmed.]</p>
      </Section>

      <Section n="7" title="Cookies">
        <p>The Builder uses cookies only to sign you in and remember which team you are working in. The owner area of a site uses one to keep its owner signed in. Our sample stores keep your cart in your own browser. We do not use advertising or analytics cookies.</p>
      </Section>

      <Section n="8" title="Where it is kept, and for how long">
        <p>Your information is stored and processed in [the United States]. [Storage locations, and the safeguards for customers in other countries such as Australia, to be confirmed.]</p>
        <p>We keep your account and projects while you use Appnomics. Archiving a project does not delete it. After your account ends you have [30] days to export your data, after which we may delete it. We may keep records of past builds [for how long, and with what removed, to be confirmed], and anything the law requires us to keep.</p>
      </Section>

      <Section n="9" title="Your choices">
        <p>You can ask us for a copy of your information, or to correct or delete it, by emailing [contact email]. We reply within [30] days. Depending on where you live, such as California, Australia, the United Kingdom or the European Union, you may have further rights, including complaining to your privacy regulator. [Wording for each place to be confirmed by counsel.]</p>
      </Section>

      <Section n="10" title="Health and other sensitive data">
        <p>Please do not put health records, card numbers or other sensitive data into Scout or a standard site form. If your app needs to handle that kind of data, we agree on how in writing first, as our terms explain.</p>
      </Section>

      <Section n="11" title="Children">
        <p>Appnomics accounts are for people aged 18 and over. We do not knowingly collect information from children under [13]. If you think we have, tell us and we will delete it.</p>
      </Section>

      <Section n="12" title="Changes and contact">
        <p>We may update this policy. If a change matters, we tell you at least [30] days before it takes effect, by email or in the Builder. Questions: [contact email].</p>
        <p className="text-sm text-subtle">Draft of 16 December 2026.</p>
      </Section>
    </ProposalPage>
  );
}
