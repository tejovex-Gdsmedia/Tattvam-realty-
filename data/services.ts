// The four services for Tattvam Urban Realty.
// Used by the home page service cards, the services page, and the Service JSON-LD.

import {
  Home,
  Tag,
  Building2,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  summary: string;
  description: string;
  icon: LucideIcon;
}

export const services: ServiceItem[] = [
  {
    slug: "buy-property",
    number: "01",
    name: "Buy Property",
    summary: "Find the right home or investment property with expert, unbiased guidance.",
    description:
      "We help you navigate the entire buying journey — from shortlisting properties that match your needs and budget to negotiating the best deal and completing the purchase with confidence.",
    icon: Home,
  },
  {
    slug: "sell-property",
    number: "02",
    name: "Sell Property",
    summary: "Maximise your property's value with strategic advice and genuine buyers.",
    description:
      "Whether it's your home or an investment asset, we help you price it right, present it well, and connect with serious buyers — so you sell faster and at the best possible value.",
    icon: Tag,
  },
  {
    slug: "commercial-real-estate",
    number: "03",
    name: "Commercial Real Estate",
    summary: "Office, retail and industrial spaces — matched to your business needs.",
    description:
      "We guide businesses in finding, leasing or buying commercial spaces that work for their scale and goals — with clear insight into location, infrastructure and long-term value.",
    icon: Building2,
  },
  {
    slug: "new-launches",
    number: "04",
    name: "New Launches",
    summary: "Early access to curated new project launches from Mumbai's top developers.",
    description:
      "Get ahead of the market with curated new project opportunities from Mumbai's leading developers — along with honest analysis so you invest in projects that genuinely meet your goals.",
    icon: Rocket,
  },
];
