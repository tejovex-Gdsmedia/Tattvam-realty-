import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  breadcrumbHref: string;
}

export function PageHero({ eyebrow, title, description, breadcrumbLabel, breadcrumbHref }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-charcoal py-20 text-brand-on-dark">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(201,162,75,0.16),transparent_50%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
            <span className="inline-block h-px w-7 bg-brand-gold-light" />
            {eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3rem)] text-white">{title}</h1>
          <p className="mt-3 max-w-lg text-brand-on-dark-soft">{description}</p>
        </div>
        <nav aria-label="Breadcrumb" className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-on-dark-soft">
          <Link href="/" className="text-brand-gold-light">
            Home
          </Link>
          <span aria-hidden="true" className="opacity-50">
            /
          </span>
          <span>{breadcrumbLabel}</span>
        </nav>
      </div>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: breadcrumbLabel, href: breadcrumbHref },
        ])}
      />
    </section>
  );
}
