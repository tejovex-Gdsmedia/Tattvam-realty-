import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { getRoute, EMAIL, WHATSAPP_NUMBER } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { CTABand } from "@/components/CTABand";

const route = getRoute("/projects")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

interface Brand {
  name: string;
  /** Path under /public — see ASSETS.md for source. Omitted where the
   * exact developer couldn't be confidently identified, so no wrong logo
   * gets attached to the name. */
  logo?: string;
  logoAlt?: string;
}

const BRANDS: Brand[] = [
  { name: "Oberoi Realty", logo: "/media/brands/oberoi-realty.svg", logoAlt: "Oberoi Realty logo" },
  { name: "Lodha", logo: "/media/brands/lodha.svg", logoAlt: "Lodha logo" },
  { name: "Kalpataru", logo: "/media/brands/kalpataru.svg", logoAlt: "Kalpataru logo" },
  { name: "Hiranandani", logo: "/media/brands/hiranandani.png", logoAlt: "Hiranandani Group logo" },
  { name: "Wadhwa", logo: "/media/brands/wadhwa.png", logoAlt: "The Wadhwa Group logo" },
  { name: "Raheja", logo: "/media/brands/k-raheja-corp.png", logoAlt: "K Raheja Corp logo" },
  { name: "Sunteck", logo: "/media/brands/sunteck.svg", logoAlt: "Sunteck Realty logo" },
  { name: "DGS Group", logo: "/media/brands/dgs-group.webp", logoAlt: "DGS Group Builders & Developers logo" },
  { name: "L&T Emerald Isle", logo: "/media/brands/lt-realty.webp", logoAlt: "L&T Realty logo" },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-4 w-4 flex-shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.25.62 4.37 1.7 6.19L4 29l7.98-1.64A11.9 11.9 0 0 0 16.02 27C22.65 27 28 21.63 28 15.02 28 8.4 22.65 3 16.02 3zm0 21.6c-2 0-3.86-.56-5.46-1.52l-.39-.23-4.73.97 1-4.6-.25-.4a9.52 9.52 0 0 1-1.49-5.1c0-5.3 4.32-9.6 9.62-9.6 5.3 0 9.6 4.3 9.6 9.6 0 5.3-4.3 9.88-9.9 9.88zm5.27-7.17c-.29-.14-1.7-.84-1.96-.94-.26-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.7-1.6-1.98-.17-.29-.02-.44.12-.58.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.2.05-.37-.02-.51-.08-.14-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5h-.56c-.2 0-.51.07-.78.36-.26.29-1.02 1-1.02 2.43 0 1.43 1.05 2.82 1.2 3.01.14.2 2.07 3.17 5.03 4.44.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.12.56-.08 1.7-.7 1.95-1.37.24-.67.24-1.24.17-1.37-.07-.12-.26-.2-.55-.34z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Network"
        title="Brands"
        description="We partner with Mumbai's most respected developers to bring you curated, trusted project options."
        breadcrumbLabel="Brands"
        breadcrumbHref="/projects"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <SectionReveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
              Developer Partners
              <span className="inline-block h-px w-7 bg-brand-gold-dark" />
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-ink">
              Brands
            </h2>
            <p className="mt-3 text-lg text-brand-ink-soft">
              Enquire directly about any developer&rsquo;s projects — we&rsquo;ll guide you to the right options.
            </p>
          </SectionReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand, i) => {
              const waText = encodeURIComponent(`Hi, I'm interested in ${brand.name} projects`);
              const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
              const emailSubject = encodeURIComponent(`Inquiry - ${brand.name}`);
              const emailHref = `mailto:${EMAIL}?subject=${emailSubject}`;

              return (
                <SectionReveal key={brand.name} delay={i * 0.07}>
                  <div className="group relative flex flex-col overflow-hidden rounded-md border border-brand-charcoal/10 bg-white p-8 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-brand-gold/45 hover:shadow-[0_14px_36px_rgba(26,26,26,0.1)]">
                    {/* Gold top-bar sweep */}
                    <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 group-hover:scale-x-100" />

                    {/* Decorative gold rule */}
                    <div className="mb-4 h-px w-12 bg-gradient-to-r from-brand-gold-dark via-brand-gold to-transparent" />

                    {/* Brand logo (or name, if no logo could be confidently sourced) */}
                    {brand.logo ? (
                      <div className="relative mb-2 h-14 w-full">
                        <Image
                          src={brand.logo}
                          alt={brand.logoAlt ?? `${brand.name} logo`}
                          fill
                          sizes="200px"
                          className="object-contain object-left"
                        />
                      </div>
                    ) : (
                      <h3 className="font-display text-[1.55rem] leading-tight text-brand-ink">{brand.name}</h3>
                    )}
                    <p className="mt-1.5 text-sm text-brand-ink-soft">
                      Enquire about available projects
                    </p>

                    {/* CTA buttons */}
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp inquiry about ${brand.name} projects (opens in new tab)`}
                        className="btn-shine relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-sm bg-gold-gradient px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-brand-charcoal shadow-[0_6px_18px_rgba(154,116,32,0.22)] transition-transform hover:-translate-y-0.5"
                      >
                        <WhatsAppIcon />
                        WhatsApp
                      </a>
                      <a
                        href={emailHref}
                        aria-label={`Email inquiry about ${brand.name} projects`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-sm border border-brand-charcoal/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-brand-ink transition-colors hover:border-brand-gold/50 hover:text-brand-gold-text"
                      >
                        <MailIcon />
                        Email
                      </a>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        title="Not Sure Which Developer to Choose?"
        body="Tell us your budget, location preference and goals — we'll guide you to the right project."
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
