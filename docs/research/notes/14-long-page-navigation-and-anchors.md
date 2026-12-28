# 14 Long-page navigation and anchors

## Why it matters for this site (2–3 sentences)
The page is one long HTML document with 27 projects grouped into 9 rooms plus About and Connect; visitors who already know Aravinth still scroll past all 27 to reach Connect. A small, well-placed set of in-page cues (sticky header, anchors, back-to-top) would let returning visitors jump instead of scroll, without adding weight or third-party code. The constraints (static, no dependencies, bilingual, light/dark, accessibility checks) rule out heavy JS scroll-spy libraries.

## Findings (4–7 bullets; each a concrete, sourced claim)
- NN/g: sticky headers take screen space on every page; keep them small, especially on mobile, and only use them when navigation is actually needed. (NN/g sticky headers article)
- Smashing Magazine: sticky bars help on long landing pages and product pages where users navigate between views; keep ≤5 items, and use `scroll-padding` so internal anchors clear the bar. (Smashing, 2023)
- UK GDS device lab: sticky header failed accessibility testing — SHIFT+TAB focus became obscured by the overlapping bar; zoom also caused misalignment/cropping; they chose not to implement it. (gov.uk blog, 2018)
- USWDS: in-page nav is suited to long pages with 3+ sections or 3+ viewport heights; place to the side (right for LTR), match link text to heading text, exclude the h1. (USWDS)
- W3C G124/G64: a small table of contents at the top linking to sections satisfies WCAG 2.4.1 bypass blocks and 2.4.5 multiple ways; also helps portals with many independent sections. (W3C)
- Web.dev/Chrome guidance: scroll progress bars must be `aria-hidden="true"` if decorative; if semantic use `role="progressbar"` with `aria-valuenow`; respect `prefers-reduced-motion`; non-interactive with `pointer-events: none`. (Chrome modern-web-guidance)
- WebAIM: a single skip link to main content is usually enough; hidden-until-focus is acceptable but must become prominently visible on focus and move focus to the target. (WebAIM)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.nngroup.com/articles/sticky-headers/ — NN/g on small, contrasted, justified sticky headers — fetched
- https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/ — sticky bars for long pages, ≤5 items, scroll-padding, a11y pitfalls — fetched
- https://technology.blog.gov.uk/2018/05/21/sticky-elements-functionality-and-accessibility-testing/ — GDS device-lab + a11y test, rejected sticky header — fetched
- https://designsystem.digital.gov/components/in-page-navigation/ — USWDS in-page nav guidance — fetched
- https://www.w3.org/WAI/WCAG22/Techniques/general/G124.html — links to sections satisfy bypass blocks — fetched
- https://www.w3.org/WAI/WCAG22/Techniques/general/G64.html — table of contents technique — fetched
- https://webaim.org/techniques/skipnav/ — skip link patterns and visibility — fetched
- https://web.dev/learn/html/navigation — skip link + TOC patterns — fetched
- https://github.com/GoogleChrome/modern-web-guidance/.../scroll-progress-indicator.md — aria-hidden, reduced motion, progressbar role — fetched (via search)
- https://www.positioniseverything.net/scroll-indicator/ — scroll indicator a11y/usability — seen in search
- https://www.w3.org/WAI/WCAG21/Techniques/css/C34 — un-fix sticky headers via media queries — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Keep the existing sticky header but make it compact and add CSS `scroll-padding-top` (offset by header height) so `#index`, `#about`, `#connect` anchors land below the bar; hide/un-fix it under `prefers-reduced-motion`? No—just keep it small.
2. Add a compact "On this page" row of 3–4 anchor links (About · Index · Connect, plus a back-to-top) near the top of main content, not a sidebar rail (sidebar would fight the single column on mobile).
3. Add a "Back to top" link in the footer (already present) plus one after the index list; make the footer link visible at all times, not hover-only.

## Avoid / anti-patterns (2–4 bullets)
- Translucent sticky headers (low contrast over content) — NN/g.
- Sticky side-rail TOC on mobile / long scrollable panes with multiple scrollbars — Smashing.
- Scroll progress bar as the only position cue, or one that never reaches 100% — Chrome/positioniseverything.
- Multiple skip links cluttering focus order; one skip-to-main is enough — WebAIM.

## Open questions (1–3 bullets)
- Should the sticky header be removed entirely given the page is informational, not navigational? (Smashing: sticky menus unhelpful when little navigation expected — opinion.)
- Does a Tamil-language TOC need different ordering or labels? (opinion; no source found.)
- Whether `scroll-padding` alone fixes anchor offset in all browsers used by visitors — unknown.