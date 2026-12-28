# 39 Side rails, sticky section labels and light scrollytelling

## Why it matters for this site
The index has 27 projects in 9 rooms on one long static page (brief: pain points 48-56). A narrow left rail that keeps the current room name visible could give wayfinding without adding navigation chrome, but the page must stay static/no-JS-dependency-friendly, bilingual (Tamil can be longer), and readable on mobile where a side column collapses.

## Findings
- **Sticky is the native mechanism, but it has constraints.** MDN: `position: sticky` offsets an element relative to its nearest scrolling ancestor/containing block until a threshold, then "sticks"; it needs a non-`auto` inset, stays within its containing block, and can fail when an ancestor has a scrolling/overflow mechanism. This fits a room-label rail only if the label's containing block is the room section.
- **Sticky/fixed UI can hurt performance and accessibility.** MDN warns scrolling areas with fixed/sticky content force repaint on scroll and can cause jank and accessibility concerns for motion-sensitive users; `will-change: transform` can help but is not free. Keep sticky elements small and simple.
- **Persistent chrome must earn its pixels.** NN/g (Sticky Headers, 2021): persistent headers help when they give quick access to needed controls, but harm when they steal space or distract. Advice that transfers to side rails: keep the persistent area small (maximize content-to-chrome ratio), ensure strong contrast with content, and avoid gratuitous motion; consider whether it is needed at all.
- **Side-rail labels are a content label, not navigation.** Unlike a sticky nav, a room-name rail mainly aids orientation. That lowers the "needed often" bar NN/g uses for sticky headers; for a catalogue browsed top-to-bottom, the benefit is modest unless the user jumps between rooms (opinion, grounded in NN/g cost-benefit framing).
- **Motion triggered by interaction must be disableable (WCAG 2.3.3, AAA).** Non-essential motion (e.g., parallax/scroll-linked reveals) can trigger vestibular reactions (dizziness, nausea, migraine). Allowed responses: avoid unnecessary animation, provide a control, and/or honor `prefers-reduced-motion`.
- **`prefers-reduced-motion` is the practical hook.** web.dev + MDN/WCAG technique C39: default to no motion; only animate under `@media (prefers-reduced-motion: no-preference)` or remove motion under `reduce`. JS-driven scroll effects must also listen for changes (web.dev). Decorative scrollytelling that moves content at different rates is the parallax risk WCAG names.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/CSS/position — `sticky` behavior, containing/scrolling ancestor, inset requirement, perf/a11y repaint warning, sticky examples. — fetched
- https://www.nngroup.com/articles/sticky-headers/ — sticky/persistent header tradeoffs: content-to-chrome, contrast, minimal motion, "is it needed?" cost-benefit. — fetched
- https://web.dev/articles/prefers-reduced-motion — `prefers-reduced-motion` values/usage in CSS/JS/picture, vestibular risk, OS settings. — fetched
- https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html — SC 2.3.3 (AAA): disable non-essential interaction-triggered motion; parallax/scroll-motion vestibular harm; prefers-reduced-motion/turn-off control. — fetched

## 3 moves for this site
1. **Make each room a 2-column grid (desktop):** narrow left gutter with room numeral+name set `position: sticky; top: 1rem` inside the room section; right column holds the entry list. No JS; label naturally unsticks at room end (MDN containing-block behavior).
2. **Collapse the rail on small screens:** at narrow widths switch to a single column and render the room name as a normal in-flow heading (current pattern). Avoid a sticky side label on mobile where it would compete with the header and reduce reading width (NN/g content-to-chrome).
3. **No scrollytelling; only calm reveal-if-any.** Keep the catalogue static. If any scroll-linked emphasis is added later, gate it behind `@media (prefers-reduced-motion: no-preference)` and provide no-motion default; never tie meaning to motion (WCAG 2.3.3).

## Avoid / anti-patterns
- Scrolljacking or parallax that moves room labels/content at different speeds (vestibular trigger; WCAG 2.3.3).
- Sticky rail that consumes mobile width or overlays content with low contrast (NN/g chrome/contrast).
- JS-only "current section" label that breaks with no-JS / fails to update on keyboard/anchor jumps; if JS is used, keep the semantic heading in content (opinion).
- `overflow` on a room ancestor that accidentally traps/breaks sticky (MDN scrolling-ancestor caveat).

## Open questions
- Does a sticky room label add value given only 9 rooms and ~3 entries per room, or is the existing room heading enough?
- Can Tamil room names fit a narrow gutter without wrapping badly at desktop widths (needs layout test with real Tamil strings)?
- If a rail is used, should it also act as an in-page jump link list (overlaps note 14) or remain a passive label?
