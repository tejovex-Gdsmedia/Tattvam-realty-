"use client";

import { useEffect, useRef } from "react";

/** A gold ring that trails the pointer and grows over links/buttons.
 * Desktop with a precise pointer only (`pointer: fine`) — never shown on
 * touch devices — and skipped entirely under prefers-reduced-motion.
 *
 * Implemented as a plain requestAnimationFrame lerp loop (not GSAP) so
 * there's a single, easy-to-reason-about source of truth for position —
 * one ref holding current/target x/y/scale, nudged a fraction of the way
 * to its target every frame. It's mounted once in the root layout,
 * outside the page-transition tree, so it never remounts (and can't
 * "lose position") on route changes; and because the loop always derives
 * its next frame from the *current* position rather than replaying a
 * fixed-duration tween, there's nothing for a route change to interrupt
 * mid-animation. */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;

    const ring = ringRef.current;
    if (!ring) return;

    document.body.classList.add("custom-cursor-active");

    const state = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      scale: 1,
      targetScale: 1,
      hasMoved: false,
    };

    const POSITION_LERP = 0.2; // how quickly the ring catches up — higher = snappier
    const SCALE_LERP = 0.25;

    const onMove = (e: MouseEvent) => {
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      if (!state.hasMoved) {
        // First movement (or first after re-entering the window): snap
        // straight there instead of sliding in from the last position.
        state.x = e.clientX;
        state.y = e.clientY;
        state.hasMoved = true;
        ring.style.opacity = "1";
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button");
      state.targetScale = target ? 1.8 : 1;
    };

    const onLeaveWindow = () => {
      state.hasMoved = false;
      ring.style.opacity = "0";
    };

    let frameId: number;
    const tick = () => {
      state.x += (state.targetX - state.x) * POSITION_LERP;
      state.y += (state.targetY - state.y) * POSITION_LERP;
      state.scale += (state.targetScale - state.scale) * SCALE_LERP;
      ring.style.transform = `translate(${state.x}px, ${state.y}px) translate(-50%, -50%) scale(${state.scale})`;
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeaveWindow);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1100] hidden h-7 w-7 rounded-full border-2 border-brand-gold opacity-0 custom-cursor-ring"
    />
  );
}
