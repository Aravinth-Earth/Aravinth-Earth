# 44 Delight and personality without clutter

## Why it matters for this site (2–3 sentences)
People who know Aravinth visit for a quick read: who he is, what he builds, how to reach him. Small personality can humanize this static page, but constraints (no third-party assets/build, bilingual EN/TA, light/dark, reduced-motion support, 27 similar entries) mean delight must be lightweight and never block Connect or key projects.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Usability before delight:** NN/g's model puts pleasure atop functionality, reliability, usability. "Surface delight" (animation, microcopy, sound) is local and gimmicky when basics fail; "deep delight" comes from flow/needs met. (NN/g, Fessenden 2017, fetched)
- **Bad UX cancels polish:** Forced delight risks trust/ROI; negativity bias makes users remember bad over good. (NN/g 2017, fetched)
- **Motion must earn attention:** Motion grabs peripheral vision; keep it subtle, brief, feedback-only. Repeats become roadblocks. (NN/g 2014–2020, seen-in-search)
- **Honor reduced motion:** Gate non-essential motion on `prefers-reduced-motion` (`reduce`/`no-preference`) in CSS/JS; conditionally load animation CSS. (web.dev 2019, fetched)
- **Provide an off-ramp:** WCAG 2.3.3 (AAA) requires interaction-triggered motion be disableable unless essential; auto-starting motion >5s implicates WCAG 2.2.2. (W3C WAI 2.3.3, fetched)
- **Motion has cost:** A case study measured 13 animated blurred blobs raising idle GPU work 17→79 ms/s; reduced-motion froze a spinning globe to a still frame. (Abhiram Shaji 2026, seen-in-search)
- **Text carries personality:** Small surprises work only when usable, contextual, infrequent, non-disruptive. (ZURB 2015, seen-in-search; opinion)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.nngroup.com/articles/theory-user-delight/ — Surface vs deep delight; delight requires functional/reliable/usable base. — fetched
- https://web.dev/articles/prefers-reduced-motion — `prefers-reduced-motion` values and CSS/JS/picture patterns for minimizing motion. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html — WCAG 2.3.3: interaction-triggered motion disableable unless essential. — fetched
- https://www.nngroup.com/articles/microinteractions/ — Microinteractions as trigger-feedback pairs for feedback/status/brand. — seen-in-search
- https://www.nngroup.com/articles/animation-purpose-ux/ — Use subtle motion for feedback, not entertainment. — seen-in-search
- https://www.nngroup.com/articles/animation-usability/ — Repeated animations become annoying/slow tasks. — seen-in-search
- https://worksofabhiram.live/projector-animation-engine-case-study — Measured GPU/main-thread cost of decorative animation; reduced-motion still frame. — seen-in-search
- https://zurb.com/blog/mesmerize-users-with-something-unexpected — Surprise/delight must be usable, contextual, not disruptive. — seen-in-search
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html — Auto-moving content >5s needs pause/stop/hide. — from-memory (unverified)

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Quiet hover/focus signature:** Add a CSS-only underline/number nudge on project and Connect links using `transform`/`opacity` only inside `@media (prefers-reduced-motion: no-preference)`; static focus stays default.
2. **Personality in copy, not motion:** Add one small bilingual human note (footer/privacy-dialog aside or motto microcopy) that reads once, costs no runtime, and hides nothing.
3. **Feature by craft:** Give Payanam a restrained inline-SVG/typographic "On F-Droid" badge (EN/TA) and stronger static spacing/contrast so emphasis comes from hierarchy, not animation.

## Avoid / anti-patterns (2–4 bullets)
- Looping/parallax/scroll-jacking, cursor trails, auto-motion; distracting and conflicts with WCAG 2.3.3/2.2.2 expectations.
- Cute interactions that hide info (hidden menus, slow reveals) or repeat until annoying.
- Sound or JS-heavy Easter eggs; clashes with no-third-party/no-dependency and adds a11y/perf risk.

## Open questions (1–3 bullets)
- Which single spot should carry personality (motto, project hover, footer, 404) without competing with Connect?
- Is an explicit "Reduce effects" toggle needed beyond OS `prefers-reduced-motion`?
- Should any Easter egg be keyboard/screen-reader discoverable (text) or skipped for parity?