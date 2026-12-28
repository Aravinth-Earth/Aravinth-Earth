# 17 Information density vs whitespace

## Why it matters for this site
The homepage is a long, 27-item personal index that must feel calm but still let known visitors scan to a project or "Connect" fast. The brief flags a giant hero, uniform project weight, and long mobile scroll (docs/research/brief.md:48-57), so the core tension is: enough whitespace for clarity/tone, enough density for scanning.

## Findings
- **Whitespace boosts preference, not always task speed.** Bernard & Chaparro tested low/medium/high-whitespace web pages: no significant difference in time to find information, errors, or perceived ease of use, but participants were significantly more satisfied with and preferred the medium condition (Bepress record; CiteseerX abstract). This counters Spool's claim (reported in that study) that more whitespace hurt information-finding.
- **More whitespace can hurt perceived usability past a point.** In an e-commerce manipulation (25/50/75% whitespace), Coursaris & Kripintris found aesthetics related to perceived usability, and perceived usability dropped when whitespace increased over 50% (IJEBR 2012 abstract).
- **Sparse layouts can be searched first but not always faster.** Halverson & Hornof (HFES 2004 abstract) found targets in sparse word groups were found faster and sparse groups searched before dense ones in structured layouts; a later HFES 2010 study by the same line of work reported sparse groups were searched first even when slower in a mixed-density display (seen in search). Implication: spaciousness guides attention, but "airy" is not automatically efficient.
- **Separated/listed structure aids scanning and selective rereading.** Seki (Visible Language 2000) found separated lists improved recall over continuous lists under time pressure and enabled faster understanding/selective rereading; NN/g's web reading synthesis reports 79% scanned new pages (1997) and still recommends scannable structure (headings, front-loaded text, bullets/bold) (NN/g, fetched).
- **Excess dispersion on desktop raises effort.** NN/g observed mobile-first "content dispersion" (large type/images, expanded negative space) increases scroll/interaction cost, fragments related content across viewports, raises memory load, and can hinder building a mental model; it can help only when isolating complex/high-value content (NN/g Content Dispersion, fetched).
- **Density preference is contextual, not "more is better."** News-page studies with Chinese/English users found neither very high (~90%) nor very low (~50%) whitespace ratios were preferred overall, with age/experience effects (Liu et al., IEEE Access 2019 abstract). A mobile-news eye-tracking/behavior study reported best visual-search efficiency at low density with clear structure, while subjective satisfaction favored lower density (ChinaRxiv 2023, seen in search).

## Sources
- https://www.nngroup.com/articles/content-dispersion/ — Mobile-first dispersion increases scroll/cognitive load; when dispersion helps. — fetched
- https://www.nngroup.com/articles/how-people-read-online/ — Users mostly scan; design for scannability/front-loading. — fetched
- https://www.nngroup.com/articles/how-users-read-on-the-web/ — 79% scanned new pages; scannable elements listed. — seen-in-search (cited by NN/g pages above)
- https://works.bepress.com/barbara-chaparro/84/ — Chaparro/Spool context: whitespace assumed helpful; study tests finding info vs whitespace. — seen-in-search (fetch redirected)
- https://citeseerx.ist.psu.edu/viewdoc/summary?doi=10.1.1.120.2383 — Bernard & Chaparro: no speed/error/ease difference; medium whitespace preferred. — seen-in-search
- https://doi.org/10.4018/jebr.2012010103 — Coursaris & Kripintris: >50% whitespace hurt perceived usability in e-commerce site. — seen-in-search
- https://doi.org/10.1177/154193120404801615 — Halverson & Hornof: sparse groups faster and searched first in structured layouts. — seen-in-search
- https://doi.org/10.1177/154193121005401802 — Halverson et al.: sparse groups searched first even when slower (mixed density). — seen-in-search
- https://journals.uc.edu/index.php/vl/article/view/5702 — Seki: separated lists improved recall/selective rereading vs continuous lists. — seen-in-search
- https://doi.org/10.1109/access.2019.2913407 — Liu et al.: users disliked very high/very low whitespace; age/experience matter. — seen-in-search
- https://chinarxiv.org/items/chinaxiv-202307.00321 — Mobile news study: density/structure affect search efficiency; lower density rated higher satisfaction. — seen-in-search

## 3 moves for this site
1. **Make the index scannable, not airy.** Keep calm section spacing, but tighten each project row into a compact 2-column (name + one-line) list with consistent alignment; avoid one-project-per-viewport "dispersion" on desktop/mobile.
2. **Use whitespace to signal priority, not uniformity.** Give Payanam/featured items a single roomy "plate" and keep the remaining 26 entries denser; add a visible "Jump to Connect/Index" anchor near hero so known visitors skip the 27-item scroll.
3. **Front-load for scanning.** Keep room labels/counts and project names as strong anchors (number + name + short descriptor), with the most relevant 3–5 projects or a "Start here" cluster before the full 9-room index.

## Avoid / anti-patterns
- Full-screen hero/section blocks that push the index/connect below the fold (content dispersion).
- Uniform whitespace around every project, making 27 equal-weight rows feel long and hard to prioritize.
- Hiding project lists behind mobile-only accordions/extra taps for core navigation (adds interaction cost on desktop; use only if tested). (opinion, informed by NN/g dispersion findings)

## Open questions
- Which 3–5 projects does Aravinth most want known visitors to see first (defines "featured" density)?
- On common mobile widths, how many index entries fit per viewport in the current vs compact layout?
- Does Tamil text need slightly larger line-height/spacing than English while keeping the same scan rhythm?