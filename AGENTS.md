# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website of Dariya Nazarova (KBTU, Information Systems). Pages: index, education, activities, projects, contact, 404. No backend, no forms, no authentication, no tracking.

## Hard rules
- Every visible string must exist in **kk, ru and en** in `assets/js/i18n.js`, under the same key, and be referenced with `data-i18n` (or `data-i18n-attr="attr:key"` for attributes).
- Do not invent facts, achievements, grades or links. Do not add personal data (phone, address, ID numbers, grades, documents).
- No external CDNs, fonts, analytics or packages without an explicit request.
- Keep semantic HTML: one `<h1>` per page, landmarks (`header`, `nav`, `main`, `footer`), alt text for any image, visible focus styles.
- Respect `prefers-reduced-motion`.
- Files are UTF-8; `<html lang>` must match the active language.

## Commands
- Local preview: `python3 -m http.server 8000`
- No build step; deploy by uploading files to InfinityFree `htdocs/`.

## Conventions
- CSS: design tokens in `:root`, mobile breakpoint at 860px.
- JS: vanilla ES5-compatible, wrapped in an IIFE, `localStorage` access in try/catch.
- Commits: short imperative messages (`Add Kazakh translations for contact page`).

## Acceptance criteria (summary)
- Language switch works from every page and persists between pages.
- Layout works at 360px and 1280px widths without horizontal scrolling.
- No broken links or missing assets on the deployed HTTPS site.
