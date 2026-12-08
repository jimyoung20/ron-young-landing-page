# Ron Young — Personal Landing Page

A responsive, dependency-free HTML/CSS/JavaScript landing page built for **Ron Young** following the *Professional identity and networking* best practices.

## Files Included

- `index.html` — Semantic, accessible HTML5 page structure with SEO and Open Graph metadata
- `styles.css` — Responsive Vanilla CSS design system (warm paper, deep forest slate, brass accents; zero external fonts or libraries)
- `script.js` — Lightweight Vanilla JS for mobile navigation, active section highlighting, accessible image lightbox, downloadable networking vCard (`.vcf`), and an offline-friendly contact note composer
- `assets/` — Compressed, web-ready photographs and organization logos sourced from Ron Young's profiles

## Running Locally

No build step, server, or internet connection is required:

1. Download the folder (or unzip `ron-young-landing-page.zip`).
2. Double-click `index.html` to open it in any modern browser.

## Optional Customization

- **Add a direct email address:** Open `script.js` and set `CONTACT_CONFIG.publicEmail` (for example, `"ron@ron-young.me"`). This automatically enables the **Open in email app** button in the contact section and includes the email in the downloadable `Ron-Young.vcf` contact card.
- **Update portrait or photos:** Replace any file inside `assets/` using the same filename, or update the `src` path in `index.html`.
- **Deploy to `ron-young.me`:** Upload the folder contents directly to any static host (GitHub Pages, Cloudflare Pages, Netlify, or standard web hosting).
