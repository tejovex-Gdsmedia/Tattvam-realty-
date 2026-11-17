import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-text">404</p>
      <h1 className="mt-2 font-display text-4xl text-brand-ink">Page Not Found</h1>
      <p className="mt-3 max-w-md text-brand-ink-soft">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="btn-shine relative mt-6 inline-block overflow-hidden rounded-sm bg-gold-gradient px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-brand-charcoal shadow-[0_10px_26px_rgba(154,116,32,0.25)] transition-transform hover:-translate-y-0.5"
      >
        Back to Home
      </Link>
    </section>
  );
}
