# 32 Focus indicators, link distinction & non-text contrast

## Why it matters for this site
This text-led page (nav, 27 project entries, 5 Connect links) has no images to carry meaning. Keyboard/low-vision users must spot focus, distinguish links, and see controls in both dark botanical/brass and light parchment themes; Tamil auto-switch and long lists raise the cost of misses.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Links need more than color (1.4.1 A).** Add a non-color cue (underline/icon/text). A 3:1 link-vs-text luminance difference can count, but hue alone fails. (W3C 1.4.1, fetched)
- **Controls/states need 3:1 non-text contrast (1.4.11 AA).** Boundaries/icons/focus rings must contrast >=3:1 with adjacent colors; focus indicators must remain visible in focused state. (W3C 1.4.11, fetched)
- **Focus must be visible and strong (2.4.7 AA; 2.4.13 AAA target).** 2.4.7 needs a visible keyboard indicator. 2.4.13: indicator area >= 2 CSS px perimeter and >=3:1 change-of-contrast focused vs unfocused; 2px `outline` + `outline-offset` is the simplest pass. (W3C 2.4.13, fetched)
- **Don't obscure focus (2.4.11 AA).** Focused component must not be fully hidden by author content (sticky bars/overlays); use `scroll-padding`/non-overlapping layout. (W3C 2.4.11, fetched)
- **Targets 24x24px or spaced (2.5.8 AA).** Undersized targets pass if 24px circles centered on them don't intersect others; inline text links exempt, nav/buttons/arrows not. (W3C 2.5.8, fetched)
- **Use `:focus-visible`, two-color ring (technique).** `:focus-visible` shows keyboard focus, not mouse clicks. `outline`+`box-shadow` two-color ring keeps >=3:1 on varied backgrounds; keep transparent-outline fallback for forced colors; never `outline:none`. (W3C C40/C45; web.dev/MDN, seen-in-search)

## Sources
- https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html — 1.4.1: color not sole cue; 3:1 luminance difference can be an added cue; visited-link caveat. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html — 1.4.11: 3:1 for UI component boundaries/states/graphics; focus indicator adjacency rules. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html — 2.4.13/2.4.7/1.4.11 relationship; 2px perimeter minimum; 3:1 change-of-contrast; outline examples. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html — 2.4.11: focused component must not be fully hidden; scroll-padding/modal fixes. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html — 2.5.8: 24x24px or 24px spacing circles; inline exception. — fetched
- https://www.w3.org/WAI/WCAG22/Techniques/css/C40 — Two-color focus indicator (outline+box-shadow) to guarantee 3:1 on any background; avoid box-shadow-only. — seen-in-search (referenced by 2.4.11/2.4.13 pages)
- https://www.w3.org/WAI/WCAG22/Techniques/css/C45 — Use `:focus-visible` for keyboard focus indication. — seen-in-search
- https://web.dev/articles/style-focus — `:focus-visible` heuristics; never `outline:none` without replacement; text inputs should always show focus. — seen-in-search
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible — `:focus-visible` matches focus when UA deems it needed (keyboard). — seen-in-search
- https://www.sarasoueidan.com/blog/focus-indicators/ — Practical accessible focus-indicator design guide (listed by W3C 2.4.13 resources). — seen-in-search (from memory — unverified beyond listing)

## 3 moves for this site
1. **Underline links by default.** Give nav/Index/Connect links a persistent underline (not color-only); pick link tokens with clear text contrast in both themes; keep hover color as enhancement.
2. **Tokenized two-color `:focus-visible`.** Global: `:focus-visible{outline:2px solid var(--focus-outer); outline-offset:3px; box-shadow:0 0 0 5px var(--focus-inner);}` with theme tokens meeting >=3:1 change/adjacent contrast; add `outline:2px transparent solid` fallback for forced colors; never `outline:none`.
3. **Size/obscuration audit.** Make lang/theme toggles, dialog close, and project arrows/rows >=24px target or spaced; if a sticky header is used, set `scroll-padding-top` so focused items aren't hidden (2.4.11).

## Avoid / anti-patterns
- `outline:none` or subtle color-only focus (fails 2.4.7/1.4.11, easy to lose on green theme).
- Links distinguished only by hue/hover (1.4.1 F73).
- 1px low-contrast borders as the only control cue (1.4.11).
- Sticky header/banner fully covering focused controls (2.4.11 F110).

## Open questions
- Do current toggles/dialog controls show clear focus and meet 24px targets in both themes at 360px?
- Are project entries fully clickable, or only tiny arrow glyphs?
- If redesign adds a sticky header, what `scroll-padding-top` matches its height?
