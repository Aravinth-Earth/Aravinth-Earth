# 27 — Restrained colour systems: one accent, contrast discipline

## Why it matters for this site (2–3 sentences)
The site runs two themes — dark botanical green/brass and light parchment — and both lean on a single warm brass accent over a muted field. That is exactly the palette shape where secondary/muted text and brass-on-green combinations quietly fail WCAG 2.2 thresholds, so accent discipline and verified contrast are load-bearing, not cosmetic. WCAG is a floor, not a target; the site's philosophy ("small, private, calm") argues for even more restraint than AA minimums.

## Findings (4–7 bullets; each a concrete, sourced claim)
- WCAG 2.2 SC 1.4.3 (Level AA) requires ≥4.5:1 for normal text and ≥3:1 for large text (≥18px / ≥14px bold); these are thresholds, not rounded targets (4.499:1 fails). Source: W3C Understanding SC 1.4.3.
- The 4.5:1 ratio compensates for contrast sensitivity loss equivalent to ~20/40 vision (typical ~age 80); 7:1 (AAA) compensates for ~20/80. Source: W3C Understanding SC 1.4.3.
- WCAG 1.4.11 (Level AA) sets ≥3:1 for non-text UI components and graphics (icons, focus rings, borders) against adjacent colours. (from memory — unverified)
- Non-text contrast is where single-accent palettes most often slip: brass focus rings on parchment, green dividers on dark green. Source: W3C Understanding SC 1.4.11 (from memory — unverified).
- Muted secondary text ("gray-500 on white") is the most common WCAG failure on the web; design systems that ship a "muted" token usually fail AA unless the token is checked. Source: web.dev "Color and contrast accessibility".
- Restrained palettes read as more premium/trustworthy than multi-accent ones; accent should be reserved for primary actions and one emphasis per view. (opinion)
- APCA is a newer, context-dependent contrast model (font weight/size aware) not yet required by WCAG; useful as a secondary check for thin serif headlines. Source: web.dev "Color and contrast accessibility".

## Sources
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html — SC 1.4.3 ratios, large-text definition, rationale — fetched
- https://web.dev/articles/color-and-contrast-accessibility — 4.5:1 minimum, APCA, color-not-alone — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html — 1.4.11 3:1 for UI — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Publish a token table in the CSS: `--text`, `--text-muted`, `--accent`, `--accent-on-bg` for both themes, each with a measured ratio; make `--text-muted` pass 4.5:1 (raise lightness on dark theme, darken on parchment) instead of "looks soft".
2. Restrict brass to one role per view: primary CTA + the active nav item + the current room numeral; everything else uses text colour. Remove brass from body links and card borders.
3. Add a `scripts/check-contrast.js` (or extend existing checks) that parses the CSS custom properties and asserts 4.5:1 / 3:1, so a palette tweak can't ship a regression. (opinion on tooling)

## Avoid / anti-patterns (2–4 bullets)
- Brass text on dark green body copy (almost always <4.5:1); use brass only at ≥24px or on a lighter chip.
- "Muted" grey that passes at 16px but fails at 12px caption size — check at the smallest size actually used.
- Relying on brass-vs-green alone to signal state; pair with weight/underline/icon.
- Decorative low-contrast watermark numerals that are actually readable text (screen readers + squint test).

## Open questions (1–3 bullets)
- Whether the room numerals are text or decoration (affects 1.4.11 vs 1.4.3).
- Whether to adopt APCA as a secondary gate for the serif headline at display sizes.
- Whether Tamil glyphs need a higher effective threshold (from memory — unverified; no source retrieved).