# Shared content + build rules for the five homepage prototypes

Read `docs/research/synthesis.md` for the evidence behind these rules (sections
"Five directions" and "Invariants"). This file is the contract every variant follows so the
only thing that changes between files is **design**.

## Files

- Write **exactly one file**: `docs/variants/<your-file>.html` (name given in your brief).
- Read only: `docs/research/synthesis.md`, `docs/variants/content.json`, and this file.
- Do not edit `index.html`, CSS, JS, or any other file. Do not create extra files.
- The file must be **self-contained**: inline `<style>` and inline `<script>` only, no
  external stylesheet, no external script, no image file, no webfont, no `@import`,
  no third-party request of any kind. (Links `<a href="https://…">` to real sites are
  required and are fine.)

## Source of truth for content: `docs/variants/content.json`

Every string lives there once (English + Tamil). Embed the data you need directly in the
HTML. Do not paraphrase, rewrite, shorten or reorder facts; do not invent new biography or
statistics. The only new strings allowed are the four draft labels in `content.json` under
`ui.newStringsDraft` (`startHere`, `featured`, `onFdroid`, `now`, `draft`) plus the
"Now" strip copy below; mark them with a small `Draft copy` tag.

### Mandatory content (all five variants include all of it)

1. **Hero**: the headline `hero_html` (EN keeps the `<em>` on "open-source"; TA string is
   in `hero_html.ta`), `catalogue_line`, `lede`, and the `motto` (may be smaller/lower, but
   must appear). Allow the compact route: hero should not exceed ~85vh at 1280 or 360.
2. **About**: `about_title`, the two `about_paragraphs`, and the three `facts`
   (Private / Small / Open).
3. **"Now" strip (draft)**: eyebrow `Now` + a visibly-marked `Draft copy` tag; body copy:
   `Building Payanam — tasks, habits and journaling, encrypted on the phone. On F-Droid.`
   with links to `https://payanam.332321.xyz/` and `https://f-droid.org/packages/io.payanam/`.
   (You may compose the body from content.json fields; the words above are the intended
   draft copy, in EN and in the TA strings available for the same facts.)
4. **Payanam feature**: the single featured project — name, description
   ("Tasks, habits and journaling, encrypted on the phone."), links `Open Payanam →`
   (`https://payanam.332321.xyz/`) and `On F-Droid ↗` (`https://f-droid.org/packages/io.payanam/`).
5. **The index**: `index_title`, `index_intro`, all **9 rooms** (numeral, name, count,
   summary) and all **27 entries** (number, name, description, link URL) exactly as in
   `content.json`. Include a "jump to a room" row of 9 links (anchors to the room sections).
   Every room has a real `id` (`room-app` … `room-developer`), entries are real `<a href>`.
6. **Connect**: `connect_kicker` (`Elsewhere`), `connect_title` (`Where to find me.`) and the
   five links (GitHub, GitLab, LinkedIn, X, Email) with their `detail` shown.
7. **Footer**: brand, `footer.tagline`, `footer.fineprint`, a "Back to top" link, and an
   `About & Privacy` button that opens a `<dialog>` with the `privacy.*` strings
   (stored keys named, first-party counter only, no third-party resources). Esc and the
   close button must close it and return focus.
8. **Controls**: language toggle showing endonyms `English · தமிழ்` (current one marked
   with `aria-pressed` or equivalent), theme toggle (sun/dark icon or text, accessible
   label), both 44×44 px minimum.
9. **Nowhere may the page show made-up project stats, dates, testimonials, or a "hire me" CTA.**

## Bilingual implementation (required, keep it simple)

- Default document: `<html lang="en" data-theme="…">`. English is the default copy in the
  markup. Put both languages on each string once, e.g.:
  `<h1 data-en="I'm Aravinth. I build what I need, then <em>open-source</em> it."
       data-ta="நான் அரவிந்த். எனக்குத் தேவையானதை உருவாக்கி, <em>ஓப்பன் சோர்ஸ்</em> ஆக வெளியிடுகிறேன்.">…</h1>`
  and a tiny inline script that sets `innerHTML` from `data-en` / `data-ta` for every
  `[data-en]` element, plus `aria-label` pairs via `data-en-aria` / `data-ta-aria`.
