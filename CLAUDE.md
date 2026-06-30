# Landing Page — Dr. Roi Yozevitch

Single-file landing page (`index.html`) for Dr. Roi Yozevitch's personal brand. No build system, no framework — plain HTML/CSS with vanilla JS.

## Files

```
index.html                           # The entire page
photos/yozevitch pr photo clean.jpg  # Hero portrait
apps-script/Code.gs                  # Google Apps Script — upcoming lectures API
Business Summary.md                  # Source of truth for all content and strategy
.claude/launch.json                  # Preview server config (npx serve on port 3456)
```

## Design system

**Palette**
- `--ink: #0D1B2E` — deep navy, primary background and text
- `--gold: #B8935A` — warm gold, accent (rules, markers, CTAs)
- `--parchment: #F5F2EB` — warm off-white, main page background
- `--warm: #EAE5DB` — slightly darker parchment, alternate section backgrounds
- `--muted: #627080` — secondary text
- `--light: #8B9BAC` — tertiary text (examples, meta)

**Typography**
- Display / headings: `Cormorant Garamond` (Google Fonts) — serif, scholarly
- Body / UI: `Inter` (Google Fonts) — clean, modern

**Aesthetic direction:** book title page / academic monograph, not startup. The hero photo has an inset gold-border frame (CSS `::after`). Section headers use a short gold `<div class="section-rule">` as a divider. Credentials use Roman numerals.

## Page sections (top to bottom)

1. Fixed nav — logo left, links center, gold CTA button right
2. Hero — split grid: photo left (dark, framed), title-page layout right
3. Numbers bar — dark navy, 4 stats in large Cormorant numerals
4. "Who This Is For" — 3 audience cards with Roman numeral markers
5. Services (`#services`) — 3 offer cards; middle card has `.featured` class (flagship); no prices shown
6. About (`#about`) — dark navy, 2-col: body text + Roman numeral credentials list
7. Media (`#media`) — YouTube stats and content pillars
8. Testimonials — 3 cards with gold top border
9. Upcoming Lectures (`#upcoming-lectures`) — live from Google Calendar; hides if no events
10. CTA (`#contact`) — dark navy, email + WhatsApp + browse buttons
11. Footer — dark, logo / nav links / copyright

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

## Content source

All copy, statistics, offer descriptions, and strategic positioning come from `Business Summary.md`. Refer to it before editing any section copy.
