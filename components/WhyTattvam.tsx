import { SectionReveal } from "./SectionReveal";
import { WhyTattvamImage } from "./WhyTattvamImage";

const PRINCIPLES = [
  {
    num: "01",
    title: "Transparency",
    body: "Straightforward information at every step, with nothing left unclear.",
  },
  {
    num: "02",
    title: "Personal Guidance",
    body: "Advice shaped around your situation, not a one-size-fits-all script.",
  },
  {
    num: "03",
    title: "End-to-End Support",
    body: "With you from the first conversation through to the final decision.",
  },
];

export function WhyTattvam() {
  return (
    <section className="bg-brand-charcoal py-24 text-brand-on-dark">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <SectionReveal direction="left">
          <WhyTattvamImage />
        </SectionReveal>

        <div>
          <SectionReveal delay={0.1}>
            <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
              <span className="inline-block h-px w-7 bg-brand-gold-light" />
              Why Tattvam
            </p>
            <div className="mb-4 h-px w-[72px] bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent" />
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">
              Guidance Rooted in Essence
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-brand-on-dark-soft">
              &ldquo;Tattvam&rdquo; means essence — the truth beneath the
              surface. We bring that same clarity to real estate, standing
              beside you with honest advice rather than hurried transactions.
            </p>
          </SectionReveal>

          <div className="mt-8 grid gap-6">
            {PRINCIPLES.map((p, i) => (
              <SectionReveal key={p.num} delay={0.4 + i * 0.12}>
                <div className="group flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/40 font-display text-base text-brand-gold-light transition-colors duration-300 group-hover:border-brand-gold group-hover:bg-brand-gold/10">
                    {p.num}
                  </span>
                  <div>
                    <h3 className="text-lg text-white">{p.title}</h3>
                    <p className="mt-1 text-brand-on-dark-soft">{p.body}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
