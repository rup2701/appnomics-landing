import type { Metadata } from "next";
import { docsMetadata } from "@/components/docs/metadata";
import { DocPage, Related } from "@/components/docs/DocPage";
import Shot from "@/components/docs/Shot";

export const metadata: Metadata = docsMetadata("/post-launch/changes", {
  title: "Making changes | Appnomics Docs",
  description: "How a change you ask Scout for reaches your live site: the plan, the preview, the checks after approval and undo.",
});

const TOC = [
  { id: "plan", label: "The plan" },
  { id: "size", label: "Small and design changes" },
  { id: "preview", label: "Reviewing a preview" },
  { id: "chat", label: "Questions and adjustments" },
  { id: "approve", label: "After you approve" },
  { id: "undo", label: "Undo the latest change" },
  { id: "already", label: "Already done?" },
  { id: "related", label: "Related" },
];

export default function ChangesPage() {
  return (
    <DocPage
      badge="Post-launch"
      title="Making changes."
      lead="You see the result first. After you approve it, the change is checked and made permanent in the background, and you can keep working."
      updated="2026-12-04"
      toc={TOC}
    >
      <section id="plan">
        <h2>The plan</h2>
        <p>
          Once your site is live, chat turns into edit mode. Type what you want changed and Scout shows a plan first: a short title and bullet points saying what it will do. Nothing happens until you click <strong>Make this change</strong>.
        </p>
        <p>
          Before it plans, Scout reads your live page, so it knows every section by its heading and which ones sit on your accent color. When you name a section, the plan names the same section. Your own words also go to the change exactly as you typed them, and they win if the plan says something different. Read the plan before you confirm: if it names a different section than the one you meant, click <strong>Cancel</strong> and ask again using the section&apos;s heading.
        </p>
        <p>
          For a design change, Scout also gives its take on the idea for your page, and lists the few things you are most likely to want to tune after the preview, with the value it chose for each.
        </p>
        <Shot id="change" className="mt-7" caption="Scout's plan for a change. Nothing happens until you click Make this change." />
      </section>

      <section id="size">
        <h2>Small and design changes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] bg-[#e8eee9] p-6">
            <h3>Small wording changes</h3>
            <p>A headline, button label, subtitle, or price text.</p>
            <p>After you confirm the plan, the change is made, checked and goes live without a preview. You can undo it afterwards.</p>
            <p className="text-sm"><strong>Typical time:</strong> about 2 minutes, in the background.</p>
          </div>
          <div className="rounded-[20px] bg-[#e8eee9] p-6">
            <h3>Design changes</h3>
            <p>Colors, spacing, layout, adding or removing sections, or changes in several places.</p>
            <p>You get a preview first. Approve and publish, ask for changes, or remove the change.</p>
            <p className="text-sm"><strong>Typical time:</strong> under a minute to the preview, then about 2 minutes to check it and make it permanent, in the background.</p>
          </div>
        </div>
        <p className="mt-6">Scout decides the size of the change. If it is not sure, you get the preview.</p>
      </section>

      <section id="preview">
        <h2>Reviewing a preview</h2>
        <p>
          You see before and after pictures of the section that changed. Nothing is live yet. If Scout cannot be sure which section on your live site matches (for example, the change added a new section above it), you see only the after picture rather than a wrong before.
        </p>
        <p>
          Scout compares every section of your home page before and after, and shows one that really changed. For a change across the whole site, such as every picture or every button, you see one section as a sample, and the card says how many sections the change shows in. If nothing on your home page looks different, for example because the change is on another page, you get no pictures and the card says so, rather than two pictures that look the same.
        </p>
        <Shot id="preview" className="mt-5" caption="A design preview. Approve it, ask for a change, or cancel it." />
        <ul className="mt-5 list-disc space-y-3 pl-5">
          <li><strong>Approve and publish</strong> puts exactly what you saw on your live site.</li>
          <li><strong>Ask for a change</strong> lets you describe a tweak, such as &quot;a bit smaller.&quot; Scout revises the same change and shows a new preview. You can do this up to five times per change.</li>
          <li><strong>Cancel</strong> discards the change, with every adjustment you made to it. Your live site stays as it was.</li>
        </ul>
        <p className="mt-5">
          The preview shows the section that changed in the latest round. If an earlier round touched another section, say what that section should look like in your adjustment (for example, &quot;keep the closing section on the accent color&quot;) so the change you approve is the one you want.
        </p>
      </section>

      <section id="chat">
        <h2>Questions and adjustments</h2>
        <p>You can keep talking to Scout from the chat box at any time. What happens to your message depends on whether a preview is waiting for you.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] bg-[#e8eee9] p-6">
            <h3>Nothing waiting</h3>
            <p>A request starts a new change with its own plan. A question gets a short answer, and nothing on your site changes.</p>
          </div>
          <div className="rounded-[20px] bg-[#e8eee9] p-6">
            <h3>A preview is waiting</h3>
            <p>A question gets an answer, and the preview keeps waiting. Anything else adjusts the change that is waiting, just like <strong>Ask for a change</strong>.</p>
          </div>
        </div>
        <ul className="mt-5 list-disc space-y-3 pl-5">
          <li><strong>A question</strong> ends with a question mark, or starts like one: why, what, how, or &quot;does the…&quot;, &quot;can you…&quot;. &quot;Do not change the footer&quot; is an instruction, not a question.</li>
          <li><strong>A question that is really a change,</strong> such as &quot;can you make it bigger?&quot;, gets a reply pointing you to <strong>Ask for a change</strong>. Nothing starts until you say so.</li>
          <li><strong>A new change waits its turn.</strong> Approve or cancel the waiting preview first, because the next change is built on top of your site as it will be.</li>
          <li>While a change is being made, the chat box is paused until the preview is ready.</li>
        </ul>
        <p className="mt-5">
          Once an adjusted change is live, its card describes what was done in plain words. If no plain description is available, the card shows <strong>Updated as you asked</strong> with your last adjustment, never the first plan, which described the first attempt.
        </p>
      </section>

      <section id="approve">
        <h2>After you approve</h2>
        <p>
          The preview comes first so you are never kept waiting. Once you approve, the change is checked and then made permanent on your live site, in the background. You can keep working, ask Scout for the next change, or close the tab. Scout tells you in the chat when it is done, or if anything needs your attention.
        </p>
        <Shot id="publishing" className="mt-5" caption="Checks passed. The change is being made permanent while the next request waits its turn." />
        <ul className="mt-5 list-disc space-y-3 pl-5">
          <li><strong>If a check finds a problem,</strong> Scout tries to fix it once and checks again. If it still fails, the change is not applied and your live site stays exactly as it was. You are told what happened.</li>
          <li><strong>If something goes wrong on our side,</strong> you are told plainly that it is on us, not on your request, and your live site stays as it was. We are alerted and look into it. You can try the change again.</li>
        </ul>
      </section>

      <section id="undo">
        <h2>Undo the latest change</h2>
        <p>
          A published change shows an <strong>Undo this change</strong> button. It puts the site back as it was before that change. You can undo only the latest change, and it takes about as long as publishing.
        </p>
        <Shot id="live" className="mt-5" caption="A live change, with the link to your site and the Undo button." />
      </section>

      <section id="already">
        <h2>Already done?</h2>
        <p>
          Scout compares your request with changes already live. If you ask for something already there, it says so and makes no change card. If only part is new, it plans only that part.
        </p>
      </section>

      <Related
        items={[
          { label: "Writing good requests", href: "/scout/requests", text: "Examples of requests Scout can act on." },
          { label: "How the builder works", href: "/builder", text: "Beta limits and how to report a problem." },
        ]}
      />
    </DocPage>
  );
}
