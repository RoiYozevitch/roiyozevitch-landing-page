# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Landing page (`index.html`) for Dr. Roi Yozevitch's personal brand, styled with a modular plain-CSS system in `Design/css/`. No build system, no framework — plain HTML/CSS with vanilla JS.

## Files

```
index.html                           # Page markup + the lecture-fetching/modal script
Design/css/                          # Modular stylesheets — index.css @imports all the others
Design/ref/                          # Reference screenshots the current design was based on
photos/yozevitch pr photo clean.jpg  # Hero/about portrait
photos/books/                        # Real book cover images (book-1.png..book-4.png), used in the Books section
apps-script/Code.gs                  # Google Apps Script — upcoming lectures API
Business Summary.md                  # Source of truth for all content and strategy
.claude/launch.json                  # Preview server config (npx serve on port 3456)
```

## Development

There is no build, lint, or test step — `index.html` is the deployed artifact as-is.

To preview locally, serve the directory:

```
npx serve -p 3456 .
```

This matches the config in `.claude/launch.json`.

## Design system

CSS lives in `Design/css/`, one file per component/section, all `@import`ed from `Design/css/index.css` (which also holds the root tokens/reset). `index.html` links only `index.css`.

**Palette**
- `--royal: #1E3AE0` — primary background (hero, dark sections)
- `--royal-dk: #16277A` — deep blue, gradients/shadows/footer
- `--sky: #6FA8FF` — light accent, borders/glow on dark backgrounds
- `--amber: #F5A623` — CTA pill buttons, highlight accents
- `--ink: #0B1330` — body text on white/light surfaces
- `--mist: #C7D6FF` — muted text on dark backgrounds

**Typography**
- Display / headings: `Baloo 2` (Google Fonts, 700/800) — rounded, heavy, bold energetic tone
- Body / UI: `Nunito Sans` (Google Fonts, 400/600/700)
- Script accent: `Caveat` (Google Fonts, 600) — used only for the "Roi Yozevitch" signature watermark in the About section

**Aesthetic direction:** bold, energetic, rounded — pill-shaped buttons everywhere, rounded cards, no hairline rules. Based on the reference screenshots in `Design/ref/`. The signature element is the low-opacity Caveat-script "Roi Yozevitch" watermark behind the About-section portrait, paired with the pill-button system as the recurring visual device.

## Page sections (top to bottom)

1. Fixed nav — logo left, links center, amber pill CTA button right
2. Hero — split grid: bold ALL-CAPS headline left, portrait right
3. Stats bar — royal blue, 4 rounded stat cards (icon + Baloo number + label)
4. "Who This Is For" — 3 rounded cards, amber top-border on hover
5. Services (`#services`) — 3 rounded cards; middle card has `.featured` class (flagship, royal background); no prices shown
6. About (`#about`) — 2-col: body text + credentials list, portrait with Caveat-script signature watermark
7. Video/quote banner — full-bleed rounded image panel with an italic Baloo pull-quote overlay
8. Media (`#media`) — YouTube stats and content pillars
9. Awards/credibility strip — 6 real facts (role, reach, series, etc.), not fabricated awards
10. Books (`photos/books/`) — 4 real book covers, each wrapped in a `.book-card` with a CSS `rotateY` tilt (alternating left/right) that straightens on hover
11. Testimonials — 3 rounded cards
12. Program mockup — tilted mockup card promoting the AI Adoption Program (a distinct offer from the books, not a book-promo stand-in)
13. Upcoming Lectures (`#upcoming-lectures`) — live from Google Calendar; hides if no events
14. CTA (`#contact`) — royal blue, email + WhatsApp + browse buttons
15. Footer — royal-dk, logo / nav links / copyright

## Key conventions

- `.section-pad` sets `padding: 96px 48px` on sections; `.section-inner` constrains width to `1120px` centered
- `.fade-in` / `.fade-in.visible` — IntersectionObserver drives scroll reveal; add this class to any new content blocks
- Prices are intentionally omitted from service cards
- WhatsApp link: `https://wa.me/123455667`
- Contact email: `yozevitch@gmail.com` (update to professional address when ready)
- Mobile breakpoint: `860px` — nav links hide, grid columns collapse to 1

## Dynamic upcoming lectures

The "Upcoming Lectures" section (`#upcoming-lectures`) fetches live from the "Shows and Lectures" Google Calendar via a Google Apps Script web app. No API key is exposed in the HTML.

**Architecture:**
- `apps-script/Code.gs` — deployed as a Google Apps Script web app; reads the calendar using the owner's credentials and returns JSON
- `index.html` — fetches from the Apps Script URL on page load, renders 2–4 upcoming events, hides the section if there are none

**Deployed Apps Script URL** (already wired into `index.html`):
`https://script.google.com/macros/s/AKfycbwVG3ZJrgNqo4xNbBLjFXRReq_dRbcBlbA_0nU9cklBGMfOA3vizMYVR2PGaERxdV37Iw/exec`

**GCP project:** "Lectures API" — project number `1056073744211`, linked to the Apps Script for OAuth consent.

**To update the script:** edit `apps-script/Code.gs`, paste the new code into script.google.com, then **Deploy → New deployment** (or **Manage deployments → edit** to update the existing one). Copy the new URL into `index.html` if it changes.

**Adding/removing lectures:** Add or delete events in the "Shows and Lectures" Google Calendar (`q2fugn32odlpbs882q5783mv88@group.calendar.google.com`). The page reflects changes on next load — no code changes needed.

**Event fields used:**
- `title` (calendar summary) → lecture title, displayed as-is (Hebrew or English)
- `start` → date and time on the card and in the modal
- `location` → shown beneath the date
- `description` → shown in the modal; URLs are auto-linked; defaults to empty if not set

**Lecture modal:** clicking any lecture row opens a modal overlay with full details (date, time, location, description with clickable links). Close via × button, backdrop click, or Escape key. Implemented with vanilla JS — no library.

**Security:** `title`, `location`, and `description` come from the calendar and are rendered via `innerHTML`, so they're untrusted input. `escapeHtml()` encodes `&`, `<`, `>`, `"`, and `'`. `linkify()` (used for `location`/`description`) must escape both the URL and label of any markdown-style `[label](url)` link it builds — it previously didn't, which let a calendar description inject HTML/JS into the modal. Keep both escaped if this function is touched again.

## Content source

All copy, statistics, offer descriptions, and strategic positioning come from `Business Summary.md`. Refer to it before editing any section copy.
