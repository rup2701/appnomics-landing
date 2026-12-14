import Image from "next/image";

const PERSONAS = [
  {
    iconSrc: "/token.svg",
    title: "Token Bleeders",
    desc: "Burned credits on AI wrappers. No product. No progress.",
  },
  {
    iconSrc: "/context.svg",
    title: "No-Code Survivors",
    desc: "Prototype works — but it's brittle. It won't survive real users.",
  },
  {
    iconSrc: "/memory.svg",
    title: "Co-Founder Refugees",
    desc: "Ghosted by devs who wanted equity. You keep 100% of your company.",
  },
];

export default function WhoThisIsFor() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-content mx-auto px-1 md:px-0">
        <div className="mb-12 flex flex-col items-start gap-4">
          <h2 className="text-title sm:text-display font-medium tracking-tight text-foreground leading-display font-sans">
            Who is this for.
          </h2>
          <p className="text-base md:text-lg text-muted font-sans leading-copy max-w-intro">
            For founders and builders stuck in the muck of AI wrappers and brittle prototypes. Real engineering velocity—without the co-founder drama.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PERSONAS.map((item, i) => (
            <div
              key={item.title}
              className="group flex flex-col items-start gap-5 rounded-card bg-line-soft p-6 transition-all duration-200 hover:bg-line-soft"
            >
              <div className="flex w-full items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-tag border border-line-strong bg-line text-lg transition-colors group-hover:border-neon/53">
                  <Image
                    src={item.iconSrc}
                    alt=""
                    className="h-6 w-6"
                    height={32}
                    width={32}
                  />
                </span>
                <span className="font-mono text-label tracking-eyebrow text-subtle">
                  0{i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-sans text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 font-sans leading-copy text-muted">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}