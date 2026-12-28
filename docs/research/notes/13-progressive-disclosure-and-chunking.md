# 13 Progressive disclosure and chunking on a long single page

## Why it matters for this site
The homepage lists 27 projects across 9 rooms before Connect, so a known visitor must scan a lot to reach contact or the one project they care about. The page is static, bilingual, and already tall (Tamil hero wraps), so grouping and selective hiding must reduce cognitive load without burying key items like Payanam or making Tamil/keyboard navigation harder.

## Findings
- Progressive disclosure shows core options first and defers secondary/specialized options on request; NN/g says this improves learnability, efficiency of use, and error rate when the primary/secondary split matches real needs. (NN/g, Progressive Disclosure)
- Disclosure fails when the initial view hides frequently needed items or when the path to more is unclear; NN/g requires strong information scent and simple mechanics for progressing to secondary content. (NN/g, Progressive Disclosure)
- Accordions can reduce clutter, shorten perceived page length, act as a mini table of contents, and support scanning by chunking content into labeled sections. (NN/g, Accordions on Desktop)
- Accordions add interaction cost (scan headings, decide, click, wait) and reduce discoverability; hidden content is easy to miss when labels are weak. (NN/g, Accordions on Desktop)
- For desktop content pages, NN/g advises accordions when users need only a few pieces and sections are independent; avoid them when users need most/all content, when content is sparse, or when people must compare across sections (especially auto-collapsing accordions). (NN/g, Accordions on Desktop)
- W3C WAI COGA recommends keeping interfaces simple, offering about five or fewer main choices per screen, and removing unnecessary content; extra choices can go under a clear “more” link/title, but important cues/instructions must not be hidden. (W3C WAI COGA, Avoid Too Much Content)
- W3C COGA notes too much text/content can cause cognitive overload, anxiety, and loss of focus; chunking into a small number of important points aids understanding and memory. (W3C WAI COGA, Avoid Too Much Content)

## Sources
- https://www.nngroup.com/articles/progressive-disclosure/ — NN/g (Jakob Nielsen, 2006): defines progressive/staged disclosure, benefits, and rules (right split, information scent). — fetched
- https://www.nngroup.com/articles/accordions-on-desktop/ — NN/g (Huei-Hsin Wang, 2023): when accordions help/hurt on desktop; interaction cost, discoverability, comparison, accessibility/print issues. — fetched
- https://www.w3.org/WAI/WCAG2/supplemental/patterns/o5p03-manageable-quantity/ — W3C WAI COGA supplemental pattern: limit main choices (~5), avoid too much content, use “more” for extras. — fetched
- https://www.nngroup.com/articles/accordions-complex-content/ — Search result: NN/g on accordions for complex content (not fetched). — seen-in-search
- https://www.w3.org/WAI/WCAG2/supplemental/patterns/o2p05-chunked-media/ — Search result: W3C pattern on chunking media/content (not fetched). — seen-in-search

## 3 moves for this site
1. **Make the index scannable by default:** keep all 9 room headings visible as a table-of-contents/anchor chunk list (room name + count + 1-line summary), but collapse each room's entry list behind a native `<details>`/`<summary>` labeled with the count (e.g., "App — 1 project") so users choose depth. Keep Payanam's featured plate visible outside collapses.
2. **Expose the high-value paths first:** above the full index, show a small "Start here" row (Payanam, 2–3 other representative projects, Connect) so known visitors don't traverse 27 items; this matches the "few core options first" rule.
3. **Use honest disclosure controls:** if "Show more" is used inside a room, label it with what opens ("Show 4 more Work projects") and keep state keyboard-accessible; never auto-collapse rooms users may compare and avoid hiding Connect or the privacy/About facts.

## Avoid / anti-patterns
- Hiding all 27 projects behind unlabeled accordions/tabs; users may miss content (low information scent/discoverability).
- Auto-collapsing one room when another opens; blocks comparison and fragments scanning.
- "Show more" that hides primary actions (Connect, featured Payanam) or gives no count/label.
- Turning a simple static list into nested accordions; deep hierarchy harms orientation (NN/g).

## Open questions
- Which 3–5 projects are the ones Aravinth most wants known visitors to see first (besides Payanam)?
- Do visitors mainly scan by room/category or by project name? (Would a filter/jump list beat collapses?)
- On mobile, does collapsing rooms help reach Connect faster, or does extra tapping outweigh the saved scroll? (Needs a small usability check.)