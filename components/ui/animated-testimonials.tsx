"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  /** Either a photo (`src`) or an `icon` — the card renders whichever is given. */
  src?: string;
  /** Falls back to `name` if omitted — pass real descriptive alt text when available. */
  alt?: string;
  icon?: LucideIcon;
};

/**
 * Source: 21st.dev / Aceternity UI "Animated Testimonials"
 * (https://21st.dev/@manuarora700/components/animated-testimonials),
 * added the shadcn way (copy-in, not an npm package) and then adapted:
 * - theme tokens swapped for this project's charcoal/ivory/gold palette
 * - autoplay now pauses on hover and when the tab is hidden
 * - the per-card random tilt is generated once (via an effect, after
 *   mount) instead of inline in JSX on every render, so it can't cause a
 *   server/client hydration mismatch or keep reshuffling already-settled
 *   cards
 * - `prefers-reduced-motion` drops the tilt/blur/bounce flourishes down
 *   to a simple opacity fade
 * - bigger (40px) arrow-button tap targets, gold styling
 * - an optional CTA link under the active quote
 */
export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
  autoplayInterval = 5000,
  ctaHref,
  ctaLabel = "Enquire Now",
  className,
  initialActiveIndex,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplayInterval?: number;
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
  /** Applied after mount (not as the initial `useState`, to avoid an
   * SSR/client hydration mismatch) — lets a caller deep-link to a
   * specific slide, e.g. from a URL hash. */
  initialActiveIndex?: number;
}) => {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  // Matches the server-rendered state (all zero) until the post-mount
  // effect below picks real values — see the note in the block comment.
  const [rotations, setRotations] = useState<number[]>(() => testimonials.map(() => 0));

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => index === active;

  // Only the active card and its immediate neighbours actually need their
  // photo loaded — the rest sit fully hidden underneath it. Without this,
  // every card in the deck (all `testimonials.length` of them) requested
  // its full-size image on mount, even though at most one is ever visible.
  const isNearActive = (index: number) => {
    const diff = Math.abs(index - active);
    return Math.min(diff, testimonials.length - diff) <= 1;
  };

  useEffect(() => {
    setRotations(testimonials.map(() => Math.floor(Math.random() * 21) - 10));
    // Intentionally keyed on length, not the array reference/contents —
    // re-randomizing the tilt every time a parent re-render happens to
    // produce a new (but equal) array would reshuffle already-settled cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testimonials.length]);

  useEffect(() => {
    if (
      typeof initialActiveIndex === "number" &&
      initialActiveIndex >= 0 &&
      initialActiveIndex < testimonials.length
    ) {
      setActive(initialActiveIndex);
    }
  }, [initialActiveIndex, testimonials.length]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!autoplay || isHovered || !isPageVisible) return;
    const interval = setInterval(handleNext, autoplayInterval);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, isHovered, isPageVisible, autoplayInterval, testimonials.length]);

  return (
    <div
      className={cn("mx-auto max-w-sm px-4 py-4 md:max-w-5xl md:px-8 lg:px-12", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <div className="relative h-72 w-full md:h-[26rem]">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src ?? testimonial.name}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: reduceMotion ? 0 : (rotations[index] ?? 0),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : reduceMotion ? 0 : (rotations[index] ?? 0),
                    zIndex: isActive(index) ? 999 : testimonials.length + 2 - index,
                    y: reduceMotion ? 0 : isActive(index) ? [0, -80, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: reduceMotion ? 0 : (rotations[index] ?? 0),
                  }}
                  transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 origin-bottom overflow-hidden rounded-md bg-brand-ivory-dim shadow-soft"
                >
                  {isNearActive(index) &&
                    (testimonial.icon ? (
                      <div className="flex h-full w-full items-center justify-center bg-brand-charcoal">
                        <span className="flex h-28 w-28 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10">
                          <testimonial.icon className="h-14 w-14 text-brand-gold-light" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                      </div>
                    ) : testimonial.src ? (
                      <Image
                        src={testimonial.src}
                        alt={testimonial.alt ?? testimonial.name}
                        fill
                        sizes="(min-width: 768px) 40vw, 90vw"
                        draggable={false}
                        className="object-cover object-center"
                      />
                    ) : null)}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-col justify-between py-4">
          <motion.div
            key={active}
            initial={{ y: reduceMotion ? 0 : 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduceMotion ? 0 : -20, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <h3 className="font-display text-3xl text-brand-ink md:text-4xl">{testimonials[active].name}</h3>
            <p className="mt-2 text-sm text-brand-ink-soft">{testimonials[active].designation}</p>

            {reduceMotion ? (
              <p className="mt-8 max-w-md text-lg leading-relaxed text-brand-ink-soft">{testimonials[active].quote}</p>
            ) : (
              <motion.p className="mt-8 max-w-md text-lg leading-relaxed text-brand-ink-soft">
                {testimonials[active].quote.split(" ").map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut", delay: 0.02 * index }}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            )}

            {ctaHref && (
              <Link
                href={ctaHref}
                className="btn-shine relative mt-8 inline-flex w-fit items-center overflow-hidden rounded-sm bg-gold-gradient px-6 py-3 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-gold transition-transform hover:-translate-y-0.5"
              >
                {ctaLabel}
              </Link>
            )}
          </motion.div>

          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="group/button flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient shadow-gold transition-transform hover:-translate-y-0.5"
            >
              <IconArrowLeft className="h-5 w-5 text-brand-charcoal transition-transform duration-300 group-hover/button:rotate-12" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="group/button flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient shadow-gold transition-transform hover:-translate-y-0.5"
            >
              <IconArrowRight className="h-5 w-5 text-brand-charcoal transition-transform duration-300 group-hover/button:-rotate-12" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
