# 35 Cards vs list rows for a project index

## Why it matters for this site (2–3 sentences)
The index holds 27 text-only entries across 9 rooms, and today they are numbered list rows; the question is whether to convert to cards. The audience already knows Aravinth and scans for a named tool, so the choice affects how fast they find and compare entries. Constraints (no images, static HTML, bilingual) also constrain the card payoff.

## Findings (4–7 bullets; each a concrete, sourced claim)
- NN/g: cards are "less scannable than lists" because element positions vary; a vertical list places each attribute in a predictable location, so cards are inappropriate when searching for a specific item (nngroup.com/articles/cards-component/).
- NN/g: card layouts "typically deemphasize the ranking of content" and "take more space," so fewer items fit per screen, increasing short-term memory load (same source).
- NN/g: cards win for heterogeneous content (many content types in one view); for homogenous items like similar posts/projects, a standard vertical list is preferred (same source).
- NN/g: for comparison tasks, tables/lists beat cards because adjacent items are visible together without spatial reorientation; card comparisons require repeated eye movement (nngroup.com/articles/data-tables/).
- NN/g (list entries): consistent styling and attribute placement across entries support comparison; "Goldilocks" amount of detail avoids pogo-sticking vs. overload (nngroup.com/articles/list-entries/).
- OpenDesign: choose a list when users must scan consistent attributes or locate a known item; choose a table when comparing many values across records (opinion piece, 2026).
- For 27 text-only entries with one title + one-line description and no thumbnails, there is no heterogeneous media to justify cards (opinion, derived from above).

## Sources
- https://www.nngroup.com/articles/cards-component/ — cards definition, when cards vs lists win, scannability, space — fetched
- https://www.nngroup.com/videos/card-view-vs-list-view/ — list view space-efficient, easy sorting; card view visually engaging/grouping — fetched
- https://www.nngroup.com/articles/data-tables/ — tables vs cards comparison task support — fetched
- https://www.nngroup.com/articles/list-entries/ — list entry anatomy, consistency, detail amount — fetched
- https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ — F/spotted/layer-cake/commitment scanning patterns — fetched
- https://webdesignerdepot.com/cards-vs-lists-how-they-impact-ux/ — lists preferred for search/scan — seen-in-search
- https://open-design.ai/blog/cards-vs-lists/ — list for known-item scan, table for comparison — seen-in-search

## 3 moves for this site
1. Keep entries as vertical list rows with fixed attribute order (number · name · description · arrow), grouped under room headings; add a compact "plate" emphasis only for Payanam.
2. Make room headings act as layer-cake anchors (bold, larger) so visitors jump by room; keep descriptions to one line to support spotted scanning.
3. If comparison across projects becomes needed later, add a small sortable table view rather than cards; do not introduce card borders/shadows for 27 text-only rows.

## Avoid / anti-patterns
- Converting all 27 entries to cards for aesthetics: lowers scannability and density with no media to justify it.
- Inconsistent attribute placement between rows, which breaks comparison and increases pogo-sticking.
- Overloading each row with tags/badges (more than 2–3 callouts) causing clutter.
- Card borders/shadows used as decoration without added information.

## Open questions
- Would a hybrid (featured card for Payanam + list for the rest) hurt scannability? Likely fine if only one card; needs a quick check.
- Does Tamil copy, being longer, break the one-line-per-row assumption at 360px? Worth testing.
- Is any filtering/sorting expected by visitors, or is browsing by room enough? Unknown; analytics would decide.