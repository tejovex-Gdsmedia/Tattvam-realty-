"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-3xl">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.question} className="border-b border-brand-charcoal/10">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              aria-controls={`faq-answer-${i}`}
              className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-brand-ink"
            >
              <span>{faq.question}</span>
              <span className="relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-brand-gold/45">
                <span className="absolute h-[2px] w-3 bg-brand-gold-dark" />
                <span
                  className={cn(
                    "absolute h-3 w-[2px] bg-brand-gold-dark transition-transform duration-300",
                    open && "scale-y-0"
                  )}
                />
              </span>
            </button>
            {/* CSS grid-template-rows 0fr -> 1fr: the one height-ish
                property CLAUDE.md's animation rules allow, since it
                avoids animating layout-triggering `height` directly. */}
            <div
              id={`faq-answer-${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.6,0.08,0.02,0.99)]",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl pb-5 text-brand-ink-soft">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
