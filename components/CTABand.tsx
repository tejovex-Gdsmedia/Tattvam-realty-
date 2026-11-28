import Link from "next/link";
import { SectionReveal } from "./SectionReveal";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/data/site";

interface CTABandProps {
  title: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Opt-in only — every other page's CTABand keeps the plain static
   * gradient. When true: the gold background sheens slowly and the
   * primary button pulses (reusing the existing `.cta-pulse-ring`
   * class already used by StickyContactBar) in addition to its shine. */
  animated?: boolean;
}

export function CTABand({
  title,
  body,
  primaryLabel = "Book a Consultation",
  primaryHref = WHATSAPP_URL,
  secondaryLabel,
  secondaryHref,
  animated = false,
}: CTABandProps) {
  const primaryClassName = cn(
    "btn-shine relative overflow-hidden rounded-sm bg-brand-charcoal px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-black",
    animated && "cta-pulse-ring"
  );
  const isExternal = /^https?:\/\//.test(primaryHref);

  return (
    <section className={cn("bg-gold-gradient py-20 text-center text-brand-charcoal", animated && "cta-gradient-shift")}>
      <SectionReveal className="mx-auto max-w-2xl px-5">
        <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] text-brand-charcoal">{title}</h2>
        <p className="mx-auto mt-3 max-w-lg text-lg leading-relaxed text-[#3a2f12]">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {isExternal ? (
            <a href={primaryHref} target="_blank" rel="noopener noreferrer" className={primaryClassName}>
              {primaryLabel}
            </a>
          ) : (
            <Link href={primaryHref} className={primaryClassName}>
              {primaryLabel}
            </Link>
          )}
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="rounded-sm border border-brand-charcoal/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-charcoal transition-colors hover:bg-brand-charcoal/10"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
