import Image from "next/image";
import { Logo } from "./Logo";
import { SectionReveal } from "./SectionReveal";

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
        <SectionReveal className="group relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-md bg-brand-charcoal-soft p-10">
          <Image
            src="/media/why-tattvam.jpg"
            alt="A luxury home exterior with a landscaped garden"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-brand-charcoal/55" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(201,162,75,0.05)_0_2px,transparent_2px_36px)]"
          />
          <Logo className="relative z-10 w-[min(220px,60%)]" />
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
            <span className="inline-block h-px w-7 bg-brand-gold-light" />
            Why Tattvam
          </p>
          <div className="mb-4 h-px w-[72px] bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent" />
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">
            Guidance Rooted in Essence
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-brand-on-dark-soft">
            &ldquo;Tattvam&rdquo; means essence — the truth beneath the
            surface. We bring that same clarity to real estate, standing
            beside you with honest advice rather than hurried transactions.
          </p>

          <div className="mt-8 grid gap-6">
            {PRINCIPLES.map((p) => (
              <div key={p.num} className="flex items-start gap-4">
                <span className="min-w-[2.2rem] font-display text-2xl text-brand-gold-dark">{p.num}</span>
                <div>
                  <h3 className="text-lg text-white">{p.title}</h3>
                  <p className="mt-1 text-brand-on-dark-soft">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
