# Research brief — personal home page for Aravinth Earth (332321.xyz)

## Who the site is for
People who already know Aravinth (friends, classmates, colleagues, family, online
acquaintances) who visit to learn **who he is, what he does, and how to reach him** —
plus anyone who follows a project link back to the homepage. It is not a sales page.

## What exists today (public repo `Aravinth-Earth/Aravinth-Earth`, GitHub Pages)
Single static `index.html` (vanilla HTML/CSS/JS, no build step) with these sections, in order:

1. **Header**: wordmark "Aravinth Earth" · nav: About, Index, Connect · language toggle EN/தமிழ் · theme toggle (dark "current" / light "paper").
2. **Hero**: catalogue line "Aravinth · apps · tools · games", one giant serif `<h1>` —
   "I'm Aravinth. I build what I need, then open-source it." — a one-line lede
   ("Privacy-first apps, browser tools and small games — no accounts, no tracking, no lock-in.")
   and a motto (“I ask why until the question itself is suspect.”).
3. **About**: heading "The tools I wanted to exist.", two short paragraphs, and three
   fact cards: Private / Small / Open.
4. **The index** (`#index`): 27 projects in 9 "rooms" (App, Privacy, Media, Work, Calm, Play,
   Security, Everyday, Developer), each room has a numeral, title, count, one-line summary and
   a numbered list of entries (number, name, one-line description, arrow). The first entry
   (Payanam) is a larger "plate". All entries link to subdomains/tools.
5. **Connect**: heading "Where to find me." — GitHub, GitLab, LinkedIn, X, Email with URLs.
6. **Footer**: brand, tagline, back-to-top, privacy note, "About & Privacy" dialog button.
7. **Dialog**: privacy manifest (what is stored, what is sent, third-party resources: none).

### The 27 projects (for reference)
Payanam (Android app, F-Droid, tasks/habits/journaling encrypted on phone), Bookmarks
(encrypted browser vault), Splitter (shared expenses in browser), News (Tamil news streams),
TN Assembly Map (74 years of Tamil Nadu governments), Estimation (planning poker),
QA Playground (15 widget pages for test automation), Low Tide (calm place), Sweep
(attention game), Math, Life on Earth (interactive art piece), Simon, Pulli, Secret Share
(AES-GCM/PBKDF2 in page), Password Generator, Calculator, Reverse Plan, Time (clock/
countdown/timer/stopwatch), Today's Date (English/Tamil calendar), Don't Get Stuck
(decision helper), Random Number, QR Code, Splitter Local, Daily Planner, Stock Portfolio
Split, Teach Me (free AI chat), Timestamp.

## Hard constraints on any design proposal
- Static HTML/CSS/JS, **no build step**, no framework, no dependency, no npm install.
- **No third-party requests**: no external fonts, images, scripts, trackers or analytics.
  Icons are CSS/typography/inline SVG. System font stacks only.
- **Bilingual English + Tamil** (the page switches language at runtime; Tamil copy already exists for every string). Auto-selects Tamil when `navigator.language` starts with `ta`.
- **Light + dark** themes (dark botanical green/brass; light parchment) via `data-theme`; must respect `prefers-color-scheme` and persist choice.
- **Accessibility**: skip link, focus-visible rings, 44px targets, reduced-motion support, semantic headings, one h1, no heading-level skips, labelled controls.
- Existing repo checks (`node scripts/check-*.js`) must still pass: one h1, no duplicate ids, no broken internal links, accessible names, alt text, privacy manifest claims match reality.
- No invented biography facts: only name, the copy above, the 27 projects, the 5 links.

## Observed pain points (baseline, screenshots in `docs/research/baseline/`)
- Hero headline is enormous and takes nearly a full screen before any context. When the page
  auto-switches to Tamil, the headline wraps to ~6 lines at 1280px and pushes everything down.
- A visitor who already knows Aravinth still has to scroll through 27 entries to reach Connect.
- All 27 entries look alike; there is little emphasis on the few things he most wants
  people to see (e.g. Payanam on F-Droid).
- No photo/avatar/mark, no "now"/recent activity, no sense of the person behind the tools.
- The About section is two paragraphs of philosophy, not a quick "what I do / what I'm
  working on / how to reach me" summary.
- Mobile: single column is long; English and Tamil both need to stay readable.

## What a good research note looks like
Actionable for this exact page. Cite real sources (URL + what it says). Prefer primary
sources: NN/g, W3C/WCAG, web.dev, MDN, academic HCI papers, established design writing,
credible blog posts (including old/forgotten ones). Distinguish evidence from opinion.
No invented statistics. If a web lookup fails or is unavailable, say so and mark
memory-based claims "(from memory — unverified)".
