# 41 Micro-interactions and hover states

## Why it matters for this site
The index has 27 similar rows plus nav/connect links; subtle hover/focus feedback can signal what is clickable and highlight priority items (e.g. Payanam) without adding visual noise. Because the site is bilingual, touch-heavy on mobile, and already commits to reduced-motion support, motion must reinforce affordance—not become the only cue.

## Findings (4–7 bullets; each a concrete, sourced claim)
- Links/controls need more than color to show affordance: WCAG 1.4.1 allows cues like underline or contrast plus extra visual indicators on hover/focus; NN/g (2004, updated 2026 note) now says color/placement/context often suffice but hover/focus states are expected. (NN/g; WWU accessibility guide, seen in search)
- Hover and keyboard focus states must both be distinguishable; Duke’s accessibility guide states links/buttons need visually distinct hover states for mouse users and a focus state for keyboard users. (Duke Web Accessibility, seen in search)
- Hover-only feedback fails on touch. Use `@media (hover: hover) and (pointer: fine)` to add hover enhancements progressively, keeping a usable default for non-hover devices. (Robert Leeper, “Accessible Hover Styles”, seen in search)
- For UI transitions (hover/focus/toggles), 150–300ms feels right; under ~100ms reads instant and over ~500ms feels slow. Easing should match intent (e.g. `ease-out` for entering, `ease` as safe default). (web.dev Learn CSS Transitions; css.dev Transitions; MDN Using CSS transitions, seen in search)
- Motion should respect user preference: `prefers-reduced-motion: reduce` detects OS “reduce motion”; keep non-essential motion off/reduced but retain useful non-motion cues like color changes. (MDN `prefers-reduced-motion`; web.dev Learn Accessibility: Motion)
- web.dev motion guidance recommends not globally zeroing animation duration; instead handle reduced motion case-by-case, keep non-motion transitions (color/background-color) enabled, and dampen spatial movement/scaling/rotation. (web.dev Learn Accessibility: Motion)

## Sources
- https://www.nngroup.com/articles/guidelines-for-visualizing-links/ — NN/g link affordance guidance; 2026 editor note on underlines/hover/focus and WCAG 1.4.1. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion — defines `reduce`/`no-preference`, OS settings, example toning down motion. — fetched
- https://web.dev/learn/accessibility/motion — pause/stop/hide guidance, `prefers-reduced-motion`, progressive enhancement/default-to-less-motion. — fetched
- https://web.dev/learn/css/transitions — transition triggers/properties, 150ms/enter-exit example, reduced-motion note. — seen-in-search
- https://css.dev/learn/transitions — recommends 150–300ms for hover/focus/toggles; add motion only under `no-preference`. — seen-in-search
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using — transition timing/easing basics; hover/focus menu example. — seen-in-search
- https://web.accessibility.duke.edu/link-and-button-affordance/ — requires distinguishable links, hover state, and keyboard focus state. — seen-in-search
- https://www.robleeper.com/thoughts/accessible-hover-styles — use `(hover: hover) and (pointer: fine)` for hover-only enhancements. — seen-in-search
- https://marcom.wwu.edu/accessibility/guide/give-links-distinguishable-visual-cues — underline/hover/focus cues; 3:1 contrast for non-underlined links. — seen-in-search

## 3 moves for this site
1. **Make rows/links clearly interactive in all states:** keep/default a visible link cue (color + underline or underline-on-hover/focus) for nav, index rows, and Connect links; add a clear `:focus-visible` ring using existing theme tokens (no hover-only cue).
2. **Add restrained row micro-motion:** on hover/focus-within, nudge the row arrow 2–4px and slightly strengthen row/text color over 180–220ms `ease-out`; gate translate under `@media (hover: hover) and (pointer: fine)` and `prefers-reduced-motion: no-preference`.
3. **Give the Payanam “plate” a calm emphasis:** use a static “Featured/F-Droid” label and a color/border contrast shift on hover/focus; avoid motion-only emphasis so touch and reduced-motion users get the same signal.

## Avoid / anti-patterns
- Hover-only reveals (descriptions/actions visible only on mouse hover) — hidden on touch/keyboard. (24ways hover paradigm, seen in search; WCAG hover/focus concern, opinionated synthesis)
- Motion that moves/scales content by default; large/continuous animations can trigger vestibular issues. (web.dev motion; MDN prefers-reduced-motion)
- Removing focus styles or using color-only link distinction; keyboard and low-vision users lose the cue. (Duke; NN/g; WWU)
- Sluggish or flashy effects (>500ms, big jumps, parallax-like nudges) for small controls. (css.dev; opinion)

## Open questions
- Which single affordance will mark index rows as links by default (always-underlined name, subtle underline, or chevron/color treatment) while fitting the “catalogue” aesthetic?
- Should Payanam get a static badge (“Featured”/“On F-Droid”) in both EN/TA copy, or only visual emphasis?
- Do current CSS transitions (theme/hover) fully respect `prefers-reduced-motion`, including arrow/row movement if added?