- On toggle: set `<html lang>` and `<html data-lang>` to `ta`/`en`, set button text to the
  other language's endonym (`தமிழ்` when EN; `English` when TA), swap text, and persist in
  `localStorage` key **`site-lang`**. On load, read `site-lang`, else use
  `navigator.language` starting with `ta` → Tamil, else English.
- CSS must handle Tamil explicitly:
  `:lang(ta) { font-family: "Tamil Sangam MN","Nirmala UI",Latha,"Noto Sans Tamil",sans-serif; line-height: 1.65; letter-spacing: normal; }`
  — no `letter-spacing` or `text-transform: uppercase` on Tamil; no fixed heights on text
  containers; `overflow-wrap: break-word` on long Tamil lines; the hero must not overflow
  or exceed 4 lines in Tamil at 1280 or 360 (use a smaller `:lang(ta)` hero clamp if needed).
- New labels use `ui.newStringsDraft` (Tamil there is draft — keep the draft tag).

## Theming (required)

- Light + dark both fully styled. Default = `prefers-color-scheme`: dark if the OS prefers
  dark, **light otherwise** (light is the fallback when no preference).
- Inline pre-paint script in `<head>`: read `localStorage['site-theme']` (`"light"`/`"dark"`);
  else `matchMedia('(prefers-color-scheme: dark)')`; set `document.documentElement.dataset.theme`;
  set `meta name="theme-color"` if you like. Toggle persists `site-theme` and updates the
  button's aria-label.
- Both themes must keep body text ≥ 4.5:1 and large text / focus rings / UI borders ≥ 3:1.
  Keep the colour identity described in your direction brief; brass/accent only on actions
  and active states.

## Accessibility + mobile (required)

- Skip link first; `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`.
- Exactly one `<h1>`; headings descend in order (h1 → h2 → h3; no skips).
- Visible `:focus-visible` outline (2px, offset 3–4px) in both themes; never `outline:none`.
- Tap targets ≥ 44px high in the header, index rows, Connect and footer; ≥ 24px absolute min.
- Index entries are full-row `<a>` links. Use `scroll-padding-top` equal to the sticky header height.
- `@media (prefers-reduced-motion: reduce)` disables all transforms/animations (no-op ok).
- At 360px EN and TA: no horizontal scroll; nothing clipped; readable 16px body.
- Breakpoints tested: 360, 768, 1280. Mobile layout is single column by default.

## Acceptance checklist (run before you finish — plain `grep`/`node` is fine)

- [ ] File exists at the exact path; `<html lang="en" data-theme=…>`.
- [ ] All 27 entry names and URLs from `content.json` appear in the file.
- [ ] All 9 room names/ids appear; every room has an `id="room-…"`.
- [ ] Zero external `src=`, `href="/…"` local assets, `@import`, `url(http…)` in CSS.
- [ ] One `<h1>`; no heading-level skips.
- [ ] Has skip link, nav, main, footer, dialog (`About & Privacy`), language toggle, theme toggle.
- [ ] No `letter-spacing` applied to Tamil (`:lang(ta)` resets to normal).
- [ ] `localStorage` keys are only `site-lang` and `site-theme`; no cookies, no fetch/XHR.
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- [ ] File under 200 KB.
- [ ] Footer comment: `<!-- prototype: <file> · direction: <name> · built 2026-12-28 from docs/research/synthesis.md -->`.

## Hard do-not list

Do not add: filters/search, 27 cards, scroll reveals, scroll-jacking/parallax, progress
bars, cursor effects, sounds, auto-playing motion, external images/fonts/scripts, analytics,
cookies, fake "Now" facts/dates, extra pages, or new nav destinations.
