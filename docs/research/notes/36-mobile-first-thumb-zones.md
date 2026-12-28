# 36 Mobile-first thumb zones and one-handed use

## Why it matters for this site
This homepage is a long single-column link people open on their phone (often from chat) to find who Aravinth is and how to reach him. On small screens the giant hero and 27-item index push Connect far down, so key actions must stay readable and reachable one-handed. Tamil text and the EN/தமிழ் toggle also need room without forcing zoom or mis-taps.

## Findings
- **People hold phones in shifting ways, not one "thumb zone".** Hoober observed 1,333 public phone uses: 49% one-handed, 36% cradled (two hands, one touching), 15% two-handed; 75% touched with one thumb, and grips changed often by task/context (UXmatters, 2013).
- **Center is easiest to see and tap; edges/corners are hardest.** Hoober's synthesized touch data (4ourth Mobile) puts comfortable/accurate targets around ~7 mm center, ~12 mm corners; primary content belongs in the middle, secondary actions at top/bottom edges. The fixed green/yellow/red thumb-sweep chart is an oversimplification.
- **Bottom placement helps reach, but is not the only answer.** On large phones top-left controls are hard one-handed; moving frequent nav/actions to the bottom improves reach (Luke Wroblewski). Facebook's bottom tab test also improved engagement/satisfaction/perceived speed (reported by Wroblewski/TechCrunch). Edge-swipe menus aid reach but are hidden affordances.
- **Touch targets: 24×24 CSS px minimum (AA), 44×44 better for touch.** WCAG 2.5.8 requires targets >=24×24 CSS px or enough spacing (24px circles don't intersect), with inline/user-agent/essential exceptions; WCAG 2.5.5 (AAA) recommends 44×44. Chrome guidance recommends 24px minimum and 44px on coarse pointers.
- **Use 16px+ for inputs to prevent iOS focus zoom.** Safari on iOS auto-zooms focused inputs below 16px; fix by setting form controls to `font-size: 1rem/16px` (CSS-Tricks/Josh W. Comeau; Defensive CSS). Avoid `user-scalable=no`, which breaks user zoom (FontFYI, citing WCAG 1.4.4).
- **Mobile body type/spacing needs breathing room.** Practical mobile floor is ~16px body text with ~1.5–1.7 line-height for readable reflow on narrow lines; use `rem` so browser text settings work (Inside UX Design; MDN/web.dev guidance summarized in search).

## Sources
- https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php — Hoober field study (1,333 observations): hold/touch postures, grip switching, reach charts. — fetched
- https://www.4ourthmobile.com/publications/designing-for-touch — Hoober summary: center-screen accuracy (7/9/12mm), grip variety, design rules. — fetched
- https://www.lukew.com/ff/1927/designing-for-large-screen-smartphones — One-thumb reach problem on large phones; Reachability/edge-swipe/bottom nav tradeoffs; Facebook bottom-bar result cited. — fetched
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum — WCAG 2.5.8 (AA) 24×24 CSS px / spacing exceptions and intent. — seen-in-search (W3C Understanding)
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced — WCAG 2.5.5 (AAA) 44×44 CSS px target guidance. — seen-in-search (W3C Understanding)
- https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation — Recommends 24px min, 44px on `pointer: coarse`; CSS target-sizing pattern. — seen-in-search
- https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/ — iOS Safari zooms inputs <16px; use >=16px. — seen-in-search
- https://defensivecss.dev/tip/input-zoom-safari/ — Same 16px input rule with CSS example. — seen-in-search
- https://insideuxdesign.com/en/blog/screen-typography-font-size-line-length-and-line-height — 16px floor, rem units, 1.5 line-height, 16px+ inputs on mobile. — seen-in-search
- https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/ — Thumb-zone framing and bottom/sticky nav patterns (context). — seen-in-search
- "Curl test" term (one-handed curled/couch phone check) — informal heuristic; no primary source retrieved. — (from memory — unverified)

## 3 moves for this site
1. **Make the top-of-page phone scan useful.** Keep hero compact on mobile (reduce oversized headline scale/wrapping, especially Tamil), then show a short "Who / What / Reach me" summary with a visible jump/link to Connect so a known visitor can reach contact without 27 cards of scroll.
2. **Size and space every tap target for thumbs.** Give nav links, language/theme toggles, project rows, and Connect links >=44px tap height/area on coarse pointers (>=24px minimum per WCAG 2.5.8), with generous vertical spacing and no edge-hugging tiny controls.
3. **Lock in mobile type/readability rules.** Use `html` base 16px+ with `rem`, body line-height ~1.6, 16px+ on any form/control text, and comfortable line length/padding so English/Tamil stay readable without pinch-zoom; keep primary content centered in the column.

## Avoid / anti-patterns
- **Top-only critical actions on long pages.** Putting Connect/contact only after a huge hero and full catalogue fails one-handed reach/scroll effort (LukeW reach problem).
- **Tiny adjacent targets.** Icon-like toggles or dense links under 24px or tightly packed cause mis-taps, especially while walking/cradling (WCAG 2.5.8).
- **Sub-16px controls or disabled zoom.** Inputs/text controls below 16px trigger iOS zoom; `user-scalable=no` harms accessibility (WCAG 1.4.4 / mobile input-zoom guidance).
- **Designing only for the "thumb sweep" myth.** Treating one grip as universal ignores shifting holds; verify layouts by real one-hand/cradled use ("curl test" heuristic, unverified name).

## Open questions
- Can we measure current mobile tap sizes and scroll distance to Connect (px/screens) on 360px width for EN and Tamil?
- Should the mobile header keep top nav, or add a bottom jump bar (About/Index/Connect) while keeping semantics simple/static?
- Which 2–3 projects deserve first-screen prominence on mobile without hiding the full 27-project index?
