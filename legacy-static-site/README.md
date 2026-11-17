# Tattvam Urban Realty — Website

Static 5-page website for Tattvam Urban Realty ("The Essence of Real Estate"),
built with plain HTML, CSS and vanilla JavaScript — no build step required.

## Folder structure

```
Tattvan website/
├── index.html          Home
├── about.html          About
├── services.html       Services (6 numbered blocks, with #anchors)
├── projects.html       Projects ("Coming Soon" placeholder)
├── contact.html        Contact (enquiry form + thank-you state)
├── css/
│   └── style.css       All styles (design tokens, layout, components)
├── js/
│   └── main.js         Mobile menu, scroll reveal, form validation, analytics events
├── assets/
│   └── logo.png         Brand logo (used in header, footer, favicon, OG image)
├── sitemap.xml
├── robots.txt
├── PLACEHOLDERS.md      Every placeholder value that needs replacing before launch
└── README.md            This file
```

## Running it locally

No build tools or dependencies are needed. Any static file server works. From
this folder, run one of:

```bash
python -m http.server 8000
```

```bash
npx serve .
```

Then open `http://localhost:8000` in a browser. (Opening `index.html` directly
by double-clicking also works for a quick look, but a local server is
recommended so relative paths and the Google Tag Manager/Fonts requests behave
exactly as they will in production.)

## Deploying to Hostinger

1. **Zip the contents** of this folder (not the folder itself — the zip should
   contain `index.html` at its root, not inside a subfolder).
2. Log in to **Hostinger hPanel** → **Websites** → select your domain/site →
   **File Manager** (or use an FTP client such as FileZilla with the FTP
   credentials from hPanel → **Files** → **FTP Accounts**).
3. Navigate to the `public_html` folder (this is the web root for your
   domain). If a default Hostinger placeholder page exists there, remove it.
4. Upload all files and folders from this project (`index.html`, `about.html`,
   `services.html`, `projects.html`, `contact.html`, `css/`, `js/`, `assets/`,
   `sitemap.xml`, `robots.txt`) directly into `public_html`, preserving the
   folder structure.
5. Visit your domain — the site should load at `/`, `/about.html`,
   `/services.html`, `/projects.html`, and `/contact.html`.
6. **Before going live**, work through every item in
   [`PLACEHOLDERS.md`](PLACEHOLDERS.md) — phone, WhatsApp, email, address,
   RERA number, social links, the real domain name (update it in every
   canonical/OG tag, `sitemap.xml`, and `robots.txt`), GA4/GTM IDs, and the
   webhook connection for the contact form.
7. Optional but recommended on Hostinger: enable **free SSL** (hPanel →
   **Security** → **SSL**) so the site serves over `https://`, and update all
   placeholder URLs accordingly (they already assume `https://`).

## What still needs the client's input

See [`PLACEHOLDERS.md`](PLACEHOLDERS.md) for the full list. In short:
phone/WhatsApp numbers, email, office address, RERA number, social media
links, the real domain, GA4/GTM IDs, a webhook URL for the contact form
(n8n or Pabbly Connect), and — if wanted later — founder/team details and
real project listings.
