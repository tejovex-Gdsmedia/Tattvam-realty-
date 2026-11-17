# SEO / Performance / Accessibility Audit

Audited against a local **production build** (`npm run build && npm run
start`), not the dev server — `next dev` ships unminified bundles and a
HMR websocket that massively inflate Lighthouse's Total Blocking Time, so
auditing it would have been misleading. Run with
`npx lighthouse <url> --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo`
(Lighthouse's default mobile emulation/throttling).

## Lighthouse scores (mobile)

### After the media/cursor/logo/intro-loader pass (current)
Added: hero background video + poster, About/Home imagery, one photo per
service on `/services`, the `requestAnimationFrame`-based cursor rewrite,
the header/footer/menu logo-sizing fix, and the once-per-session intro
loader.

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` (Home) | 85 | 100 | 100 | 100 | 3.9s | 0.001 | 150ms |
| `/about` | 97 | 100 | 100 | 100 | 0.8s | 0 | 160ms |
| `/services` | 88 | 100 | 100 | 100 | 3.5s | 0 | 130ms |
| `/projects` | 99 | 100 | 100 | 100 | 0.8s | 0 | 110ms |
| `/contact` | 99 | 100 | 100 | 100 | 0.8s | 0 | 90ms |

Accessibility/Best Practices/SEO stay a clean 100 everywhere. **Home and
Services now miss the 90+ Performance / LCP < 2.5s targets** — this is a
direct, known cost of two of this pass's explicit requirements, not an
oversight:

- **Home's LCP element is the hero `<video>`'s poster frame.** Its
  `lcp-breakdown-insight` shows the observed network timings are all
  small (TTFB ~10ms, resource load ~30-45ms, render delay ~135ms); the
  3.5-3.9s figure comes from Lighthouse's **simulated** mobile
  throttling (4x CPU slowdown + slow-4G modeling) applied to this
  session's heavier JS payload — GSAP + ScrollTrigger + SplitText +
  Flip + CustomEase + Lenis + Framer Motion, plus the new video element
  and cursor/intro-loader effects — not a specific broken resource.
  `mainthread-work-breakdown` reports ~2.9s of simulated main-thread
  work, which is where almost all of the budget goes.
- Two real, low-risk fixes were applied and kept (they measurably help
  and are good practice regardless of the score): the hero `<video>`
  now has `fetchPriority="high"` (Lighthouse's `lcp-discovery-insight`
  explicitly flagged this) and `preload="metadata"` instead of `"auto"`
  (so the 1.3MB video body no longer competes on the critical path —
  only the 94KB poster does); the first `/services` image now has
  `priority` (it was the page's actual LCP element but was defaulting
  to `next/image`'s lazy-loading, which Lighthouse flagged directly).
  The other five service images correctly stay lazy (they're below the
  fold).
- **Not fixed, and out of scope for this pass:** materially closing the
  rest of the gap would mean code-splitting/deferring GSAP's heavier
  plugins (`SplitText`, `Flip`, `CustomEase`) or re-architecting when
  Lenis/ScrollTrigger initialize relative to first paint — a
  stack-level change beyond "add media, fix the cursor/logo/intro
  loader," and the task's own instruction was explicitly not to change
  anything else. Flagged here for a future, separate pass if the 90+
  target is a hard requirement.
- CLS stays ~0 everywhere — the video/image additions don't introduce
  layout shift (explicit dimensions / `fill` inside a sized container
  throughout).

### After adding GSAP + ScrollTrigger + SplitText + Lenis + custom cursor
(previous pass — see `ANIMATION-REFERENCE.md`'s revision note)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` (Home) | 94 | 100 | 100 | 100 | 0.8s | 0.001 | 280ms |
| `/about` | 98 | 100 | 100 | 100 | 0.8s | 0 | 180ms |
| `/services` | 99 | 100 | 100 | 100 | 0.8s | 0 | 150ms |
| `/projects` | 99 | 100 | 100 | 100 | 0.8s | 0 | 100ms |
| `/contact` | 99 | 100 | 100 | 100 | 0.8s | 0 | 140ms |

All five pages still clear the **90+ / LCP < 2.5s** target, with real
margin. Home dipped from 99 to 94 (still comfortably above target) —
the cost of registering GSAP + ScrollTrigger + SplitText + Flip +
CustomEase, running `gsap.matchMedia`, splitting the headline, and
setting up the pinned ScrollTrigger all on the heaviest page. Lighthouse's
own breakdown for Home: ~52KiB of unused JavaScript (parts of the GSAP
bundle — `Flip`/`CustomEase` are registered site-wide via `lib/gsap.ts`
but only lightly used) and ~4.4s of main-thread work. This is an accepted,
explicit trade-off of the requested stack, not an oversight — every page
uses `SectionReveal` (GSAP-based) and the GSAP-driven header/menu, so
there is no route that genuinely *doesn't* need the library, which is why
it isn't dynamically imported per-route. CLS is 0–0.001 everywhere (no
real layout shift — the pinned hero's `.pin-spacer` reserves its own
space; nothing else shifts content as it loads).

