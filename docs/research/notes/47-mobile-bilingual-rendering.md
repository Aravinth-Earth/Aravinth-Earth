# 47 Mobile rendering of bilingual English + Tamil text

## Why it matters for this site
The homepage toggles EN/தமிழ் at runtime (auto-selects `ta`) and must stay readable at 360px with system fonts only. Tamil marks and long words can clip or overflow in tight hero/UI components, hurting readability.

## Findings
- **Tamil needs more vertical room than Latin.** r12a shows Tamil uses the alphabetic baseline but extenders (vowel signs/pulli) reach slightly beyond Latin ascenders/descenders, so line-height needs to be larger than Latin-tuned values. (r12a)
- **Above-base marks can clip.** `U+0BCD` pulli renders above; i/ī/u/ū signs often ligate; pre-base/circumgraph signs exist. Tight `line-height`, fixed heights, or `overflow:hidden` can clip consonant+`ி` or consonant+pulli. (r12a)
- **Rare conjuncts must stay intact.** Modern Tamil mostly uses pulli-separated clusters, but `க்ஷ` and `ஶ்ரீ/ஸ்ரீ` form conjuncts; don't split by manual character handling. (r12a)
- **Long Tamil words stress 360px.** Tamil is space-delimited but agglutinative/long; W3C i18n notes words are normal break units while within-word hyphenation is complex. `word-break: normal` is safest; `break-all` breaks anywhere (bad readability); `overflow-wrap:anywhere/break-word` is only for emergency long tokens/URLs. (W3C i18n, MDN word-break)
- **No letter-spacing on Tamil/mixed labels.** MDN: spacing adds inter-character gaps; scripts needing connected/shaped rendering shouldn't be spaced (Arabic example; same risk for Tamil). Non-zero spacing also disables optional ligatures (`liga`/`clig`). Applies to "EN / தமிழ்" toggles/nav labels. (MDN letter-spacing)
- **System-font metrics vary.** With no external fonts, Android/iOS/desktop resolve different Tamil fonts/metrics, shifting wrap points and mark clearance. (opinion; follows constraint)
- **Testing tip (no external fonts):** on real Android/iOS at 360px, test long Tamil strings, language toggle, and text-size zoom; check clipped pulli/i-marks and horizontal scroll. DevTools misses font-metric bugs. (opinion)

## Sources
- https://r12a.github.io/scripts/taml/ta.html — Tamil orthography: pulli/vowel-sign placement, circumgraphs, conjuncts, baseline/extenders need slightly larger line-heights. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing — spacing behavior; warns against spacing scripts that need connection; non-zero can disable optional ligatures. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/word-break — `normal`/`break-all`/`keep-all`/`break-word` semantics; `break-all` splits anywhere. — fetched
- https://www.w3.org/International/articles/typography/linebreak — line-breaking strategies; Tamil space-separated words; language-specific break rules. — fetched

## 3 moves for this site
1. **Tamil-safe metrics:** use `line-height:1.6-1.8` for Tamil/body, no fixed-height controls, `overflow:visible` on text; give `:lang(ta)` hero a smaller clamp/max-width to avoid the ~6-line wrap.
2. **Isolate language styling:** `:lang(ta){letter-spacing:normal; text-transform:none}`; keep EN/தமிழ் toggle as separate `lang`-labeled controls with 44px targets.
3. **Defensive wrapping:** keep `word-break:normal`; use `overflow-wrap:break-word/anywhere` only for long URLs/tokens and `min-width:0` in flex/grid to prevent 360px overflow.

## Avoid / anti-patterns
- Global letter-spacing/uppercase/condensed tracking on Tamil. (MDN letter-spacing)
- `line-height < 1.4`, fixed-height pills, `overflow:hidden` around labels (clips pulli/vowels). (r12a)
- `word-break: break-all` for Tamil copy. (MDN word-break)
- Assuming one platform's font metrics. (opinion)

## Open questions
- Which Tamil system fonts resolve on target Android/iOS devices, and do they clip at chosen line-heights?
- Does current hero copy still wrap ~6 lines in Tamil at 360/1280px; does `:lang(ta)` need a separate scale?
- Any long unbreakable project names/URLs overflowing at 360px? (needs audit)
