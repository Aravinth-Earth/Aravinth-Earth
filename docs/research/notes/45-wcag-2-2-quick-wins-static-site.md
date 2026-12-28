# 45 WCAG 2.2 quick wins for a static personal site

## Why it matters for this site (2–3 sentences)
332321.xyz is a single static, bilingual (EN/TA), light/dark page with 27 project links, a language toggle, theme toggle, and a dialog. Its existing constraints already name skip link, focus-visible, 44px targets, reduced motion, landmarks/headings, and labelled controls (`docs/research/brief.md`), so WCAG 2.2 work is mostly regression-proofing: keep new layout/sticky UI from breaking focus visibility, keep tap targets generous on dense index rows, and preserve parity when Tamil copy expands.

## Findings (4–7 bullets; each a concrete, sourced claim)
- **Bypass/structure remain foundational (2.4.1, 1.3.1, 2.4.6).** WCAG Quickref lists Bypass Blocks (A) and Info/Relationships (A): a skip link to main content and meaningful landmarks/headings let keyboard/screen-reader users jump past repeated nav; heading order must not skip levels. (W3C WCAG 2.2 Quickref, fetched)
- **Focus must be visible and not hidden (2.4.7 AA, 2.4.11 AA new).** Focus Visible requires a keyboard focus indicator. Focus Not Obscured (Minimum) requires that when a component receives keyboard focus, it is not entirely hidden by author-created content (e.g., sticky headers/footers/cookie banners); partial obscuring passes AA but authors should minimize it; `scroll-padding` is a sufficient technique (C43). (WCAG 2.2 Quickref; Understanding 2.4.11, fetched)
- **Target size has a practical AA floor (2.5.8 AA new).** Pointer targets should be at least 24×24 CSS px, or have enough spacing so 24px-diameter circles centered on undersized targets don’t intersect another target/circle. Inline text links and user-agent controls are excepted; 44×44 (2.5.5 AAA) is recommended for important controls. (Understanding 2.5.8, fetched)
- **No-dragging is low-risk here but easy to confirm (2.5.7 AA new).** Dragging Movements requires a single-pointer alternative for any action that uses dragging; this static page currently has no drag interactions, so risk is mainly future regressions (e.g., sortable lists). (WCAG 2.2 Quickref, fetched)
- **Help/entry criteria are mostly N/A but inform design (3.2.6 A, 3.3.7 A new).** Consistent Help requires help mechanisms in a consistent order across pages/processes; Redundant Entry requires previously entered info be auto-populated/available, except security/essential cases. For a single-page no-form site, these are N/A now but argue against adding repetitive forms later. (WCAG 2.2 Quickref, fetched)
- **Reduced motion must be honored at the OS setting (2.3.3 context).** `prefers-reduced-motion: reduce` detects user requests to minimize non-essential motion; MDN shows replacing motion animations with subdued alternatives and notes vestibular-disorder triggers. (MDN, fetched)

## Sources (bullets: url — one-line what it says — fetched | seen-in-search | from-memory)
- https://www.w3.org/WAI/WCAG22/quickref/ — WCAG 2.2 success-criteria index (levels, 2.2 additions incl. 2.4.11/2.5.7/2.5.8/3.2.6/3.3.7) and technique links. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html — Defines 24×24 CSS px minimum / 24px spacing-circle exception, inline/UA/essential exceptions; recommends larger targets. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html — Focused component must not be entirely hidden by author-created content; notes sticky UI, scroll-padding (C43), user-opened content. — fetched
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion — `no-preference`/`reduce` values, user settings, example replacing scaling animation with dissolve. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html — Focus Visible (2.4.7) intent/techniques reference. — seen in fetched quickref (not separately fetched)
- https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html — Bypass Blocks (2.4.1) skip-link intent. — seen in fetched quickref (not separately fetched)
- https://web.dev/articles/focus-visible — attempted for :focus-visible guidance; returned 404. — fetch failed
- Web search query "WCAG 2.2 quick wins static personal website..." — tool error HTTP 403. — lookup failed

## 3 moves for this site (numbered, concrete UI/layout/copy changes, 1–2 lines each)
1. **Audit focus + sticky overlap in both themes/languages.** Tab through nav, EN/தமிழ் toggle, theme toggle, dialog open/close, and all 27 index links; ensure a visible focus ring and add `scroll-padding-top` if any sticky header ever covers focused items (2.4.7, 2.4.11).
2. **Make dense index rows meet 24×24/44px comfortably.** Give each project entry/link a min target area (padding/min-height) and spacing so 24px circles don’t collide on mobile; keep the visible number/name row but enlarge the tap affordance (2.5.8, 2.5.5 spirit).
3. **Treat motion and language as accessibility states.** Keep `prefers-reduced-motion: reduce` disabling non-essential transitions/scroll effects; verify Tamil-expanded hero/headings preserve heading order, landmark labels, and no horizontal overflow at 360px (1.3.1, 2.4.6, 2.3.3).

## Avoid / anti-patterns (2–4 bullets)
- Don’t hide focus outlines or replace them with low-contrast color-only changes; keyboard users lose location (2.4.7). (opinion, aligned with WCAG 2.4.7)
- Don’t let sticky banners/headers/dialogs fully cover the focused control; test with keyboard-only navigation (2.4.11/F110). (W3C Understanding 2.4.11, fetched)
- Don’t rely on tiny icon-only controls spaced tightly; “looks fine with mouse” fails touch/tremor users (2.5.8). (Understanding 2.5.8, fetched)

## Open questions (1–3 bullets)
- Does the current header become sticky/fixed in any planned redesign, and if so what `scroll-padding-top` value avoids focus obscuring?
- Are the 27 index entries full-row links or only text/arrow links? Full-row targets are easier for 2.5.8 on mobile.
- Will any future feature add drag sorting, forms, or help/chat widgets (triggering 2.5.7/3.2.6/3.3.7)?