### Before that change (first pass — Framer Motion + CSS only)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` (Home) | 99 | 100 | 100 | 100 | 0.8s | 0 | 100ms |
| `/about` | 97 | 100 | 100 | 100 | 0.8s | 0 | 190ms |
| `/services` | 95 | 100 | 100 | 100 | 0.8s | 0 | 250ms |
| `/projects` | 100 | 100 | 100 | 100 | 0.8s | 0 | 90ms |
| `/contact` | 100 | 100 | 100 | 100 | 0.8s | 0 | 80ms |

Kept here for a fair before/after comparison of the stack change's actual
cost — about 3–5 Performance points on average, zero cost to
Accessibility/Best Practices/SEO (still a clean 100 across the board).

## Issues found and fixed during this audit

Real, confirmed issues caught and fixed across these audit passes (not
just theoretical):

1. **Gold text on ivory/white failed WCAG AA contrast.** `brand.gold-dark`
   (`#9A7420`) was being used as the *text* color for eyebrow labels
   ("WHAT WE DO", "HOW IT WORKS", etc.), the "LEARN MORE" service-card
   links, required-field asterisks, and the floating-label active state —
   all at 12–14px, where AA requires 4.5:1 and this combination measured
   ~3.97–4.29:1. This is exactly the mistake `CLAUDE.md`'s own rule warns
   against ("gold is never used for small text on ivory"), caught by
   actually running the audit rather than assuming the rule was followed.
   **Fix:** added `brand.gold-text` (`#7A5B1A`, ~5.8:1 on ivory/white) in
   `tailwind.config.ts` and switched every text usage to it, leaving gold
   on icons, borders, rules and button backgrounds (which have their own,
   already-passing contrast) untouched.
2. **The outlined "01/02/03" step numbers** (`ProcessSteps.tsx` and the
   numbered service sections on `/services`) used a 1.5px `#C9A24B`
   text-stroke on ivory at 48–60px — large text, so only 3:1 is required,
   but the measured ratio was 2.21:1. **Fix:** same color swap, to
   `#7A5B1A`, which also clears the large-text threshold. (The `/services`
   instance wasn't actually flagged by the Home-page audit run, because
   its `SectionReveal` wrapper hadn't entered the viewport yet when
   Lighthouse's single-pass scan ran, and axe-core skips contrast checks
   on elements at `opacity: 0` — so it was fixed anyway, since the
   underlying color pair is identical and would fail for a real user who
   scrolls to it.)
