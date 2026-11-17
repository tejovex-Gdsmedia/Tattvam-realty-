# Placeholders to Replace Before Launch

Every placeholder value lives in **`data/site.ts`** — that's the single
source of truth the rest of the codebase imports from (`scripts/check-
placeholders.ts` fails the build if one of these literal values is found
hardcoded anywhere else). **Nothing below is a real fact, statistic,
award, testimonial, years of experience, or RERA number** — all of it must
be confirmed or supplied by the Tattvam Urban Realty team before launch.

## Contact details — `data/site.ts`

| Constant | Placeholder used | Used in |
|---|---|---|
| `PHONE_DISPLAY` / `PHONE_TEL` | `+91 00000 00000` | Header, Footer, StickyContactBar, Contact page, `lib/schema.ts` |
| `WHATSAPP_NUMBER` | `910000000000` | StickyContactBar, Contact page |
| `EMAIL` | `info@tattvamurbanrealty.com` | Footer, Contact page, `lib/schema.ts` |
| `ADDRESS` | `Address line 1, City, State — PIN` | Footer, Contact page, `lib/schema.ts` |
| `RERA_NUMBER` | `TODO — to be added once available` | Footer |
| `SOCIAL_LINKS.facebook/instagram/linkedin` | empty strings (render as `#`) | Footer, Contact page |

## Domain

`data/site.ts`'s `SITE_URL` defaults to `https://tattvamurbanrealty.com`
(also used by `middleware.ts`'s www→non-www redirect and
`.env.local.example`'s `NEXT_PUBLIC_SITE_URL`). Confirm the real domain
with the client, then update `NEXT_PUBLIC_SITE_URL` in `.env.local` (and
`middleware.ts`'s `CANONICAL_HOST` if it differs).

## Structured data (JSON-LD) — `lib/schema.ts`

`realEstateAgentSchema()`'s `address` object has `streetAddress`,
`addressLocality`, `addressRegion` and `postalCode` all marked `"TODO"` —
replace with the real, structured address once available. `sameAs` (social
profile URLs) is also empty pending `SOCIAL_LINKS`.

## Founder / team details

No founder, team member, or "about the people" content was added, since
none was provided. Add a team section to `/about` only once real names,
roles and (optionally) photos are supplied.

## Analytics — `.env.local`

- `NEXT_PUBLIC_GA_ID` — GA4 Measurement ID (e.g. `G-XXXXXXXXXX`). The
  GA4/GTM `<Script>` tags in `app/layout.tsx` only render if these env
  vars are set, so analytics is silently off until configured — no
  placeholder ID is baked into the code.
- `NEXT_PUBLIC_GTM_ID` — GTM container ID (e.g. `GTM-XXXXXXX`).

## Enquiry form webhook — `.env.local`

`ENQUIRY_WEBHOOK_URL` is empty by default. `app/api/enquiry/route.ts`
validates every submission server-side; if this env var is unset, it only
**logs** the enquiry to the server console and still returns success to
the browser (so the UI is fully testable without it). Set it to an n8n or
Pabbly Connect webhook URL before launch, or enquiries will not reach
anyone.

## Hero background and other media

`components/Hero.tsx`'s background video, plus the About/Home/Services
imagery, are now real **royalty-free stock** (Pexels — see `ASSETS.md`
for every file's source, licence, and the `ffmpeg` commands used to
compress them), not fabricated or hotlinked. They're a reasonable stand-in
for Tattvam's own brand photography/video, not a placeholder in the
"fake fact" sense — but they're still not the client's own property
photos. Swap any file under `public/media/` for the client's real
footage/photography once supplied; no animation code needs to change
(`HeroBackdrop` keeps the same `poster`/`<video>` structure either way).

## Logo source resolution

`public/logo.png` is 224×155px. `components/Logo.tsx` renders it at
36–56px tall across the header/footer/menu/intro-loader, which is well
within that resolution even at 2x device-pixel-ratio (up to ~112px tall
needed) — so no action is required. If the logo is ever needed
significantly larger (e.g. a full-bleed intro splash), ask the client for
a higher-resolution source file (SVG ideally, or a ≥600px-tall PNG) first.

## Favicon

`app/layout.tsx` points `icons.icon` at `/logo.png` directly (the real
logo, not square). For crisper browser-tab rendering, generate a proper
square favicon (32×32 / 512×512) from the logo and either add it as
`app/icon.png` (Next.js serves it automatically) or update the `icons`
entry.

## Project listings

`/projects` is intentionally a "Coming Soon" placeholder with no project
details, per the brief. Add real project content only once it is
supplied.

## Legacy static site

The original plain-HTML/CSS/JS build of this site (from before this
Next.js rebuild) is preserved under `legacy-static-site/` and is not part
of the Next.js app (excluded from `tsconfig.json` and ESLint). Delete that
folder once you've confirmed you no longer need it for reference.
