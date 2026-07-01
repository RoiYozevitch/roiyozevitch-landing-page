# Dr. Roi Yozevitch — Landing Page

Personal landing page for Dr. Roi Yozevitch — AI researcher, Head of the Applied AI Lab at Ariel University, YouTube creator, Maimonides scholar, and public intellectual. Static HTML/CSS with vanilla JS, no build system.

## Structure

```
index.html                           # Page markup + the lecture-fetching/modal script
Design/css/                          # Modular stylesheets — index.css @imports all the others
Design/ref/                          # Reference screenshots the design was based on
photos/                              # Portrait + book cover images
apps-script/Code.gs                  # Google Apps Script — upcoming lectures API
Business Summary.md                  # Source of truth for content and strategy
.claude/launch.json                  # Preview server config
```

## Running locally

No build, lint, or test step — `index.html` is the deployed artifact as-is.

```
npx serve -p 3456 .
```

## Design system

Royal blue / amber palette, Baloo 2 (display) + Nunito Sans (body) + Caveat (signature script accent). CSS lives in `Design/css/`, one file per component/section, all imported from `Design/css/index.css`.

## Upcoming lectures

The "Upcoming Lectures" section fetches live from a Google Calendar via a Google Apps Script web app (`apps-script/Code.gs`) — no API key exposed in the HTML. See `CLAUDE.md` for the full architecture, deployment steps, and security notes on the calendar-sourced content.

## Content

All copy, statistics, and positioning come from `Business Summary.md`.

---

See `CLAUDE.md` for detailed guidance on working in this codebase.
