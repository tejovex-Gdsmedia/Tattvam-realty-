"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, setLenisInstance } from "@/lib/gsap";

/** Lenis inertia scrolling, synced to GSAP's ticker/ScrollTrigger. Mounted
 * once in the root layout. Respects prefers-reduced-motion by not running
 * at all — the browser's native (instant) scroll takes over, which is
 * exactly what a reduced-motion user wants.
 *
 * Lenis itself is dynamically imported (not a static top-level import) so
 * its JS isn't part of the initial bundle every page pays for — it's
 * pure progressive enhancement that only matters once the page is
 * already interactive, so there's no reason to block on it earlier. */
export function SmoothScroll() {
  useEffect(() => {
    // ScrollTrigger-based reveals (components/SectionReveal.tsx) still run
    // their simple fades under reduced motion — only the Lenis inertia
    // layer (a parallax-adjacent effect) is skipped, per the rule "disable
    // pinning, scrub, parallax, cursor and marquee; keep simple fades."
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return () => window.removeEventListener("load", onLoad);
    }

    let cancelled = false;
    let lenis: InstanceType<typeof import("lenis").default> | undefined;
    let tick: ((time: number) => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1,
        wheelMultiplier: 0.9,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Exposed so the mobile menu / modal can pause inertia scrolling
      // while open (matching the reference site's behaviour).
      setLenisInstance(lenis);
    });

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenisInstance(null);
    };
  }, []);

  return null;
}
