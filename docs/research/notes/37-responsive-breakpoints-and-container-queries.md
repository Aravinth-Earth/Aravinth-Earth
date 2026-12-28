# 37 Responsive breakpoints, fluid sizing, and container queries

## Why it matters for this site
One long static EN/TA page (27-entry index); Tamil hero wraps long (brief). Needs content-driven, plain-CSS responsiveness that preserves a11y/reduced-motion.

## Findings
- **Mobile-first, content-driven breakpoints.** Design narrow-first; add a breakpoint only when content breaks. Avoid device names; use relative units. (web.dev "Responsive web design basics"; MDN "Responsive design")
- **2–3 breakpoints usually enough.** NN/g (2024): designers commonly use 2–3 breakpoints in practice; ranges are only starting points. A single-page catalogue rarely needs more. (NN/g "Breakpoints in Responsive Design")
- **`clamp()` for fluid type/spacing.** `clamp(min, preferred, max)` (e.g. `clamp(1rem, 0.75rem + 1.5vw, 2rem)`) scales smoothly; avoid `vw`-only font-size (too small/large, fights zoom). Mix `rem+vw`. (web.dev "Typography"/"min-max-clamp"; MDN `clamp()`)
- **Container size queries: widely supported, component-level.** `container-type: inline-size` + `@container (width > 700px)` adapts to container, not viewport. Support: Chrome/Edge 105, Safari 16, Firefox 110 (web.dev: ~90%+ global, 2024). (MDN "CSS container queries"; web.dev "How to use container queries now"; caniuse)
- **Media queries still needed.** Keep page-level layout and user prefs (`prefers-reduced-motion`/`prefers-color-scheme`) in media queries. (MDN "Getting started with CSS container queries")
- **`svh`/`lvh`/`dvh` over `100vh`.** MDN: `sv*` small (UI expanded), `lv*` large, `dv*` dynamic (may resize on scroll); `vh` = `lvh`. Use `svh`/`dvh` with `100vh` fallback for full-height blocks. (MDN `<length>`)

## Sources
- https://web.dev/articles/responsive-web-design-basics — content-driven breakpoints, mobile-first, minor/major breakpoints; use relative units. (fetched)
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design — mobile-first/media queries/breakpoints overview; relative units. (seen-in-search; summary fetched via search excerpt)
- https://www.nngroup.com/articles/breakpoints-in-responsive-design/ — 2–3 breakpoints common in practice; small/medium/large ranges; content/analytics-driven. (fetched via search)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries — container-type/name, `@container` syntax, container query units, fallbacks. (fetched)
- https://web.dev/blog/how-to-use-container-queries-now?hl=en — container queries usable with pragmatic fallback; ~90% support note; media/container conditions may differ. (fetched via search)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length#relative_length_units_based_on_viewport — `svh/lvh/dvh`/`svw` etc., `vh` equals `lvh`; `dv*` can change on scroll. (fetched)
- https://web.dev/learn/design/typography — avoid `vw` alone; `clamp()` for fluid type with min/max. (fetched via search)
- https://web.dev/articles/min-max-clamp — `clamp()` for fluid typography; replaces complex breakpoint strings. (fetched via search)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp — clamp scales with viewport but respects min/max; fluid typography in one line. (seen-in-search)
- https://caniuse.com/css-container-queries — size container queries supported in modern browsers (Chrome 105+, Safari 16+, Firefox 110+). (seen-in-search)

## 3 moves for this site
1. **Fluid hero/type/spacing with `clamp()`.** Use `rem + vw` clamps for hero H1, section gaps, and body measure so the EN/Tamil hero shrinks gracefully on small screens but stays readable (>=1rem, capped max); avoids the Tamil-wrap overflow noted in brief.
2. **Only 2 content breakpoints + component query where needed.** Base single-column mobile-first; add one breakpoint when index/hero can go 2-column (~900–1024px) and one minor wide-screen tweak (>1280px). Use `@container inline-size` only for a reusable card/plate that appears in different widths.
3. **Viewport-safe heights and test matrix.** Use `min-height: 100svh` with `100vh` fallback for any full-height block. Test widths: 320, 360, 390, 768, 1024, 1280, 1440 (portrait+landscape mobile), in EN and TA, light/dark, and 200% zoom.

## Avoid / anti-patterns
- **Device-named or many breakpoints**; they rot and miss content breakage (web.dev/NN/g).
- **`vw`-only or fixed-px type** that breaks zoom/user font settings; always clamp with rem bounds (web.dev/MDN).
- **Container queries for page skeleton/prefs**; keep layout and `prefers-color-scheme`/`prefers-reduced-motion` in media queries (MDN).
- **Raw `100vh` on mobile**; browser chrome causes overflow—use `svh`/`dvh` fallback (MDN).

## Open questions
- At what width does the current Tamil hero/index actually break? That measurement should set breakpoint 1.
- Should the 27-item index become 2 columns on desktop, or stay one scannable column?
- Is any component reused in varying containers enough to justify `@container`, or is media-query-only simpler?