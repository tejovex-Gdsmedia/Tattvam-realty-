"use client";

import Link from "next/link";
import { services } from "@/data/services";
import { SectionReveal } from "@/components/SectionReveal";

/** Icon-card grid for the 7 Tattvam services.
 *  Keeps the existing slug `id` anchors so /services#slug hash links
 *  from the footer still have somewhere to land. */
export function ServicesGrid() {
  return (
    <div className="relative">
      {/* Zero-height anchors — footer links point to /services#slug */}
      {services.map((service) => (
        <span key={service.slug} id={service.slug} className="block h-0 scroll-mt-24" aria-hidden="true" />
      ))}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <SectionReveal key={service.slug} delay={i * 0.07}>
              <div className="group relative flex flex-col overflow-hidden rounded-md border border-brand-charcoal/10 bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-brand-gold/45 hover:shadow-[0_10px_30px_rgba(26,26,26,0.1)]">
                {/* Gold top-bar sweep on hover */}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100" />

                {/* Service number — small muted label */}
                <span className="mb-4 text-xs font-semibold tracking-[0.14em] text-brand-gold-text/60">
                  {service.number}
                </span>

                {/* Icon circle */}
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/10 transition-transform duration-500 group-hover:-rotate-[4deg] group-hover:scale-110">
                  <Icon className="h-[26px] w-[26px] text-brand-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                </span>

                {/* Name & summary */}
                <h3 className="font-display text-xl text-brand-ink">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink-soft">{service.summary}</p>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-gold-text transition-colors hover:text-brand-gold-dark"
                >
                  Enquire Now
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </SectionReveal>
          );
        })}
      </div>
    </div>
  );
}
