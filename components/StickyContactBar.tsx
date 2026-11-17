"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/data/site";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.25.62 4.37 1.7 6.19L4 29l7.98-1.64A11.9 11.9 0 0 0 16.02 27C22.65 27 28 21.63 28 15.02 28 8.4 22.65 3 16.02 3zm0 21.6c-2 0-3.86-.56-5.46-1.52l-.39-.23-4.73.97 1-4.6-.25-.4a9.52 9.52 0 0 1-1.49-5.1c0-5.3 4.32-9.6 9.62-9.6 5.3 0 9.6 4.3 9.6 9.6 0 5.3-4.3 9.88-9.9 9.88zm5.27-7.17c-.29-.14-1.7-.84-1.96-.94-.26-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.7-1.6-1.98-.17-.29-.02-.44.12-.58.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.2.05-.37-.02-.51-.08-.14-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5h-.56c-.2 0-.51.07-.78.36-.26.29-1.02 1-1.02 2.43 0 1.43 1.05 2.82 1.2 3.01.14.2 2.07 3.17 5.03 4.44.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.12.56-.08 1.7-.7 1.95-1.37.24-.67.24-1.24.17-1.37-.07-.12-.26-.2-.55-.34z"
      />
    </svg>
  );
}

/** Fixed call/WhatsApp buttons on every page, plus a back-to-top button
 * that appears after ~500px of scroll. */
export function StickyContactBar() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="back-to-top-wipe fixed bottom-[calc(1rem+44px+0.75rem)] right-4 z-[599] flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/45 bg-brand-charcoal text-brand-gold-light shadow-[0_10px_30px_rgba(26,26,26,0.1)] transition-colors lg:bottom-[calc(1.5rem+44px+0.75rem)] lg:right-6"
          >
            <ArrowUp className="h-[18px] w-[18px]" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 right-4 z-[600] flex flex-col gap-3 lg:bottom-6 lg:right-6">
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label="Call Tattvam Urban Realty"
          className="cta-pulse-ring flex h-[54px] w-[54px] items-center justify-center rounded-full bg-gold-gradient text-brand-charcoal shadow-[0_10px_30px_rgba(26,26,26,0.1)]"
        >
          <Phone className="h-6 w-6" aria-hidden="true" />
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Tattvam Urban Realty on WhatsApp (opens in new tab)"
          className="cta-pulse-ring flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(26,26,26,0.1)]"
        >
          <WhatsAppIcon />
        </a>
      </div>
    </>
  );
}
