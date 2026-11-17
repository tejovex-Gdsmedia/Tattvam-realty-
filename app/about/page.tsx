import type { Metadata } from "next";
import Image from "next/image";
import { Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getRoute } from "@/data/site";
import { AboutHero } from "@/components/AboutHero";
import { SectionReveal } from "@/components/SectionReveal";
import { CTABand } from "@/components/CTABand";

const route = getRoute("/about")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

const PRINCIPLES = [
  {
    title: "Transparency",
    body: "Clear, straightforward information at every step — so you always know exactly where things stand.",
    icon: Eye,
  },
  {
    title: "Personal Guidance",
    body: "Advice shaped around your specific situation and goals, not a generic script.",
    icon: HeartHandshake,
  },
  {
    title: "End-to-End Support",
    body: "With you from the first enquiry through to the final decision — and beyond.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero
        eyebrow="About Tattvam Urban Realty"
        title="The Meaning Behind Tattvam"
        description={'"Tattvam" means essence — the truth beneath the surface. We bring that same clarity, honesty and care to every real estate conversation.'}
        breadcrumbLabel="About"
        breadcrumbHref="/about"
      />

      <section className="overflow-hidden py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 md:grid-cols-2 md:items-center md:gap-14">
          <div>
            <SectionReveal>
              <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
                <span className="inline-block h-px w-7 bg-brand-gold-dark" />
                Our Story
              </p>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
                Essence, Not Just a Name
              </h2>
            </SectionReveal>
            <div className="mt-4 max-w-prose space-y-4 text-brand-ink-soft">
              <SectionReveal delay={0.16}>
                <p>
                  Tattvam Urban Realty was founded on a simple idea: real estate decisions deserve the
                  same clarity as the word &ldquo;Tattvam&rdquo; itself — essence, truth, substance.
                  Buying a home, exploring an investment, or arranging a loan can feel complicated. Our
                  role is to make it feel clear.
                </p>
              </SectionReveal>
              <SectionReveal delay={0.24}>
                <p>
                  Rather than rushing a transaction, we take the time to understand what you actually
                  need — then guide you toward it with honest, practical advice, from the very first
                  conversation to the decision you ultimately make.
                </p>
              </SectionReveal>
            </div>
          </div>
          <SectionReveal
            delay={0.15}
            direction="right"
            className="group relative h-72 overflow-hidden rounded-md md:h-96"
          >
            <Image
              src="/media/about.jpg"
              alt="Two advisors reviewing documents and financial charts together"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-brand-ivory-dim py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              What Guides Us
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              Our Principles
            </h2>
          </SectionReveal>
          <div className="grid gap-7 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <SectionReveal key={p.title} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-md border border-brand-charcoal/10 bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-brand-gold/45 hover:shadow-[0_10px_30px_rgba(26,26,26,0.1)]">
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/10 transition-transform duration-500 group-hover:-rotate-[4deg] group-hover:scale-110">
                    <p.icon className="h-[26px] w-[26px] text-brand-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl text-brand-ink">{p.title}</h3>
                  <p className="mt-2 text-brand-ink-soft">{p.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-2 sm:px-10 md:grid-cols-2 md:gap-14">
          <SectionReveal direction="left">
            <div className="gradient-border-spin rounded-md p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">Our Vision</p>
              <div className="mb-3 h-px w-[72px] bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent" />
              <h2 className="font-display text-2xl text-brand-ink">A Trusted Name in Real Estate Guidance</h2>
              <p className="mt-3 text-brand-ink-soft">
                To be a trusted, transparent guide for anyone navigating property, investment and
                financing decisions — known for clarity rather than pressure.
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1} direction="right">
            <div className="gradient-border-spin rounded-md p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">Our Mission</p>
              <div className="mb-3 h-px w-[72px] bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent" />
              <h2 className="font-display text-2xl text-brand-ink">Guiding You With Honesty and Care</h2>
              <p className="mt-3 text-brand-ink-soft">
                To support every client with honest advice, personal attention, and complete
                guidance — from the first question to the final step.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTABand
        title="Let's Start a Conversation"
        body="Tell us what you're looking for, and we'll guide you from there."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        animated
      />
    </>
  );
}
