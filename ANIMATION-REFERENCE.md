# Animation Reference — tatvamdholerasir.com

Inspected live at desktop (1280px) and mobile (390px emulation) by reading the
rendered DOM, the page's own CSS/JS bundles, and the network requests the
page loads. This records **interaction patterns only** — no code, copy,
imagery or branding from the reference site is reused anywhere in the
Tattvam Urban Realty build.

## Libraries / techniques identified

| Library | Evidence | Used for |
|---|---|---|
| **GSAP 3** core + **ScrollTrigger**, **SplitText**, **Flip**, **Draggable**, **InertiaPlugin**, **TextPlugin**, **CustomEase** | `assets/npm/gsap/dist/*.min.js`, `gsap.registerPlugin(...)` in bundle | All scroll-driven animation, pinned scroll sections, text splitting, image-morph transitions |
| **Lenis** | `assets/npm/lenis/dist/lenis.min.js`, `new Lenis(...)` wired to `ScrollTrigger.update` via `gsap.ticker` | Smooth/inertia scrolling site-wide; also paused while the mobile menu is open |
| **Swiper** | `swiper-bundle.min.js/css`, a generic `data-swiper-class` driven wrapper (`global-swiper-*.js`) | Project cards slider, brand-logo slider, reviews/testimonials slider |
| **Custom marquee module** (built on GSAP, not a separate library) | `marquee-*.js` | Continuous horizontal logo/image strips, direction reverses with scroll direction |
| **Custom "drag-follower" module** | `drag-follower-*.js` | Custom circular "DRAG" cursor shown over a horizontally-draggable news/thoughts strip |
| **Fancybox** (`@fancyapps/fancybox`) | `jquery.fancybox.min.js/css` | "Download Brochure" / "Get In Touch" modal popups |
| **jQuery + jQuery Validation + Laravel `jsvalidation`** | `jquery-3.6.0`, `jquery.validate.min.js`, `jsvalidation.js` | Enquiry form validation |
| **reCAPTCHA v2/v3** | `recaptcha/releases/.../recaptcha__en.js` | Spam protection on the enquiry form |
| Plain `scroll` listener + class toggle | inline script at bottom of bundle (`navbar.classList.add('is-sticky')`) | Sticky header state (no library) |
| Plain `scroll` listener, `data-scrolling-direction` / `data-scrolling-started` attributes | `detect-scroll-direction-*.js` | Drives header hide/shrink behaviour and marquee direction |

## Animation table

