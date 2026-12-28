# 43 Theme switching UX and View Transitions

## Why it matters for this site (2–3 sentences)
The site already persists a dark/light choice via `data-theme` and respects `prefers-color-scheme` (brief §constraints); a flash of the wrong theme on first paint undercuts the calm aesthetic. Because the audience already knows Aravinth and visits repeatedly, a janky toggle or missed preference is more noticeable than on a marketing page. No build step and no third-party requests mean the fix must be a tiny inline script + CSS only.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Avoid FOUC via inline pre-paint script:** web.dev recommends detecting support and inlining the default stylesheet choice before first paint; a minuscule inline `<script>` can set `data-theme` on `<html>` before CSS applies (web.dev prefers-color-scheme, "Loading strategy"). (from memory — unverified for `data-theme` specifically.)
- **Persist choice in localStorage, default to system:** web.dev's `<dark-mode-toggle>` pattern adheres to `prefers-color-scheme` first, then lets users override and "remember" the selection across reloads (web.dev, "Dark mode, but add an opt-out").
- **`color-scheme` + CSS variables:** declaring `color-scheme: light dark` lets the browser theme form controls/scrollbars; using CSS variables keeps one generic stylesheet (web.dev, "Stylesheet architecture").
- **View Transitions API cross-fade:** `document.startViewTransition()` snapshots old/new DOM and animates by default (cross-fade); supported in Chromium; opt-in via `@view-transition` for cross-document (MPA) navigations (MDN, View Transition API).
- **Respect reduced motion:** `prefers-reduced-motion` should disable/skip transition animations; MDN and web.dev both treat it as the motion-preference gate (web.dev prefers-color-scheme note; MDN View Transitions). (from memory — unverified: exact `matchMedia` guard.)
- **Three-state toggle (auto/light/dark):** common pattern is a cycle button labelled "Theme: Auto/Light/Dark" with an icon; "Auto" follows OS. (opinion, from common practice.)
- **Common bugs:** reading localStorage before it exists (SSR/first visit), mismatched `data-theme` vs CSS selector, animating all properties (layout thrash), and forgetting `meta theme-color` for the URL bar. (opinion + web.dev theme-color note.)

## Sources
- https://web.dev/articles/prefers-color-scheme — dark mode loading strategy, color-scheme, opt-out toggle, theme-color — fetched
- https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API — View Transitions API, startViewTransition, cross-document opt-in, reduced motion context — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Add a ~10-line inline `<script>` in `<head>` that reads `localStorage.theme` (or `prefers-color-scheme`) and sets `document.documentElement.dataset.theme` before stylesheets paint.
2. Replace the two-state toggle with a three-state cycle button labelled "Theme: Auto / Light / Dark" (EN) / "தீம்: தானியக்கம் / ஒளி / இருள்" (TA), with a sun/moon/auto icon and `aria-pressed`/`aria-label`.
3. Wrap `document.startViewTransition(() => setTheme(...))` behind a feature check; fall back to instant swap, and skip animation when `prefers-reduced-motion: reduce`.

## Avoid / anti-patterns (2–4 bullets)
- Don't ship separate light/dark stylesheets with media queries if it adds a second request; keep one file with `data-theme` selectors (opinion).
- Don't animate `width`/`height` or layout during the theme swap; only `color`/`background-color` (web.dev "Smooth transitions").
- Don't default to "dark" for everyone; default to system preference (web.dev "opt-out" pattern).

## Open questions (1–3 bullets)
- Does the existing `scripts/check-*.js` suite inspect inline scripts or `aria` on the toggle? (unknown — not read, per scope.)
- Should theme choice be shared with the language toggle state? (opinion: keep independent.)