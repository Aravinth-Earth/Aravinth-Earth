# 33 Asymmetric and editorial grid layouts

## Why it matters for this site (2–3 sentences)
The homepage is currently a single centered column of equal-weight blocks; asymmetry (e.g. 7/5 split) can break that monotony and signal an authored, magazine-like voice without adding content. For a static, no-build page, CSS grid with `fr` tracks and `grid-template-areas` achieves this with plain CSS, keeping the existing constraints intact. Editorial asymmetry also lets Payanam and the "Index" carry visual weight while Connect stays reachable (opinion).

## Findings (4–7 bullets; each a concrete, sourced claim)
- CSS Grid places items by spanning rows/columns via `grid-column`/`grid-row` line-based placement, enabling overlapping/asymmetric regions (MDN Grid layout guide, retrieved).
- The `fr` unit shares available space in proportion, so a 7/5 ratio can be expressed as `grid-template-columns: 7fr 5fr` (web.dev "Learn CSS Grid", retrieved).
- `minmax()` sets minimum/maximum track sizes, letting an asymmetric column shrink gracefully on narrow screens (web.dev, retrieved).
- Subgrid lets nested grids inherit parent track sizing and gaps, so card contents align across asymmetric regions (web.dev, retrieved).
- Grid items stretch to fill their area by default (`justify-self`/`align-self: stretch`), which can make asymmetric layouts look like solid blocks unless item alignment is tuned (web.dev, retrieved).
- Line numbering follows writing mode, so a 7/5 split mirrors correctly for Tamil RTL/LTR needs (opinion; MDN notes line numbering follows writing mode/script direction, retrieved).

## Sources
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout — MDN CSS Grid guide: line-based placement, fr, subgrid, alignment — fetched
- https://web.dev/learn/css/grid/ — web.dev Learn CSS Grid: fr unit, minmax, subgrid, alignment, auto-placement — fetched
- https://www.nngroup.com/articles/asymmetric-layouts/ — NN/g on asymmetric layouts — lookup failed (404)
- https://css-tricks.com/complete-guide-grid/ — CSS-Tricks complete grid guide — lookup failed (404)

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Hero + About on a 7/5 grid: left column giant serif headline + lede, right column the three fact cards (Private/Small/Open) stacked; collapses to one column under 768px.
2. Index section: 5/7 split — room numeral + title in the narrow left rail, project list in the wide right column; Payanam plate spans the full width above.
3. Connect block: asymmetric 2/3 + 1/3 with contact links left and a short "how to reach me" note right, reducing scroll for returning visitors (opinion).

## Avoid / anti-patterns (2–4 bullets)
- Asymmetry that reflows content order unpredictably on mobile; keep DOM order logical for screen readers (MDN Grid accessibility guide referenced; opinion).
- Using grid to create visual order that contradicts reading order; breaks tab/focus flow (opinion).
- Overusing 7/5 splits everywhere; one or two authored moments read as design, many read as broken (opinion).
- Empty asymmetric gutters that look like bugs on small screens (opinion).

## Open questions (1–3 bullets)
- Should the 7/5 ratio be expressed in `fr` or percentage tracks for the Tamil 6-line headline case (unverified)?
- Does `subgrid` have sufficient browser support for the target audience's browsers (opinion; check caniuse)?
- How does asymmetry interact with the existing dark/light themes and reduced-motion (opinion)?