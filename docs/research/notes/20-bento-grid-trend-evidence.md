# 20 Bento grid layouts: trend, evidence, and fit

## Why it matters for this site
The index shows 27 projects with near-equal visual weight, so a bento grid looks tempting for adding hierarchy. But the site is a personal catalogue (not a product feature pitch), must stay readable in English/Tamil on mobile, and needs Connect reachable without a long scroll.

## Findings
- **Origin (named later than the pattern):** The "bento" metaphor references Japanese compartmented lunch boxes; a direct digital precursor is Microsoft’s Metro/Windows 8 start-screen tiles (2010–2012), while Apple’s Sept 2022 iPhone 14 Pro feature page crystallized the modern asymmetric rounded-tile look; "bento grid" became a common label in 2022–2023 (Dribbble, bento.me, SaaS landing pages). (Jay-Han, SSpai, Smart Insights, Curio — seen in search)
- **Why it spread:** It packages heterogeneous highlights into a single scannable block and signals "premium/tech" product marketing; Apple’s adoption amplified copying. (Smart Insights, Curio — seen in search)
- **Grids help scanning when structured:** NN/g notes grids give a consistent reference point that improves readability/scannability and help users find their place; a modular/hierarchical grid can encode importance by size. (NN/g, fetched)
- **Cards/bentos trade scannability for visual grouping:** NN/g card research (as summarized by Yasargulegul) finds card layouts less scannable than lists, weaker for comparing options, more space-hungry, and poor at showing ranking. Yasargulegul concludes bento works for browsable summaries of unlike items, not sequences, comparisons, ranked results, or long text. (Yasargulegul, fetched)
- **Hierarchy needs one clear lead:** Effective bento examples use one dominant tile plus fewer secondary sizes; equal tiles read as a list and "everything shouts" removes a starting point. (Yasargulegul, fetched; Brainy Papers — seen in search)
- **Count/fit caution:** Yasargulegul suggests ~5–9 tiles is a comfortable range for one section; beyond that, split or use a list. (Yasargulegul, fetched)
- **Accessibility/mobile pitfalls are structural:** CSS Grid visual reordering (`order`, dense packing, placement) does not change screen-reader or tab order; DOM order must match visual/reading order (WCAG 1.3.2/2.4.3). On phones bentos collapse to one column, so source order becomes the visible story and tall tiles create long scroll. (MDN, fetched; Web-Canvas, fetched)

## Sources
- https://www.nngroup.com/articles/using-grids-in-interface-designs/ — grids improve readability/scannability via consistent structure; grid types. (fetched)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Accessibility — grid reordering is visual only; keep logical DOM order for speech/tab. (fetched)
- https://yasargulegul.com/blog/bento-grid-design — bento definition, one-lead hierarchy, 5–9 tile comfort, wrong-fit cases, a11y checklist. (fetched)
- https://web-canvas.in/blog/bento-grid-layouts/ — when bento helps/hurts; DOM-order/mobile/keyboard cautions. (fetched)
- https://www.jay-han.com/2023/03/19/web-design-trend-bento-box — Apple promo/videos as trend driver; bento-box web examples. (seen-in-search)
- https://sspai.com/post/84628 — traces bento/Metro/Swiss-grid lineage; argues form follows function, not decoration. (seen-in-search)
- https://www.smartinsights.com/user-experience/website-design/web-design-trends-2024 — bento as revived grid trend, popularized by Apple. (seen-in-search)
- https://designbycurio.com/learn/bento-grid-ui-2022 — timeline (Metro 2010–12, Apple iPhone 14 page Sep 2022), bento.me, 2024 "oversaturated cliché" critique. (seen-in-search)
- https://brainy.ink/paper/bento-grid-design-guide — when bento fails (one job, no strong visuals, 1–2 ideas); reading-order warning. (seen-in-search)

## 3 moves for this site
1. **Use a small "featured" bento, not for all 27.** Add a 3–5 tile highlight block (Payanam as 2×2 lead with F-Droid/Android cue; 2–3 other key projects; one "About/Contact" tile) so the few priorities stand out; keep the full 27-project index below. (evidence-informed; opinion on selection)
2. **Keep the 27-item index as a structured list/room grid.** Preserve room numerals/summaries and the numbered list so items remain comparable and scannable in both languages; avoid turning every entry into an equal card. (grounded in list-vs-card scannability)
3. **Lock order and mobile behavior.** Make DOM order = visual order (lead, then highlights, then index, then Connect); collapse to one column with the lead/Connect early; test keyboard tab sequence and 360px Tamil wrapping. (grounded in MDN/WCAG)

## Avoid / anti-patterns
- **27 equal tiles ("card wall")** — no hierarchy, weaker scannability, long mobile scroll. (Yasargulegul/NN/g)
- **Decorative bento for trend’s sake** — template fatigue; Curio notes 2024 "oversaturated cliché" when used without real hierarchy. (Curio, seen-in-search)
- **Visual-only reordering / dense packing** — breaks keyboard/screen-reader sequence. (MDN)
- **Hiding Connect below a tall bento + full catalogue** — conflicts with known-person goal of quick contact.

## Open questions
- Which 3–4 projects (besides Payanam) does Aravinth most want known visitors to see?
- Can a featured bento carry bilingual copy without making tall tiles that push Connect down (especially Tamil)?
- Should "recent/now" be a tile, or would that imply updates the static site cannot honestly maintain?