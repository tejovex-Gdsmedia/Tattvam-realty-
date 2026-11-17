// Single source of truth for brand info, contact placeholders, nav and
// routes/SEO metadata. See PLACEHOLDERS.md for every value below that the
// client must replace before launch — nothing here is a verified fact.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvamurbanrealty.com";

export const BRAND_NAME = "Tattvam Urban Realty";
export const TAGLINE = "The Essence of Real Estate";

// TODO: placeholder — replace with the real phone number.
export const PHONE_DISPLAY = "+91 00000 00000";
export const PHONE_TEL = "+910000000000";

// TODO: placeholder — replace with the real WhatsApp number.
export const WHATSAPP_NUMBER = "910000000000";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// TODO: placeholder — replace with the real email address.
export const EMAIL = "info@tattvamurbanrealty.com";

// TODO: placeholder — replace with the real office address.
export const ADDRESS = "Address line 1, City, State — PIN";

// TODO: placeholder — RERA registration number, once available.
export const RERA_NUMBER = "TODO — to be added once available";

// TODO: placeholder social links — replace with real profile URLs, or
// remove the entries that don't apply.
export const SOCIAL_LINKS = {
  facebook: "",
  instagram: "",
  linkedin: "",
};

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export interface RouteConfig {
  path: string;
  title: string;
  description: string;
  changeFreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

export const routes: RouteConfig[] = [
  {
    path: "/",
    title: "Tattvam Urban Realty | Premium Real Estate, Investment & Loan Consultancy",
    description:
      "Tattvam Urban Realty offers transparent property consultation, investment advisory and loan assistance — personal, end-to-end guidance for every real estate decision.",
    changeFreq: "weekly",
    priority: 1.0,
  },
  {
    path: "/about",
    title: "About Us | Tattvam Urban Realty — The Essence of Real Estate",
    description:
      "Learn about Tattvam Urban Realty's principles of transparency, personal guidance and end-to-end support, along with our vision and mission.",
    changeFreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/services",
    title: "Our Services | Tattvam Urban Realty",
    description:
      "Explore Tattvam Urban Realty's six core services — property consultation, investment advisory, mortgage & loan, business & project finance, doorstep loan consultancy and home loan assistance.",
    changeFreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/projects",
    title: "Projects | Tattvam Urban Realty — Coming Soon",
    description:
      "Our curated project listings are coming soon. Enquire now to be the first to know about new opportunities from Tattvam Urban Realty.",
    changeFreq: "weekly",
    priority: 0.6,
  },
  {
    path: "/contact",
    title: "Contact Us | Tattvam Urban Realty",
    description:
      "Get in touch with Tattvam Urban Realty for property consultation, investment advisory or loan assistance. Call, WhatsApp or send an enquiry.",
    changeFreq: "monthly",
    priority: 0.8,
  },
];

export function getRoute(path: string): RouteConfig | undefined {
  return routes.find((r) => r.path === path);
}
