// The six services, in the exact order and with the exact names
// specified for Tattvam Urban Realty. Used by the home page's service
// cards, the services page's numbered sections, and the Service JSON-LD.

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  summary: string;
  description: string;
  bullets: [string, string, string];
  /** Path under /public — see ASSETS.md for source/licence. */
  image: string;
  imageAlt: string;
}

export const services: ServiceItem[] = [
  {
    slug: "property-consultation",
    number: "01",
    name: "Property Consultation",
    summary: "Clear, personal guidance to help you choose the right property for your needs.",
    description:
      "Personal, one-on-one guidance to help you understand your options and choose a property that genuinely fits your needs — not just what's available.",
    bullets: [
      "Understanding your requirements and budget",
      "Honest evaluation of available options",
      "Clear next steps, with no pressure",
    ],
    image: "/media/property-consultation.jpg",
    imageAlt: "A real estate consultant shaking hands with a couple in a modern living room",
  },
  {
    slug: "investment-advisory",
    number: "02",
    name: "Investment Advisory",
    summary: "Thoughtful advice to help you evaluate real estate as part of your investment plan.",
    description:
      "Thoughtful, grounded advice to help you evaluate real estate as part of a broader investment outlook — focused on your goals, not a sales target.",
    bullets: [
      "Reviewing opportunities against your goals",
      "Plain-language explanation of risks and factors",
      "Ongoing guidance as your plans evolve",
    ],
    image: "/media/investment-advisory.jpg",
    imageAlt: "Two advisors reviewing financial charts and investment documents",
  },
  {
    slug: "mortgage-loan",
    number: "03",
    name: "Mortgage & Loan",
    summary: "Support in understanding and arranging mortgage and loan options that suit you.",
    description:
      "Support in understanding mortgage and loan options, so you can make a confident, well-informed choice.",
    bullets: [
      "Explaining available mortgage and loan types",
      "Helping you compare terms clearly",
      "Support through the application process",
    ],
    image: "/media/mortgage-loan.jpg",
    imageAlt: "A consultant in a suit signing a mortgage document on a clipboard",
  },
  {
    slug: "business-project-finance",
    number: "04",
    name: "Business & Project Finance",
    summary: "Guidance on financing options for business and project-related real estate needs.",
    description:
      "Guidance on financing options for business ventures and property-related projects, suited to your scale and stage.",
    bullets: [
      "Reviewing financing options available to you",
      "Guidance through documentation requirements",
      "Support coordinating with relevant institutions",
    ],
    image: "/media/business-project-finance.jpg",
    imageAlt: "Modern commercial office buildings against a clear sky",
  },
  {
    slug: "doorstep-loan-consultancy",
    number: "05",
    name: "Doorstep Loan Consultancy",
    summary: "Loan consultation at your convenience, wherever you are most comfortable.",
    description:
      "Loan consultation at a time and place that suits you — so expert guidance fits into your schedule, not the other way around.",
    bullets: [
      "Consultation scheduled at your convenience",
      "Guidance explained clearly, in person",
      "Help gathering and organising documents",
    ],
    image: "/media/doorstep-loan-consultancy.jpg",
    imageAlt: "A consultant with a folder speaking with clients inside a home",
  },
  {
    slug: "home-loan-assistance",
    number: "06",
    name: "Home Loan Assistance",
    summary: "End-to-end assistance through the home loan process, step by step.",
    description:
      "End-to-end assistance through the home loan process — from initial eligibility questions to final approval.",
    bullets: [
      "Understanding eligibility and requirements",
      "Assistance preparing your application",
      "Support from application through to approval",
    ],
    image: "/media/home-loan-assistance.jpg",
    imageAlt: "A couple carrying moving boxes into their new home",
  },
];
