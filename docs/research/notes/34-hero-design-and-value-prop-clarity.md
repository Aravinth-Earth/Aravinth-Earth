# 34 Hero design and value-prop clarity

## Why it matters for this site
The hero currently dominates nearly a full screen and the Tamil headline wraps to ~6 lines at 1280px (brief), pushing identity, work, and links down. For a personal homepage visited by people who already know Aravinth, the first screen must quickly answer who he is, what he builds, and where to go next (projects/contact) without burying Connect behind 27 entries.

## Findings
- **Above-the-fold is a gatekeeper.** NN/g says users spend most viewing time at the top and scroll further only if above-the-fold content earns interest; place the most critical content high and avoid "false floors" that look like the page ends. (NN/g, fetched)
- **State who/what plainly.** NN/g advises a clear tagline/value proposition that explains what the person/org does in plain, scannable language; avoid generic welcomes and jargon. Logos/names should be prominent, but meaning matters more than decoration. (NN/g, fetched)
- **Five-second/first-glance clarity is about the main message.** AAJ summarizes Gronier (2016, 146 participants, weather homepage): 97.1% identified the main purpose after 5 seconds, but only 2.9% identified a secondary purpose; the test checks the hero's main message, not whole-page comprehension. (AAJ, fetched; Gronier study cited by AAJ)
- **A practical hero test:** show the first screen for 5 seconds and ask strangers to answer what it is, who it is for, and what to do next/why; fix misses in that order. Useful as a clarity check, not a conversion verdict. (AAJ, fetched)
- **One primary decision beats clutter.** Jackai (synthesizing Lindgaard 2006 ~50ms appeal judgment; NN/g 2018 ~57% viewing time above fold) recommends five hero elements: audience/who, what changes, one proof line, one primary CTA, one real visual; keep one primary action. (Jackai, fetched; secondary citations)
- **Personal-site tradeoff evidence:** Longform replaced a photo-hero personal homepage with intro + latest-post list after finding the hero hid crawlable/recency content and added an extra click/weight for returning readers; notes engineer/writer personal sites often lead with content. Case study, not a controlled study. (Longform, fetched)
- **Locale length is a layout constraint (opinion, from brief).** Tamil's longer wrapping means fixed giant type/height harms clarity; heroes must tolerate longest-locale strings without pushing primary actions below fold.

## Sources
- https://www.nngroup.com/articles/homepage-design-principles/ — NN/g homepage principles: clear value prop, above-fold priority, simple/scannable content, avoid false floors. (fetched)
- https://aajconsult.com/blog/homepage-five-second-test — 5-second test method/limits; cites Gronier 2016 (97.1% main purpose vs 2.9% secondary) and Nielsen attention model. (fetched)
- https://joshuajackai.com/hero-section-design/ — B2B hero rules: 50ms first impression, 57% above-fold attention, 5 elements, one primary CTA. (fetched; cites Lindgaard/Fogg/NN/g)
- https://longform.group/blog/scrapping-the-hero-homepage/ — personal-site case: hero hurt crawlability/returning-reader path; content-first homepage worked better for that author. (fetched)
- https://doi.org/10.1080/01449290500330448 — Lindgaard et al. 2006, 50ms visual appeal judgments (seen cited by Jackai/others; not fetched directly). (seen-in-search/cited-secondary)

## 3 moves for this site
1. **Make the first screen answer 3 questions:** "Aravinth builds privacy-first apps/tools/games" (what), "for people who want no accounts/tracking" (who/why), and two visible actions: `See projects` and `Contact` (or Email). Keep the motto, but below the value line so it doesn't compete.
2. **Use a locale-resilient hero layout:** cap headline to ~2-3 lines per language with fluid type (`clamp()`), generous line-height, and no fixed hero height; test EN/TA at 360/768/1280 so CTA + first project/category cue remain above fold in Tamil.
3. **Add a "quick paths" strip in hero:** 3 small links/chips to Payanam (featured), the full Index, and Connect. This serves known visitors and highlights the one project he most wants seen without forcing a 27-item scroll.

## Avoid / anti-patterns
- Giant display headline that becomes a Tamil wall of text and pushes all actions below fold.
- Vague/philosophical-only hero copy with no concrete "what I build / where to go" signal.
- Multiple equal-weight CTAs or decorative-only visuals that consume first-screen attention (no images allowed anyway).
- Hiding key navigation (Connect/Index) behind scroll when returning acquaintances are a primary audience.

## Open questions
- Which single action is primary for known visitors: view Payanam/F-Droid, browse Index, or contact?
- Should the hero include a small "Now / latest" line (text-only) to signal recency, or would that add maintenance friction?
- What Tamil headline length feels natural to Aravinth while staying <=3 lines on mobile?