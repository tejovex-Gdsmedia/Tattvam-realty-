"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DURATION, GSAP_EASE } from "@/lib/animations";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  /** Which axis the hidden state offsets from. Defaults to "up" (the
   * original behaviour, unchanged for every existing caller) — "left"/
   * "right" slide in from the side instead, for content sitting beside
   * (rather than below) its reveal trigger. */
  direction?: "up" | "left" | "right";
}

/** Scroll reveal: fade + rise (or slide, see `direction`), triggered at
 * "top 80%", plays once. GSAP applies the hidden state itself at runtime
 * (via `fromTo`) — the SSR'd markup below carries no hidden/opacity-0
 * class, so if a script fails to load, the content is simply visible,
 * never stuck invisible. */
export function SectionReveal({ children, className, delay = 0, id, direction = "up" }: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const offset =
        direction === "left" ? { x: -30 } : direction === "right" ? { x: 30 } : { y: 30 };
      // Reduced motion keeps a simple opacity fade — just no rise/slide.
      gsap.fromTo(
        ref.current,
        { opacity: 0, ...(reduceMotion ? {} : offset) },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: DURATION.reveal,
          ease: GSAP_EASE,
          delay,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        }
      );
    },
    { scope: ref, dependencies: [delay, direction] }
  );

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}

// Re-exported so pages/components that only need the ScrollTrigger
// instance (e.g. to call .refresh() after fonts/images load) don't need
// a second import path.
export { ScrollTrigger };
