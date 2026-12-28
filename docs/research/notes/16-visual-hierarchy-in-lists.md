# 16 Visual hierarchy inside repeated list/card entries

## Why it matters for this site (2–3 sentences)
The index page has 27 peer-looking project rows across 9 rooms; visitors who already know Aravinth scan, not read, and the current uniform rows offer no emphasis for featured items like Payanam. Adding micro-elements (numerals, badges, arrows, thumbnails) without discipline risks noise in a bilingual, dense list. The question is which small cues genuinely aid scanning and perceived order.

## Findings (4–7 bullets; each a concrete, sourced claim)
- Visual hierarchy is communicated through color/contrast, scale and grouping; if everything is contrasted, nothing stands out (NN/g, Visual Hierarchy in UX: Definition — fetched).
- Use no more than 3 type sizes and limit big elements to a maximum of 2 so emphasis stays meaningful (NN/g — fetched).
- Numbers carry different meanings (sequence, rank, count, reference); an ordered list is only appropriate when changing order changes meaning, and any ranking must state its basis (ui-patterns.com list design guide — fetched).
- Give every item a primary label and add secondary metadata only when it helps the decision; keep metadata in the same order across items (ui-patterns.com — fetched).
- Keep the gap between title and its metadata smaller than the gap between items; align repeated text edges for a stable scan path (ui-patterns.com — fetched).
- Images/icons should earn their space: use thumbnails when they help choose, small icons for meaningful categories/status, and a text label for unfamiliar symbols; repeating a decorative icon on every row adds weight without aiding scanning (ui-patterns.com — fetched).
- Dense lists work for frequent users scanning familiar records; more generous spacing helps when entries need explanation (ui-patterns.com — fetched).

## Sources
- https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ — color/contrast, scale, grouping, squint test; 3 sizes max — fetched
- https://ui-patterns.com/blog/48-great-ways-to-design-lists-in-web-design — list patterns: consistent item structure, spacing, images, numbers/order, grouping, small screens — fetched

## 3 moves for this site
1. Keep the room numeral + title + count as the group header, and make only the project name bold/larger in each row; keep description and any metadata in one consistent secondary line.
2. Reserve a single “Featured” badge or size emphasis for at most 1–2 entries (e.g. Payanam), not a badge on every row; keep the trailing arrow on every row as the only consistent affordance.
3. Drop per-row index numbers beyond the room numeral (or keep them only as quiet monospace labels) so the numeral reads as room identity, not rank; state any ordering (“by room, then listed order”) only if reordered.

## Avoid / anti-patterns
- Badges, chips and counts on every row — dilutes emphasis and adds noise (opinion, aligned with NN/g “if everything stands out, nothing does”).
- Decorative icons repeated beside every entry without a decision value.
- Hover-only reveals for secondary actions — inaccessible on touch/keyboard (ui-patterns.com — fetched).
- Shifting metadata columns when a field is missing — creates misleading alignment (ui-patterns.com — fetched).

## Open questions
- Should the arrow be a real affordance indicator only, or also carry “opens external tool” semantics for screen readers? (opinion)
- Whether bilingual Tamil rows need wider tracking/line-height; verify with real Tamil copy at 360px. (opinion)