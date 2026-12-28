# 23 Tamil web typography (system-font only)

## Why it matters for this site
The page auto-switches to Tamil (`lang="ta"`) and every string has a Tamil copy (brief). The Tamil hero already wraps to ~6 lines at 1280px (brief), so font stack, line-height, and sizing drive above-the-fold readability. No-web-fonts means OS-bundled Tamil faces only.

## Findings (sourced)
- **OS availability differs:** Windows ships Nirmala UI (Tamil) and optional Latha/Vijaya; macOS/iOS ship Tamil Sangam MN, Tamil MN, InaiMathi; Android (4+) commonly ships Noto Sans Tamil/Roboto (Readium CSS; MySmartCoPilot; Mugilan93; Skcript).
- **Proven system stack:** Readium (covers macOS>10.9/iOS>9/Windows>7/Android>4.4.4) recommends `"Tamil Sangam MN","Nirmala UI",Latha,Roboto,Noto,"Noto Sans Tamil",sans-serif` (`unicode-range: U+0B80-0BFF`). MDN: fallback is per-character, so a stack is required.
- **More vertical room:** pulli/vowel marks sit above/below; fixed heights clip them (Mugilan93). MySmartCoPilot measured Tamil min ~1.35 line-height (no mark collision) and recommends ~1.6–1.75 for Indic body; Neelesh Jain/Material class Tamil "medium" (~7% taller than Latin).
- **Tamil runs longer:** agglutinative suffixes/long words/fewer breaks; Kavin Arulraj estimates 20–30% more space; Crayont/Mugilan93 warn English-fit headings/buttons overflow or wrap in Tamil.
- **Mixed-script needs per-lang rules:** tag `lang` and use `:lang(ta)`/`:lang(en)` for font/line-height; a mixed English+Tamil paragraph needs the taller Indic line-height (Mugilan93; MySmartCoPilot; MDN).
- **Avoid letter-spacing:** readable unit is the syllable (multi-code-point). W3C taml-gap reports letter-spacing splits conjuncts and adds extraneous end gaps (#117/#118); MySmartCoPilot also warns against it.

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://readium.org/css/docs/CSS09-default_fonts.html — cross-platform Tamil system stack + unicode-range, OS coverage. — fetched (via search result content)
- https://mysmartcopilot.com/learn/css/indian-scripts-typography — OS font availability, per-script stacks, measured line-height/mark-collision table, syllable/letter-spacing warning. — seen-in-search (fetch returned 401; used search snippet)
- https://www.w3.org/TR/taml-gap/ — Tamil Gap Analysis: letter-spacing splits conjuncts/extraneous space (#117/#118), baselines/line-height, justification/word-stretching. — fetched
- https://mugilan93.com/designing-ui-for-tamil-text/ — Tamil UI basics (marks, long words), line-height 1.6–1.8 starting point, avoid fixed heights/ellipsis, `lang`/`:lang()` example, bilingual layout tips. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family — font-family fallback is per-character; always include generic family. — seen-in-search
- https://kavinarulraj.com/blog/tamil-english-design — Tamil runs ~20–30% longer; needs more vertical room. — seen-in-search
- https://crayont.com/journal/web-design-chennai-tamil-english-website — Tamil needs more line-height/size; same message longer; test real Tamil on phone. — seen-in-search
- https://neeleshjain.com/blog/typography-for-reading — Material language-height categories: Tamil "medium" ~7% taller than Latin. — seen-in-search
- https://consulting.skcript.com/svr/tamil-web-fonts-beginner-s-guide-to-css-font-family-declarations-in-tamil — fallback-stack rationale; iOS/Mac/Windows/Android Tamil font names. — seen-in-search
- https://www.w3.org/TR/ilreq-taml/ — Tamil layout requirements (script overview, horiz LTR, abugida). — seen-in-search
- Linux distro Tamil font coverage (e.g. Lohit/FreeSans defaults) — (from memory — unverified).

## 3 moves for this site
1. **Per-lang system stack + metrics.** Add `:lang(ta){ font-family:"Tamil Sangam MN","Nirmala UI",Latha,"Noto Sans Tamil",sans-serif; line-height:1.7; font-size:1.02em; }`; keep English metrics separate. No web fonts.
2. **Deconstrain the hero/controls for Tamil length.** Give hero `<h1>`, nav, buttons `min-height`/padding (not fixed height), `overflow-wrap:anywhere`, and a Tamil-specific smaller `clamp()`/looser line-height so the headline stops filling a viewport.
3. **Test with real Tamil at 360/768/1280.** Recheck the 27-entry index, Connect, and dialog with real Tamil strings; allow wrapping (no ellipsis on labels); keep 44px targets; no `letter-spacing` on Tamil.

## Avoid / anti-patterns
- Fixed `height` + `overflow:hidden` on text containers — clips Tamil marks (Mugilan93).
- `letter-spacing` on Tamil — splits syllables/conjuncts and adds trailing gaps (W3C taml-gap #117/#118).
- English-sized hero scale or ellipsis-truncated Tamil labels — overflow/wrap; meaning often sits at the suffix (Kavin/Crayont/Mugilan93).

## Open questions
- Which Tamil faces are actually present on the audience's Linux/older-Android devices? Linux coverage (from memory — unverified) needs sampling.
- Should Tamil body share the English serif/sans voice or use a distinct Tamil sans stack? Needs a small visual test.
- After raising line-height, does the current hero `clamp()` still wrap acceptably at 360/768/1280? Needs in-browser check.