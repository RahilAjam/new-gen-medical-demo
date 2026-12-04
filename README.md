# New Gen Medical Service — demo site

Static site for the Dr Lal PathLabs patient service centre at Bhatar, Bardhaman.
No frameworks, no build step, no external JavaScript.

```
index.html   shell + metadata (loads data.js, then script.js)
data.js      every business detail; edit this for a new centre
script.js    builds the page from data.js
style.css    all styling, colours as variables at the top
images/      favicon mark (SVG)
```

## How to use it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 4317
```

## What is real

Taken from the Google Maps listing on 2 December 2026:

- name, address, PIN, plus code
- phone `+91 80 3783 7648` (Dr Lal's line, not the centre's mobile)
- hours: Mon–Sat 7 AM–7 PM, Sun 7 AM–12 PM
- rating 5.0 from 9 reviews
- map link, coordinates, place ID
- SwasthFit packages (from the Dr Lal locator page for centre 569409)

## What is a placeholder

Search `data.js` for `[`:

- `business.mobile` — the centre's own number
- `business.whatsapp` — set to `919000000000`; replace before the pitch
- `business.credit` — your name and number for the footer
- `reviews.items` — three `[Add real review]` blocks
- `business.licenceNote` — confirm the wording with the client

## Checks already run

- no horizontal overflow at 360, 390, 768 and 1280 px
- Lighthouse: accessibility 100, best practices 100, SEO 100
- every link resolves, no console errors
- tap targets 44 px or taller on mobile

## Rules followed

- one Google font (Fraunces) with a system fallback
- one accent colour (`--accent` in `style.css`) plus paper neutrals
- no invented reviews, prices, doctors or claims
- Enquiry buttons open WhatsApp with a prefilled message

## Deploy

This is a plain static site — no build step, no framework, no external JS. Push the folder to GitHub and enable GitHub Pages in the repository settings (source: main branch, root `/`), or serve it anywhere static files are hosted.

The remote is configured as `origin` → `https://github.com/RahilAjam/new-gen-medical-demo.git`.

Before the pitch, replace the placeholders in `data.js` (search for `[`):

- `business.mobile` — the centre's own mobile number
- `business.whatsapp` — real WhatsApp number, country code first, no spaces
- `business.credit` — your name and number for the footer note
- `reviews.items` — real Google reviews (the `[Add real review]` blocks stay visible until replaced)
