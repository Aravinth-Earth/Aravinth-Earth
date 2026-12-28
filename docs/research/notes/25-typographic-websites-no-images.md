# 25 Typographic, image-free personal sites

## Why it matters for this site (2–3 sentences)
Aravinth's site already fits a type-led identity: strong name/motto, numbered rooms, and a no-third-party-assets constraint. Typography can make "no photo" deliberate while fixing the oversized hero (worse in Tamil), weak emphasis among 27 projects, and buried Connect.

## Findings (4–7 bullets; each a concrete, sourced claim)
- Text-only portfolios can carry identity with type, spacing, and surface contrast alone; Bpowell uses two surfaces (white/near-black), oversized left-aligned names, tiny wide-tracked labels, and no images/icons (color inversion creates rhythm). (design.fish Bpowell)
- Monochrome systems stay expressive via a few moves—size, tracking, weight, label treatment—not imagery; jun.works uses pure black/white, a display sans plus system serif, and pill labels with no images. (design.fish jun.works)
- One-size, image-free pages feel personal when copy is specific/first-person; Paco uses spacing/underlines and same-size serif-italic emphasis, but warns low contrast, small labels, and dependence on strong copy/reputation. (AI Native Operators/Paco)
- Type-first redesigns benefit from explicit constraints: few font sizes, standardized scales/spacing, reduced palette, and functionality/accessibility as design. (V.H. Belvadi)
- CSS-only ornaments need no images/fonts: a real `<hr>` can use `::before` `content: attr(data-glyph)` with a background "punch-through" for rule+glyph+rule, keeping the semantic separator. (Codefronts)
- Ornament risks: pseudo-element background must match page background (use theme custom property), some Unicode glyphs miss on fonts, and decorative generated content needs accessibility care (empty alt/fallback; not meaning-bearing). (Codefronts; CSSPortal)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://design.fish/design-md/bpowell-co — Text-only portfolio: two surfaces, oversized type, wide-tracked labels, no imagery. — fetched
- https://design.fish/design-md/jun-works — Monochrome type-led portfolio: black/white, display+system serif, no imagery. — seen-in-search
- https://ainativeoperators.ai/design-hub/paco — One-size type-only personal page; spacing/italic emphasis; low-contrast/copy-dependence warning. — seen-in-search
- https://vhbelvadi.com/redesign-2025 — Restraint rules: few sizes, standardized scales, simple palette, accessibility/functionality. — fetched
- https://codefronts.com/snippets/css-dividers/pure-css-ornamental-divider-with-pseudo-elements/ — Pure-CSS semantic `<hr>` ornaments via `attr(data-glyph)` and punched-through background. — fetched
- https://www.cssportal.com/blog/how-to-use-unicode-characters-in-css/ — Unicode in CSS `content`, decorative separators, and generated-content accessibility. — seen-in-search
- https://www.ctrl.blog/entry/hr-asterism/ — `<hr>` styled as asterism for semantic section breaks. — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Compact typographic hero:** shrink `<h1>` with `clamp()` (Tamil-safe), keep name + 1–2 line lede/motto, and place a direct Connect link above the fold.
2. **Type hierarchy in the index:** keep all 27 entries but feature 3–5 (Payanam lead) with larger plate treatment; use wide-tracked room labels/numerals and hairline rules/whitespace instead of cards/images.
3. **CSS-only identity marks:** add a text monogram ("AE"/Tamil mark) styled with border/radius, and semantic `<hr>` breaks using a safe glyph (`*`/`·`/`§`) colored by theme variables; decorative only, `prefers-reduced-motion` respected.

## Avoid / anti-patterns (2–4 bullets)
- Low-contrast grey, tiny labels, or ultra-light giant type — harms readability, especially Tamil/small screens. (Paco)
- Meaning-bearing or rare Unicode glyphs; missing-font tofu/noisy screen readers. Keep plain-text fallbacks. (Codefronts/CSSPortal)
- Sterile anonymity: no photo is fine, but keep motto, first-person voice, and concrete project facts.

## Open questions (1–3 bullets)
- Which 3–5 projects (besides Payanam) should be featured for known visitors?
- Should the monogram be Latin "AE"/"A", a Tamil letter, or a neutral mark that works in both language modes?
- Can rooms collapse on mobile (native toggle) while keeping all 27 entries visible on desktop?
