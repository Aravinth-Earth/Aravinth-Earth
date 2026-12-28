# 50 Social preview and sharing to a known circle

## Why it matters for this site (2–3 sentences)
Aravinth’s homepage will mostly travel as a pasted link in WhatsApp/Telegram/iMessage/X group chats among people who already know him, or as a QR shown in person. A clear preview card and a low-friction share action make that first tap feel intentional, while broken/missing metadata makes the link look anonymous or untrustworthy.

## Findings (4–7 bullets; each a concrete, sourced claim)
- WhatsApp reads `og:title`, `og:description`, `og:url`, and `og:image` from the page `<head>`; the head with these tags must appear within the first 300KB of HTML, `og:image` must be an absolute URL under 600KB, >=300px wide, and with width/height ratio <=4:1. (Meta WhatsApp Link Previews docs, fetched)
- WhatsApp shows `og:title` as bold primary text (max ~2 lines) and `og:description` as smaller secondary text (1–2 lines; ~80 chars suffices); it crawls via HTTP GET and may fall back to a small/no preview if requirements are missed. (Meta WhatsApp Link Previews docs, fetched)
- Apple Messages rich previews use link metadata (including `og:image`/`og:title`/`og:site_name` per the TN3156 page snippet) and apply resource guidelines: icons square >=108px, images >=900px wide (images <150px wide may be ignored/shown as icon), main resource <=1MB, total linked resources (icons/images/video) <=10MB. (Apple TN3156, seen in search result snippet; direct fetch returned empty content on 2026-12-28 — treat details as search-seen)
- X (Twitter) needs `twitter:card` (e.g., `summary_large_image`) in addition to OG tags; common documented guidance is ~1200x628/2:1 image, min 300x157, up to 5MB. Telegram has no official published ordinary-link-preview size spec; 1200x630 (1.91:1) is a practical cross-platform default. (HeyMeta cheat sheet / NewLaunch / Cloudspress summaries, seen in search results; platform-primary docs for X/Telegram not directly fetched)
- The Web Share API (`navigator.share()`) works only in secure contexts, requires transient user activation (e.g., button click) and `web-share` permission policy; it accepts `title`/`text`/`url`/`files` and rejects with `AbortError` on user cancel or `NotAllowedError`/other errors when unsupported/blocked. (MDN `Navigator.share()`, fetched)
- MDN recommends feature-detecting and using `navigator.canShare()` before sharing (especially files) and handling unsupported cases gracefully; a common static-site pattern is native share when available, else copy the URL to clipboard/manual copy. (MDN `Navigator.share()` + Web Share API, fetched; web.dev Web Share article seen in search)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews — WhatsApp OG tags, image/size/ratio/head-size limits, crawler behavior. — fetched
- https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share — `navigator.share()` syntax, secure-context/transient-activation/permission requirements, errors, examples. — fetched
- https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages — Apple Messages rich preview resource guidelines (900px image, 108px icon, 1MB/10MB limits). — seen-in-search (fetch returned empty content)
- https://www.heymeta.com/link-preview-cheat-sheet — Cross-platform preview/card size summary (X/WhatsApp/others). — seen-in-search
- https://newlaunch.app/blog/og-image-size — Aggregated platform OG image size table citing primary docs. — seen-in-search
- https://www.cloudspress.com/telegram-link-preview-image-size-recommended-dimensions-and-tips — Notes Telegram has no official published ordinary-preview spec; recommends 1200x630. — seen-in-search
- https://web.dev/articles/web-share — Web Share capabilities/limitations and progressive enhancement pattern. — seen-in-search

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Add a static social-preview package in `<head>`:** set `og:title` ("Aravinth Earth — privacy-first apps, tools & games"), `og:description` (~80 chars, bilingual-neutral English), `og:url` canonical, `og:image` (absolute URL), plus `twitter:card=summary_large_image` and matching Twitter tags. Keep head small (<300KB).
2. **Ship a self-hosted 1200x630 preview image (PNG/SVG-exported PNG, <600KB) with no external assets:** use system-font-rendered name + one-line lede + small mark on the dark botanical/brass palette; keep key text centered/safe for crops. Store in repo so GitHub Pages serves it same-origin.
3. **Add a "Share this page" control near Connect/footer:** on click, use `navigator.share({title, text, url})` with `try/catch` (ignore `AbortError`); if unsupported, fall back to copy-link with visible "Link copied" feedback. Optionally add a small inline-SVG QR code (generated offline, embedded in HTML) in the Connect/About dialog for in-person sharing.

## Avoid / anti-patterns (2–4 bullets)
- Don’t rely on a third-party QR/image/share service; it breaks the “no third-party requests” constraint and leaks visitor context.
- Don’t put critical identity text only inside the preview image; many chats crop/truncate, and WhatsApp/iMessage limits mean small text can be lost. Keep `og:title`/`og:description` meaningful on their own.
- Don’t hide share behind auto-prompts or non-user-gesture code; `navigator.share()` requires transient activation and will fail. (MDN)
- Don’t make the preview image heavy (>600KB) or miss absolute HTTPS URLs; WhatsApp may drop to a tiny/no preview. (Meta)

## Open questions (1–3 bullets)
- Which single image should represent the whole person/site (wordmark card vs. avatar) given the no-photo constraint and bilingual audience?
- Should the share copy prefer English, Tamil, or be language-aware based on the current `data-lang` toggle at click time?
- Can a QR code be included as a tiny static inline SVG without bloating the HTML too much, or should it live only in the About/Privacy dialog?
