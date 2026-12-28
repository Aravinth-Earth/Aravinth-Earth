# 10 Freshness and "what's new" signals on personal sites

## Why it matters for this site
The brief notes no "now"/recent activity and a long static index (27 projects), so visitors who know Aravinth can't tell what's current or actively maintained. Small, honest recency signals can surface what matters now (e.g. Payanam) without turning the page into a feed, but any date/timeline must be maintainable in a no-build, manual static file.

## Findings
- A "now page" is a personal-site pattern for "what this person is focused on at this point in their life," framed as what you'd tell a friend you hadn't seen in a year; it signals priorities, not a social-media stream. (Sivers / nownownow)
- Derek Sivers' original /now rationale: a public declaration of priorities that also acts as a personal reminder and makes it easier to decline requests that don't fit. (sive.rs/nowff)
- The IndieWeb community treats `/now` as a common slash page; examples range from manually updated to automatically updated, showing the pattern works at different maintenance levels. (IndieWeb now; slashpages.net)
- IndieWeb criticism of now pages: they require extra upkeep ("additional work," not DRY) and many are "set up but never update"; the wiki even separates "out of date examples." This is direct evidence that stale recency signals are a real failure mode. (IndieWeb now)
- Changelogs/release notes are a parallel freshness pattern: a dated summary of changes/updates (IndieWeb "release notes"; `/changelog` listed on slashpages). Personal-site examples include manual logs and commit-based logs. (IndieWeb release_notes; slashpages.net)
- Implication (opinion, grounded in the above): a visible date builds trust only when it reflects real change; a stale "Last updated" or abandoned "Now" section backfires by advertising neglect. The lower-maintenance the signal, the safer it is for a static site. (opinion)

## Sources
- https://nownownow.com/about — defines /now page, purpose ("tell a friend you hadn't seen in a year"), not marketing; why useful. — fetched
- https://sive.rs/nowff — origin of /now movement; public priorities reminder; helps say no. — fetched
- https://indieweb.org/now — now-page definition/examples; criticism: "additional work" and "Never updated"; out-of-date examples. — fetched
- https://indieweb.org/release_notes — defines release notes/changelog; personal-site changelog examples; notes bad vague update examples. — fetched
- https://slashpages.net — lists /now and /changelog as common slash pages with short definitions. — fetched
- Web search (query: personal site changelog/now freshness) — HTTP 403 failure; not used. — failed

## 3 moves for this site
1. **Add a small "Now" block (EN/TA) near About** with 2–3 current focus items (e.g. "Maintaining Payanam on F-Droid") and a manual "Updated: YYYY-MM" line. Render the date only when the content is changed in the same edit; no auto-claims. Meets the "what I'm working on" gap with Sivers-style priority framing.
2. **Add a "Recently shipped / highlighted" strip above the 27-project index** picking 3 entries (lead with Payanam) with a one-word status like "Live" or "New" (bilingual). This gives a recency cue without per-project timestamps that would rot across 27 items.
3. **Add a tiny footer "Site updated: YYYY-MM" (manual) or no date at all** — decide one rule: if Aravinth won't touch it every few months, omit the date and use the Now block's explicit date instead. Avoids the stale-datestamp trust failure seen in out-of-date now pages.

## Avoid / anti-patterns
- A "Last updated" or /now date that goes stale (IndieWeb documents many never-updated now pages) — signals abandonment more loudly than no date.
- A feed-like "recently" stream that requires frequent edits; this repo is static/manual and will drift.
- Vague changelog entries ("bug fixes and improvements") — if a log is added, name the actual change (per release-notes good-practice spirit).
- Fake activity/metrics or invented "latest" claims for projects that haven't changed.

## Open questions
- Which 2–3 projects/activities is Aravinth actually focused on now, and is he willing to update a "Now" line every few months?
- Should "recent" mean recently shipped, recently updated, or currently being worked on? (Different signals; affects copy.)
- For bilingual parity, who owns the Tamil "Now" copy on each update so it doesn't lag behind English?
