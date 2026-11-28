import {
  SITE_URL,
  BRAND_NAME,
  PHONE_TEL,
  EMAIL,
  SOCIAL_LINKS,
} from "@/data/site";

// ─── RealEstateAgent / LocalBusiness ──────────────────────────────────────

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: BRAND_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/tattwamlogo.png`,
    telephone: PHONE_TEL,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "39/40, Rajwadi, Jambli Galli, Near Jain Mandir, Borivali West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400092",
      addressCountry: "IN",
    },
    sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin].filter(Boolean),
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
