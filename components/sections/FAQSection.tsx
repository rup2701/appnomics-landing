import { useState } from "react";

// ── FAQ data ──────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    question: "Which plan is right for me?",
    answer: "Launch is for one website that we build with you and keep live. Builder is for an online store, or a product you are still building. Pro Builder is for up to three projects. For a mobile app or something custom, we build it for you at a fixed price per epic.",
  },
  {
    question: "What happens if I use all 10 changes on Launch?",
    answer: "Your site stays live. You can wait for next month's changes, or move to Builder.",
  },
  {
    question: "What do I get for each epic?",
    answer: "One week of focused build — working feature, tested, deployed, and documented.",
  },
  {
    question: "How many epics does my app need?",
    answer: "Most apps are 5–6 epics — we'll scope it together during discovery.",
  },
  {
    question: "Do I own the code?",
    answer: "Yes — 100%. Full handover, no lock-in.",
  },
  {
    question: "What if I want you to run the app?",
    answer: "We can. With our \"Build + Run\" option, we handle hosting, support, and growth. Ask us about it when we scope your project.",
  },
  {
    question: "How is this different from Lovable / Base44?",
    answer:
      "Lovable and Base44 are AI-powered tools — you buy credits, you prompt, you hope it works.\n\nAppnomics is a fixed-price, human-in-the-loop delivery system. We use AI to accelerate the build — not to replace the craftsmanship. You get a working product, clean code, full handover, and zero lock-in. No tokens. No surprises. No pauses.\n\nWe bring 10 years of 0-to-1 product experience to every epic — so you're not just getting code, you're getting a product that actually works.",
  },
];

// ── FAQ Section ────────────────────────────────────────────────────────────
export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id='faq' className="py-32">
      <div className="max-w-reading mx-auto px-2">
        <div className="text-center">
          <h2 className="text-title sm:text-display font-medium tracking-tight text-foreground mb-2 leading-heading font-sans">
            FAQ
            <br />
            {/* <span className="text-subtle">We&apos;ve got answers.</span> */}
          </h2> 
          <p className="text-lg text-muted mb-14 font-sans">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const isLast = item.question === "How is this different from Lovable / Base44?";

            return (
              <div
                key={index}
                className="rounded-xl overflow-hidden transition-all duration-200"
                style={{
                  background: isOpen ? "var(--color-brand-tint)" : "var(--color-white)",
                }}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer transition-colors duration-200 hover:bg-line-soft"
                >
                  <span className="text-body font-sans text-foreground font-medium">
                    {item.question}
                  </span>
                  <span
                    className="text-muted text-lg transition-transform duration-200 flex-shrink-0 ml-4"
                    style={{
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      color: isOpen ? "var(--color-neon)" : "var(--color-ink)",
                    }}
                  >
                    +
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: isOpen ? 800 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="px-6 pb-5 pt-0">
                    <div className="border-t border-line pt-4">
                      {isLast ? (
                        <div className="text-md text-ink font-sans leading-airy whitespace-pre-line">
                          {item.answer}
                        </div>
                      ) : (
                        <p className="text-md text-ink font-sans leading-copy">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center rounded-card p-6 bg-brand-tint">
          <p className="text-xs text-ink font-sans leading-copy">
            Still have questions?{" "}
            <a
              href="mailto:info@appnomics.dev"
              className="text-brand hover:text-brand-deep no-underline border-b border-brand/40 hover:border-brand transition-colors"
            >
              Reach out to us
            </a>
            {" "}— we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}