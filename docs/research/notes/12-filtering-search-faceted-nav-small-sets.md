# 12 Filtering, search, and faceted navigation for small-to-medium sets (~27 items)

## Why it matters for this site
The index has 27 projects in 9 rooms, all styled similarly, and the hero pushes content down (brief). Known visitors may want one project (e.g., Payanam) or one room, but a heavy filter UI would add clutter, JS/state, and bilingual/a11y surface area to a calm static page.

## Findings
- **27 is past easy comparison, far below "needs facets".** NN/g notes people can thoroughly compare only ~5–7 alternatives before switching to noncompensatory narrowing; filters help reduce many options, but 27 is a small, hand-curated set, not a large catalog (NN/g, "Compensatory vs Noncompensatory", fetched).
- **Facets add real cost.** NN/g defines faceted navigation as multiple filters describing many dimensions; it gives flexibility but adds interaction cost and creation/maintenance cost, so "make sure that users truly do need faceted navigation... before investing in it" (NN/g, "Filters vs. Facets", fetched).
- **Large-catalog filter guidance doesn't map 1:1.** Baymard's ecommerce advice (multi-select filters, result counts, category-specific filters) targets large product lists and shopping intent; applying the full pattern to 27 items risks over-engineering (Baymard filter articles, seen-in-search; application to this site: opinion).
- **Facets fit exploratory/large result sets.** An ACM TOIS faceted-search study found facet use higher for open-ended/complex tasks and noted choice overload/visual clutter; it suggests showing facets when needed (e.g., large/general result sets) rather than always (Zhang & Marchionini, ACM TOIS 2019, seen-in-search).
- **If chips/filters exist, make them real controls.** Toggle/filter chips should be native buttons exposing state (`aria-pressed` for toggles) and keyboard activation (Tab/Enter/Space); removal chips must name the action/target, not just "×" (MFA11y "Accessible Filter Chips & Facet Panels", seen-in-search; Screen Reader Guide filter-chips practice, seen-in-search).
- **Removal must preserve focus and announce changes.** For applied-filter chips, put buttons in a labelled list, give each remove button a full name ("Remove filter Status: Overdue"), move focus to next/previous chip or heading after removal (never `<body>`), and announce the new result count via a polite status region (Accessible Data Interfaces, "Applied Filter Chips and Removal", fetched).
- **Static-page constraint is compatible with light filtering.** A room filter can be plain buttons plus small inline JS toggling `hidden`/`aria-pressed`; no build step or third-party code needed (implementation note: opinion).

## Sources
- https://www.nngroup.com/articles/compensatory-noncompensatory-decisions/ — 5–7 items feasible for comparison; filters support noncompensatory narrowing of many alternatives. (fetched)
- https://www.nngroup.com/articles/filters-vs-facets/ — facets = multiple filters over dimensions; powerful but higher interaction/maintenance cost; use only when needed. (fetched)
- https://www.accessible-data-interfaces.com/core-aria-keyboard-navigation-for-data-uis/accessible-filtering-and-faceted-search/applied-filter-chips-and-removal/ — named remove buttons, labelled chip list, focus-after-removal, polite result-count announcement. (fetched)
- https://modern-framework-accessibility.com/react-nextjs-accessibility-patterns/accessible-search-and-filtering/accessible-filter-chips-and-facet-panels/ — filter chips as buttons; name removal actions; restore focus when chip disappears; announce count. (seen-in-search)
- https://screenreader.guide/course/patterns/complex-widgets-data/practice/filter-chips/ — use buttons, expose `aria-pressed`/state, specific remove labels, `role="status"` result count. (seen-in-search)
- https://baymard.com/blog/ecommerce-filter-ui — ecommerce filter best practices (multi-select, counts, visible applied filters) for large catalogs. (seen-in-search)
- https://dl.acm.org/doi/fullHtml/10.1145/3284101 — faceted search helps exploratory/complex tasks; can cause choice overload/visual clutter; useful when result sets are large. (seen-in-search)

## 3 moves for this site
1. **Add a "Browse by room" jump row (no filter logic).** Place 9 small text buttons/links above the index that scroll to room headings, plus a visible "27 projects" label; keeps the static/bilingual page simple while aiding scan.
2. **If filtering is needed, use 9 room toggles only.** Implement `<button aria-pressed="…">` chips for the 9 rooms with ~20 lines of inline JS toggling room-section `hidden`; add "Show all" and a polite `role="status"` count ("Showing 3 rooms · 9 projects"). No search box, no facets.
3. **Solve findability by emphasis, not controls.** Keep Payanam's plate prominent, add a small "Start here" / featured link near hero/About, and keep Connect one tap away in nav; this addresses the "27 look alike / Connect is far" pain directly.

## Avoid / anti-patterns
- **No full faceted search/filter panel** for 27 items — extra interaction cost and maintenance for little gain (NN/g; opinion applied to this site).
- **No text search as v1** unless the list grows or users ask by name; it adds i18n/keyboard/state edge cases for marginal value (opinion).
- **No div/span chips or icon-only "×" controls.** Unnamed remove buttons and focus dropped to `<body>` break keyboard/screen-reader use (Accessible Data Interfaces).
- **No hidden active-filter state.** If a filter is active, show it visibly and expose state in markup (`aria-pressed`/labelled status).

## Open questions
- Do visitors mostly know the project name they want, or do they browse by room/intent?
- Will the index grow past ~40–50 items, where lightweight search/filter becomes more justified?
- Should room controls use the existing EN/TA labels and be included in the language toggle strings?
