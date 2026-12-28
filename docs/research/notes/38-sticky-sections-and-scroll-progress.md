# 38 Sticky section headers, scroll-spy navigation, and scroll progress

## Why it matters for this site (2–3 sentences)
This is one long static page (hero, about, 27 projects in 9 rooms, connect). Known visitors may want to jump to a room or Connect; sticky/scroll-spy cues can aid orientation, but on mobile (and with taller Tamil wrapping) fixed chrome steals reading space. Any motion/indicator must fit reduced-motion, bilingual, and no-third-party constraints.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Scroll-spy state must be programmatic, not color-only.** WAI ARIA26 uses `aria-current` to identify the current item in a set; Chrome's scrollspy guide requires mirroring visual active state with `aria-current` because `:target-current` is visual-only (not exposed to AT). (W3C ARIA26; Chrome "Build a Scrollspy Navigation")
- **Don't announce on scroll; move focus on activation.** ObserverViewport recommends `aria-current="true"` on the active TOC link, no announcements as sections change, and activation moving focus to the target heading (or native fragment navigation) so next Tab continues in section. (ObserverViewport, 2026)
- **Targets need keyboard affordances.** Chrome's guide: target sections need matching `id` and `tabindex="-1"` so they can receive focus; a non-`<body>` scroller should be focusable with an accessible name. (Chrome "Build a Scrollspy Navigation")
- **Sticky regions steal mobile space and can hide focus.** NN/g advises small sticky headers to maximize content-to-chrome ratio on mobile (≈1cm tap targets, readable text). W3C C34 warns sticky headers/footers can block much of small/zoomed/landscape viewports and can hide keyboard focus behind them; it recommends un-fixing via `min-height`/orientation media queries. (NN/g, 2021; W3C C34)
- **Motion must respect reduced motion.** W3C C39 uses `@media (prefers-reduced-motion: reduce)` to disable motion; WCAG 2.3.3 (AAA) requires interaction-triggered motion animation be disableable unless essential. (W3C C39; W3C SC 2.3.3 Understanding)
- **Scroll progress indicators show limited value.** Viget eye-tracking (n=18, 5-min reading) found few fixated on custom scroll indicators (4/18); some used the native scrollbar and users often "scroll-scanned" to gauge length. (Viget, 2016)
- **If used, progress bars must be honest and quiet.** HorizonX: use only for long linear pages, measure article (not footer), animate `transform`, mark decorative bar `aria-hidden="true"`, simplify/hide under reduced motion. Chrome scroll-progress guide echoes `aria-hidden` and `prefers-reduced-motion`. (HorizonX, 2026; Chrome "Build a Scroll Progress Indicator")

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.nngroup.com/articles/sticky-headers/ — 5 sticky-header guidelines: keep small (content-to-chrome), contrast, minimal motion, consider partial persistence, confirm need. — fetched
- https://www.w3.org/WAI/WCAG22/Techniques/css/C34 — Un-fix sticky headers/footers with media queries; warns of lost space and keyboard focus hidden behind sticky regions. — fetched
- https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA26 — Use `aria-current` to programmatically identify the current item in a set (e.g., current nav page). — seen-in-search
- https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/scrollspy — Native CSS scrollspy (`scroll-target-group`/`:target-current`) plus JS to sync `aria-current`; targets need `tabindex="-1"`. — fetched
- https://www.observerviewport.com/implementation-patterns-for-viewport-resize-tracking/accessible-observer-driven-interfaces/making-scroll-spy-navigation-screen-reader-friendly — Scroll-spy should use `aria-current`, no scroll announcements, and move focus on activation; respect reduced motion. — seen-in-search
- https://www.w3.org/WAI/WCAG22/Techniques/css/C39 — Use `prefers-reduced-motion` to disable/suppress non-essential motion animation. — seen-in-search
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html — SC 2.3.3: motion animation triggered by interaction should be disableable unless essential. — seen-in-search
- https://www.viget.com/articles/should-you-use-a-custom-scroll-indicator-a-study-with-eye-tracking — Eye-tracking (n=18) found custom scroll indicators rarely noticed; users scroll-scan for length sense. — seen-in-search
- https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/scroll-progress-indicator — Decorative scroll progress indicators should be `aria-hidden` and respect `prefers-reduced-motion`. — seen-in-search
- https://horizonx.so/blog/scroll-progress-indicator — Progress bar fits long linear content; track article not footer; use `transform`, `aria-hidden`, reduced-motion handling. — seen-in-search
- https://www.nngroup.com/articles/scrolljacking-101/ — Scrolljacking is more disorienting on mobile/smaller screens. (from memory — unverified beyond title/snippet seen in search)

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Keep the top header small; un-fix room headers on tight viewports.** If room/section headers become sticky, apply C34-style rules (`min-height`/orientation) so they revert to static on short/landscape/mobile screens, preserving content height and avoiding focus-hidden-behind-header traps.
2. **Add a lightweight "Jump to" room nav with accessible scroll-spy.** Provide a small EN/TA room list (links to `#room-*` ids) that sets `aria-current="location"` on the active link (update on `scrollend`/IntersectionObserver), gives each room section `tabindex="-1"`, and uses no smooth-scroll motion when `prefers-reduced-motion: reduce`.
3. **Skip a global scroll-progress bar by default.** Given Viget's low-notice finding and this page's mixed sections (index + connect/footer), do not add a progress bar; if added later, make it a thin top-edge, article-only, `aria-hidden` decorative bar with transform animation and a reduced-motion/static fallback.

## Avoid / anti-patterns (2–4 bullets)
- **Sticky chrome that eats mobile viewport** or translucent headers with low contrast over content (NN/g warns both reduce readable content/clarity).
- **Scroll-spy that only changes color** or uses live announcements on scroll; this fails non-visual/programmatic and noisy-AT expectations (ARIA26/ObserverViewport).
- **Progress bars that count the whole page including footer/comments**, or animate aggressively/scrolljack; they mislead and add motion burden, especially on mobile (HorizonX; NN/g scrolljacking).

## Open questions (1–3 bullets)
- Which sections deserve "current" status on this page (only the 9 rooms, or also About/Connect)? The answer affects whether scroll-spy feels helpful or noisy.
- Does the existing header already behave as sticky on mobile? (Needs code check; out of scope for this note.)
- Would a compact room index near "The index" outperform in-page sticky cues for known visitors who just want Connect or one project? (worth a small usability check)
