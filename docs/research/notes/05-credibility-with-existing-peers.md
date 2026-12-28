# 05 Credibility & proof for peers who already know you

## Why it matters for this site
Visitors already know Aravinth; they need fast confirmation of what he actually builds and where to look, not persuasion. For 27 similar-looking entries, credibility comes from inspectable proof (source, release, status) and one clearly featured project, not a resume.

## Findings
- A project homepage should answer, in order: what it is (one sentence), what use looks like, how to try/install, whether it is maintained (latest version/date/changelog), where docs are, and how to get help/contribute. (dev.to, Riona He, fetched)
- Lead with a plain "what is this / why care" statement before capability lists; frame features as outcomes ("X so that Y") and show real product/code early. (josh.mn, fetched; hauntboard.com, seen-in-search)
- Strong open-source showcase case studies use a consistent structure: project name/role, context, problem, contribution, impact, and direct link (PR/issue/release/repo). (examples-of.com, fetched)
- Concrete, specific evidence beats buzzwords: use before/after or understandable impact; "reduced X to Y" is stronger than vague "improved performance." Avoid inflated claims. (examples-of.com, fetched)
- Credibility drops when demos/repos are broken or private details are exposed; label source-only work, keep READMEs/setup/licence notes clear, and never commit secrets. (epsingh.in, seen-in-search; F-Droid Repo Style Guide, seen-in-search)
- Honest proof > vanity metrics: don't invent adopters, testimonials, download/star counts, or awards; use real screenshots/code, real versions/dates, and state limits. (dev.to, Riona He, fetched; demorta.com, seen-in-search)
- For open-source demos, show what it looks like running, the real setup path, one end-to-end use case, and what it does not do; marketing polish can read as intent, not quality. (demorta.com, seen-in-search)

## Sources
- https://dev.to/riona_he_211b12cf8ae69e74/your-readme-is-doing-a-homepages-job-a-landing-page-blueprint-for-open-source-maintainers-33fp — Homepage should answer what/use/install/maintained/docs/help; don't invent metrics/logos; keep version/date honest. — fetched
- https://josh.mn/posts/landing-pages-for-open-source-maintainers/ — README as landing page: one-sentence hero, "why care" paragraph, quick code/screenshot, copyable install, honest feature framing. — fetched
- https://examples-of.com/technology-software/tech-resumes-and-portfolios/creating-a-personal-website-for-tech-careers/showcase-open-source-contributions-3-examples — Case-study structure (context/problem/contribution/impact/link); prefer specific before/after evidence over buzzwords. — fetched
- https://demorta.com/blog/how-to-demo-an-open-source-project — Open-source demos should show running state, real setup, one end-to-end case, and what it does not do; avoid marketing tone. — seen-in-search
- https://hauntboard.com/guides/landing-page-copy-for-developers — Put real product proof early; turn features into reasons; answer objections; avoid fake proof. — seen-in-search
- https://epsingh.in/blog/portfolio-website-for-developers — Select few inspectable projects; label role/status; working demo/repo links and READMEs build trust; no secrets/private data. — seen-in-search
- https://f-droid.org/en/docs/Repository_Style_Guide/ — F-Droid values clear source/licence provenance (README/LICENSE/headers) so claims are verifiable. — seen-in-search

## 3 moves for this site
1. **Make Payanam the flagship proof card.** In the hero/index top, show: "Android task/habit/journaling app, encrypted on-device" + 3 proof links/chips (F-Droid, source repo, privacy/no-account). No download counts unless verified.
2. **Add inspectable provenance to entries.** For each project (or featured few), show small honest metadata: type (App/Web/Tool), source/demo link, and a real status signal ("on F-Droid", "web", "experiment") instead of ratings/stars.
3. **Give known peers a 10-second summary.** Replace/trim About philosophy with a compact "What I build / Featured now / Find me" block linking to Payanam, GitHub/GitLab, and Connect; keep claims limited to brief facts.

## Avoid / anti-patterns
- No fake social proof: testimonials, "used by" logos, star/download/user counts, or "award-winning" claims you can't verify.
- No resume timeline or inflated role language; peers need current, inspectable work, not career packaging.
- No dead/demo-less claims: don't feature a project without a working link or clear source/status label.
- No vague metrics ("fast", "secure", "popular") without a concrete fact (e.g., "encrypted on device", "on F-Droid").

## Open questions
- Which 3–5 projects (besides Payanam) does Aravinth most want peers to notice?
- Are there verifiable, non-sensitive facts we can show for Payanam (F-Droid link, license, latest release date) without adding third-party requests?
- Should "featured" be static (manual pick) or simply the first room/plate, given no-build constraints?
