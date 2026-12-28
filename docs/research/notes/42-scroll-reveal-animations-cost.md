# 42 Scroll-reveal animations: cost vs benefit

## Why it matters for this site (2–3 sentences)

The page is long (hero → about → 27 entries in 9 rooms → connect) and already has reduced-motion support as a hard constraint, so any reveal effect must add perceived polish without delaying LCP, breaking the JS-failure case, or excluding motion-sensitive visitors. The sections below the fold are candidates; the hero is not.

## Findings (4–7 bullets; each a concrete, sourced claim)

- IntersectionObserver fires callbacks asynchronously in the compositor instead of running JS on every scroll tick, so it avoids the main-thread blocking and INP damage of raw `scroll` listeners with `getBoundingClientRect()` reads (exodeui.com, 2026).
- Animating the hero or any above-the-fold block starting at `opacity: 0` pushes back Largest Contentful Paint; keep reveals below the fold (webte.studio, Nov 2026).
- Hiding content unconditionally in CSS leaves the page blank if JS fails or is blocked; gate the hidden state behind a `.js` class added to `<html>` before stylesheets, and fall back to visible when `IntersectionObserver` is absent (webte.studio, Nov 2026).
- `prefers-reduced-motion: reduce` must reset opacity/transform/transition to none so motion-sensitive visitors (vestibular disorders, migraine, some autism-spectrum sensitivity) get static content (webte.studio; exodeui.com).
- Only animate `transform` and `opacity`; animating `top`/`margin` triggers layout work (webte.studio, Nov 2026).
- Unobserve each target after it reveals (animate once) so the observer does no work by the end of the page (webte.studio, Nov 2026).
- A negative bottom `rootMargin` (e.g. `0px 0px -10% 0px`) fires slightly after entry so visitors actually see the animation (webte.studio, Nov 2026).

## Sources

- https://webte.studio/javascript-scroll-animations-intersectionobserver?lang=en — practical IO reveal code, reduced-motion, LCP hero caveat, JS-failure fallback — fetched
- https://www.exodeui.com/learn/scroll-animation-performance/ — IO vs scroll listeners, INP, reduced-motion parallax — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)

1. Add a `.js`-gated `.reveal` class (opacity 0 + translateY(1.5rem), transition .4s) to the About paragraphs, fact cards, and each index "room" header/entry list — never the hero or connect block; unobserve on reveal.
2. Respect `prefers-reduced-motion` by forcing `.reveal` to opacity 1 / transform none / no transition, and provide the no-JS fallback where content stays visible.
3. Keep stagger delays under ~200ms total and use a low threshold (0.15) with a negative bottom rootMargin so tall rooms still reveal; animate only transform/opacity.

## Avoid / anti-patterns (2–4 bullets)

- Do not animate the hero headline/image — delays LCP.
- Do not hide content in CSS without the `.js` gate — blank page if JS fails.
- Do not use `threshold` ≥ 0.5 on tall sections — they may never reach it and stay hidden.
- Do not animate `top`/`margin` or run `getBoundingClientRect` in scroll listeners — layout thrash/INP.

## Open questions (1–3 bullets)

- Whether any reveal is worth it for a calm personal page at all, or whether static fade-free layout reads more "calm" (opinion).
- Whether CSS Scroll-Driven Animations (`view()` timeline) should replace IO for the browser-support window, given no build step and no polyfill budget (from-memory — unverified).
