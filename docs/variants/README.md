# Homepage prototypes — review board

**Latest (rev 8, after copy + dial feedback):** headline is now
“I **experiment** with ideas and tools, then **open-source** what reaches a **stable** state.”
(3 accent colours; Tamil draft parallel); dial caption “27 works”; dials scale with viewport
height (62vh, ~7–10 rows) on desktop and 3.6 rows (~288px) on mobile; hover/kb-focus/tap
pauses **only that column**; dial uplift: per-column accent (lime/violet/cyan) on border,
top tint, payline band with glow + ▸/◂ markers, ambient glow behind the dials, hover item
tint + icon scale. Strip variant got the same headline/lede; no other layout change.

**Rev 7 (strip + dial, after content + UX feedback):**

- `7-after-dark-compact.html` — bottom-strip version. Header is now logo-only (site favicon.svg,
  no wordmark), no kicker, no random showcase (strip only), new headline
  “I experiment with ideas and tools, then **open-source** what works.” and lede
  “Privacy-first apps, browser tools and games.” (Tamil drafts). Hover/tap card gate
  replaced: hover no longer depends on `(hover: none)` media (it keys off pointerType), so
  mouse hover shows the card even when the browser reports touch; touch: tap stops the
  strip + card, second tap opens, tap elsewhere resumes. No arrows on contact pills.
- `8-after-dark-dial.html` — alternate for desktop right-side space: no bottom strip and no
  showcase; the hero splits copy (left) + three vertical dials (right). All 27 works split
  across 3 looping columns (22s / 27s / 24s), middle row highlighted by a fixed band, rows
  above/below faded; hover pauses + shows the same icon · name · type · one-liner card,
  click opens new tab; touch: tap 1 card, tap 2 opens. Mobile: dials stack under the copy
  (3 columns, 3-line names ≤520px). Reduced motion: dials become static lists.

