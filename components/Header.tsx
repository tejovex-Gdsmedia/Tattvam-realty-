"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Modal } from "./Modal";
import { EnquiryForm } from "./EnquiryForm";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const topLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduceMotion ? 0.01 : 0.5;
      const ease = "power2.inOut";
      gsap.to(topLineRef.current, { y: menuOpen ? 4 : 0, rotate: menuOpen ? 45 : 0, duration, ease });
      gsap.to(bottomLineRef.current, { y: menuOpen ? -4 : 0, rotate: menuOpen ? -45 : 0, duration, ease });
    },
    { dependencies: [menuOpen], scope: toggleRef }
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
  }, [menuOpen]);

  // Close the mobile menu automatically if the viewport grows past the
  // desktop breakpoint while it's open.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const handle = () => {
      if (mql.matches) setMenuOpen(false);
    };
    mql.addEventListener("change", handle);
    return () => mql.removeEventListener("change", handle);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[500] border-b border-brand-charcoal/10 bg-brand-ivory/92 backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_2px_10px_rgba(26,26,26,0.06)]"
        )}
      >
        <div
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-10"
          style={{ height: scrolled ? 64 : 84 }}
        >
          <Link href="/" aria-label="Tattvam Urban Realty — Home" className="flex flex-shrink-0 items-center gap-3">
            <Logo
              priority
              className={cn("transition-all duration-300", scrolled ? "h-9 lg:h-11" : "h-10 lg:h-14")}
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-semibold uppercase tracking-wide text-brand-ink transition-colors hover:text-brand-gold-text after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-gold-gradient after:transition-transform after:duration-300 hover:after:scale-x-100",
                    active && "text-brand-gold-text after:scale-x-100"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-shine relative hidden flex-shrink-0 overflow-hidden rounded-sm bg-gold-gradient px-6 py-3 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-[0_10px_26px_rgba(154,116,32,0.25)] transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Book a Consultation
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center gap-1.5 rounded-sm border border-brand-charcoal/15 lg:hidden"
          >
            <span ref={topLineRef} className="h-0.5 w-5 rounded-full bg-brand-charcoal" />
            <span ref={bottomLineRef} className="h-0.5 w-5 rounded-full bg-brand-charcoal" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
        onBookClick={() => setModalOpen(true)}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} titleId="enquiry-modal-title">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">Quick Enquiry</p>
        <h2 id="enquiry-modal-title" className="mb-6 mt-1 font-display text-2xl text-brand-ink">
          Book a Consultation
        </h2>
        <EnquiryForm variant="compact" formId="modal-enquiry-form" />
      </Modal>
    </>
  );
}
