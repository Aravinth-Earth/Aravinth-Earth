# 28 Dark vs light default on content sites

## Why it matters for this site (2–3 sentences)
Aravinth's homepage is a reading-heavy personal index (hero, about, 27 project entries) with two shipped themes (dark "current" botanical, light "paper"). The default affects legibility and first impression, and must fit the existing `data-theme` + `prefers-color-scheme` + persisted-choice constraint.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Light mode aids normal-vision reading.** Piepenbrock et al. (Ergonomics 2013) found positive polarity improved visual-acuity/proofreading without higher fatigue (NN/g summary).
- **Dark-mode penalty grows in dim/small-text use.** Dobres et al. (Applied Ergonomics 2017) found light mode faster for glanceable reading; gap largest at night/small font, insignificant in bright daytime (NN/g summary).
- **Dark helps some low vision.** Legge et al. (1985) found cloudy-ocular-media users (e.g., cataract) read faster in dark mode; central-vision impairment showed no effect (NN/g summary).
- **Possible long-term light-mode cost (small n).** Aleman et al. (Scientific Reports 2018, n=7) reported choroid thinning after light-mode reading, thickening after dark (NN/g summary).
- **Default recommendation:** NN/g (2020) says don't default dark for general audiences; default light, but offer a switchable dark mode.
- **OS signal semantics:** MDN: `prefers-color-scheme: light` means light preference or "no active preference"; `dark` means explicit dark. web.dev: honor OS signal and offer a per-site toggle override.

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.nngroup.com/articles/dark-mode/ — NN/g (Raluca Budiu, 2020) reviews Piepenbrock 2013, Dobres 2017, Aleman 2018, Legge 1985; recommends light default + dark toggle. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme — MDN: defines `light`/`dark` values (light includes "no active preference") and usage. — fetched
- https://web.dev/articles/prefers-color-scheme — web.dev (Thomas Steiner): honor `prefers-color-scheme`, conditional theme loading, provide opt-out toggle; dark mode as aesthetic/accessibility choice. — fetched
- https://doi.org/10.1080/00140139.2013.790485 — Piepenbrock et al. 2013, positive polarity advantage (cited via NN/g). — seen-in-search (not fetched)
- https://doi.org/10.1016/j.apergo.2016.11.001 — Dobres et al. 2017, glanceable reading/lighting interaction (cited via NN/g). — seen-in-search (not fetched)
- User-preference % for dark vs light on web content sites — not fetched (web search HTTP 403 this run); no stat invented. (from memory — unverified: app dark-mode adoption surveys are often high, but not comparable to content-site default preference.)

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **System-first, light fallback:** on first visit (no stored choice), follow `prefers-color-scheme`; if unset/unsupported, default to light "paper" for the text-heavy index, keep dark "current" one tap away.
2. **Apply before paint:** resolve stored-vs-system theme in a tiny inline `<head>` script before CSS loads to prevent wrong-theme flash and preserve the existing persistence behavior.
3. **Clear bilingual toggle state:** label control as "Theme: Light/Dark" (EN/தமிழ்), expose `aria-pressed`/current value, and verify body/link contrast in both themes across the long 27-entry list.

## Avoid / anti-patterns (2–4 bullets)
- Don't force dark as the universal first-visit default; it goes against normal-vision reading evidence for text-dense pages (NN/g).
- Don't hard-code a theme that ignores stored choice or OS preference, causing a flash/wrong mode.
- Don't use pure white on pure black or low-contrast text; halation hurts legibility, especially in dark mode.

## Open questions (1–3 bullets)
- Is the site's brand meant to feel "dark botanical first" despite readability evidence, or is light an acceptable first impression?
- What is the actual visitor `prefers-color-scheme` split? (No analytics by constraint; unknown.)
- Does Tamil body/hero text meet comfortable contrast and line-length in both themes on mobile?
