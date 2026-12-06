# Personal website — Dariya Nazarova

Personal portfolio website made for **Software Engineering, TSIS #01 (KBTU)** with a documented vibe-coding workflow.

- Languages: **Kazakh, Russian, English** (switcher on every page, choice saved in `localStorage`, kept in links via `?lang=`)
- Pages: Home, Education, Activities, Projects & plans, Contact (+ privacy statement), 404
- Tech: semantic HTML5, plain CSS (no framework), vanilla JavaScript; no external libraries, no cookies, no forms, no backend
- Hosting: InfinityFree free subdomain over HTTPS
- Live URL: see `04_Demo.txt` in the submission

## Structure
```
index.html, education.html, activities.html, projects.html, contact.html, 404.html
assets/css/style.css     styles, responsive layout, animations
assets/js/i18n.js        all text in kk / ru / en
assets/js/main.js        language switching, mobile menu, reveal animations
assets/favicon.svg
.htaccess                HTTPS redirect, UTF-8, custom 404
docs/diagrams/*.mmd      Mermaid source: sitemap, sequence, component diagrams
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and open http://localhost:8000.

## Deploy (InfinityFree)
1. Create an account and a free subdomain at infinityfree.com, enable the free SSL certificate.
2. Open File Manager (or FTP), go to `htdocs/`, upload every file and folder except `docs/` and `.git/`.
3. Open the `https://` URL and check all three languages on desktop and mobile.

## Editing text
All visible text lives in `assets/js/i18n.js`. The HTML holds English as a fallback when JavaScript is off. Keep the same keys in all three languages.

## License
Code: MIT (see `LICENSE`). Text content © Dariya Nazarova. No third-party images, fonts or libraries are used.
