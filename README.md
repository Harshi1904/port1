# Chandra Harshitha — Portfolio (HTML / CSS / JS)

A modern, premium, fully responsive personal portfolio — glassmorphism, dark/light mode,
gradient backgrounds and smooth animations. Pure HTML5, CSS3 and ES6 JavaScript, with no
build step. Deploy it to GitHub Pages, Netlify or any static host.

## Folder structure

```text
portfolio/
├── index.html            # All sections (single page with anchor navigation)
├── manifest.json         # PWA manifest
├── sw.js                 # Service worker (offline caching)
├── README.md
└── assets/
    ├── css/style.css     # Design system, glass utilities, animations, responsive rules
    ├── js/main.js        # Theme, typing, counters, reveal, filters, particles, form
    ├── images/harshitha.jpg
    ├── icons/favicon.svg
    └── resume/Chandra-Harshitha-Resume.pdf
```

## Sections

Hero · About · Skills · Education · Experience · Projects · Certifications · Achievements ·
Services · Contact · Footer

## Features

- Glassmorphism dark theme with light mode toggle (saved to `localStorage`)
- Typing animation, animated counters, animated skill bars, scroll reveal
- Canvas particle background, aurora gradients, floating profile image
- Project filtering by category
- Contact form: EmailJS ready, `mailto:` fallback out of the box
- WhatsApp button, Google Maps embed, scroll-to-top, loading screen
- SEO meta tags, Open Graph / Twitter cards, JSON-LD Person schema, PWA support

## Run locally

Open `index.html` directly, or serve it (needed for the service worker):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Enable EmailJS (optional)

1. Add the SDK before `assets/js/main.js` in `index.html`:
   `<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>`
2. Fill in `publicKey`, `serviceId` and `templateId` in the `EMAILJS` object in `assets/js/main.js`.

## Deploy

- **GitHub Pages** — push the folder contents and enable Pages on the branch root.
- **Netlify** — drag and drop the `portfolio` folder; no build command needed.
