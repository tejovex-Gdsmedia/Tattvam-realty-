import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getRoute } from "@/data/site";
import { Hero } from "@/components/Hero";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { WhyTattvam } from "@/components/WhyTattvam";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTABand } from "@/components/CTABand";
import { SectionReveal } from "@/components/SectionReveal";

const route = getRoute("/")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              What We Do
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              Four Ways We Guide You
            </h2>
            <p className="mt-3 text-lg text-brand-ink-soft">
              Every service is built around clarity and trust — so you always know where you stand.
            </p>
          </SectionReveal>
          <SectionReveal>
            <ServicesShowcase />
          </SectionReveal>
        </div>
      </section>

      <WhyTattvam />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              How It Works
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              A Simple, Confident Process
            </h2>
          </SectionReveal>
          <ProcessSteps />
        </div>
      </section>

      <section className="bg-brand-ivory-dim py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              Common Questions
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              Frequently Asked Questions
            </h2>
          </SectionReveal>
          <FaqAccordion />
        </div>
      </section>

      <CTABand
        title="Ready to Begin?"
        body="Speak with Tattvam Urban Realty about your property, investment or financing needs."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