3. **Invalid heading order in the footer.** `Footer.tsx` used `<h4>` for
   the "Explore" / "Services" / "Contact" column labels with no `<h3>`
   anywhere on the page, which Lighthouse's `heading-order` audit flags
   (heading levels must not skip). **Fix:** those are visual labels for a
   link group, not real sectioning headings, so they're now `<p>` tags
   with the same styling — the heading outline on every page is now a
   clean `h1 → h2` (→ `h3` on `/services`' per-service `h2`s, which is
   fine; it just means that page's body has no deeper nesting).
4. **Modal auto-focus landed on the close (×) button**, not the first
   form field, because the close button is first in the DOM inside the
   modal panel and the focus-trap's "focus the first focusable element"
   query matched it. Found during manual testing, not Lighthouse — not an
   automated-audit category, but a real keyboard/screen-reader UX bug.
   **Fix:** `Modal.tsx` now queries `input`/`select`/`textarea` first
   (excluding the honeypot, which has `tabindex="-1"`) and only falls
   back to any `button` if the panel has no real field.
5. **Double-branded page titles.** `app/layout.tsx`'s title template
   (`%s | Tattvam Urban Realty`) was being appended to every page title
   returned by `buildMetadata()`, which already includes the brand name —
   producing titles like "About Us | Tattvam Urban Realty — The Essence
   of Real Estate | Tattvam Urban Realty". **Fix:** `lib/seo.ts` now
   returns `title: { absolute: title }`, which bypasses the parent
   template entirely.
6. **Logo was never actually respecting its callers' height classes.**
   `Logo.tsx` baked in a default `className="h-auto w-auto"`. Because
   Tailwind utilities of the same kind (two `height` utilities, here
   `h-auto` and whatever the caller passed — `h-10`, `h-14`, `h-9`,
   `h-20`) resolve by their position in Tailwind's generated
   stylesheet, not by the order of class names in the JSX string,
   `h-auto` was silently winning over the `h-10`/`lg:h-14` classes
   `Header.tsx` passed in — so the header logo was rendering at
   whatever intrinsic size `next/image` happened to pick for that
   breakpoint (measured 77.5px tall at 390px width — nearly double the
   intended 40px) instead of the spec'd 36-44px / 44-56px range. Footer
   and the mobile-menu logo were unaffected only because their own
   passed-in height already happened to be the one Tailwind's internal
   order favored — inconsistent and fragile either way. **Fix:**
   `Logo.tsx` now only defaults to `w-auto` (so the image still scales
   proportionally, never stretches) and leaves `h-*` entirely to the
   caller, since every call site (`Header`, `Footer`, `MobileMenu`,
   `IntroLoader`) already passes an explicit height. Verified at both
   390px and 1280px after the fix: header 40px/56px, footer 44px,
   mobile-menu overlay 36px — all within spec.
7. **`Window.lenis` type collision.** The `lenis` package itself declares
   a global `Window.lenis` type (for its own devtools hook) with a
   different shape than our own "expose the instance so the mobile menu
   can pause it" idea — attaching our instance to that same global
   failed to typecheck. **Fix:** a small module-level singleton
   (`lib/gsap.ts`'s `setLenisInstance`/`getLenisInstance`) instead of
   touching `window` at all.

## Manual checks

- **One `<h1>` per page, unique title/description/canonical per page** —
  verified by fetching all 5 routes and checking the rendered HTML
  directly (see table below).
- **`sitemap.xml`** — all 5 routes present with correct `changefreq` /
  `priority` from `data/site.ts`.
- **`robots.txt`** — `Allow: /`, `Disallow: /api/`, points at the
  sitemap.
- **JSON-LD** — validated as parseable JSON on every page:
  `RealEstateAgent` + `WebSite` (site-wide, in the root layout),
  `BreadcrumbList` (every inner page, via `PageHero`), 6×`Service` +
  `FAQPage` (on `/services`).
- **Console** — zero errors/warnings on any page in the browser console
  across Home, About, Services, Projects, Contact (dev and prod).
- **`npm run build` / `npm run lint` / `npm run typecheck`** — all clean,
  zero errors or warnings.
- **`scripts/check-placeholders.ts`** — passes; no hardcoded placeholder
  literal exists outside `data/site.ts`.

| Page | Title | Canonical | H1 count |
|---|---|---|---|
| `/` | Tattvam Urban Realty \| Premium Real Estate, Investment & Loan Consultancy | `https://tattvamurbanrealty.com` | 1 |
| `/about` | About Us \| Tattvam Urban Realty — The Essence of Real Estate | `.../about` | 1 |
| `/services` | Our Services \| Tattvam Urban Realty | `.../services` | 1 |
| `/projects` | Projects \| Tattvam Urban Realty — Coming Soon | `.../projects` | 1 |
| `/contact` | Contact Us \| Tattvam Urban Realty | `.../contact` | 1 |

## Not covered by this audit

- **Real deployed-domain Lighthouse run.** This was run against
  `localhost:3100`, not a public URL — field data (CrUX), real network
  conditions, and a CDN's actual cache/compression behavior will differ
  slightly. Re-run once deployed.
- **Screen-reader walkthrough.** Lighthouse's accessibility score checks
  automatable rules (contrast, labels, heading order, ARIA attributes,
  etc.) — it does not replace an actual screen-reader pass (NVDA/VoiceOver)
  through the mobile menu, modal, and FAQ accordion.
- **Real GA4/GTM firing.** `NEXT_PUBLIC_GA_ID`/`NEXT_PUBLIC_GTM_ID` are
  unset in this environment, so the analytics `<Script>` tags don't
  render at all (by design — see `PLACEHOLDERS.md`) and weren't tested
  live.
- **Frame-by-frame smoothness of the pinned hero scrub, Lenis inertia,
  and the custom cursor's trailing follow.** These are all driven by
  `requestAnimationFrame`, and the automated tool used to test this
  build does not fire `rAF` callbacks at all in its browser pane (a
  tooling limitation, confirmed directly — not a code defect; see
  `ANIMATION-REFERENCE.md`'s closing note). Lighthouse's own, separate
  headless Chrome process ticks normally and reports clean scores with
  this code active, and the structural setup (`.pin-spacer`, correct
  transforms after state changes, etc.) was verified directly — but the
  actual visual smoothness of the scrub/inertia/cursor-follow should
  still get one spot-check in a real, foregrounded browser tab before
  launch.
