import type { Variants } from "framer-motion";

/** The project's signature ease — a calmer, plain-CSS-compatible take on
 * the reference site's GSAP CustomEase ("0.6, 0.08, 0.02, 0.99"). Used for
 * entrance/draw effects (headline words, underline draw, modal scale). */
export const EASE_SIGNATURE = [0.6, 0.08, 0.02, 0.99] as const;

/** Standard ease-out for everyday fades/lifts (cards, reveals, buttons). */
export const EASE_STANDARD = [0.22, 0.61, 0.36, 1] as const;

/** GSAP ease name strings — registered in lib/gsap.ts via CustomEase, so
 * they can be referenced by string from any GSAP timeline. */
export const GSAP_EASE = "tattvam-ease"; // cubic-bezier(0.625, 0.05, 0, 1) — large moves
export const GSAP_EASE_SIGNATURE = "tattvam-signature"; // cubic-bezier(0.6, 0.08, 0.02, 0.99) — draw/entrance
export const GSAP_EASE_HOVER = "power2.out"; // 0.3s hovers

/** Shared duration/stagger tokens (seconds) for GSAP timelines. */
export const DURATION = {
  hover: 0.3,
  reveal: 0.7, // 0.6–0.9s band
  large: 0.65, // 0.5–0.8s band
} as const;

export const STAGGER = 0.1; // 0.08–0.12s band

/** Modal panel — fade + scale in, per the reference site's popup pattern. */
export const modalPanel: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_SIGNATURE },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.2, ease: EASE_STANDARD },
  },
};

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/** Soft page-to-page fade + slide, used by PageTransition.tsx. */
export const pageFade: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_STANDARD } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25, ease: EASE_STANDARD } },
};
