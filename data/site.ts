// Single source of truth for brand info, contact placeholders, nav and
// routes/SEO metadata. See PLACEHOLDERS.md for every value below that the
// client must replace before launch — nothing here is a verified fact.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvamurbanrealty.com";

export const BRAND_NAME = "Tattvam Urban Realty";
export const TAGLINE = "The Essence of Real Estate";

// Primary phone / WhatsApp
export const PHONE_DISPLAY = "+91 77339 59711";
export const PHONE_TEL = "+917733959711";

// Secondary phone / WhatsApp
export const PHONE_DISPLAY_2 = "+91 97690 30033";
export const PHONE_TEL_2 = "+919769030033";

export const WHATSAPP_NUMBER = "917733959711";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const WHATSAPP_NUMBER_2 = "919769030033";
export const WHATSAPP_URL_2 = `https://wa.me/${WHATSAPP_NUMBER_2}`;

export const EMAIL = "info@tattvamurbanrealty.com";

export const ADDRESS =
  "39/40, Rajwadi, Jambli Galli,\nNear Jain Mandir, Borivali West,\nMumbai - 400092";

// TODO: placeholder — RERA registration number, once available.
export const RERA_NUMBER = "TODO — to be added once available";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61596819953769",
  instagram: "https://www.instagram.com/tattvamurbanrealty",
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
  { label: "Brands", href: "/projects" },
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
    title: "Tattvam Urban Realty | Property & Financial Advisory",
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
      "Explore Tattvam Urban Realty's services — buy property, sell property, commercial real estate and new launches.",
    changeFreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/projects",
    title: "Brands | Tattvam Urban Realty",
    description:
      "Tattvam Urban Realty works with Mumbai's leading developers — Oberoi Realty, Lodha, Kalpataru, Hiranandani, Wadhwa, Raheja, Sunteck and more.",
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
