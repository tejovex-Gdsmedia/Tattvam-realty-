import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  getRoute,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHONE_DISPLAY_2,
  PHONE_TEL_2,
  EMAIL,
  ADDRESS,
  WHATSAPP_URL,
  WHATSAPP_URL_2,
  SOCIAL_LINKS,
} from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Facebook, Instagram } from "lucide-react";

const route = getRoute("/contact")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.25.62 4.37 1.7 6.19L4 29l7.98-1.64A11.9 11.9 0 0 0 16.02 27C22.65 27 28 21.63 28 15.02 28 8.4 22.65 3 16.02 3z"
      />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk"
        description="Reach out directly by phone, WhatsApp, or email — or fill in the form and we'll get back to you."
        breadcrumbLabel="Contact"
        breadcrumbHref="/contact"
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <SectionReveal className="rounded-md bg-brand-charcoal p-8 text-brand-on-dark">
            <h2 className="font-display text-2xl text-white">Get in Touch</h2>
            <ul className="mt-6 grid gap-5">

              {/* Phone numbers */}
              <li className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Phone</span>
                  <a href={`tel:${PHONE_TEL}`} className="block font-medium hover:text-brand-gold-light">
                    {PHONE_DISPLAY}
                  </a>
                  <a href={`tel:${PHONE_TEL_2}`} className="block font-medium hover:text-brand-gold-light">
                    {PHONE_DISPLAY_2}
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Email</span>
                  <a href={`mailto:${EMAIL}`} className="font-medium hover:text-brand-gold-light">
                    {EMAIL}
                  </a>
                </div>
              </li>

              {/* Address */}
              <li className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Address</span>
                  <span className="whitespace-pre-line font-medium">{ADDRESS}</span>
                </div>
              </li>
            </ul>

            {/* WhatsApp buttons */}
            <div className="mt-7 flex flex-col gap-3">
              <p className="text-xs uppercase tracking-wide text-brand-on-dark-soft">WhatsApp Us</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine relative flex items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(37,211,102,0.25)] transition-transform hover:-translate-y-0.5"
                aria-label={`WhatsApp ${PHONE_DISPLAY} (opens in new tab)`}
              >
                <WhatsAppIcon />
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL_2}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine relative flex items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(37,211,102,0.25)] transition-transform hover:-translate-y-0.5"
                aria-label={`WhatsApp ${PHONE_DISPLAY_2} (opens in new tab)`}
              >
                <WhatsAppIcon />
                {PHONE_DISPLAY_2}
              </a>
            </div>

            {/* Email button */}
            <div className="mt-4">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-center gap-2.5 rounded-sm border border-brand-gold-light/40 px-5 py-3 text-sm font-semibold text-brand-on-dark transition-colors hover:border-brand-gold-light/80"
                aria-label={`Email ${EMAIL}`}
              >
                <Mail className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
                {EMAIL}
              </a>
            </div>

            {/* Social links */}
            <div className="mt-6 flex gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.facebook && (
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tattvam Urban Realty on Facebook (opens in new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35 transition-colors hover:border-brand-gold-light/70"
                >
                  <Facebook className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
                </a>
              )}
              {SOCIAL_LINKS.instagram && (
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tattvam Urban Realty on Instagram (opens in new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35 transition-colors hover:border-brand-gold-light/70"
                >
                  <Instagram className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
                </a>
              )}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="rounded-md border border-brand-charcoal/10 bg-white p-8">
            <h2 className="mb-1 font-display text-2xl text-brand-ink">Send an Enquiry</h2>
            <p className="mb-6 text-sm text-brand-ink-soft">
              Fields marked <span className="text-brand-gold-text">*</span> are required.
            </p>
            <EnquiryForm variant="full" formId="contact-form" />
          </SectionReveal>
        </div>

        <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-10">
          <SectionReveal delay={0.15}>
            <h2 className="mb-4 font-display text-2xl text-brand-ink">Find Us</h2>
            <div className="overflow-hidden rounded-md border border-brand-charcoal/10">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.replace(/\n/g, ", "))}&output=embed`}
                width="100%"
                height={300}
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tattvam Urban Realty location on Google Maps"
              />
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
