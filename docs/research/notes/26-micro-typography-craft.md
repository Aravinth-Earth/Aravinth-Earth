# 26 Micro-typography craft on the web

## Why it matters for this site (2–3 sentences)
The homepage is a text-led, bilingual page with 27 numbered entries and a giant serif headline; micro-typography (quotes, dashes, numerals, label tracking, wrapping) is where it stops reading as "default browser text" and starts reading as considered. Most of these are pure CSS, so they fit the no-build, no-third-party constraint — but system fonts decide which OpenType features (oldstyle/tabular figures, real small caps) actually exist.

## Findings (4–7 bullets; each a concrete, sourced claim)
- `text-wrap: balance` is widely supported (Chrome/Edge 114+, Firefox 121+, Safari 17.5+) and balances up to 6 lines in Chromium, 10 in Firefox; it does nothing past the limit, falling back to greedy wrapping. Source: Sparelight Studio test, caniuse. (opinion: apply to the h1 hero and room titles only.)
- `text-wrap: pretty` avoids single-word last lines but is unsupported in Firefox 161 (parses and wraps greedily) and Safari only from 26; Chrome changed only blocks whose last line was ≤1/3 column width. Source: Sparelight Studio.
- `hanging-punctuation: first last` hangs opening/closing quotes outside the box so letters line up; Safari-only (26.5), ignored elsewhere — safe to add as progressive enhancement. Source: MDN, css.dev.
- `font-variant-numeric: tabular-nums` makes digits equal width for aligned lists/counts; `oldstyle-nums` makes digits blend in running text; `lining-nums` for headings. `font-variant-numeric` is Baseline since Jan 2020. Source: MDN, A List Apart.
- Real small caps via `font-variant-caps: small-caps` (OpenType `smcp`); faked (scaled caps) thins strokes. Letterspaced caps labels use 0.05–0.12em tracking, 11–13px, weight one step up, 4–5 words max. Source: Abizvo Design, Typotheque.
- Letter-spacing is size-dependent: don't track body text; modest positive tracking for small/all-caps labels; negative tracking only at display sizes. Must survive WCAG 1.4.12 user override (0.12em) without clipping. Source: Peter Freedman.
- Smart quotes/dashes: use typographic punctuation (—, ", ") in source; `text-wrap`/hanging-punctuation are CSS-side. (from memory — unverified: no native CSS auto-smart-quotes.)

## Sources
- https://caniuse.com/css-text-wrap-balance — browser support table — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap — property reference — fetched
- https://sparelightstudio.com/posts/text-wrap/ — measured balance/pretty limits — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation — property reference — fetched
- https://css.dev/properties/hanging-punctuation — Safari-only support — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/OpenType_fonts — OpenType features — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric — property reference — fetched
- https://alistapart.com/article/web-typography-numerals/ — oldstyle vs lining numerals — fetched
- https://design.abizvo.com/library/letterspaced-caps — label tracking/small caps guidance — fetched
- https://peterfreedman.com/universal-web/tracking — size-dependent tracking, WCAG 1.4.12 — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Add `text-wrap: balance` to the hero h1 and room titles; `text-wrap: pretty` to entry descriptions and About paragraphs, so Tamil/English long strings don't strand a lone word.
2. Set `.room-num`/eyebrow labels to `text-transform: uppercase; letter-spacing: 0.08em; font-variant-numeric: tabular-nums` and use real small caps where the system stack provides them; keep to ≤5 words.
3. Replace straight quotes/apostrophes in copy with typographic ones (—, ", ') and add `hanging-punctuation: first last` to blockquotes/quotes as progressive enhancement.

## Avoid / anti-patterns (2–4 bullets)
- Don't fake small caps by scaling uppercase; don't track body text; don't set sentences in all-caps.
- Don't rely on `pretty` for Firefox visitors (ignored) — keep no-break-space fallback if orphans matter.
- Don't assume system fonts have oldstyle/tabular figures; verify per stack; features silently no-op otherwise.
- Don't use pixel-based letter-spacing; must be em units to survive zoom and WCAG 1.4.12.

## Open questions (1–3 bullets)
- Does the system font stack (serif for hero) actually ship oldstyle figures and real small caps, or only lining/proportional?
- Is the Tamil script affected by `text-wrap: balance`/`pretty` orphan logic, or do these only help Latin? (unverified)
- Should room numerals use tabular figures given they're single digits? (opinion: marginal)