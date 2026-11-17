// Generic, process-oriented FAQ content for /services. Deliberately
// avoids any statistic, guarantee, pricing or hours claim that hasn't
// been confirmed by the client — see CLAUDE.md content rules.

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "How do I get started?",
    answer:
      "Simply send an enquiry through our contact form, call us, or message us on WhatsApp. We'll get in touch to understand your needs and guide you from there.",
  },
  {
    question: "What happens after I submit an enquiry?",
    answer:
      "Our team reviews your enquiry and reaches out to discuss your requirements in more detail, so we can point you to the right service.",
  },
  {
    question: "Do I need to know exactly which service I need?",
    answer:
      "Not at all. If you're unsure, just tell us what you're trying to achieve and we'll help you figure out the right path.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "Yes. Any details you share with us are used only to assist with your enquiry and are not shared beyond what's needed to help you.",
  },
  {
    question: "Can I reach you outside office hours?",
    answer:
      "You can send a WhatsApp message or email anytime, and our team will respond as soon as possible.",
  },
];
