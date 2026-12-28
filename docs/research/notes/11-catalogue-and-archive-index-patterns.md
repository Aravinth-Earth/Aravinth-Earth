# 11 Catalogue and archive index patterns

*Note: `websearch` failed (HTTP 403) in this session; evidence below comes from direct fetches of known sources plus design principles. No invented statistics.*

## Why it matters for this site
The index is the site's core: 27 projects in 9 "rooms" (brief.md:18-21). For visitors who already know Aravinth, the index must feel like a calm, scannable catalogue—not a wall of equal-weight links—so they can spot the few highlighted works (e.g., Payanam) and still browse the rest without effort.

## Findings
- **Strong information scent speeds choice.** Users pick links by estimating whether a label/context will answer their need; vague labels get skipped even when relevant (NN/g, Budiu, "Information Scent", 2020, fetched).
- **Category names should be descriptive, distinct, and user-mental-model based.** Overlapping or clever names raise interaction cost; test labels for predictability (NN/g, Loranger & Dykes, "5 Tips for Avoiding Confusing Category Names", 2013/reviewed 2024, fetched).
- **More choices increase decision time (Hick's Law).** Reducing/highlighting options and chunking complex tasks lowers cognitive load; over-simplifying to abstraction harms clarity (Laws of UX, "Hick's Law", Yablonski, fetched; cites Hick & Hyman 1952).
- **Lists beat cards for scanning/comparison; cards suit heterogeneous browsing.** Cards group mixed media as linked summaries but are less scannable and de-emphasize ranking; vertical lists give predictable locations for comparison (NN/g, Laubheimer, "Cards: UI-Component Definition", 2016, fetched).
- **Headings create a navigable structure.** Nested heading ranks communicate organization; consistent headings label regions and aid in-page navigation/assistive tech (W3C WAI, "Headings" tutorial, updated 2017, fetched). Applied to this index: room headings with numeral+title+count act as catalogue section labels (observation from brief.md:18-21).
- **Numbered/index cues signal finite scope.** A visible count ("9 rooms / 27 projects") and item numbers set expectations and reduce "how long is this?" anxiety—an archive/index convention that supports calm browsing (opinion, consistent with Hick's Law chunking and WAI structure guidance).

## Sources
- https://www.nngroup.com/articles/information-scent/ — "Information Scent: How Users Decide Where to Go Next" (Raluca Budiu, 2020): link label/context/prior knowledge drive click choices — fetched.
- https://www.nngroup.com/articles/category-names-suck/ — "5 Tips for Avoiding Confusing Category Names" (Loranger & Dykes, 2013; reviewed 2024): descriptive, non-overlapping, mental-model labels — fetched.
- https://www.nngroup.com/articles/cards-component/ — "Cards: UI-Component Definition" (Page Laubheimer, 2016): cards for heterogeneous browsing summaries; lists better for scanning/comparison — fetched.
- https://www.w3.org/WAI/tutorials/page-structure/headings/ — WAI Page Structure Tutorial: Headings (W3C WAI, updated 2017): nest ranks, label regions, organize passages — fetched.
- https://lawsofux.com/hicks-law/ — Hick's Law (Jon Yablonski / Laws of UX): decision time grows with choices/complexity; chunk/highlight — fetched.

## 3 moves for this site
1. **Keep the list, promote only 1–3 "featured" entries.** Keep numbered room lists for scanability (Laubheimer) but make Payanam (and at most 2 others) a clearly marked "plate" with a one-line "why" and F-Droid cue; leave the rest as quiet list rows so emphasis is real.
2. **Add a calm index overview before the rooms.** Above `#index`, show a compact "9 rooms · 27 projects" summary with jump links to room headings (numeral + name + count). This gives overview+detail and lowers choice load (Hick/WAI).
3. **Tighten room taxonomy/labels for scent.** Review the 9 room names for overlap (e.g., Work/Everyday/Developer boundaries) and make each one-line summary answer "what's in here?"; keep numerals/counts visible (Loranger & Dykes; Budiu).

## Avoid / anti-patterns
- **Clever/overlapping category names** that force guessing ("OMG!"-style) (Loranger & Dykes).
- **Turning every entry into a rich card/grid.** 27 equal cards hurts scanning and comparison; variable layouts hide ranking (Laubheimer).
- **Hiding the full index behind filters/tabs by default.** Adds interaction cost for a small, finite catalogue; keep the whole index visible with jump links (opinion, aligned with Hick's Law simplicity).

## Open questions
- Which 1–3 projects does Aravinth most want known visitors to notice (beyond Payanam)?
- Do visitors arrive looking for a specific tool name, or browsing by "room"? (Would validate room labels.)
- Should Tamil room names mirror English semantics literally or use familiar Tamil catalogue/grouping terms? (needs native review.)
