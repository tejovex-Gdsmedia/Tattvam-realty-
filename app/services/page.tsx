import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getRoute } from "@/data/site";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { serviceSchema, faqSchema } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";

const route = getRoute("/services")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          ...services.map((s) =>
            serviceSchema({ name: s.name, description: s.summary, url: `/services#${s.slug}` })
          ),
          faqSchema(faqs),
        ]}
      />

      <PageHero
        eyebrow="Our Services"
        title="Guidance for Every Step"
        description="Four areas of support, each built on the same principle — clear, honest guidance you can rely on."
        breadcrumbLabel="Services"
        breadcrumbHref="/services"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal>
            <ServicesShowcase />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-brand-ivory-dim py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              Common Questions
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              Frequently Asked Questions
            </h2>
          </SectionReveal>
          <FaqAccordion />
        </div>
      </section>

      <CTABand
        title="Not Sure Where to Start?"
        body="Tell us what you need, and we'll point you to the right service."
      />
    </>
  );
}
