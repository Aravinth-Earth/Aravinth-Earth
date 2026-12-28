# 09 Developer portfolio conventions vs. a personal page for friends

*Note: `websearch` returned HTTP 403 in this session; findings use pages fetched directly via `webfetch` (IndieWeb, Josh Comeau, slashpages, NN/g).*

## Why it matters for this site (2–3 sentences)
Aravinth's brief says visitors are friends, classmates, colleagues, and family who already know him — not recruiters. The current page reads partly like a project catalogue and partly like a motto; it needs the quick "who/what/how to reach" clarity of a personal homepage without the persuasion machinery of a hiring portfolio.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Recruiting portfolios optimize for hiring gatekeepers.** Josh Comeau frames a dev portfolio as a "secret weapon" to "stand out" among "dozens or even hundreds of applications" and "get scheduled for an interview," aimed at "prospective employers." (Josh Comeau, fetched)
- **Portfolio craft is persuasion packaging.** The same guide advises curating projects, being a "tour guide" through "deep under-the-hood" project exploration, writing "compelling, personal, memorable copy," and polishing design — high-effort case studies for strangers evaluating hireability. (Josh Comeau, fetched)
- **Personal homepages center identity and contact, not a pitch.** IndieWeb's homepage convention puts name, icon/photo, tagline/bio, links to other profiles (`rel-me`), and contact links (marked up as `h-card`) at the core; the stated motive is "making your homepage more useful" so you "feel more motivated to share your URL" as your identity on the web. (IndieWeb, fetched)
- **Peer-oriented personal sites surface "what I'm like/doing now."** Slash pages (`/now`, `/about`, `/interests`, `/ideas`, `/uses`) "describe the individual behind the site" (IndieWeb-distinguishing traits). IndieWeb also lists "projects you are working on," "upcoming events," "recent photos," and a "stream" of recent posts as homepage modules — texture for people who know you. (slashpages.net, fetched; IndieWeb, fetched)
- **Known visitors need fast, authentic orientation.** NN/g's *About Us* research (70+ users, 100 sites tested/reviewed) found users want clear, authentic, transparent answers about what an organization does and are skeptical of jargon/stock imagery; they value a plain summary and easy-to-find contact. Mapped to a personal page: lead with a human summary, not philosophy walls. (NN/g, fetched)
- **Portfolios hide the person behind work; friend pages shouldn't.** Comeau's template is project/case-study-first for strangers; IndieWeb's template is person-first (name, icon, bio, contact, then content). For a friends-and-peers audience, the person is the context the visitor already has — the site should confirm it quickly. (opinion, synthesized from the two sources above)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://indieweb.org/homepage — personal homepage conventions: identity (name/icon/bio/h-card), contact/rel-me, optional stream/projects/now-style modules; "share your URL" as identity. — fetched
- https://www.joshwcomeau.com/effective-portfolio/ — recruiting-focused dev portfolio guide: target prospective employers, stand out among many applicants, curate projects, tour-guide case studies, compelling copy. — fetched
- https://slashpages.net/ — catalog of slash pages (`/now`, `/about`, `/uses`, etc.) that "describe the individual behind the site," an IndieWeb trait. — fetched
- https://www.nngroup.com/articles/about-us-information-on-websites/ — research (70+ users, 100 sites): users want clear/authentic/transparent "what you do" + contact; skeptical of jargon/stock; value plain summaries. — fetched

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Add a person-first "at a glance" block near the top (hero or just below).** One short line: "Aravinth — builds small, privacy-first tools in Tamil Nadu" (confirm fact with owner) + 3 quick facts (building now / cares about / based-in-or-context) + a visible "Email / GitHub" row. Serves friends who need contact in 5 seconds; keep it bilingual.
2. **Split "featured" from the full index.** Promote 2–3 projects Aravinth most wants known (e.g., Payanam on F-Droid, one web tool) as small cards with a sentence of human context ("why I built it"), then keep the 27-item room index collapsed/secondary for the curious. Avoids portfolio-style case studies while still highlighting.
3. **Add a lightweight "Now / Recent" note (static, hand-edited).** A dated 2–3 line block ("Working on…" / "Latest: …") above or near Connect. Gives returning friends/peers freshness without a feed, tracking, or build step; fits the no-third-party/no-JS-dependency constraint.

## Avoid / anti-patterns (2–4 bullets)
- **Don't turn it into a recruiter portfolio:** no "hire me" hero, no metrics-stuffed case studies, no testimonial carousel, no skill bars. Wrong audience and reads inauthentic. (contrast: Josh Comeau)
- **Don't hide contact behind 27 projects.** Friends/known peers often want the link or email fast; burying Connect at page bottom repeats the observed pain point.
- **Don't replace the person with philosophy-only copy.** Motto/manifesto is fine as flavor, but without a plain "who/what/where" summary it forces known visitors to infer basics. (NN/g clarity/authenticity principle)
- **Don't fake recency/activity.** A "Now" block that's stale is worse than none; only add it if it will be updated.

## Open questions (1–3 bullets)
- Which 2–3 projects does Aravinth most want friends/peers to notice (Payanam is the obvious one; what are the others)?
- Is there a real-world location/context or a "what I'm doing now" line Aravinth is comfortable publishing (brief allows no invented bio facts)?
- Would he want a small self-hosted/inline avatar or mark, or keep the page text-only (constraint: no third-party images)?  
