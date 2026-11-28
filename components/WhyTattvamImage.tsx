"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { Logo } from "./Logo";

/** The "Why Tattvam" image card's hover behaviour, split out from
 * WhyTattvam.tsx (a plain Server Component) so only this small piece pays
 * for client JS. On top of the existing CSS zoom-on-hover, the image
 * drifts a few px opposite the cursor for a subtle parallax feel —
 * skipped entirely for touch/coarse pointers and prefers-reduced-motion,
 * where the card is simply static. */
export function WhyTattvamImage() {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      const imgWrap = imgWrapRef.current;
      if (!card || !imgWrap) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (reduceMotion || !canHover) return;

      const moveX = gsap.quickTo(imgWrap, "x", { duration: 0.6, ease: "power3.out" });
      const moveY = gsap.quickTo(imgWrap, "y", { duration: 0.6, ease: "power3.out" });

      const handleMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        moveX(relX * -16);
        moveY(relY * -16);
      };
      const handleLeave = () => {
        moveX(0);
        moveY(0);
      };

      card.addEventListener("mousemove", handleMove);
      card.addEventListener("mouseleave", handleLeave);
      return () => {
        card.removeEventListener("mousemove", handleMove);
        card.removeEventListener("mouseleave", handleLeave);
      };
    },
    { scope: cardRef }
  );

  return (
    <div
      ref={cardRef}
      className="group relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-md bg-brand-charcoal-soft p-10"
    >
      <div ref={imgWrapRef} className="absolute inset-[-12px]">
        <Image
          src="/media/why-tattvam.jpg"
          alt="A luxury home exterior with a landscaped garden"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-brand-charcoal/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(201,162,75,0.05)_0_2px,transparent_2px_36px)]"
      />
      <span className="relative z-10 flex items-center justify-center rounded-md bg-white px-6 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        <Logo className="w-[min(180px,50%)]" />
      </span>
    </div>
  );
}