| Section | Element | Trigger | Effect | Duration / Easing | Library / technique |
|---|---|---|---|---|---|
| Header | Navbar | Scroll > 50px | Adds `.is-sticky` class (compact state) | instant (CSS handles transition) | Plain JS `scroll` listener |
| Header | Hamburger icon | Click | Two bars morph into an "X" (`rotate` + `x`/`y` offsets); full-screen menu panel toggles `--is-active`; page scroll (Lenis) is stopped while open | ~0.3–0.4s per GSAP tween, default ease | GSAP timeline + Lenis `stop()/start()` |
| Hero | Headline / subheadline | Page load, then scroll (pinned) | Hero section is **pinned** for ~1 viewport of scroll; headline/subheadline slide out horizontally while a second "screen" crossfades in with a rotating clipped image, rotating ring line, and staggered CTA/description reveal | Multi-second scrubbed GSAP timeline (`scrub: 1.1`, individual tween durations 3–5s "virtual" seconds), ease mostly linear/scrub-driven | GSAP `ScrollTrigger` with `pin:true` |
| Hero | Scroll cue | Page load | Fades in with the rest of the first hero screen, fades out as the pin timeline progresses | part of the same scrubbed timeline | GSAP |
| About | Tagline / heading / image | Scroll into view (mobile only; desktop uses a different layout) | Line reveal (`yPercent` 100→0 + fade), word stagger (`xPercent` 20→0 + fade, 0.1s stagger), image scale-down (1.3→1) | `scrub:true`, trigger "top 80%" → "top top" | GSAP ScrollTrigger |
| "Why Dholera" (numbered 01–05 list) | Each list item | **Hover** on desktop (300ms delay before expanding), **click/tap** on mobile | One item expands/highlights while siblings collapse — a "hover accordion" | 300ms delay before trigger, CSS transition for the expand itself | Custom vanilla class (`data-hover-accordion-css-init`), no GSAP |
| "Why Dholera" imagery (center/left/right photos) | Scroll through section | Photos scale up from 0.8→1, rotate in from left/right (±5.875°), then **morph (FLIP)** into a new composed layout as the section ends | Scrubbed timeline, `Flip.fit()` for the morph, duration ~3–6 "virtual" seconds | GSAP ScrollTrigger + Flip plugin |
| "At a glance" stats ("Choice") | Stat numbers | Scroll trigger (`onEnter`, fires once — not scrubbed) | Count-up from 0 to target number over 1s, `+` suffix appended | 1000ms, linear `setInterval` step (16ms ticks) | Plain JS (not GSAP) |
| "At a glance" | Stat cards / heading | Scroll (scrubbed) | Fade + slide up (`yPercent` 50→0), staggered 0.1s | `scrub:1.2` | GSAP |
| Projects | Project cards | Scroll (load) | Swiper slider, loops, duplicates slides; active-slide fraction counter (`n/total`) synced to a secondary element | Swiper default `speed:800` | Swiper (via generic data-attribute wrapper) |
| Smart infrastructure | Heading / list | Scroll into view | Fade + slide | Standard ScrollTrigger reveal | GSAP |
| Brand logos ("Big brands") | Logo strip | Continuous (auto) + reacts to scroll direction | Infinite horizontal marquee; **reverses direction** when the user scrolls up vs down; a secondary scroll-scrubbed drift adds parallax | `duration` derived from strip width & speed, `ease: linear` for the loop; `scrub:0` for the drift | Custom marquee module (GSAP `xPercent` tween + `ScrollTrigger`) |
| FAQ ("Get answers from here") | Each question row | Click | Expand/collapse answer, `+` icon (implied rotate/swap) | Not GSAP — plain toggle, smooth via CSS | Vanilla JS class/attribute toggle |
| News / "Thoughts on things" | Horizontal strip | **Drag** (mouse/touch) | Custom circular cursor reading "DRAG" follows the pointer while hovering the draggable strip; strip itself is draggable | Instant follow (per animation frame) | GSAP Draggable/InertiaPlugin + custom cursor module |
| Gallery | Image strip | Continuous (auto) | Looping marquee of gallery images | linear, continuous | Same marquee module as logos |
| Modal | "Download Brochure" / "Get In Touch" | Click | Backdrop + panel fade/scale in; closable via `×`, backdrop click, or Escape | Fancybox defaults (~0.2–0.3s fade) | Fancybox (jQuery plugin) |
| Footer | Footer grid content | Scroll into view | Fade in; "back to top" button slides in from the right (`x:150→0`) simultaneously | `scrub:1.1` | GSAP |
| Footer | Copyright / terms / credit line | Scroll into view | Staggered fade + slide up, 0.2s each, 0.8s stagger offset | `scrub:1.1` | GSAP |
| Global | Call / WhatsApp buttons | None visible (always fixed) | Static fixed position, no entrance animation observed | — | Plain CSS `position:fixed` |
| Global | All page scrolling | Continuous | Smooth/inertia scroll replaces native scroll everywhere | `duration:1`, `wheelMultiplier:0.8` | Lenis |

## Step 2 — Likely-pattern checklist (confirmed against the live site)

