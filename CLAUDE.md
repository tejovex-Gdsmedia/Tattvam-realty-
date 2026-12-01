# Tattvam Urban Realty Website — Project Rules

> These rules apply to every session. Read before writing any code.

## BUSINESS DETAILS (see PLACEHOLDERS.md for what's still outstanding)
- Brand: Tattvam Urban Realty | Tagline: "The Essence of Real Estate"
- Domain (canonical, non-www): https://tattvamurbanrealty.com — TODO: confirm with client
- Phone/WhatsApp: +91 77339 59711 (primary) and +91 97690 30033 (secondary)
  | Email: info@tattvamurbanrealty.com
- Primary CTA: "Book a Consultation" (opens WhatsApp — `WHATSAPP_URL`)
- Secondary CTA: "Our Services"
- Audience: individuals, investors and businesses in Mumbai looking to
  buy, sell, lease or invest in residential, commercial or agricultural
  real estate

## PURPOSE
Transparent, personal, end-to-end guidance through property, investment
and financing decisions — "Tattvam" (essence) as the brand's core idea:
clarity and honesty over a hurried transaction.

## LOGO THEME
"Timeless Elegance" — derived from `public/tattwamlogo.png`. Royal gold
(gradient `#E8CF86` → `#C9A24B` → `#9A7420`), charcoal `#1A1A1A`, ivory
`#F8F6F0`. Thin gold rules, generous white space, subtle motion.

---

## SITE STRUCTURE

| Display Name | URL Slug |
|---|---|
| Home | / |
| About | /about |
| Services | /services |
| Brands | /projects |
| Contact | /contact |

