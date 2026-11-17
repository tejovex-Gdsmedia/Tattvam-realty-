"use client";

import { useRef } from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, getLenisInstance } from "@/lib/gsap";
import { Logo } from "./Logo";
import { NAV_LINKS, PHONE_TEL, PHONE_DISPLAY, EMAIL, SOCIAL_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
  onBookClick: () => void;
}

/** Full-screen overlay. Default-hidden via plain CSS classes (`invisible
 * opacity-0`, present in the SSR'd HTML with no JS involved), so a failed
 * script leaves it correctly closed rather than stuck covering the page.
 * GSAP then owns the open/close transition via inline style (which
 * overrides the classes) once it runs. */
export function MobileMenu({ open, pathname, onClose, onBookClick }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const panel = panelRef.current;
      if (!overlay || !panel) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const items = panel.querySelectorAll("[data-menu-item]");

      if (open) {
        getLenisInstance()?.stop();
        const tl = gsap.timeline();
        tl.to(overlay, { autoAlpha: 1, duration: reduceMotion ? 0.01 : 0.8, ease: "power2.out" }).fromTo(
          items,
          { autoAlpha: 0, y: reduceMotion ? 0 : 24 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
          reduceMotion ? 0 : "-=0.5"
        );
      } else {
        getLenisInstance()?.start();
        gsap.to(overlay, { autoAlpha: 0, duration: reduceMotion ? 0.01 : 0.4 });
      }
    },
    { dependencies: [open], scope: overlayRef }
  );

  return (
    <div
      ref={overlayRef}
      id="mobile-menu"
      aria-label="Mobile"
      className="invisible fixed inset-0 z-[495] overflow-y-auto bg-brand-charcoal text-brand-on-dark opacity-0 lg:hidden"
    >
      <div className="absolute left-6 top-5">
        <Logo className="h-9" />
      </div>
      <div ref={panelRef} className="flex min-h-full flex-col justify-center px-6 py-28">
        <nav aria-label="Mobile primary">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} data-menu-item className="border-b border-white/10">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn("block py-4 font-display text-3xl", active ? "text-brand-gold-light" : "text-brand-on-dark")}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div data-menu-item className="mt-10 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookClick();
            }}
            className="btn-shine relative overflow-hidden rounded-sm bg-gold-gradient px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-brand-charcoal"
          >
            Book a Consultation
          </button>
          <a
            href={`tel:${PHONE_TEL}`}
            className="rounded-sm border border-brand-gold-light/50 px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-brand-gold-light"
          >
            Call Us — {PHONE_DISPLAY}
          </a>
        </div>

        <div data-menu-item className="mt-10 border-t border-white/10 pt-6">
          <a
            href={`mailto:${EMAIL}`}
            className="flex min-h-[44px] items-center gap-2 py-2 text-sm text-brand-on-dark-soft"
          >
            <Mail className="h-4 w-4 flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
            {EMAIL}
          </a>
          <div className="mt-2 flex gap-3" aria-label="Social media links">
            <a
              href={SOCIAL_LINKS.facebook || "#"}
              aria-label="Tattvam Urban Realty on Facebook (TODO: add real link)"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold-light/30"
            >
              <Facebook className="h-4 w-4 text-brand-gold-light" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram || "#"}
              aria-label="Tattvam Urban Realty on Instagram (TODO: add real link)"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold-light/30"
            >
              <Instagram className="h-4 w-4 text-brand-gold-light" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin || "#"}
              aria-label="Tattvam Urban Realty on LinkedIn (TODO: add real link)"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold-light/30"
            >
              <Linkedin className="h-4 w-4 text-brand-gold-light" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
