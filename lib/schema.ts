import {
  SITE_URL,
  BRAND_NAME,
  PHONE_TEL,
  EMAIL,
  ADDRESS,
} from "@/data/site";

// ─── RealEstateAgent / LocalBusiness ──────────────────────────────────────
// TODO: streetAddress/locality/region/postalCode are placeholders — see
// PLACEHOLDERS.md. Replace once the client confirms the real office
// address, then remove this TODO.

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: BRAND_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    telephone: PHONE_TEL,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "TODO",
      addressLocality: "TODO",
      addressRegion: "TODO",
      postalCode: "TODO",
      addressCountry: "IN",
      // Human-readable placeholder address kept for reference until the
      // structured fields above are filled in.
      description: ADDRESS,
    },
    sameAs: [
      // TODO: add verified social profile URLs
    ],
  };
}

// ─── WebSite ──────────────────────────────────────────────────────────────

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
  };
}

// ─── BreadcrumbList ─────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

// ─── Service ────────────────────────────────────────────────────────────────

export function serviceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${url}`,
    provider: {
      "@type": "RealEstateAgent",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    areaServed: { "@type": "Country", name: "India" },
  };
}

// ─── FAQPage ────────────────────────────────────────────────────────────────

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function faqSchema(items: FaqSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
