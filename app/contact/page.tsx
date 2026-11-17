import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  getRoute,
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  ADDRESS,
  WHATSAPP_URL,
  SOCIAL_LINKS,
} from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const route = getRoute("/contact")!;

export const metadata: Metadata = buildMetadata({
  title: route.title,
  description: route.description,
  path: route.path,
});

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true">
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
        description="Share a few details and our team will get back to you — or reach out directly by phone or WhatsApp."
        breadcrumbLabel="Contact"
        breadcrumbHref="/contact"
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <SectionReveal className="rounded-md bg-brand-charcoal p-8 text-brand-on-dark">
            <h2 className="font-display text-2xl text-white">Get in Touch</h2>
            <ul className="mt-6 grid gap-5">
              <li className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Phone</span>
                  <a href={`tel:${PHONE_TEL}`} className="font-medium">
                    {PHONE_DISPLAY}
                  </a>
                  <span className="sr-only"> (placeholder — TODO)</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Email</span>
                  <a href={`mailto:${EMAIL}`} className="font-medium">
                    {EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-[22px] w-[22px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">Address</span>
                  <span className="font-medium">{ADDRESS}</span>
                  <span className="sr-only"> (placeholder — TODO)</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <WhatsAppIcon />
                <div>
                  <span className="block text-xs uppercase tracking-wide text-brand-on-dark-soft">WhatsApp</span>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-medium">
                    {PHONE_DISPLAY}
                  </a>
                  <span className="sr-only"> (placeholder — TODO)</span>
                </div>
              </li>
            </ul>
            <div className="mt-6 flex gap-3" aria-label="Social media links">
              <a
                href={SOCIAL_LINKS.facebook || "#"}
                aria-label="Tattvam Urban Realty on Facebook (TODO: add real link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35"
              >
                <Facebook className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram || "#"}
                aria-label="Tattvam Urban Realty on Instagram (TODO: add real link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35"
              >
                <Instagram className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin || "#"}
                aria-label="Tattvam Urban Realty on LinkedIn (TODO: add real link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35"
              >
                <Linkedin className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
              </a>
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
      </section>
    </>
  );
}