| Pattern | Present? | Notes |
|---|---|---|
| Sticky header + full-screen menu overlay with animated open/close | **Confirmed** | Hamburger morphs to "X"; full-screen panel; page scroll stops while open |
| Hero with background video/image + entrance animation + scroll cue | **Confirmed** | Background **video**; pinned, multi-stage scrubbed entrance; scroll cue fades with it |
| Count-up counters in an "at a glance" stats block | **Confirmed** | "15 LACS" sq.ft sold, "3000+" satisfied clients — real numbers on their site |
| Project cards as a slider, with hover effects | **Confirmed** (slider, not timeline) | Swiper-based, looping; no distinct "timeline" layout found |
| Looping marquee for client logos | **Confirmed** | "Big Brands Associated with Dholera"; also reused for a gallery image strip |
| Testimonials slider | **Confirmed in code**, not visibly reached in the fetched viewport | `.reviews` / `.reviews-swiper-container` classes and a dedicated ScrollTrigger reveal exist in the bundle |
| FAQ accordion with smooth expand/collapse | **Confirmed** | "Get Answers From Here" — 5 questions, `+` toggle |
| Modal popups (brochure/enquiry) with fade and scale | **Confirmed** | "Download Brochure" and "Get In Touch" open a Fancybox modal |
| Fixed Call and WhatsApp bar, back-to-top button | **Confirmed** | "Call Now" / "Whatsapp" fixed buttons; footer "Back To Top" (slides in on scroll) |
| Section reveal-on-scroll effects | **Confirmed, extensively** | Almost every section uses a scrubbed GSAP ScrollTrigger reveal |

Nothing on the checklist was dropped — all ten patterns are genuinely present
on the reference site.

## What this means for the Tattvam Urban Realty rebuild

**Revision note (second pass):** the first pass of this rebuild deliberately
skipped the pinned/scrubbed hero and reproduced everything else with Framer
Motion + CSS only, reasoning that GSAP/Lenis were unnecessary weight for a
calmer lead-gen site. The client then explicitly asked for the GSAP +
ScrollTrigger + Lenis stack (matching the reference site's actual tools),
including the pinned hero — so this revision adopts that stack for every
scroll-driven effect, and narrows Framer Motion to simple mount/exit (the
modal, the enquiry-form success state) and page transitions, per
`CLAUDE.md`'s updated STACK section. Measured Lighthouse mobile scores after
this change: **Performance 94–99, Accessibility/Best Practices/SEO 100** on
every page (see `SEO_AUDIT.md`) — still comfortably inside budget.

Tattvam Urban Realty remains a **lead-generation consultancy site**, not a
scrollytelling land-project marketing site, so each pattern is still scoped
down to real content and the project's own rules (200–700ms for ordinary
moves, the signature ease for entrances/draws, `transform`/`opacity`/
`grid-template-rows` only, `prefers-reduced-motion` respected, nothing pinned
or scrubbed under reduced motion):

