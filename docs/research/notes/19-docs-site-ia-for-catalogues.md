# 19 Documentation-site IA for a personal project catalogue

## Why it matters for this site (2–3 sentences)
The homepage is a 27-item linear catalogue; known visitors must scroll far to find a project or Connect. Docs IA offers fast-wayfinding patterns, but this page is static, bilingual, and no-JS/no-third-party—not a multi-page docs product.

## Findings (4–7 bullets; each a concrete, sourced claim)
- Diátaxis organizes docs by four user needs (tutorial/learning, how-to/goal, reference/information, explanation/understanding) and says architecture should follow user need, not producer structure. (https://diataxis.fr/, fetched)
- Diátaxis's compass places content by intent ("directs action/describes what is; skill development/application"), reducing mixed-mode confusion. (https://diataxis.fr/, fetched)
- GOV.UK: group content by topic/task; use document collections only when there is "a genuine user need to view that set of content in one place," not to guide a task. (https://www.gov.uk/guidance/content-design/organising-and-grouping-content-on-gov-uk, fetched)
- GOV.UK mainstream browse uses 2-level topics; subtopics may be alphabetical or arranged under headings (task/topic-led ordering). (same GOV.UK page, fetched)
- Stripe docs leads with task/use-case entry points ("Accept payments online," "Integration quickstarts") before "Browse by product," giving a "find your task" path ahead of the full catalogue. (https://stripe.com/docs, fetched)
- Stripe's Markdoc post describes docs "designed to feel like an application rather than a traditional user manual," using personalization and interactive blocks; this relies on runtime behavior. (https://stripe.com/blog/markdoc, fetched)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://diataxis.fr/ — four doc types by user need; compass/map for IA. — fetched
- https://www.gov.uk/guidance/content-design/organising-and-grouping-content-on-gov-uk — grouping rules (topics/collections/browse/step-by-step); when not to use collections. — fetched
- https://stripe.com/docs — task/use-case entry points before product catalogue. — fetched
- https://stripe.com/blog/markdoc — Stripe "docs as application"; interactive/customized content. — fetched
- https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/What_we_write — MDN content categories; limited IA detail. — fetched (limited relevance)
- Web search (3 Diátaxis/GOV.UK/Stripe IA queries) — HTTP 403; no search citations used. — lookup failed

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Add a static "Start here" strip above the index** (EN/தமிழ் anchor cards): "Install Payanam (F-Droid)", "Use a browser tool", "Play a game", "Contact Aravinth". Task-first; no JS.
2. **Make catalogue scannable by intent**: keep 9 rooms but add a "Jump to room" anchor row and feature 2–3 priority projects (Payanam + 1–2 chosen by Aravinth) as larger plates; keep rest as full index.
3. **Standardize entries as reference rows** (name, one-line purpose, external arrow) with room one-liners as only group description; avoid mini case studies (GOV.UK "genuine viewing need").

## Avoid / anti-patterns (2–4 bullets)
- **Docs chrome on one page**: persistent sidebar/version/multi-level nav adds complexity and hurts mobile/bilingual flow. (opinion)
- **Runtime app-doc behavior**: personalization/interactive filters need JS and conflict with static/no-third-party constraints. (from Stripe post vs brief)
- **Equal-weight 27-item dump**: no task entry forces linear scan; collections must serve a real viewing need (GOV.UK).
- **Mixed modes**: keep who/what/contact separate from project reference (Diátaxis separation).

## Open questions (1–3 bullets)
- Which 2–3 projects should be featured besides Payanam? (unspecified)
- Should "Jump to" follow rooms or visitor tasks ("protect privacy", "plan work")?
- Is a manually maintained "Now/recent" line worth staleness risk?