**Current (v2, compact, rev 6): `7-after-dark-compact.html`** → board at `index.html`
(`http://127.0.0.1:8765/docs/variants/index.html`). One composed screen at every size:
header (site logo from `favicon.svg` + wordmark + language toggle) → main (kicker,
headline, lede, five contact pills in the order **X · GitHub · GitLab · Email · LinkedIn**
with no arrow glyphs, “Random showcase” one work held 9 s with a fade) → the moving strip
at the bottom — and on touch/mobile preview the strip now **keeps auto-moving** too (the `(hover: none)` static fallback is gone): a tap pauses it and shows the card, a second tap on the same name opens the project (new tab, same-tab fallback), a tap elsewhere closes the card and resumes. Fluid scale: root font 16 → 23.4px, content max 92vw/3400px, h1 43 → 234px,
hero vertically centred, strip pinned at the bottom of the viewport (page scrolls when it
can't fit, e.g. 360 Tamil). Strip marquee now uses translate3d + will-change and each icon
has its own translateZ(0) layer (jitter fix). 21 repo icons + 6 monogram fallbacks. No
About, motto, facts, Now, Elsewhere/Connect section, footer or privacy dialog.
Measured: 900px at 1280 (one screen), 0 overflow at 360/390/768/1024/1280/1440/1920/2560/3840
in EN and TA, 0 contrast fails, 0 external requests, 0 arrow glyphs, email at 582/597px
EN/TA (1280), 42/42 icon images loaded, hover/touch flows verified.
Open questions: highlight for the high-effort works (no hard-coded pick), dedicated icons
for the 6 without one (add an icon to those repos → `icons/`).

**v1 (`6-after-dark.html`, board `after-dark-v1.html`)** is kept alongside.

**First round:** `1-front-door.html` … `5-letter.html`, board `index-earlier.html`.

**Previous current direction (first round board):** After Dark v1 (`6-after-dark.html`):
Pitch black
(`#050507`) with violet/magenta/cyan aurora, lime CTA and nine room colours; two parts
(01 landing + all details, 02 "What I've done" = all 27 works); a sticky "All 27 works"
index grouped by room that tracks the card in view; a live spotlight that picks 1–3
random works, rotates every 5 s and has a Shuffle button; marquee, scroll reveal, hover
motion, pointer glow; EN/தமிழ் toggle; dark only (no theme toggle); privacy dialog kept.
Measured: 0 overflow (360 EN/TA), 0 contrast failures, 0 external requests, email in the
first screen (661px EN / 684px TA at 1280; 669px at 360 TA), Tamil h1 271px (was 773px),
spotlight stops under `prefers-reduced-motion` while Shuffle still works.

The five first-round directions live in `1-front-door.html` … `5-letter.html` with
their board at `index-earlier.html`.

---

Serve the repo root (static, no build) and open:

    python3 -m http.server 8765
    http://127.0.0.1:8765/docs/variants/index.html

The board shows the current page (`0`) and five directions (`1`–`5`), with 1280×900 and
390×844 screenshots in light, dark and Tamil. Press `1`–`5` (or `0`), `←`/`→`, `Esc`.
Each direction is a single self-contained HTML file (inline CSS/JS, no external requests):

| # | File | Direction | Feel | Best for |
|---|---|---|---|---|
| 1 | `1-front-door.html` | **Front Door** | 10-second answer card; warm paper, system sans, friendly | The brief as stated — people who already know Aravinth |
| 2 | `2-the-index.html` | **The Index** | Catalogue as a well-set book; parchment, old-style serif, 7/5 grid | Readers who came to browse the 27 works; closest to today's identity |
| 3 | `3-workbench.html` | **Workbench** | Working directory; mono labels, cool grey, compact rows | Developer / QA peers |
| 4 | `4-signal.html` | **Signal** | Bentos boards; bold sans, ink + tangerine accent (outside today's references) | A shareable, screenshot-worthy front page |
| 5 | `5-letter.html` | **Letter** | A note from a friend; one quiet serif column on warm paper | Family and friends — the known circle at its warmest |

## What is in each file

- Real site copy only (`content.json` is the extracted EN/TA source).
- One featured project: **Payanam** (the brief/README name it; F-Droid link from the README).
- A **draft “Now” strip** and four new labels (Start here / On F-Droid / Featured / Now),
  visibly marked *Draft copy*. Tamil for those is also draft — needs a native check.
- EN/தமிழ் toggle (endonyms, persisted `site-lang`), light/dark toggle that follows the OS
  first and persists `site-theme` with no flash, full privacy `<dialog>`, skip link,
  focus-visible rings, 44px controls, reduced-motion handling.

Shared build rules and acceptance checks: `CONTENT.md`. Evidence and decisions:
`../research/synthesis.md` (50 notes in `../research/notes/`).

## Automated experiments (Playwright Chromium)

`audit.mjs` measured each page at 360×780, 768×900, 1280×900 in EN (`en-US`) and TA
(`ta-IN`), light and dark:

| Page | h1 | Overflow 360 EN/TA | Contrast fails | First email link 1280 EN / TA | Doc height 1280 EN | Tamil h1 height 1280 |
|---|---|---|---|---|---|---|
| Current | 1 | 0 / 0 | 0 | 4,309px / 5,229px | 4,744px | 773px |
| 1 Front Door | 1 | 0 / 0 | 0 | 361px / 417px | 4,178px | 147px |
| 2 The Index | 1 | 0 / 0 | 0 | 449px / 444px | 4,072px | 121px |
| 3 Workbench | 1 | 0 / 0 | 0 | 393px / 582px | 3,787px | 257px |
| 4 Signal | 1 | 0 / 0 | 0 | 456px / 654px | 5,103px | 328px |
| 5 Letter | 1 | 0 / 0 | 0 | 373px / 466px | 4,989px | 168px |

Also checked on every page: 0 external network requests, 0 page errors, 1 `<h1>`, no heading
level skips, 27 project links + 9 room anchors present, one dialog, working language and
theme toggles (persisted), no horizontal overflow in EN or TA at 360px. Sub-24px targets
occur only on inline links inside sentences (WCAG 2.5.8 inline exception); all standalone
controls, nav, index rows, connect rows and toggles are ≥ 44px.

## Review scoring (1–5)

| Direction | Fit to brief | Distinctness | Evidence | Maintainability | Accessibility | Risk | Total |
|---|---|---|---|---|---|---|---|
| 1 Front Door | 5 | 4 | 4 | 5 | 5 | 4 | **27** |
| 2 The Index | 4 | 3 | 4 | 5 | 5 | 5 | 26 |
| 4 Signal | 4 | 5 | 3 | 5 | 4 | 3 | 24 |
| 5 Letter | 4 | 4 | 3 | 5 | 4 | 4 | 24 |
| 3 Workbench | 3 | 4 | 3 | 5 | 4 | 3 | 22 |

**Recommendation:** take **Front Door** as the structure (identity card first, contact
above the fold, Payanam plate, compact room index) and, if the current look should be
kept, take **The Index**'s typography/mood (serif display, parchment/brass). Signal is the
pick only if the page's job is to be shared as a card; Letter and Workbench are valuable
as tone checks rather than the shipping direction.

## Before production (not done here)

- Confirm the featured projects (prototypes feature only Payanam), real Now copy, and a
  Tamil pass for the four draft labels.
- Run a 5-second test with 5–10 acquaintances on the chosen direction: show the first
  screen and ask "who is this, what do they build, how do you reach them".
- `index.html` is untouched; production changes go through a PR to `main`.
