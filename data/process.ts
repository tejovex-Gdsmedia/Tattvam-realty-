// The home page's 3-step "how it works" process.

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  /** Path under /public — see ASSETS.md for source/licence. */
  image: string;
  imageAlt: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Need",
    description:
      "Tell us what you're looking for — buying, investing, or financing — and we listen first.",
    image: "/media/process-1.jpg",
    imageAlt: "A real estate advisor and client reviewing property details together over a laptop at a desk",
  },
  {
    number: "02",
    title: "Get Expert Guidance",
    description: "We walk you through clear, honest options tailored to your situation.",
    image: "/media/process-2.jpg",
    imageAlt: "An advisor reviewing a document with a smiling client",
  },
  {
    number: "03",
    title: "Move Ahead Confidently",
    description:
      "With support at every step, you make your decision with clarity and confidence.",
    image: "/media/process-3.jpg",
    imageAlt: "Two people shaking hands to confirm an agreement",
  },
];
