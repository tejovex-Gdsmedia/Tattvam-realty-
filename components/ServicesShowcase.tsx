"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatedTestimonials, type Testimonial } from "@/components/ui/animated-testimonials";
import { services } from "@/data/services";

/** Presents the four services — in their existing `data/services.ts` order
 * and wording — through the "Animated Testimonials" component, repurposed
 * here as a service showcase rather than customer testimonials. Each card
 * shows a relevant real estate photo (`data/services.ts`'s `image`).
 *
 * Other parts of the site (`Footer.tsx`) link to `/services#<slug>`
 * expecting to land on a specific service — this renders one zero-height
 * anchor per slug (so the hash scroll still has somewhere to land) and,
 * once mounted, sets the carousel's active slide to match the hash,
 * since there's no longer a separate DOM section per service to jump
 * between. */
export function ServicesShowcase() {
  const items: Testimonial[] = useMemo(
    () =>
      services.map((service) => ({
        quote: service.description,
        name: service.name,
        designation: service.summary,
        src: service.image,
        alt: service.imageAlt,
      })),
    []
  );

  const [initialActiveIndex, setInitialActiveIndex] = useState<number | undefined>(undefined);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const index = services.findIndex((service) => service.slug === hash);
    if (index >= 0) setInitialActiveIndex(index);
  }, []);

  return (
    <div className="relative">
      {services.map((service) => (
        <span key={service.slug} id={service.slug} className="block h-0 scroll-mt-24" aria-hidden="true" />
      ))}
      <AnimatedTestimonials
        testimonials={items}
        autoplay
        autoplayInterval={5000}
        ctaHref="/contact"
        ctaLabel="Enquire Now"
        initialActiveIndex={initialActiveIndex}
      />
    </div>
  );
}
