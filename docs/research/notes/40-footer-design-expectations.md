# 40 Footer design expectations

## Why it matters for this site (2–3 sentences)
The page is long (27 projects in 9 rooms) and visitors who already know Aravinth still must scroll past all of them to reach Connect. A well-built footer is the predictable "last resort" and "second chance" spot for contact, privacy, and navigation back up — without duplicating the whole page.

## Findings (4–7 bullets; each a concrete, sourced claim)
- NN/g: users scan the footer when they didn't find what they want, or intentionally scroll to it for contact, company details, and social links; the footer should be consistent, predictable, easily discoverable. (https://www.nngroup.com/articles/footers/)
- NN/g: utility links (contact, privacy, terms) belong in every footer; even if they exist at the top, repeat them at the bottom. (https://www.nngroup.com/articles/footers/)
- NN/g: doormat navigation (repeating global nav in footer) helps on long pages, especially mobile, so users don't scroll back up. (https://www.nngroup.com/articles/footers/)
- NN/g: a site-map footer should expose first/second-level categories only; ~25 pages or fewer before it becomes unwieldy. (https://www.nngroup.com/articles/footers/)
- NN/g: back-to-top buttons belong on pages longer than 4 screens; place one sticky button lower-right, labelled "Back to Top", small but tappable, appearing only after scroll. (https://www.nngroup.com/articles/back-to-top/)
- web.dev: touch targets should be at least 48×48 px (≈9 mm) with ~8 px spacing, so footer links stay tappable on mobile. (https://web.dev/articles/accessible-tap-targets)
- NN/g: footers must not be hidden/collapsed, must use legible type and decent contrast; "if everything is important, nothing is important." (https://www.nngroup.com/articles/footers/)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.nngroup.com/articles/footers/ — Footer patterns, utility links, doormat nav, pitfalls — fetched
- https://www.nngroup.com/articles/back-to-top/ — 9 guidelines for Back to Top buttons — fetched
- https://web.dev/articles/accessible-tap-targets — 48px touch targets, 8px spacing — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. Rebuild footer as a compact utility block: brand + tagline, the 5 Connect links (GitHub, GitLab, LinkedIn, X, Email), Privacy/About dialog trigger, and a single "Back to Top" button lower-right (labelled, appears after scroll).
2. Add doormat navigation in the footer mirroring top nav (About, Index, Connect) so mobile readers don't scroll back up; keep project rooms out of the footer (they're the page body).
3. Add a small "last updated" line and copyright in muted type; ensure all footer links are ≥44px targets with focus rings, no collapsed/hidden footer.

## Avoid / anti-patterns (2–4 bullets)
- Don't dump all 27 projects or 9 rooms into the footer (unwieldy; >25 links). (from NN/g site-map guidance)
- Don't hide/collapse the footer or use tiny illegible type. (from NN/g)
- Don't repeat multiple back-to-top links per section; one sticky button only. (from NN/g)
- Don't put an icon-only back-to-top button without a "Back to Top" text label. (from NN/g)

## Open questions (1–3 bullets)
- Should "last updated" show a human date or git commit date? (opinion)
- Is the privacy dialog link enough, or should a one-line privacy note stay in the footer too? (opinion)