# 01 Personal homepage for people who already know you

## Why it matters for this site
This site is mainly for friends/peers/colleagues who already know Aravinth and want a fast answer to "who is he now, what is he building, and how do I reach him?" The current page front-loads a giant motto and a long 27-item index, so known visitors must scroll past personality and catalog before reaching practical signals.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **First-impression window is short.** NN/g's analysis of 2B+ dwell times found users often leave in 10–20 seconds; pages that survive ~30 seconds may hold attention minutes, so the value proposition must be clear within ~10 seconds. (NN/g, "How Long Do Users Stay on Web Pages")
- **Top-of-page content gets disproportionate attention.** A 2018 NN/g eyetracking study (57,453 fixations) found 57% of viewing time above the fold and 74% in the first two screenfuls; attention dropped sharply below. NN/g recommends placing key business/user goals and major CTAs above the fold. (NN/g, "Scrolling and Attention")
- **A personal homepage should answer identity/contact basics immediately.** IndieWeb's homepage convention lists: name, icon/profile photo, tagline/bio, role (brief summary of what you do), contact links, and links to other profiles (rel-me). The homepage is the URL you share, so it should be useful. (IndieWeb, "homepage")
- **"Now" context serves people who already know you.** A now page shares "what you'd tell a friend you hadn't seen in a year" — current focus/priorities, not a feed or bio. This complements "about" and helps returning acquaintances orient quickly. (nownownow.com, "What is a now page?")
- **Homepages can mix stable identity with a small stream/selection.** IndieWeb examples show homepages combining about/contact info with streams of recent posts or selected highlights, plus archive/project discovery; the pattern is flexible but identity comes first. (IndieWeb, "homepage")
- **Long pages need clear signifiers, but don't rely on scrolling.** NN/g notes users scroll more than in the past but still rarely go far; false floors hurt discovery, so cut-off cues matter while priority content stays high. (NN/g, "Scrolling and Attention")

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://indieweb.org/homepage — IndieWeb convention: homepage should show name/icon/bio/role/contact/profile links; may include stream/projects; make it useful to share. — fetched
- https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ — NN/g summary of Liu et al. dwell-time research: most leave in 10–20s; clear value prop needed in ~10s; 30s is a retention threshold. — fetched
- https://www.nngroup.com/articles/scrolling-and-attention/ — NN/g eyetracking (2018): 57% viewing time above fold, 74% in first two screenfuls; keep key goals/CTAs high; avoid false floors. — fetched
- https://nownownow.com/about — Defines /now page as current focus ("what you'd tell a friend you hadn't seen in a year"); complements about/contact. — fetched
- https://www.nngroup.com/articles/above-the-fold/ — Attempted fetch for above-the-fold guidance; returned 404 at this URL. — fetched (failed 404)
- https://www.nngroup.com/articles/top-10-guidelines-for-homepage-usability/ — Attempted fetch for homepage usability guidelines; returned 404 at this URL. — fetched (failed 404)

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Make the first screen answer "who/what/how" in 10 seconds.** Shrink the hero to one compact line (name + role + "builds privacy-first tools") and place Contact links + 1-line "what I'm working on now" above the fold; move the long motto below or into About.
2. **Add a "Now / Featured" block before the full 27-project index.** Show 3–5 highlighted items (lead with Payanam/F-Droid) and a short "Now" line (current focus) so known visitors get the signal without scanning 9 rooms.
3. **Turn About into a quick-scan identity card.** Replace philosophy-first paragraphs with a tight bio (role, values in one line), a small personal mark/avatar (inline SVG/CSS, no external asset), and the 5 contact/profile links repeated near top for fast reachability.

## Avoid / anti-patterns (2–4 bullets)
- **Hero-as-poster only.** A full-screen motto with no immediate role/contact/now context forces known visitors to scroll for basic info (conflicts with 10s value-prop and above-fold attention evidence).
- **Undifferentiated mega-index.** Listing 27 equal-weight entries hides what matters most; without featured picks, the catalog becomes the navigation burden.
- **Vague "about" copy.** Philosophy without concrete "what I do now / where to find me" leaves returning acquaintances without the update they came for.

## Open questions (1–3 bullets)
- Which 3–5 projects does Aravinth most want known visitors to see first (besides Payanam)?
- Is there a real "now" update (current project/job/location focus) he is comfortable publishing in both EN/TA?
- Would he accept a simple self-made mark/avatar (inline SVG/monogram) given the no-external-assets constraint?