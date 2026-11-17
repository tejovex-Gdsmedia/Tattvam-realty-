"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";

export interface StackInteractorItem {
  num: string;
  title: string;
  description: string;
  clipId: "clip-original" | "clip-hexagons" | "clip-pixels";
  image: string;
  imageAlt: string;
}

/**
 * Source: 21st.dev "connoisseur-stack-interactor" (GSAP SVG clip-path
 * reveal), added the shadcn way and adapted:
 * - dark-mode/orange styling replaced with this site's charcoal/ivory/gold
 *   tokens (the site has no dark mode)
 * - `min-h-screen`/page-level padding removed — this is a section
 *   component embedded in an existing page, not a full standalone page
 * - `prefers-reduced-motion` skips the breathing/stagger-scale loop
 *   entirely and just shows the image at full scale, no animation
 * - the clip-path itself is applied via a static SVG attribute (not by
 *   the animation), so a failed/slow script never leaves the image
 *   invisible — it just shows clipped into shape without the loop
 * - added keyboard/tap support (not hover-only) and a description reveal
 *   per item, using the project's existing grid-template-rows accordion
 *   pattern
 */
export const StackInteractor = ({ items, className }: { items: StackInteractorItem[]; className?: string }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<SVGImageElement>(null);
  const mainGroupRef = useRef<SVGGElement>(null);
  const masterTl = useRef<gsap.core.Timeline | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const createLoop = (index: number) => {
    const item = items[index];
    const selector = `#${item.clipId} .path`;

    if (masterTl.current) masterTl.current.kill();

    if (imageRef.current) imageRef.current.setAttribute("href", item.image);
    if (mainGroupRef.current) mainGroupRef.current.setAttribute("clip-path", `url(#${item.clipId})`);

    if (prefersReducedMotion()) {
      gsap.set(selector, { scale: 1 });
      masterTl.current = null;
      return;
    }

    gsap.set(selector, { scale: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

    tl.to(selector, {
      scale: 1,
      duration: 0.8,
      stagger: { amount: 0.4, from: "random" },
      ease: "expo.out",
    })
      .to(selector, {
        scale: 1.05,
        duration: 1.5,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
        stagger: { amount: 0.2, from: "center" },
      })
      .to(selector, {
        scale: 0,
        duration: 0.6,
        stagger: { amount: 0.3, from: "edges" },
        ease: "expo.in",
      });

    masterTl.current = tl;
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      createLoop(0);
    }, containerRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => createLoop(activeIndex);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const selectItem = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    createLoop(index);
  };

  return (
    <div
      ref={containerRef}
      className={cn("flex w-full flex-col items-center gap-14 overflow-hidden md:flex-row md:justify-between md:gap-10", className)}
    >
      {/* LEFT: step list */}
      <div className="z-20 w-full md:w-1/2">
        <ul className="flex flex-col gap-8 md:gap-10">
          {items.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <li key={item.num}>
                <button
                  type="button"
                  onMouseEnter={() => selectItem(index)}
                  onFocus={() => selectItem(index)}
                  onClick={() => selectItem(index)}
                  aria-current={isActive ? "true" : undefined}
                  className="group block w-full text-left"
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={cn(
                        "mt-1 font-display text-2xl transition-colors duration-500 md:text-3xl",
                        isActive ? "text-brand-gold-dark" : "text-brand-ink-soft/65"
                      )}
                    >
                      {item.num}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={cn(
                          "font-display text-3xl leading-tight transition-colors duration-500 md:text-4xl",
                          isActive ? "text-brand-ink" : "text-brand-ink-soft/65"
                        )}
                      >
                        {item.title}
                      </h3>
                      <div
                        className="grid transition-[grid-template-rows] duration-500 ease-signature"
                        style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-3 max-w-md text-brand-ink-soft">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* RIGHT: animated clip-path image */}
      <div className="relative flex w-full justify-center md:w-1/2">
        <div className="absolute h-[120%] w-[120%] rounded-full bg-brand-gold/10 blur-[110px]" aria-hidden="true" />

        <svg
          viewBox="0 0 500 500"
          className="z-10 h-auto w-full max-w-[460px] drop-shadow-xl"
          role="img"
          aria-label={items[activeIndex].imageAlt}
        >
          <defs>
            <clipPath id="clip-original">
              <path
                className="path"
                d="M480.6,235H19.4c-6,0-10.8-4.9-10.8-10.8v-9.5c0-6,4.9-10.8,10.8-10.8h461.1c6,0,10.8,4.9,10.8,10.8v9.5C491.4,230.2,486.6,235,480.6,235z"
              />
              <path
                className="path"
                d="M483.1,362.4H16.9c-4.6,0-8.3-3.7-8.3-8.3v-1.8c0-4.6,3.7-8.3,8.3-8.3h466.1c4.6,0,8.3,3.7,8.3,8.3v1.8C491.4,358.7,487.7,362.4,483.1,362.4z"
              />
              <path
                className="path"
                d="M460.3,336.3H39.7c-17.2,0-31.1-13.9-31.1-31.1v-31.5c0-17.2,13.9-31.1,31.1-31.1h420.7c17.2,0,31.1,13.9,31.1,31.1v31.5C491.4,322.4,477.5,336.3,460.3,336.3z"
              />
              <path className="path" d="M459.2,196.2H40.8v-35c0-47.5,38.5-86,86-86h246.5c47.5,0,86,38.5,86,86V196.2z" />
              <path
                className="path"
                d="M441.9,424.9H58.1c-9.6,0-17.3-7.8-17.3-17.3v-37.4h418.5v37.4C459.2,417.1,451.5,424.9,441.9,424.9z"
              />
            </clipPath>

            <clipPath id="clip-hexagons">
              <rect className="path" x="20" y="20" width="200" height="280" rx="12" />
              <rect className="path" x="20" y="320" width="200" height="160" rx="12" />
              <rect className="path" x="240" y="20" width="240" height="140" rx="12" />
              <rect className="path" x="240" y="180" width="110" height="160" rx="12" />
              <rect className="path" x="370" y="180" width="110" height="160" rx="12" />
              <rect className="path" x="240" y="360" width="240" height="120" rx="12" />
            </clipPath>

            <clipPath id="clip-pixels">
              {Array.from({ length: 9 }).map((_, i) => (
                <rect
                  key={i}
                  className="path"
                  x={(i % 3) * 160 + 20}
                  y={Math.floor(i / 3) * 160 + 20}
                  width="140"
                  height="140"
                  rx="4"
                />
              ))}
            </clipPath>
          </defs>

          <g ref={mainGroupRef} clipPath={`url(#${items[0].clipId})`}>
            <image ref={imageRef} href={items[0].image} width="500" height="500" preserveAspectRatio="xMidYMid slice" />
          </g>
        </svg>
      </div>
    </div>
  );
};
