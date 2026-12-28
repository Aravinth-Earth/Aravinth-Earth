# Synthesis — 50 research notes → what to change on the homepage

Author: orchestrator (DeepSeek V4.1 Flash, highest available effort). Input: 50 free-worker
research notes in `docs/research/notes/` (50 notes, ~32k words, 307 distinct URLs: 210
source lines marked `fetched`, 188 `seen-in-search`, 39 `from memory — unverified`).
Spot-checks of the load-bearing sources were re-fetched by the orchestrator: NN/g
*Scrolling and Attention* (57% of viewing time above the fold, 74% in the first two
screenfuls), NN/g *How Long Do Users Stay on Web Pages* (leave in 10–20 s unless the value
prop lands), W3C WCAG 2.2 SC 2.5.8 (24×24 CSS px minimum target). All three match the notes.

## Verdict

The site does not need a new concept. It needs the existing "atlas catalogue" to stop
pretending a first-time browser is its reader. A person who already knows Aravinth arrives
with one question — *what is he doing now, and how do I reach him?* — and the current page
makes them scroll past a ~full-screen headline (6 lines in Tamil) and 27 look-alike entries
to answer it. The redesign job is **re-ordering and emphasis**, not more decoration:
a compact first screen that answers who / what / how-to-reach, one visible piece of proof
(Payanam on F-Droid), the index kept as a scannable list, and contact repeated in nav,
hero and footer.

## The 10 decisions (evidence → decision)

