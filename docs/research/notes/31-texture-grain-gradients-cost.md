# 31 Texture, grain, gradients and ornament on text-led sites

## Why it matters for this site (2–3 sentences)
The page is mostly type and ruled lists (hero, 9-room index, 27 entries) with no images, so any texture becomes a dominant visual signal. Subtle CSS-only surface treatment could soften the "digital flat" feel of the parchment/green themes, but it must not erode legibility of the long index or the already-large hero, especially when Tamil copy wraps the headline to ~6 lines.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **CSS gradients are CSS-generated images, no asset request.** `repeating-linear-gradient()` (and other gradients) produce an `<image>` with no intrinsic dimensions; they repeat to cover the container and can be layered in `background-image`. This fits the "no third-party requests / no images" constraint. (Source: MDN, fetched.)
- **SVG noise as a data URI is a no-request option, but it's still an image.** An inline `url("data:image/svg+xml,...")` noise layer avoids external files, yet browsers rasterize it like any background image; cost depends on size/complexity. (Technique common practice; performance detail marked opinion/from-memory — unverified.)
- **Paint cost is the real risk, not download size.** Full-page textured/gradient backgrounds increase pixels to paint; on scroll or theme toggle they may trigger repaints of large areas. Complex multi-layer gradients are more expensive than a flat color. (Opinion based on general rendering model; no benchmark fetched — unverified.)
- **Texture competes with text for attention.** Web textures add depth/tactile feel but are "risky, as the texture will compete with the text and other design elements for attention"; for large areas, use subtle pattern/low contrast and ensure legibility. (Source: Webflow blog, fetched.)
- **Contrast is a hard requirement, not a taste choice.** WCAG SC 1.4.3 requires text/background contrast of at least 4.5:1 (3:1 for large-scale text). Failure F83 explicitly covers "background images that do not provide sufficient contrast with foreground text (or images of text)". (Source: W3C WCAG 2.1 Understanding SC 1.4.3, fetched.)
- **Rendered contrast can be lower than declared colors.** WCAG notes anti-aliasing and thin/unusual fonts can render fainter than CSS values; authors should check actual rendered foreground/background and consider exceeding the minimum when fonts are thin. This matters for the site's serif wordmark/hero over any grain. (Source: W3C WCAG 2.1 Understanding SC 1.4.3, fetched.)
- **Decorative texture must stay decorative.** WCAG excludes purely decorative text/images from contrast rules, but any meaningful text over a texture still must pass; "random words" backgrounds are decorative only if meaning doesn't change. (Source: W3C WCAG 2.1 Understanding SC 1.4.3, fetched.)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient — defines repeating-linear-gradient as a CSS-generated image, syntax/repetition/size behavior — fetched.
- https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html — SC 1.4.3 contrast thresholds (4.5:1/3:1), F83 background-image failure, anti-aliasing/thin-font caution, decorative exception — fetched.
- https://webflow.com/blog/web-textures — web-texture guidance: depth/tactile feel, but textures compete with text; keep large-area textures subtle and text legible; monitor performance for image textures — fetched.
- https://we.inc/tools/noise-texture-generator — SVG/CSS noise-grain generator; illustrates data-URI grain technique (not fetched, content not verified) — seen-in-search.
- https://web.dev/ (general rendering/performance guidance) — paint/repaint cost model for backgrounds (no specific article fetched for this claim) — from-memory — unverified.

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Add a single ultra-low-contrast paper grain on `<body>` only.** Use a tiny inline SVG data-URI or a soft `repeating-linear-gradient` at ~2–4% opacity-equivalent (via theme token) behind the parchment/green background; keep content cards/lists on flat colors so the 27-entry index stays crisp.
2. **Use gradient ornament as structure, not fill.** Replace/augment plain section rules with a 1–2px CSS gradient rule or repeating-linear stripe at room dividers (the "01 App" numerals area) to add catalogue warmth without putting texture behind body text.
3. **Gate texture behind theme + preference checks.** Define `--surface-noise: none` default; enable only in themed modes and disable under `prefers-contrast: more`, `forced-colors: active`, and optionally `prefers-reduced-data: reduce` (if supported), so readability/accessibility wins.

## Avoid / anti-patterns (2–4 bullets)
- **No full-strength photo/grain behind paragraphs.** Violates the "texture competes with text" risk and can trip WCAG 4.5:1/F83 on long Tamil/English text blocks.
- **No multi-layer animated/parallax textures.** Adds repaint/compositing cost on scroll for no content value; conflicts with reduced-motion and the static, fast nature of the page.
- **No texture that reduces the hero/index contrast in either theme.** Dark botanical green/brass and light parchment both must be re-checked after any overlay; don't "eyeball" contrast.

## Open questions (1–3 bullets)
- Does an inline SVG-noise data URI cause measurable paint slowdown on low-end mobile compared to a flat color or simple CSS gradient on this long single-page? (Needs a quick DevTools paint/profile check.)
- Can a single grain token work for both dark ("current") and light ("paper") themes, or will each need different opacity/blend to preserve 4.5:1?
- Should ornament reinforce the "catalogue/index" metaphor (ruled lines, numerals) rather than adding "organic" grain at all, given the site's typographic identity?
