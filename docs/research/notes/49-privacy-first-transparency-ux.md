# 49 Privacy-first transparency UX

## Why it matters for this site
This site promises "no accounts, no tracking, no lock-in" and has a privacy dialog (brief §7), but trust depends on visitors verifying that claim in seconds. A plain, specific disclosure fits the static, no-third-party, bilingual constraints.

## Findings
- **Plain language + summary first.** NN/g tests found policy pages fail when vague/legalistic, missing high-level summaries, and hiding specifics users seek (what collected, why, who gets it, storage). Recommend plain summaries, concrete examples, and links where expected (footer). (NN/g, 2020)
- **Transparency must be accessible.** W3C Privacy Principles: give privacy-relevant practices in easily accessible plain language (and machine-readable where useful); recognition mechanisms should be visible/distinguishable. (W3C §2.11)
- **Fixed "nutrition label" scans fast.** A standardized summary table helps people understand/compare data practices quickly versus long prose. (Kelley et al., SOUPS 2009, via Privacy Patterns)
- **Layer and chunk.** ICO advises short sentences, everyday words, chunked headings, transparency about unexpected/significant uses, and consistent easy access. (ICO)
- **Claims/controls must match reality.** NY AG warns privacy statements and controls must be truthful, not misleading; avoid language/UI implying choice or consent when tracking happens anyway; avoid confusing/de-emphasized controls. (NY AG, 2024)
- **"No tracking" needs verifiable scope.** Avoid broad absolutes; prefer specific, testable statements (what stored, where, retention, third parties, what leaves device). (Pomelo checklist, 2026; opinion: strong fit here)

## 3 moves for this site
1. **Make the dialog a 10-second "privacy facts" panel.** Lead with a fixed table: Stored locally (theme/language keys) · Leaves device (nothing) · Third-party requests (none) · Cookies/analytics (none) · Retention (until browser storage cleared). Switch with EN/TA.
2. **Add a visible footer summary line.** Near "About & Privacy": "No cookies, no tracking, no third-party requests. Theme/language saved only on this device." Link opens dialog; wording must match actual behavior.
3. **Offer verification, not consent theater.** No cookie banner (nothing to consent to). Add a small "How to check" note: DevTools Network/storage shows no external requests and only local theme/lang keys. (Opinion: builds credibility.)

## Avoid / anti-patterns
- Vague reassurance ("we value your privacy") without specifics (NN/g).
- Cookie/consent banners or dark-pattern toggles implying optional tracking when none exists (NY AG).
- Overbroad claims ("no personal data ever") instead of exact scope (Pomelo).
- Buried, long, unstructured disclosure, especially on mobile (NN/g, ICO).

## Open questions
- Does the site store anything besides theme/language? Audit localStorage/sessionStorage keys to keep the label exact.
- Should "privacy facts" also appear as a no-JS/static anchor for dialog-failure cases?
- Worth a tiny machine-readable statement (inline JSON/meta) without adding dependencies? (W3C; low priority)

## Sources
- https://www.nngroup.com/articles/privacy-policies-terms-use-pages/ — NN/g research on policy-page usability failures and fixes (plain summaries, navigation, placement). — fetched
- https://www.w3.org/TR/privacy-principles/ — W3C principles on plain-language/machine-readable transparency and visible recognition. — fetched
- https://ag.ny.gov/resources/organizations/business-guidance/website-privacy-controls — NY AG guide: privacy claims/controls must be accurate, not misleading; avoid dark-pattern UI. — fetched
- https://privacypatterns.org/patterns/Privacy-Labels — Privacy nutrition-label pattern (Kelley et al. 2009) for standardized, scannable data-practice summaries. — seen-in-search
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/how-should-we-draft-our-privacy-information/ — ICO guidance on layered, plain-language, transparent privacy information. — seen-in-search
- https://www.pomeloanalytics.com/en/blog/analytics-consent-no-banner-checklist — Checklist warning against overclaiming ("no personal data"); prefer precise, verifiable wording. — seen-in-search