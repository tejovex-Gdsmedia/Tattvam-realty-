"use client";

// Client-only GSAP plugin registration — import this module (not "gsap"
// directly) from any animation component so plugins are guaranteed to be
// registered before use, exactly once.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  // Flip was registered here for a while as a "might need it later" plugin,
  // but nothing on the site ever used it (no tabs/filter layout changes) —
  // dropped to cut real, unused weight from every page's bundle.
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

  // The project's signature ease (see lib/animations.ts EASE_SIGNATURE) —
  // registered once under a name so GSAP timelines can reference it as a
  // string, matching the cubic-bezier used by CSS/Framer Motion elsewhere.
  if (!CustomEase.get("tattvam-signature")) {
    CustomEase.create("tattvam-signature", "0.6, 0.08, 0.02, 0.99");
  }
  if (!CustomEase.get("tattvam-ease")) {
    CustomEase.create("tattvam-ease", "0.625, 0.05, 0, 1");
  }
}

export { gsap, ScrollTrigger, SplitText, CustomEase };

// A small singleton holder for the page's Lenis instance, set by
// components/SmoothScroll.tsx and read by MobileMenu.tsx/Modal.tsx to
// pause/resume inertia scrolling while an overlay is open. Deliberately
// not attached to `window` — the "lenis" package itself already declares
// a conflicting global `Window.lenis` type for its own devtools hook.
let lenisInstance: Lenis | null = null;
export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}
export function getLenisInstance() {
  return lenisInstance;
}
