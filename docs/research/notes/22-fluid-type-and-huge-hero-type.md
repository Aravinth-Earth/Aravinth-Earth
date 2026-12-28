# 22 Fluid type and giant hero headlines

## Why it matters for this site
The hero `<h1>` is oversized and can take nearly a full screen before context (brief). When auto-switched to Tamil, it wraps to ~6 lines at 1280px and pushes content down (brief). Bounded fluid type can keep the serif display voice while preventing viewport/language blowups, with no JS, fonts, or dependencies.

## Findings (concrete, sourced)
- **`clamp(min, preferred, max)` enables fluid type.** MDN: clamps a preferred value between min/max (e.g. `clamp(1rem, 2.5vw, 2rem)`); Baseline widely available since July 2020. web.dev shows the same viewport-scaling pattern. (MDN `clamp()`, fetched; web.dev min/max/clamp, seen-in-search)
- **Don't use `vw` alone.** web.dev/Chrome: `2.5vw` alone blocks user resizing; mix viewport + relative units (e.g. `0.75rem + 1.5vw`). (web.dev Typography; Chrome Typography, seen-in-search)
- **Zoom constrains the max.** MDN: for text, max should be a relative unit >=2x min so text can scale to 200% (WCAG 1.4.4). Chrome: font-relative min/max and max <=2.5x min. (MDN a11y, fetched; Chrome, seen-in-search)
- **Readable measure is ~45–80 chars.** Baymard: optimal body line length 50–75 chars; too wide hurts tracking, too narrow breaks rhythm. WCAG 1.4.8 recommends <=80 chars (40 CJK); Bringhurst/Web Typography cite 45–75 (66 ideal). Cap with `max-inline-size: ~66ch`. (Baymard; WAI WCAG 1.4.8; webtypography.net, seen-in-search)
- **Line height must scale and fit scripts.** web.dev: unitless line-height (e.g. 1.5–1.65 body; tighter for display). Chrome: no fixed heights on text containers (WCAG 1.4.12). MySmartCoPilot measured Noto Sans Tamil line box ~1.24 and recommends larger line-height for Indic/mixed lines (~1.6–1.75 body) because marks stack above/below. (web.dev; Chrome; MySmartCoPilot, seen-in-search)
- **Big headlines still overflow/wrap badly.** Motion Methods: at 320px a large headline line was 175px client width but 192px scroll width hidden by `overflow:hidden`; `clamp()` bounds size but not long-word fit. Advice: keep heading in normal flow, allow wrapping/vertical growth, avoid clipping, use `overflow-wrap:anywhere` only as emergency, test longest copy/fallback font. (Motion Methods; MDN wrapping/breaking text, seen-in-search)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp — `clamp()` syntax/behavior, Baseline since Jul 2020, a11y note (max relative, >=2x min) for zoom. — fetched
- https://web.dev/articles/min-max-clamp — fluid typography with `clamp()`; warns max() clamp can fail WCAG 1.4.4 Resize Text if it blocks 200% zoom. — seen-in-search (search snippet used)
- https://web.dev/learn/design/typography — avoid vw-only font-size, use calc/clamp with rem, `max-inline-size` in ch, unitless line-height examples. — seen-in-search (search snippet used)
- https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography — combine vw+rem in clamp, max <=2.5x min, unitless line-height, no fixed text heights, ~60ch measure. — seen-in-search
- https://baymard.com/research-articles/line-length-readability — recommends 50–75 char body lines; cites Ruder; notes 80-char WCAG 1.4.8 guidance and `max-width` in ch/em. — seen-in-search
- https://webtypography.net/2.1.2 — Bringhurst/Ruder measure guidance: 45–75 chars satisfactory, 66 ideal; elastic/em widths preserve measure. — seen-in-search
- https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html — SC 1.4.8: width no more than 80 chars (40 CJK), line/paragraph spacing, no horizontal scroll at 200% resize (AAA mechanism). — seen-in-search
- https://motion-methods.vercel.app/methods/oversized-split-hero-headline/ — giant headlines can hide overflow at 320px; clamp doesn't guarantee fit; keep in flow, wrap, grow vertically, test longest copy. — seen-in-search
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Text/Wrapping_breaking_text — `overflow-wrap: break-word/anywhere` for long unbreakable strings; avoid hidden overflow/data loss. — seen-in-search
- https://mysmartcopilot.com/learn/css/indian-scripts-typography/ — measured Tamil line box ~1.24; recommends larger line-height for Indic scripts and mixed-script lines. — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Clamp the hero H1 with a bilingual-safe ceiling.** Replace the giant fixed size with something like `font-size: clamp(2rem, 1.2rem + 3vw, 4.5rem)` (tune visually) and `line-height: 1.1`; keep max < ~2.5x min and rem-based so 200% zoom still works.
2. **Cap measure and let Tamil wrap naturally.** Set hero lede/motto/body containers to `max-inline-size: 60–66ch`; remove any forced line breaks and avoid `overflow:hidden` on the headline so long Tamil lines wrap and the hero grows vertically instead of clipping.
3. **Give Tamil/mixed lines breathing room.** Use unitless line-height (`~1.6` for body, `~1.2` for display) and test the EN/TA toggle at 360/768/1280 with the longest Tamil headline; if Tamil still runs ~6 lines, shorten the Tamil H1 copy or lower its max clamp in a `:lang(ta)` rule.

## Avoid / anti-patterns (2–4 bullets)
- **`vw`-only or px-locked display type** — blocks zoom/resize and can fail WCAG 1.4.4/1.4.10 behavior (web.dev/Chrome/WCAG). (evidence-backed)
- **Hiding headline overflow** (`overflow:hidden`, fixed hero height) to "fix" wrapping — can silently clip text on small screens or long Tamil words (Motion Methods). (evidence-backed)
- **One giant size for both languages** — Tamil's taller glyphs and longer phrasing can create a wall of headline; assume EN length fits TA is risky. (opinion, informed by brief + MySmartCoPilot measurements)

## Open questions (1–3 bullets)
- What is the longest real Tamil hero/subhead string after translation review, and does it fit the chosen clamp at 360px without an awkward 5–6 line wrap?
- Should the Tamil H1 use a slightly lower max/clamp or a `:lang(ta)` line-height/size tweak, given Noto Sans Tamil's taller line box metrics?
- Is the hero's visual "poster" impact coming from size alone, or can a smaller H1 plus stronger spacing/weight/contrast preserve character with less viewport cost? (opinion)