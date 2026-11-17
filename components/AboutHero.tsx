"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { gsap, SplitText } from "@/lib/gsap";
import { GSAP_EASE, GSAP_EASE_SIGNATURE } from "@/lib/animations";

interface AboutHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  breadcrumbHref: string;
}

/** An animated variant of `PageHero`, used only on `/about` — kept as its
 * own component (rather than an opt-in prop on `PageHero`) so the other
 * pages that share that component stay exactly as they are: plain,
 * server-rendered, no extra client JS. */
export function AboutHero({ eyebrow, title, description, breadcrumbLabel, breadcrumbHref }: AboutHeroProps) {
  const ruleRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const split = headingRef.current ? new SplitText(headingRef.current, { type: "words" }) : null;

    const tl = gsap.timeline({ defaults: { ease: GSAP_EASE_SIGNATURE } });
    if (split) {
      tl.from(split.words, { yPercent: reduceMotion ? 0 : 115, autoAlpha: 0, duration: 0.7, stagger: 0.08 });
    }
    tl.from(ruleRef.current, { scaleX: 0, transformOrigin: "left", duration: 0.5 }, "-=0.45")
      .from(underlineRef.current, { scaleX: 0, transformOrigin: "left", duration: 0.6 }, "-=0.2")
      .from(descRef.current, { opacity: 0, y: reduceMotion ? 0 : 14, duration: 0.6, ease: GSAP_EASE }, "-=0.3")
      .from(navRef.current, { opacity: 0, duration: 0.5, ease: GSAP_EASE }, "-=0.3");

    return () => split?.revert();
  });

  return (
    <section className="relative overflow-hidden bg-brand-charcoal py-20 text-brand-on-dark">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(201,162,75,0.16),transparent_50%)] page-hero-glow-pulse"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
            <span ref={ruleRef} className="inline-block h-px w-7 bg-brand-gold-light" />
            {eyebrow}
          </p>
          <h1 ref={headingRef} className="font-display text-[clamp(2.1rem,4.2vw,3rem)] text-white">
            {title}
          </h1>
          <span ref={underlineRef} className="mt-3 block h-[3px] w-20 origin-left bg-gold-gradient" />
          <p ref={descRef} className="mt-3 max-w-lg text-brand-on-dark-soft">
            {description}
          </p>
        </div>
        <nav
          ref={navRef}
          aria-label="Breadcrumb"
          className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-on-dark-soft"
        >
          <Link href="/" className="text-brand-gold-light">
            Home
          </Link>
          <span aria-hidden="true" className="opacity-50">
            /
          </span>
          <span>{breadcrumbLabel}</span>
        </nav>
      </div>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: breadcrumbLabel, href: breadcrumbHref },
        ])}
      />
    </section>
  );
}
