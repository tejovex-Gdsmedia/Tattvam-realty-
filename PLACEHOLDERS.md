# Placeholders to Replace Before Launch

Most contact details below are now the client's real, supplied data —
only the items still marked outstanding need anything further. Every
value still lives in **`data/site.ts`**, the single source of truth the
rest of the codebase imports from (`scripts/check-placeholders.ts` fails
the build if an obvious placeholder pattern is found hardcoded anywhere
else).

## Contact details — `data/site.ts`

| Constant | Status | Used in |
|---|---|---|
| `PHONE_DISPLAY` / `PHONE_TEL` (primary, +91 77339 59711) | real | Header, Footer, StickyContactBar, Contact page, `lib/schema.ts` |
| `PHONE_DISPLAY_2` / `PHONE_TEL_2` (secondary, +91 97690 30033) | real | Footer, Contact page |
| `WHATSAPP_NUMBER` / `WHATSAPP_NUMBER_2` | real | StickyContactBar, Contact page, `/projects` brand cards |
| `EMAIL` | real | Footer, Contact page, `lib/schema.ts`, `/projects` brand cards |
| `ADDRESS` | real | Footer, Contact page, `lib/schema.ts` |
| `RERA_NUMBER` | **still outstanding** — `TODO — to be added once available` | Footer |
| `SOCIAL_LINKS.facebook` / `.instagram` | real | Header/Footer/Contact (opens in a new tab) |
| `SOCIAL_LINKS.linkedin` | **still outstanding** — empty string; Header/Footer/Contact simply omit the icon when empty, rather than linking to `#` | — |

## Domain

`data/site.ts`'s `SITE_URL` defaults to `https://tattvamurbanrealty.com`
(also used by `middleware.ts`'s www→non-www redirect and
`.env.local.example`'s `NEXT_PUBLIC_SITE_URL`). Confirm the real domain
with the client, then update `NEXT_PUBLIC_SITE_URL` in `.env.local` (and
`middleware.ts`'s `CANONICAL_HOST` if it differs).

## Structured data (JSON-LD) — `lib/schema.ts`

`realEstateAgentSchema()`'s `address` object and `sameAs` (social profile
URLs) now reflect the real, supplied data — nothing outstanding here.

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

## Enquiry form → Google Sheet — `.env.local`

The "Send Enquiry" form now posts to `app/api/submit-enquiry/route.ts`,
which appends each enquiry (Timestamp, Name, Phone, Email, Message) as a
row to the client's Google Sheet. `GOOGLE_SHEETS_CLIENT_EMAIL` and
`GOOGLE_SHEETS_PRIVATE_KEY` are empty by default — until a service account
is created and shared on the sheet (see `.env.local.example` for the
exact steps), submissions are only **logged** to the server console and
still return success to the browser (so the UI is fully testable
without it). `ENQUIRY_WEBHOOK_URL` still works too, as an *additional*
forward (n8n/Pabbly) alongside the sheet — leave it empty if the sheet is
the only destination needed.

The older `app/api/enquiry/route.ts` (webhook-only) is no longer called
by the form but was left in place rather than deleted.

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

`public/tattwamlogo.png` is 1610×977px — `components/Logo.tsx` renders it
at up to ~68px tall across the header/footer/menu/intro-loader, well
within that resolution even at 2x device-pixel-ratio, so no action is
required.

## Favicon

`app/layout.tsx` points `icons.icon` at `/tattwamlogo.png` directly (the
real logo, not square). For crisper browser-tab rendering, generate a
proper square favicon (32×32 / 512×512) from the logo and either add it as
`app/icon.png` (Next.js serves it automatically) or update the `icons`
entry.

## Project listings

`/projects` ("Brands We Work With") now lists the real developer brands
Tattvam partners with. The brand tiles are styled text cards, not fetched
developer logos (those are third-party trademarks) — swap in the real
developer logo image assets here if/when Tattvam is able to supply them.

## Legacy static site

The original plain-HTML/CSS/JS build of this site (from before this
Next.js rebuild) is preserved under `legacy-static-site/` and is not part
of the Next.js app (excluded from `tsconfig.json` and ESLint). Delete that
folder once you've confirmed you no longer need it for reference.
