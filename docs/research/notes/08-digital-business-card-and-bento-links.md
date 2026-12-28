# 08 Digital business card / card-style identity pages and bento link hubs

## Why it matters for this site
Aravinth's homepage is often opened from a shared link by people who already know him; they need a fast "who / what / how to reach" answer, not a 27-item scroll. Digital-card and bento link-hub patterns show how to make one URL act as a clear personal front door while still pointing to deeper work.

## Findings
- **A bento link page is a card grid that gives links different visual weight** so visitors can scan and pick the next action (watch/buy/book/read/contact) before clicking; it fits when priorities differ, a plain list fits when links are equal. (pawr.link guide)
- **The largest tile should map to the current primary action** (latest work, booking/contact path, or key launch); it must stay maintained when priorities change. (pawr.link guide)
- **Every tile should be a button.** A real personal bento bio worked when kept to photo + one line + a handful of tappable tiles + one path to the full site; "no decoration/vibes tiles" keeps the grid honest. (abhiigatty.com)
- **A bento bio is shallow by design.** It points; depth belongs on the main site. Good for the 2-second "between reels" moment, bad for explanation. (abhiigatty.com)
- **A digital card is the handshake, not the whole story.** Keep it short: name, role, one-line pitch, 2–3 real channels, one clear link to the full site; the card earns the click, the site convinces. (wrxstack.com)
- **Fewer channels convert better than crowded icon rows.** List only ways you genuinely want to be reached; extra options make the choice harder. A working save/contact action (vCard) is the high-value step in card contexts. (wrxstack.com)
- **Mobile collapse order is part of the design.** A bento grid fails when it becomes a "shuffled scrapbook" on small screens; first-screen hierarchy must survive reflow. (pawr.link guide; omanaa.com search snippet — not fetched)

## Sources
- https://pawr.link/guides/bento-grid-link-in-bio — defines bento link-in-bio pages; hierarchy/media/action/maintenance lens; tile recipes; mobile scan-order warning. — fetched
- https://abhiigatty.com/blog/bento-box-link-in-bio — personal "one-link problem" case; photo+one-line+few tiles; "every tile is a button"; bento as lobby, main site as depth. — fetched
- https://portfolio.wrxstack.com/blog/digital-business-card-guide — digital card as handshake; keep short (name/role/one line/2-3 channels/one link); vCard saves contact; own-domain vs app-locked. — fetched
- https://omanaa.com/blog/link-in-bio-design-conversions — "Bento grid with context" vs list; notes bento needs design skill to stay clean on mobile. — seen-in-search (fetch returned 404; not retrieved)
- https://lynkle.com/resources/designing-your-digital-business-card — design guide claiming "one phone, one email, save-to-contacts, one next step" card structure. — seen-in-search (not fetched)
- https://taap.bio/blog/link-in-bio-grid — "bento box" compartment/grid framing for link-in-bio. — seen-in-search (not fetched)

## 3 moves for this site
1. **Make the hero a handshake card.** Shrink the giant headline (especially Tamil wrap), keep name + one-line "what I build" + motto small, and surface 3 primary actions above the fold: Email, GitHub, and "See Payanam" (or chosen flagship). Matches card-short/clear-next-step.
2. **Add a featured bento row before the 27-item index.** Use 3–4 differently sized tappable tiles: Payanam (largest, F-Droid/open-source), one "now/building" or identity tile, and 1–2 representative projects; every tile links somewhere. Keeps the full catalog below as depth.
3. **Expose Connect early and tight.** Repeat a compact contact block near top (hero/nav CTA) with only checked channels (Email, GitHub, GitLab; secondary socials collapsed) so known visitors can reach Aravinth without scrolling past all rooms.

## Avoid / anti-patterns
- Decorative "vibes" tiles or big cards with no action (breaks trust/scan speed). (abhiigatty, pawr)
- Giving all 27 projects equal visual weight; bento only helps when priority is explicit. (pawr)
- Crowded channel/icon rows or contact options he won't check. (wrxstack)
- Mobile bento that reorders into a confusing scrapbook; confirm scan order at 360px. (pawr, omanaa snippet)

## Open questions
- Which 3–4 projects deserve featured tiles (Payanam is obvious; which others represent him best)?
- Should the site offer a static `.vcf` download (no third-party, fits static constraint) or is link/email enough for this audience?
- How should the featured bento degrade in Tamil (longer labels) without losing the "one screen" scan?
