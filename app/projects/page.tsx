import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getRoute } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";

const route = getRoute("/projects")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Our Project Listings"
        description="We're preparing a curated selection of projects to share here."
        breadcrumbLabel="Projects"
        breadcrumbHref="/projects"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto max-w-xl rounded-md border border-brand-gold/45 bg-white p-14 text-center">
            <span className="mx-auto mb-5 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-brand-gold/45">
              <Clock className="h-10 w-10 text-brand-gold-dark" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl text-brand-ink">Coming Soon</h2>
            <p className="mx-auto mt-3 max-w-sm text-brand-ink-soft">
              Our project listings are being prepared and will be shared here soon. In the
              meantime, enquire directly and our team will guide you to suitable options.
            </p>
            <Link
              href="/contact"
              className="btn-shine relative mt-6 inline-block overflow-hidden rounded-sm bg-gold-gradient px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-[0_10px_26px_rgba(154,116,32,0.25)] transition-transform hover:-translate-y-0.5"
            >
              Enquire Now
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
