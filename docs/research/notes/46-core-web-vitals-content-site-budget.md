# 46 Core Web Vitals and performance budgets for a static content page

## Why it matters for this site (2–3 sentences)

This is a single static `index.html` with 27 project links, bilingual text, and theme toggling — no build step, no third-party requests. Its LCP element is almost certainly the hero `<h1>` or the first large text block, so the whole page can pass Core Web Vitals with disciplined HTML/CSS/JS and no font downloads. The constraints already in `docs/research/brief.md` (system fonts, no third parties, inline SVG) align with the fastest possible baseline.

## Findings (4–7 bullets; each a concrete, sourced claim)

- Core Web Vitals "good" thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, measured at the 75th percentile of page loads across mobile and desktop. (https://web.dev/articles/vitals — fetched)
- INP replaced FID as a stable Core Web Vital on March 12, 2024; a page passes if all three metrics are "good" at the 75th percentile (or LCP+CLS only if INP data is insufficient). (https://web.dev/blog/inp-cwv-march-12 — fetched)
- PageSpeed Insights buckets: LCP good [0,2500ms], needs improvement (2500,4000], poor >4000; CLS good [0,0.1], poor >0.25; INP good [0,200ms], poor >500ms. (https://developers.google.com/speed/docs/insights/v5/about — fetched)
- System fonts remove the font download, render-blocking request, FOUT/FOIT, and font-swap CLS entirely; web.dev notes fonts are already installed so no network request is needed. (https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-system-fonts — seen-in-search)
- One measured static site replacing two web-font families with system stacks dropped font bytes from 104 KB to 0 KB, LCP p75 from 1.62 s to 1.44 s, CLS p75 from 0.05 to 0.01, FCP p75 from 1.21 s to 1.09 s. (ssg-production.com system-font guide — seen-in-search)
- A no-webfont budget example sets the homepage under 100 KB total, one shared CSS file and one JS file, no more. (dev.to mobeenahmedgondal — seen-in-search)
- LCP equals FCP in text-LCP regimes and fonts on the wire cost slightly more than their weight in hero budget (31 KB fonts → 37 KB hero-budget loss) because of extra requests. (coulterheiberger typography research — seen-in-search)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)

- https://web.dev/articles/vitals — Core Web Vitals definitions and thresholds — fetched
- https://web.dev/blog/inp-cwv-march-12 — INP replacing FID timeline — fetched
- https://developers.google.com/speed/docs/insights/v5/about — PSI quality buckets and CWV assessment rules — fetched
- https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-system-fonts — system fonts eliminate font CLS — seen-in-search
- https://ssg-production.com/performance-optimization-core-web-vitals-for-ssgs/font-loading-strategies-for-static-sites/using-system-font-stacks-to-skip-webfonts/ — measured system-font swap impact — seen-in-search
- https://dev.to/mobeenahmedgondal/no-webfonts-no-frameworks-the-performance-budget-i-keep-on-my-tool-pages-1hlp — 100 KB homepage budget example — seen-in-search
- https://github.com/imecoulter/coulterheiberger-com/blob/main/docs/research/typography-lcp-path.md — font-bytes vs hero-budget tradeoff — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)

1. Keep the hero `<h1>` as the LCP element and reserve its space (fixed min-height or aspect-ratio on its container) so Tamil's ~6-line wrap cannot push layout; never inject hero text after load.
2. Serve one inlined or single cached `style.css` with the system font stack already in use; defer the tiny theme/lang toggle script with `defer` (or inline it at end of body) so it never blocks first paint.
3. Set a hard page-weight budget: HTML+CSS+JS under ~100 KB uncompressed for the whole page, no new requests; keep the 27-entry index as plain `<a>` rows with no images/icons beyond inline SVG/CSS.

## Avoid / anti-patterns (2–4 bullets)

- Adding webfonts or `@font-face` for "brand" type — costs 30–100+ KB and measurable LCP/CLS for a personal page (opinion: system stack is sufficient here).
- Layout shift from late-injected content: rendering the Tamil strings or theme after JS loads, or images/iframes without dimensions (site has none, keep it that way).
- Render-blocking third-party scripts/styles — already prohibited by constraints; do not add analytics or icon CDNs even "just for one icon".
- Over-animating the 27 entries (hover transforms, scroll reveals) on low-end phones — risks INP and CLS; keep motion under `prefers-reduced-motion`.

## Open questions (1–3 bullets)

- Whether the hero `<h1>` or the first project row is the actual LCP element on a 3G low-end phone — needs a Lighthouse/PSI run on the deployed page (opinion: likely the h1).
- Whether inlining all CSS vs one cached external stylesheet wins on repeat visits for this single-page site — needs measurement; both are plausible.
- Actual field data: site may have no CrUX traffic, so lab (Lighthouse) numbers are the only signal (from memory — unverified).
