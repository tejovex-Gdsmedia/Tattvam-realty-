# Media Assets

Every photo and video below is from **Pexels** (pexels.com), downloaded directly
into `public/media/` (no hotlinking), then compressed locally with `ffmpeg`
before being committed. All are covered by the **Pexels License**
(https://www.pexels.com/license/): free for commercial and non-commercial use,
no attribution required, may be modified. Not permitted: reselling unaltered
copies, or implying endorsement by the people/brands shown. Photographer
attribution isn't required by the license and wasn't individually captured for
every photo during sourcing — the source URL for each asset is given below so
provenance can always be re-verified or attribution added if the client wants
it anyway.

None of these are final — they're tasteful placeholders matching the gold /
charcoal / ivory brand. Swap any of them for the client's own
photography/footage whenever it's available (see `PLACEHOLDERS.md`).

## Hero video

| File | Source | Notes |
|---|---|---|
| `public/media/hero-bg.mp4` | **Client-supplied**, not Pexels — a property-rendering clip provided directly by Tattvam Urban Realty (most recently `lib/hero .mp4`, 1280×720/24fps/7.9s with audio, 4.74MB) | Re-encoded with ffmpeg: same 1280×720 resolution (not upscaled), H.264 CRF 28, audio stream removed (muted), `+faststart`. **4.74MB → 1.5MB.** ~7.9s, loops. |
| `public/media/hero-bg-poster.jpg` | Extracted locally from the compressed video above (frame at 00:00:01), not a separate download | JPEG, ~130KB, used as the `<video poster>` so the hero never shows a blank frame before the video is ready. |

The previous Pexels sunset-skyline clip (video id 38697718) has been replaced,
and then replaced again with a newer client-supplied clip. The raw
client-supplied file is still sitting at `lib/hero .mp4` (note the space in
the filename, and the wrong folder — `lib/` is TypeScript code, not assets —
but harmless there, unused by the build); safe to delete once you've
confirmed the compressed copy above looks right, or move it into a raw-asset
folder outside the repo if you want to keep the uncompressed original.

## "How It Works" step images

| File | Step | Source |
|---|---|---|
| `public/media/process-1.jpg` | Share Your Need | https://www.pexels.com/photo/8292840/ |
| `public/media/process-2.jpg` | Get Expert Guidance | https://www.pexels.com/photo/8815870/ |
| `public/media/process-3.jpg` | Move Ahead Confidently | https://www.pexels.com/photo/33175650/ |

Resized to 1000px on the long edge and re-compressed with ffmpeg (`-q:v 4`) —
32–72KB each. These are served via a raw SVG `<image href>` (inside
`components/ui/connoisseur-stack-interactor.tsx`'s clip-path reveal), not
`next/image` — a masked/animated reveal like this needs to set the image
source imperatively via `setAttribute`, which `next/image`'s component
abstraction doesn't support. Same reasoning as the hero `<video>` tag above.

## Section images

| File | Used on | Source | Notes |
|---|---|---|---|
| `public/media/why-tattvam.jpg` | Home — "Why Tattvam" section | https://www.pexels.com/photo/8082328/ | Luxury home exterior. Resized to 1600px wide. |
| `public/media/about.jpg` | About page | https://www.pexels.com/photo/5816300/ | Advisors reviewing documents/charts. Resized to 1600px wide. |

## Service images (one per service, `/services`)

| File | Service | Source |
|---|---|---|
| `public/media/property-consultation.jpg` | Property Consultation | https://www.pexels.com/photo/8559996/ |
| `public/media/investment-advisory.jpg` | Investment Advisory | https://www.pexels.com/photo/8068654/ |
| `public/media/mortgage-loan.jpg` | Mortgage & Loan | https://www.pexels.com/photo/8815843/ |
| `public/media/business-project-finance.jpg` | Business & Project Finance | https://www.pexels.com/photo/4534504/ |
| `public/media/doorstep-loan-consultancy.jpg` | Doorstep Loan Consultancy | https://www.pexels.com/photo/8815820/ |
| `public/media/home-loan-assistance.jpg` | Home Loan Assistance | https://www.pexels.com/photo/4246267/ |

All six resized to 1200px wide and re-compressed with ffmpeg (`-q:v 4`,
roughly equivalent to ~80% JPEG quality) — originals ranged 160–430KB,
all now 57–112KB. (Services switched from photos to icons — see the
SERVICES section below; these six files are no longer referenced by any
page, kept only for reference/history.)

## Developer brand logos (`/projects` — "Brands")

Each file below is that developer's **own trademarked logo**, downloaded
directly from their official website (not a stock asset, not Tattvam's
property) — used here only to show a genuine business partnership/referral
relationship, the same way any real estate channel-partner page would.
Swap any of these for a higher-resolution or updated file the developer
supplies directly, and remove a brand's tile entirely if Tattvam's actual
relationship with them changes.

| File | Brand | Source |
|---|---|---|
| `public/media/brands/oberoi-realty.svg` | Oberoi Realty | https://www.oberoirealty.com |
| `public/media/brands/lodha.svg` | Lodha | https://www.lodhagroup.com |
| `public/media/brands/kalpataru.svg` | Kalpataru | https://www.kalpataru.com |
| `public/media/brands/hiranandani.png` | Hiranandani Group | https://www.hiranandani.com |
| `public/media/brands/wadhwa.png` | The Wadhwa Group | https://www.thewadhwagroup.com |
| `public/media/brands/k-raheja-corp.png` | K Raheja Corp | https://www.krahejacorp.com |
| `public/media/brands/sunteck.svg` | Sunteck Realty | https://www.sunteckindia.com (recoloured from white to `#1A1A1A` so the wordmark reads on our white card — the source file is a reversed/dark-background variant; shape/content unchanged) |
| `public/media/brands/lt-realty.webp` | L&T Emerald Isle (L&T Realty's own corporate logo — Emerald Isle is one of their projects, not a separate brand with its own mark) | https://www.lntrealty.com |
| `public/media/brands/dgs-group.webp` | DGS Group Builders & Developers | Supplied directly by the client — previously listed as a text-only "BGS" tile (see below) until the client confirmed the exact developer and provided its logo. |

Previously, this brand tile showed text only ("BGS") rather than guessing
between several unrelated companies using that name (a Chennai developer,
an unrelated Bangalore "BGS Properties," etc.) that couldn't be
confidently matched to the Mumbai developer Tattvam actually partners
with. The client has since confirmed it's DGS Group Builders & Developers
and supplied their logo directly, so the tile now uses that.

## Fonts (`app/fonts/`)

| File | Font | Source |
|---|---|---|
| `app/fonts/cormorant-garamond-variable.woff2` | Cormorant Garamond (headings), weights 500–700, latin subset | Google Fonts (fonts.gstatic.com) |
| `app/fonts/montserrat-variable.woff2` | Montserrat (body), weights 400–700, latin subset | Google Fonts (fonts.gstatic.com) |

Self-hosted via `next/font/local` in `app/layout.tsx`, rather than
`next/font/google`. Some build hosts (seen on this project's Hostinger
build) can't reach `fonts.googleapis.com`/`fonts.gstatic.com` at build
time, which crashes the Google font loader with "Cannot read properties
of null (reading '1')" — bundling the files directly removes that
dependency, and also drops one round-trip at request time. Both files
are variable fonts (Google serves one `.woff2` per subset covering a
weight range, not one per discrete weight), so `next/font/local`'s
`weight: "<min> <max>"` range syntax covers the weights actually used.
To update either font (e.g. a wider weight range or another subset), use
the same `curl -A "Mozilla/5.0" "https://fonts.googleapis.com/css2?family=<Font>:wght@<weights>&display=swap"`
CSS2 request, take the one `@font-face` block commented `/* latin */`,
and download its `src` URL.

## How these are served

Every image goes through `next/image` (automatic AVIF/WebP negotiation,
responsive `srcset`, lazy-loading below the fold) rather than a plain
`<img>`. The hero video is a plain `<video>` tag (muted, loop, playsInline,
autoPlay, with the poster above) since `next/image`/`next/video` don't apply
to video files — it's served as a static file from `public/`, already
pre-compressed, so no further runtime processing happens to it.

## Re-generating / replacing

Source files were deleted after compression (no raw-upload folder is kept in
the repo). To replace any asset: drop a new file at the same path in
`public/media/`, keeping the same filename so every component that
references it keeps working, or update the relevant `data/*.ts` / component
if the filename changes. For a new hero video, re-run roughly:

```bash
ffmpeg -i source.mp4 -vf "scale=1920:-2,fps=30" -c:v libx264 -preset slow -crf 28 -an -movflags +faststart public/media/hero-bg.mp4
ffmpeg -i public/media/hero-bg.mp4 -ss 00:00:02 -vframes 1 -vf "scale=1920:-2" -q:v 4 public/media/hero-bg-poster.jpg
```