Exactly these five pages. **Do not** add a blog, FAQ-as-its-own-page, or
extra service detail pages unless asked — the Services page covers all
four services via the animated card-stack carousel (`ServicesShowcase`/
`AnimatedTestimonials`, each card showing a real estate photo from
`data/services.ts`'s `image` field) with anchors.
`/projects` ("Brands") shows the developer brands Tattvam works with, not
a "Coming Soon" placeholder.

---

## STACK
- Next.js (App Router, TypeScript), no `src/` folder — `app/` is at the
  project root
- Tailwind CSS (`tailwind.config.ts`), tokens under the `brand` color key
- **Animation (updated — see ANIMATION-REFERENCE.md):** GSAP +
  ScrollTrigger (+ SplitText, Flip, CustomEase) for scroll-driven work —
  the pinned/scrubbed hero, section reveals, the mobile menu overlay
  timeline, the custom cursor — registered once in `lib/gsap.ts`
  (client-only) and run through `@gsap/react`'s `useGSAP` so every
  effect cleans up on unmount. Lenis (`components/SmoothScroll.tsx`)
  provides inertia scrolling, synced to `ScrollTrigger.update`. Framer
  Motion is kept, but scoped to simple mount/exit (the modal, the
  enquiry-form success state) and page-to-page transitions — never for
  scroll-driven or pinned effects. No jQuery.
- `next/font/local` (self-hosted, see ASSETS.md) for Cormorant Garamond
  (headings) and Montserrat (body) — not `next/font/google`, since some
  build hosts can't reach Google's font servers at build time
- `"use client"` only for interactive components (menu, modal, accordion,
  form, scroll-reveal wrapper) — every page is server-rendered by
  default, with real content in the initial HTML
- Contact form: `app/api/enquiry/route.ts` validates server-side and
  forwards to `ENQUIRY_WEBHOOK_URL` (n8n/Pabbly) if set; otherwise logs
  and still returns success so the UI is fully testable pre-launch

## URLS
- Lowercase, hyphenated, short slugs; no trailing slashes
- Redirect `www` → non-www apex (301), in `middleware.ts`
- All redirects defined in one place; single hop only

## METADATA & CANONICALS
- `metadataBase` = `NEXT_PUBLIC_SITE_URL` (see `.env.local.example`)
- Every page: unique title (50–60 chars), meta description (140–160
  chars), self-referencing canonical, via `lib/seo.ts`'s `buildMetadata()`
- Open Graph + Twitter card (`summary_large_image`)
- No default/template titles beyond the root layout's fallback

## INDEXING
- `app/sitemap.ts` generated from `data/site.ts`'s route list
- `app/robots.ts` pointing to the sitemap, disallowing `/api/`
- `app/not-found.tsx` → real HTTP 404
- No client-side redirects

## PERFORMANCE
- Install only dependencies actually used
- `next/image` everywhere, with explicit width/height; `priority` on the
  hero image only
- `next/font` with only the weights actually used
- Analytics scripts via `next/script` (`afterInteractive`)
- Targets: mobile LCP < 2.5s, CLS < 0.1, Lighthouse mobile 90+ across
  Performance/SEO/Accessibility/Best Practices

## HEADINGS & SEMANTICS
- Exactly one `<h1>` per page, logical heading order
- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`
- Descriptive alt text on every meaningful image; decorative icons get
  `aria-hidden`

## STRUCTURED DATA (JSON-LD) — `lib/schema.ts`
- `RealEstateAgent` / `LocalBusiness`: site-wide, in the root layout
- `BreadcrumbList`: every inner page
- `Service`: on `/services`, one entry per service
- No `Review`/`AggregateRating` — no real reviews exist yet

## ANIMATION RULES
- 200–700ms, ease-out (or the project's signature
  `cubic-bezier(0.6, 0.08, 0.02, 0.99)` for entrance/draw effects)
- Animate only `transform` and `opacity` (plus `grid-template-rows` for
  the FAQ-style accordion height, which is the one accepted exception)
- Every animation respects `prefers-reduced-motion: reduce`
- No animation may ever leave real content permanently invisible if a
  script fails — entrance effects that gate visibility use pure CSS
  (`animation: ... both`), not a JS class toggle, so they still resolve
  to their end state without JavaScript
- Counters, sliders and marquees ONLY where real content exists (brand
  logos, verified stats). None exist yet for Tattvam — do not invent
  numbers or add empty/placeholder sliders

## BRANDING & CONTENT
- Use the real logo (`public/tattwamlogo.png`) in the header and footer —
  never a redrawn version
- Gold is never used for small body text on the ivory background (fails
  WCAG AA) — reserve it for rules, icons, large headings and button
  backgrounds (paired with charcoal text, which passes AA easily)
- ORIGINAL copy only
- Do NOT invent: statistics, awards, testimonials, years of experience,
  or team/founder bios
- `/projects` ("Brands") lists the real developer brands Tattvam
  partners with, each with WhatsApp + email inquiry CTAs and that
  developer's own logo (fetched from their official site, or supplied
  directly by the client — see ASSETS.md)
- The RERA number is still a genuine placeholder (`data/site.ts`'s
  `RERA_NUMBER`) — everything else in that file (phone, WhatsApp, email,
  address, social links) is now the client's real, supplied data. Any
  *remaining* placeholder is still kept in `data/site.ts` and listed in
  `PLACEHOLDERS.md`; `scripts/check-placeholders.ts` must fail the build
  if an obvious placeholder pattern is found outside that file.

## SERVICES (exact names and order — `data/services.ts`)
1. Buy Property
2. Sell Property
3. Commercial Real Estate
4. New Launches

## WORKFLOW ORDER
1. Scaffold config + write this file first
2. `ANIMATION-REFERENCE.md` (reference-site inspection) before any UI code
3. SEO foundations (`lib/seo.ts`, `lib/schema.ts`, `app/sitemap.ts`,
   `app/robots.ts`, `app/not-found.tsx`, `middleware.ts`)
4. Build pages
5. `npm run build`, `npm run lint`, `npm run typecheck` — fix all errors
6. Screenshot every page at 390px and 1280px; check console errors
7. Lighthouse (mobile), recorded in `SEO_AUDIT.md`
8. List every TODO/placeholder still needed from the client

## COMMANDS
```bash
npm install
npm run dev            # http://localhost:3000
npm run build
npm run lint
npm run typecheck
npm run check-placeholders
```
