import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, PHONE_DISPLAY_2, PHONE_TEL_2, EMAIL, ADDRESS, RERA_NUMBER, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-on-dark-soft">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-10 md:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
        <div>
          <div className="mb-4 inline-block rounded-sm bg-white p-3">
            <Logo className="h-12 lg:h-14" />
          </div>
          <p className="max-w-xs text-brand-on-dark-soft">
            The Essence of Real Estate — transparent, personal and
            end-to-end guidance for property, investment and financing
            decisions.
          </p>
          <div className="mt-5 flex gap-3" aria-label="Social media links">
            {SOCIAL_LINKS.facebook && (
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tattvam Urban Realty on Facebook (opens in new tab)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35 transition-colors hover:border-brand-gold-light/70"
              >
                <Facebook className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
              </a>
            )}
            {SOCIAL_LINKS.instagram && (
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tattvam Urban Realty on Instagram (opens in new tab)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold-light/35 transition-colors hover:border-brand-gold-light/70"
              >
                <Instagram className="h-[18px] w-[18px] text-brand-gold-light" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div>
          {/* A visual label for a footer link group, not a true sectioning
              heading — using h4 here would skip h3 and break the page's
              heading order. */}
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white">Explore</p>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand-gold-light">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white">Services</p>
          <ul className="flex flex-col gap-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-brand-gold-light">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white">Contact</p>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <a href={`tel:${PHONE_TEL}`} className="hover:text-brand-gold-light">
                  {PHONE_DISPLAY}
                </a>
                <a href={`tel:${PHONE_TEL_2}`} className="hover:text-brand-gold-light">
                  {PHONE_DISPLAY_2}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
              <a href={`mailto:${EMAIL}`} className="hover:text-brand-gold-light">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-brand-gold-light" aria-hidden="true" />
              <span className="whitespace-pre-line">{ADDRESS}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-marquee overflow-hidden border-t border-white/10 py-6" aria-hidden="true">
        <div className="footer-marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="footer-marquee-group flex flex-shrink-0 items-center font-display text-5xl sm:text-7xl">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="mr-10 whitespace-nowrap">
                  Tattvam Urban Realty <span className="mx-10 inline-block h-2 w-2 rounded-full bg-brand-gold-dark align-middle" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-sm sm:px-10">
        <p>&copy; {year} Tattvam Urban Realty. All rights reserved.</p>
        <p>RERA Registration: {RERA_NUMBER}</p>
      </div>
    </footer>
  );
}