| # | Evidence (from the notes) | Decision |
|---|---|---|
| 1 | 57% of viewing time is above the fold, 74% in first two screenfuls (NN/g 2018, verified); 10–20 s to earn attention (NN/g 2011, verified); IndieWeb homepage convention = name, mark, tagline, role, contact, profile links (notes 01, 06, 09) | **The first screen is a compact identity block**: name, one-line what he builds, one-line who it's for, visible contact actions (Email, GitHub) and a link to the featured work. Hero headline ≤ 2–3 lines EN, ≤ 4 lines TA. |
| 2 | Motto/philosophy first hides the practical signal; plain language beats abstraction; casual first person wins, humour near trust claims backfires (notes 04, 48, 09) | Keep "I'm Aravinth. I build what I need, then open-source it." as the headline; **demote the motto** to a small quote lower down; About becomes 3 concrete lines/paragraphs (what I make, what's new, how to reach me) with the 27 projects as proof, not adjectives. |
| 3 | Cards are less scannable than lists for homogeneous text items with no imagery; 27 text-only entries have no media to justify cards (NN/g, notes 11, 20, 35) | **Keep the index as a grouped vertical list** (rooms retained) — do not convert all 27 entries to cards or bento tiles. |
| 4 | Uniform weight hides priority; the first/last items are remembered; emphasis only works if one thing stands out (notes 11, 16, 30) | **Make Payanam a single, clearly featured plate** ("Android app, encrypted on the phone, on F-Droid") and keep the other 26 as quiet, consistent rows. No badge on every row. |
| 5 | 9 rooms × ~3 entries fragments scanning; overlapping labels (Work/Everyday/Developer, Privacy/Security) cost interpretation; a flat list loses meaning (notes 11, 18, 19) | **Keep the 9 rooms in the prototypes** (content stays comparable, no owner card-sort yet) but add a** "Jump to a room" overview** (numeral · name · count · anchor) above the rooms, and recommend a later 15-person card sort to merge into 4–5 buckets: Apps, Tools, Games, Everyday. |
| 6 | Long page, contact buried below 27 rows; sticky headers must stay small; skip links + `scroll-padding`; skip a scroll-progress bar (notes 03, 14, 38) | **Connect is reachable from every scroll position**: nav link, hero action, footer. Keep the header sticky (compact ≤ ~56px), add `scroll-padding-top`, add one "On this page" anchor row (About · Index · Connect) near the top. No scroll-spy side rail, no progress bar. |
| 7 | Serif display + sans body is a valid editorial pairing on system stacks; giant headlines break in Tamil (20–30% longer, taller marks); letter-spacing splits Tamil conjuncts; line-height ≥1.6 for Tamil (notes 21–26, 47) | Type roles stay: **serif display (Iowan → Palatino → Georgia) + system sans body/labels**. Hero uses `clamp()` with rem+vw (max ≤ 2.5× min), `text-wrap: balance`, `:lang(ta)` gets its own stack, line-height ~1.65 and no letter-spacing. Body measure ≤ 66ch. |
| 8 | WCAG 2.2: 4.5:1 text, 3:1 non-text/focus, 24×24 px minimum targets (44 recommended), focus not obscured, reduced motion (notes 27, 32, 45, 28) | Tokens must **pass 4.5:1 for muted text in both themes** (current `--muted` at 0.72 alpha is the risk), brass restricted to actions/active only, 44px targets for nav/rows/toggles, dual-colour `:focus-visible` ring, skip link, reduced-motion honoured. |
| 9 | Text-heavy pages read better light; `prefers-color-scheme` should be honoured; no force-dark (NN/g 2020, notes 28, 43) | **Theme follows the OS**, light ("paper") is the fallback when unset; choice persists in `localStorage` (`site-theme`), pre-paint inline script, no FOUC. Dark botanical stays available and identical in structure. |
| 10 | "Now" pages answer exactly the friend-you-haven't-seen-in-a-year question, but stale dates backfire (notes 02, 10); no fake recency; privacy claims must match reality (notes 49) | Add a small **"Now" strip — clearly labelled draft** in prototypes (real copy needs Aravinth's input: what he's building/learning now + date). Keep the concrete privacy line and dialog (stored keys named, no third-party claims verifiable). |

## Conflicts between notes, and how I resolved them

| Tension | Notes | Resolution |
|---|---|---|
| 9 rooms vs 3–5 buckets | 11 keeps rooms; 18 says merge | Keep rooms now + add jump overview; propose a card sort before merging. (Changing taxonomy invents a product decision.) |
| Filter chips vs plain list | 12 suggests optional room toggles; 11 says no filters for 27 items | No filter/search in prototypes. Jump links only. |
| Bento for everything vs list | 20/08 like a featured bento; 35 says lists beat cards | Bento only as **one direction** (Direction 4) and only for ~5 featured tiles, never the 27-row index. |
| Auto-switch to Tamil vs "don't force language" | 24 says don't auto-redirect; current page auto-picks Tamil from `navigator.language` | Keep the soft initial pick (no redirect) + persistent endonym toggle; do not move to `/en` `/ta` in this pass. |
| Dark-first brand vs light-for-reading | 28 says default light; brand is dark botanical | Follow OS; light when no preference. Dark stays one tap away. |
| Scroll-reveal polish vs calm/perf | 42/44 describe reveal patterns; 38/42 warn about LCP/INP/reduced-motion | No scroll reveals anywhere. Only 150–200ms hover/focus feedback. |

## Five directions (built as self-contained prototypes in `docs/variants/`)

| # | Name | Thesis | Type | Colour | Density | Structure | Tone | Motion | Best for | Risk |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Front Door** | A 10-second answer card: who, what, reach me, then the index | System sans + small serif wordmark | Warm paper / deep green + brass (current palette, tuned) | Airy hero, compact list | Header → two-column identity card → Now strip → Payanam plate → room-jump + compact index → Connect | Friendly, plain | Hover underline + arrow nudge only | The brief as stated — "people who know me" | Could feel like a link-in-bio page if the index is under-weighted |
| 2 | **The Index** | The catalogue as a well-set book; the index is the star | Old-style serif display + serif body, sans labels | Parchment + ink + brass; dark botanical | Dense, editorial, 7/5 grid, sticky room rail on desktop | Masthead → editorial hero (headline + about/facts) → sticky-rail rooms → colophon | Literary, calm | Static, underline hover | Readers who came to browse the 27 works | Closest to current; contact still needs a deliberate hero action |
| 3 | **Workbench** | A working directory for someone who ships tools | UI monospace + system sans | Cool light grey + ink + green signal; dark slate | Very dense, compact rows, 4px radii | Top bar → README hero → Payanam "selected" → dense room/table index → key-value Connect | Matter-of-fact, technical | Instant hover highlight | Developer/QA peers | Coldest; must keep a human sentence in the hero |
| 4 | **Signal** | Contemporary bento board that leads with the work | Bold system sans, big numerals | Ink + off-white + tangerine accent | Medium, tiles (only 5), then compact list | Minimal header → bento hero (intro tile, Payanam tile, Connect tile, 27/9 stat, Now) → compact grouped index → footer | Confident, current | 180ms tile lift (reduced-motion off) | A shareable, screenshot-worthy front page | Trend-dependent; cards need DOM order = visual order |
| 5 | **Letter** | A note from a friend; one quiet column | Serif everywhere, sans only for meta | Warm oat/paper + deep teal; dark warm charcoal | Low, single 60ch column | Tiny top line → personal letter (headline, lede, about) → "Write back" line → plain grouped index → colophon | Warm, unhurried | None | Family/friends, the "known circle" at its warmest | Long scroll; must keep "reach me" within the first screen |

## Invariants every variant must hold

- Same content (all 27 projects, 9 rooms + summaries, About, 3 facts, Now-draft, Payanam
  feature with F-Droid link, 5 Connect links, footer, privacy dialog) from
  `docs/variants/content.json`.
- Working EN/தமிழ் toggle (all strings swap; Tamil line-height/stack rules applied;
  no letter-spacing on Tamil) and light/dark toggle (follows `prefers-color-scheme` first,
  persists in `localStorage`, no flash).
- Self-contained single HTML: no external requests, no fonts, no images, no frameworks.
- Accessibility: skip link, one `<h1>`, no heading skips, landmarks, focus-visible ring,
  44px targets in nav/rows/toggles, `prefers-reduced-motion`, `<dialog>` privacy panel.
- Mobile 360 / tablet 768 / desktop 1280 — no horizontal scroll at 360 in EN or TA;
  Connect reachable from the first screen.

## What NOT to do (evidence-backed anti-patterns)

- No 27-card wall, no equal-weight bento of every project, no filter/facet/search bar.
- No giant full-viewport hero headline (especially not one that wraps to 6 lines in Tamil).
- No scroll-jacking, parallax, scroll progress bar, scroll-reveal on the hero, cursor
  gimmicks, auto-playing motion.
- No webfonts, icon fonts, third-party scripts/analytics/QR services, or external images.
- No invented bio facts, stats, social proof, "now" content or dates; no fake featured
  rationales — the feature choice is Payanam because the brief and README name it.
- No third-person press-release voice; no "hire me" resume framing.
- No "7±2" roster cuts cited as a rule; don't redesign the room taxonomy without a card sort.

## Needs Aravinth's input before any production change

1. Which 2–3 projects should be featured besides Payanam (prototypes feature Payanam only).
2. Real "Now" content and how often he'll update it (prototypes use clearly labelled draft copy).
3. Whether a simple inline-SVG monogram/avatar is wanted (prototypes use a typographic mark only).
4. Room taxonomy: run a small card sort before merging 9 rooms into 4–5.
5. Tamil wording for the handful of new labels (Start here, On F-Droid, Featured, Now) —
   marked as draft in `content.json`.