| Reference pattern | Tattvam Urban Realty implementation |
|---|---|
| Lenis smooth scroll synced to ScrollTrigger | `components/SmoothScroll.tsx` — mounted once in the root layout; skipped entirely under reduced motion (native scroll takes over), everywhere else synced via `gsap.ticker` |
| Pinned, scrubbed, multi-screen hero + SplitText | `components/Hero.tsx` — **desktop only** (`gsap.matchMedia("(min-width: 1024px)")`): screen 1 (headline/lead/CTAs) fades/slides out while screen 2 (the brand's own "Timeless Elegance" line) crossfades in, pinned for one extra viewport height, `scrub: 1`. The headline itself splits into words via `SplitText` and staggers in **on load** (not scroll-linked) on every breakpoint, including mobile, which otherwise just gets that load-in with no pin/scrub. The backdrop is now a **real, royalty-free background video** (muted/looped/compressed, poster frame, `preload="metadata"`, `fetchPriority="high"` — see `ASSETS.md`), not the earlier decorative SVG skyline; playback only starts in JS once reduced-motion is ruled out, so a reduced-motion visitor just sees the static poster forever |
| Gold line draws with scaleX | The hero eyebrow's rule line, via the same load-in GSAP timeline |
| Slow clip-path/scale reveal on the skyline/logo mark | The decorative gold ring, layered over the hero video, a one-time `clip-path: circle()` reveal on load (separate from its continuous ambient CSS pulse) |
| Section reveals ("top 80%", stagger) | `SectionReveal.tsx` — rewritten on `ScrollTrigger` (`start: "top 80%"`, `once: true`) instead of Framer's `whileInView`. Crucially, GSAP applies the hidden state itself at runtime via `fromTo` — the SSR'd markup carries no hidden/opacity-0 class, so content already renders fully visible if a script ever fails to run |
| Custom cursor (desktop, pointer:fine) | `components/CustomCursor.tsx` — a gold ring trailing the pointer via a plain `requestAnimationFrame` lerp loop (rewritten from an earlier `gsap.quickTo` version, which could drift/lag), scaling to 1.8× over links/buttons via event delegation. Mounted once in the root layout outside the page-transition tree, so it never remounts — and can't lose position — on route changes. Skipped on touch devices and under reduced motion; native cursor (`cursor: none` only while the ring is active) is the safe default until confirmed otherwise in JS |
| Hamburger → full-screen menu morph | `Header.tsx`'s two line spans morph into an "X" via GSAP (0.5s); `MobileMenu.tsx`'s overlay reveals (0.8s) with staggered links/CTA/contact/social, and pauses Lenis while open |
| Flip/layout transitions (tab/category filtering) | **Not implemented** — our Services page is an intentionally flat, numbered list (`CLAUDE.md`: "do not add... extra service detail pages"), not tabs/categories. `Flip` is registered in `lib/gsap.ts` and available, but adding a filter UI purely to showcase it would be scope creep the brief doesn't call for |
| Count-up "at a glance" stats | **Skipped** — no real, verified numbers exist yet for Tattvam |
| Marquee (partner/bank logos) | **Skipped** for third-party logos (none supplied) — but a **brand-name marquee** was added to the footer (our own name only, so no "real content" caveat applies), with the reference site's hover-colour-inversion |
| Testimonials slider | **Skipped** — no real testimonials exist |
| FAQ accordion | `FaqAccordion.tsx` on `/services` — pure CSS `grid-template-rows` (0fr → 1fr), the one accepted exception to transform/opacity-only in `CLAUDE.md` |
| Modal popups | `EnquiryForm` reused as a quick-enquiry `Modal` — Framer Motion fade + scale (simple mount/exit, so it stayed on Framer per the updated stack split), focus trap, ESC/backdrop close, pauses Lenis while open |
| Fixed Call/WhatsApp pulse + back-to-top wipe | `StickyContactBar.tsx` — `.cta-pulse-ring` (expanding box-shadow) on both buttons; back-to-top gets a `.back-to-top-wipe` background-wipe on hover |
| Button shine sweep / card gold top-border sweep | Pure CSS (`.btn-shine`, already-existing card hover) — every primary CTA across the site |
| Soft page-to-page transition | `PageTransition.tsx` — stayed on Framer Motion's `AnimatePresence` (fade + slight slide), per the updated stack split |
| Sticky header that shrinks on scroll | `Header.tsx` — unchanged, plain CSS/React state (no animation library needed for this one) |
| *(Not from the reference site — added separately)* Once-per-session logo reveal/intro loader | `components/IntroLoader.tsx` — logo wipes in via `clip-path`, tagline fades in, then the whole overlay fades out; gated on `sessionStorage` (once per session) and skipped entirely under reduced motion. Hard-capped at 2.3s, skippable (click/Escape/Enter/Space or an explicit "Skip" button), and never blocks SEO or content — it's a `fixed` overlay on top of already-rendered page content, decided with `useLayoutEffect` before first paint so there's no flash |

## A note on verifying the scroll-driven effects

`ScrollTrigger.update`/Lenis's `raf` loop and the pinned hero's scrub are all
driven by `requestAnimationFrame`. The automated browser-pane tool used to
test this build does not fire `rAF` callbacks at all (confirmed directly:
`requestAnimationFrame(cb)` never calls `cb`, even after a full second) — a
tooling limitation of that specific pane, not a code defect. Lighthouse
launches its own, separate, real headless Chrome process, which **does**
tick normally — and it reports clean scores (100 Best Practices, meaning no
thrown console errors, on every page) with the pin/scrub/Lenis code active.
Structural correctness was verified directly in the pane (a `.pin-spacer`
element exists once the desktop `matchMedia` branch runs, `aria-hidden`/
`aria-label` are set correctly by `SplitText`, the hamburger's line elements
carry the expected rotate/translate transform after toggling); the frame-by-
frame visual smoothness of the scrub itself should be spot-checked in a real
browser tab before launch.
