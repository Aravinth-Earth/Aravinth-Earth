# 24 Bilingual site language toggle UX

## Why it matters for this site (2–3 sentences)

The site is bilingual English+Tamil with runtime switching and auto-detects Tamil from `navigator.language`; the observed pain is Tamil wrapping the hero to ~6 lines and pushing content down. A language switcher on a two-language site is the escape hatch, so its placement, labels, persistence and SEO handling decide whether a visitor who lands in the wrong language can recover. This note focuses on what is actionable for a single static `index.html` with no build step.

## Findings (4–7 bullets; each a concrete, sourced claim)

- Label each language in its own endonym (English, தமிழ்), not in the current UI language, so a visitor who cannot read the page can still find their language (designify.design blog; diazluna.ai; W3C qa-navigation-select; NN/g). Flags stand for countries, not languages, so text labels are preferred.
- For two languages, place the toggle in the top corner of the header, above site navigation (USWDS two-languages pattern), repeated in the footer (langrelay.com), so it is findable from every page even on a long scroll.
- Do not force a language by IP or browser settings; suggest and let the visitor decide (diazluna.ai; vincentschmalbach.com). Googlebot crawls from the US without `Accept-Language`, so auto-redirect can hide a language from search (Google Search Central).
- Google prefers separate URLs per language over one URL that swaps content by cookie/browser settings; runtime-only switching risks Google not crawling all variations (Google Search Central; dropto.run).
- Use `hreflang` with self-reference and return links on every version, plus `x-default`; missing self-reference is a common error (~8.9% of sites) (Google Search Central; lighthouse; alnitak.app; bugviso.com 39.9% error rate).
- Keep the switcher as plain `<a href>` links, not JS-only, so it works without JavaScript and search engines can follow it (vincentschmalbach.com; langrelay.com; generaltranslation.com).
- Persist the choice in `localStorage`/cookie (NN/g tip 6), but keep it easy to change; do not treat persistence as a redirect.

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)

- https://designsystem.digital.gov/patterns/select-a-language/two-languages — USWDS two-language toggle placement — seen-in-search
- https://www.nngroup.com/articles/language-switching-ecommerce — NN/g top corners, endonyms, persistence — seen-in-search
- https://diazluna.ai/en/blog/language-switch-ux — endonyms, no auto-redirect, persistence — seen-in-search
- https://www.w3.org/International/questions/qa-navigation-select — endonyms, top placement, globe icon — seen-in-search
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites — no auto-redirect; Googlebot no Accept-Language — seen-in-search
- https://developers.google.com/search/docs/specialty/international/localized-versions — hreflang self-reference and return links — seen-in-search
- https://dropto.run/blog/multilingual-static-site — separate URLs per language; root chooser vs redirect — seen-in-search
- https://www.vincentschmalbach.com/how-to-handle-language-selection-without-forcing-search-crawlers-elsewhere — plain links; suggest not redirect — seen-in-search
- https://alnitak.app/blogs/hreflang-bilingual-websites — hreflang rules and common mistakes — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)

1. Keep the header toggle in the top-right as plain `<a>`/button with endonyms "English · தமிழ்", marking the current language bold and not linking it to itself; add the same pair in the footer.
2. Replace auto-switch-on-load with a one-time suggestion banner ("This page is also available in தமிழ்") plus a persisted preference in `localStorage`; never redirect, so Googlebot and shared links stay stable.
3. If/when moving to per-language URLs, use `/en/` and `/ta/` with matching `<html lang>`, reciprocal `hreflang` (incl. self + `x-default`), and keep the toggle linking to the twin page; otherwise keep runtime switching but accept weaker SEO.

## Avoid / anti-patterns (2–4 bullets)

- Auto-redirecting by `navigator.language` or IP, which can trap visitors and hide a language from Googlebot.
- Flags as language indicators; labels only in the current UI language (e.g. "Tamil" on an English page).
- JS-only switchers with no crawlable `<a href>`; hreflang sets missing self-reference or return links.
- Layout shift from Tamil's longer strings: size the hero so Tamil does not push content (opinion, tied to observed baseline pain).

## Open questions (1–3 bullets)

- Whether to keep single-URL runtime switching (current) or adopt `/en/` `/ta/` paths given the no-build constraint (opinion; needs a decision).
- Whether a Tamil-locale `lang="ta"` on the single page is sufficient for screen readers while content swaps at runtime (from-memory — unverified).
