"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { GSAP_EASE, GSAP_EASE_SIGNATURE } from "@/lib/animations";

/** Real background video (see ASSETS.md for source/licence) — muted,
 * looping, compressed, with a poster frame so something is always visible
 * before the video can play. Playback is only started in JS once we've
 * confirmed the visitor hasn't asked for reduced motion; otherwise the
 * poster frame stays as a static image, which also means a failed/slow
 * script never leaves anything missing — the `poster` attribute alone
 * already renders without JS. A dark gradient overlay keeps the hero text
 * readable over the footage. */
function HeroBackdrop({ ringRef }: { ringRef: React.RefObject<HTMLDivElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      videoRef.current?.play().catch(() => {
        /* Autoplay can still be blocked by some browsers — the poster
           frame remains visible either way, so there's no broken state. */
      });
    }
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/hero-bg-poster.jpg"
        // @ts-expect-error -- fetchPriority is valid on <video> in modern browsers; React's video typings don't list it yet.
        fetchPriority="high"
        className="h-full w-full object-cover"
      >
        <source src="/media/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/70 to-brand-charcoal/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(201,162,75,0.18),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(201,162,75,0.12),transparent_40%)]" />
      <div
        ref={ringRef}
        className="hero-bg-pulse absolute right-[-6%] top-1/2 h-[min(60vw,760px)] w-[min(60vw,760px)] -translate-y-1/2 rounded-full border border-brand-gold/20"
      />
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const screen1Ref = useRef<HTMLDivElement>(null);
  const screen2Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const mm = gsap.matchMedia();

      // ---- Load-in: plays once, immediately, on every breakpoint ----
      // (not scroll-linked — "stagger in on load" per the brief).
      const split = headlineRef.current ? new SplitText(headlineRef.current, { type: "words" }) : null;

      const loadTl = gsap.timeline({ defaults: { ease: GSAP_EASE_SIGNATURE } });
      if (split) {
        loadTl.from(split.words, {
          yPercent: reduceMotion ? 0 : 115,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
        });
      }
      loadTl
        .from(ruleRef.current, { scaleX: 0, transformOrigin: "left", duration: 0.5 }, "-=0.5")
        .from(leadRef.current, { opacity: 0, y: reduceMotion ? 0 : 14, duration: 0.6, ease: GSAP_EASE }, "-=0.3")
        .from(ctaRef.current, { opacity: 0, y: reduceMotion ? 0 : 14, duration: 0.6, ease: GSAP_EASE }, "-=0.4")
        .from(
          scrollCueRef.current,
          { opacity: 0, duration: 0.6 },
          "-=0.2"
        );

      // Slow clip-path reveal of the decorative ring, once, on load.
      if (ringRef.current && !reduceMotion) {
        gsap.fromTo(
          ringRef.current,
          { clipPath: "circle(0% at 85% 50%)" },
          { clipPath: "circle(75% at 85% 50%)", duration: 2, ease: "power2.out", delay: 0.2 }
        );
      }

      if (reduceMotion) {
        return () => split?.revert();
      }

      // ---- Desktop only: pinned, scrubbed two-screen hero ----
      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current || !screen1Ref.current || !screen2Ref.current) return;

        gsap.set(screen2Ref.current, { position: "absolute", inset: 0, opacity: 0 });

        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
          },
        });

        scrubTl
          .to(screen1Ref.current, { opacity: 0, y: -40, duration: 1 }, 0)
          .to(screen2Ref.current, { opacity: 1, duration: 0.6 }, 0.35)
          .from(screen2Ref.current.querySelectorAll("[data-screen2-item]"), { opacity: 0, y: 24, stagger: 0.12, duration: 0.6 }, 0.45)
          .to(screen2Ref.current, { opacity: 0, duration: 0.4 }, 0.85);

        return () => scrubTl.scrollTrigger?.kill();
      });

      return () => {
        split?.revert();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-brand-charcoal text-brand-on-dark"
    >
      <HeroBackdrop ringRef={ringRef} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-28 text-center sm:px-10">
        <div ref={screen1Ref} className="mx-auto max-w-4xl">
          <p className="mb-4 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
            <span ref={ruleRef} className="inline-block h-px w-7 bg-brand-gold-light" />
            Tattvam Urban Realty
          </p>

          <h1 ref={headlineRef} className="font-display text-[clamp(2.6rem,6.2vw,4.6rem)] leading-[1.12] text-white">
            The Essence of <span className="text-brand-gold-light">Real</span>{" "}
            <span className="text-brand-gold-light">Estate</span>
          </h1>

          <p ref={leadRef} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-brand-on-dark-soft md:text-xl">
            Timeless, transparent guidance through every property,
            investment and financing decision — from first consultation
            to final move.
          </p>

          <div ref={ctaRef} className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="btn-shine relative overflow-hidden rounded-sm bg-gold-gradient px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-[0_10px_26px_rgba(154,116,32,0.25)] transition-transform hover:-translate-y-0.5"
            >
              Book a Consultation
            </Link>
            <Link
              href="/services"
              className="rounded-sm border border-brand-gold-light/50 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-on-dark transition-colors hover:border-brand-gold hover:bg-brand-gold/10"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* "Screen 2" of the desktop pinned sequence — hidden below lg,
            where the hero is just the simple load-in above. */}
        <div ref={screen2Ref} className="mx-auto hidden max-w-xl lg:block">
          <p data-screen2-item className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
            Timeless Elegance
          </p>
          <h2 data-screen2-item className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">
            Guidance that outlasts the transaction.
          </h2>
          <p data-screen2-item className="mx-auto mt-4 max-w-md text-brand-on-dark-soft">
            Every decision, handled with the same care from the first
            conversation to the last signature.
          </p>
        </div>
      </div>

      <div ref={scrollCueRef} className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-9 w-5 justify-center rounded-full border border-brand-gold-light/50 p-1">
          <span className="hero-scroll-dot h-1.5 w-1.5 rounded-full bg-brand-gold-light" />
        </div>
      </div>
    </section>
  );
}
