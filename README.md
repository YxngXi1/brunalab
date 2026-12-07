# Araujo David Lab website

Static website for the Araujo David Lab (neonatal liver immunology), Department of Biomedical and Molecular Sciences, Queen's University.

Plain HTML and Tailwind CSS, built from the Figma design. One small script (`assets/js/main.js`) runs the mobile menu and the contact form.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `research.html` | Research |
| `publications.html` | Publications |
| `team.html` | Meet the Team |
| `contact.html` | Contact |
| `404.html` | Not-found page |

## Develop

```sh
npm install
npm run dev     # rebuilds assets/css/styles.css as you edit
npm run build   # minified build; run before committing
```

Open any `.html` file in a browser, or run `python3 -m http.server 8000` and go to http://localhost:8000.

The built `assets/css/styles.css` is committed, so the site can be deployed as-is (Vercel: framework "Other", no build command, output directory `.`).

## Editing content

- **Header and footer** are repeated in every page. If you change the nav or contact details, change them in all `.html` files.
- **Images:** grey `[ ... ]` blocks are placeholders. Put photos in `assets/img/` and swap each block for an `<img>` with the same size classes (the hero and headshot have an example in a comment).
- **Publications:** copy an `<li>` in `publications.html`; the three newest also appear on `index.html`.
- **Lab members:** edit the cards in `team.html`.
- After adding new Tailwind classes, run `npm run build`.

## Contact form

There is no server, so "Send message" opens the visitor's email app with the message filled in. To send messages directly, point the form at a service like Formspree and remove the handler in `assets/js/main.js`.

## Before launch

- [ ] Replace the image placeholders with real images and photos.
- [ ] Fill in or remove the four "Name Here" lab member cards in `team.html`.
- [ ] Point "View on ResearchGate" (`publications.html`) at her profile; it currently runs a search.
- [ ] Check the details from the design that weren't verified online: email, Room 527, MSc/BSc, and the full author list of the 2024 paper.
