# 03 Personal site as a hub and how to reach the person

## Why it matters for this site
The site already has a Connect section, but visitors who know Aravinth still scroll past 27 entries to reach it; the hub question is how to make contact fast, spam-safe, and usable on static GitHub Pages. For a person-to-person site, "find me" is the main conversion.

## Findings
- A `mailto:` link fails on devices with no mail app and exposes the address to scrapers; a short form works on every device and keeps the address private, while still showing a plain email in the footer for people who prefer it. (formpit.com)
- Static hosts like GitHub Pages cannot receive form posts; point the form at a form backend (Formspree/Web3Forms) or use a `mailto:` fallback. (isaiasmartinezz/personal-website README)
- Showing the address as readable text plus a `mailto:` link is the baseline; obfuscating via JS reassembly (reversed/stored in data attributes) stops simple regex scrapers but not headless browsers; contact-form-only is the strongest protection. (mailhider README; openreplay.com; mailboxtemp.com)
- CSS tricks (reversed text, ::after) harm usability and accessibility; avoid them. (openreplay.com)
- A contact modal offering copy-email / open mail app / DM channel reduces friction vs a default mailto. (perttu.dev)
- For in-person sharing, a QR code pointing at the page is more flexible than a vCard-in-code (editable later, holds more), while a vCard QR works offline and saves direct to contacts. (liite.co; getsharesquare.com)
- Pre-populating a mailto subject line lowers the barrier for people who freeze on blank subject fields. (mnml.page)

## Sources
- https://formpit.com/blog/portfolio-contact-form — mailto vs form trade-offs — fetched
- https://github.com/isaiasmartinezz/personal-website — static-host form backend guidance — fetched (seen in search)
- https://github.com/isopach/mailhider — reversed-data-attr obfuscation, threat model — fetched
- https://blog.openreplay.com/email-obfuscation-techniques — JS obfuscation vs CSS tricks — fetched
- https://perttu.dev/articles/replacing-mailto-links-with-contact-modal — copy/open/DM modal — fetched
- https://mnml.page/blog/portfolio-contact-page — pre-populated subject, button copy — fetched
- https://liite.co/blog/share-your-contact-with-a-qr-code — vCard vs page QR — fetched
- https://getsharesquare.com/guides/qr-code-business-card — vCard vs link QR comparison — fetched
- https://mailboxtemp.com/blog/how-to-publish-a-contact-email-without-getting-scraped — form-first advice — fetched

## 3 moves for this site
1. Move Connect above the index (or add a compact "reach me" strip in the hero) so no scroll past 27 entries is needed; keep the five links (GitHub, GitLab, LinkedIn, X, Email).
2. Replace the bare Email link with a "Email me" button that copies the address to clipboard with feedback, plus a fallback `mailto:` link with a pre-populated subject; obfuscate the address via a tiny JS reassembly (no third-party) or hide it behind the copy button.
3. Add a small QR code (inline SVG or generated at build-less runtime) in Connect linking to the page URL, labelled "Scan to save this page", for in-person sharing.

## Avoid / anti-patterns
- Do not rely on `mailto:` alone as the only contact route.
- Do not use CSS-reversed text or image-of-address (accessibility harm; not copyable).
- Do not embed third-party form backends that add requests; if a backend is used it must be the visitor's choice, and a mailto fallback must remain.
- Do not print a vCard-in-code QR if details may change; prefer a page-pointing QR for an editable site.

## Open questions
- Does Aravinth want a contact form at all, given "no third-party requests" and no backend? (opinion — needs his call)
- Is an email address he is willing to publish even available, or should contact be GitHub/X only? (unknown)