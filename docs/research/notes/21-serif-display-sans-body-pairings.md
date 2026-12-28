# 21 — Serif display + sans body pairings on system font stacks

## Why it matters for this site
The site is constrained to system fonts only (no third-party requests), bilingual EN/Tamil, and light/dark themes, so the serif/sans pairing has to come from OS-installed faces. The hero already uses one giant serif `<h1>`; the question is whether that reads as editorial or dated, and how to keep hierarchy across 27 index entries without web fonts.

## Findings
- System serif stacks converge on `ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, ... serif` (modernfontstacks.com, tidewave.net, css.dev); Georgia is the universal desktop fallback and was designed for screens (fontatlas.net).
- A sans body stack is `system-ui, -apple-system, "Segoe UI Variable Text", "Segoe UI", Roboto, ... sans-serif` (ssg-production.com); pairing a serif display with a neutral sans body is the classic editorial model (fontalternatives.com, fluxes.com).
- Roles should be fixed: serif for headlines/large numerals/short quotes, sans for body/nav/buttons/labels/captions, with serif roughly 28px+ and sans 12–24px (steo.io).
- Decorative/display faces belong only in headers/illustrations; using a serif for body plus decorative headers is the least scannable combination (nngroup.com).
- Old Style (Iowan/Palatino) has low contrast and rounded serifs; Didone/Antique stacks read as display-only and date faster if overused (modernfontstacks.com).
- System stacks trade personality for zero FOUT/CLS and instant first paint; splitting by role keeps brand in headings while body stays native (ssg-production.com, tidewave.net).

## Sources
- https://modernfontstacks.com/?stack=old-style — system Old Style serif stack and weights — fetched
- https://tidewave.net/blog/building-a-reliable-system-font-stack — serif/sans stacks and fallbacks — fetched
- https://fontatlas.net/blog/system-font-stacks.html — Georgia designed for screens; hybrid pattern — fetched
- https://ssg-production.com/.../using-system-font-stacks-to-skip-webfonts — system stacks + role split — fetched
- https://www.nngroup.com/articles/pairing-typefaces — roles for display vs body — fetched
- https://steo.io/journal/pairing-a-display-serif-with-a-geometric-sans — sizes/roles table — seen-in-search
- https://fontalternatives.com/blog/font-pairings-editorial-magazine-design — editorial serif+sans model — seen-in-search

## 3 moves for this site
1. Set hero `<h1>` to an Old Style system serif stack (Iowan → Palatino → Georgia) at a restrained size, and body/UI to the system-ui sans stack, so the serif reads editorial not loud.
2. Keep Tamil body text on the sans stack (system-ui covers Tamil glyphs via platform fallback) and avoid serif for Tamil paragraphs to prevent wrapping/legibility issues.
3. Reserve serif for hero + section titles only; use sans for index entry names, numerals, and Connect links to keep scanning fast.

## Avoid / anti-patterns
- Serif body copy with decorative serif headers (least scannable) (nngroup.com).
- Applying serif to all headings/index rows, which flattens hierarchy.
- Relying on Didone/Antique display stacks for anything but large headlines.
- Inventing a "brand" face via web fonts (violates no-third-party constraint).

## Open questions
- Does Iowan Old Style render acceptably for the Tamil script, or does it fall back to a different face mid-string? (needs device testing)
- Should section numerals stay sans or move to serif for editorial flavour? (opinion)
- Is the current hero size the dated part, or the face itself? (opinion)