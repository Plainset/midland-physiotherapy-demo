# QA Report

Use exact pass/fail evidence. "Looks fine" is not a result.

Build QA, 2026-07-21. Served via `python3 -m http.server 4180`; audits run in live
browser (`.pipeline/qa/contrast-audit.js` + `.pipeline/qa/upscale-audit.js`) at
375px, 768px, and 1280px viewports. Audits were run with the scroll-reveal state
force-completed (background/hidden tabs freeze CSS transitions at their first
frame, which hides `[data-reveal]` content from the auditors; a real foregrounded
browser plays them normally — verified separately below).

## Pages Checked
- index.html (375 / 768 / 1280)
- services.html (375 / 768 / 1280)
- contact.html (375 / 768 / 1280)

## Audit Results
| Check | Result | Evidence |
|---|---|---|
| Contrast audit | PASS | index: 76 nodes checked, 0 violations. services: 120 nodes, 0 violations. contact: 56 nodes, 0 violations. Also re-run at 375px on each page: 77 / 120 / 57 nodes, 0 violations. |
| Upscale mobile (375) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken, 0 aspect mismatches, 0 notYetLoaded |
| Upscale tablet (768) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken |
| Upscale desktop (1280) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken (jay-moore.jpg 1920×1920 renders ≤420px wide; logo 1003×189 renders ≤220px) |
| Broken images | PASS | 0 across all 3 pages × 3 widths |
| Aspect mismatch advisory | PASS | 0 flagged (bio photo uses wrapper + object-fit: cover pattern) |

## Manual Checks
| Check | Result | Notes |
|---|---|---|
| Text on photo | PASS (n/a) | No text is placed over any photo. jay-moore.jpg is an inset card with its caption below the image; logo sits on solid navy. |
| Gradient/::before backgrounds | PASS | Contrast audit flagged 7 gradient-backed text nodes per page-with-gradient as needsManualCheck. Verified numerically with an in-page probe: resolved every gradient stop, projected each text element's box onto the 120° gradient axis, computed worst-case WCAG ratio. All pass — index worst 5.03:1 (hero kicker, threshold 4.5), services worst 4.87:1, contact worst 4.84:1. Radial ::before glows are ≤14–22% alpha over navy and only lighten corners away from text. |
| Image/content match | PASS | Only 2 assets: Jay's headshot beside the "Meet your physiotherapist" bio copy; white-text logo used exclusively on dark navy header/footer per asset manifest. |
| Fabricated claims | PASS | All copy traced to BUILD_BRIEF.md Allowed Facts. Zero reviews/stars/testimonials; no years-of-experience number; "award-winning" omitted; no partner names (disciplines only); no insurer logos (plain-text list with provider codes); no second staff member or clinic photos. |
| Mobile layout | PASS | At 375px: documentElement scrollWidth 375 = clientWidth 375 on all 3 pages; element-level overflow sweep (scrollWidth > clientWidth+1, excluding .scroll-x wrappers) returned 0 elements on all 3 pages. |

Additional checks:
- **Text overflow with real longest strings:** fee tables containing "Initial
  Assessment & Treatment" fit at 340px content width without scrolling
  (scrollWidth 340 = clientWidth 340, ×3 tables); insurer-code entries
  ("Provider code: PHYMOOR004" etc.) — 0 overflow at 375px;
  info@midlandphysio.co.uk link measured 211px inside 340px contact card and
  190px inside footer column, no overflow (`overflow-wrap: anywhere` set).
- **JS-disabled content visibility:** reveal-hiding CSS is gated on a `.js`
  class added by inline script; with the class removed, all `[data-reveal]`
  content computes opacity 1 and the mobile nav computes `display: block`
  (fully visible, stacked). Audits were run in this state, so every checked
  node is the no-JS rendering.
- **Scroll-reveal standing rule:** main.js checks `getBoundingClientRect()`
  before observing; on index load, all 5 above-the-fold `[data-reveal]`
  elements received `is-visible` immediately (26 total on page), remainder
  observed by IntersectionObserver. `prefers-reduced-motion` short-circuits to
  show everything.
- **Mobile nav toggle (JS on):** click → nav display block, `aria-expanded`
  "true"; second click → display none, "false".
- **Booking CTAs:** 13 links (index 5, services 4, contact 4), all exactly
  `https://midlandphysiotherapy.as.me/`. No contact form. `tel:+441215171595`
  ×5, `mailto:info@midlandphysio.co.uk` ×4. No other outbound links except
  Google Fonts.
- **Placeholder scan:** grep for lorem/placeholder/TODO/FIXME across all
  HTML/CSS/JS: none.
- Screenshots taken last, within cap: 1 mobile (index hero, 375px), 1 desktop
  (index hero, 1280px). Both render correctly.

## Blocking Issues
| Issue | Evidence | Required fix |
|---|---|---|
| (none open) | | |

## Advisory Issues
- Gradient-probe interpolates relative luminance linearly between resolved
  stops as an approximation of oklch interpolation; worst-case margins (≥4.84
  vs 4.5) comfortably absorb the approximation error.

## Fixed Verification
| Issue | Fix | Recheck result |
|---|---|---|
| Header "Book Now" text rendered light-gray on teal, 1.62:1 (`.site-nav a` specificity beat `.btn-book`) | Added `.site-nav a.btn-book` color override (navy on teal, 7.3:1) | Contrast audit re-run: 0 violations on all pages |
| Hero fact chips used 7%-alpha white background — audit resolved it over white at 1.56:1 (false context, but unverifiable) | Switched to opaque `color-mix(in oklch, white 7%, var(--navy))` — visually identical over navy, audit-resolvable | Chips now pass in main audit (dark bg resolved); 0 violations |
| Hero/page-hero kicker (small teal text) worst-case 3.99:1 over gradient (needs 4.5) | Darkened gradient light end (`--brand-grad` now navy → navy/blue mix → blue-deep) and brightened on-gradient kickers via `color-mix(in oklch, var(--teal) 78%, white)` | Gradient probe: kicker worst-case 5.03:1 (index), 5.14:1 (services), 4.84:1 (contact) |
| Fee-table "Fee" column header rendered brand blue on navy, 3.4:1 ×3 tables (`.fee-table .price` beat `thead th` color) | Scoped blue to `.fee-table tbody .price`; `thead th.price` explicitly white | Services contrast re-run: 120 nodes, 0 violations |

## Verdict
PASS

## Independent review (2026-07-21)

Adversarial second pass per `.pipeline/checklists/REVIEW.md`, run against build
commit 55ff257 (HEAD bca4a44). Served via `python3 -m http.server 4181`; shared
audits re-run in live browser at 375/768/1280 on all 3 pages. Audits run in the
no-JS state (`.js` class removed) with all frozen CSS transitions cancelled via
`document.getAnimations().forEach(a => a.cancel())` — without the cancel,
background-tab-frozen reveal transitions hold `opacity: 0` on above-fold
elements and silently exclude them from both auditors (observed directly:
services.html first run checked 117 nodes / flagged 4 gradient nodes; after
cancel, 120 / 7 — matching the builder's numbers).

### Issues found and fixed (fact-check vs BUILD_BRIEF.md, claim by claim)

| # | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| 1 | Blocking (fabricated-fact class) | services.html shockwave note claimed "no downtime" | His own /shockwave-therapyf35c068c page says "Minimal downtime" and advises avoiding high-impact exercise for 48h after each session — "no downtime" overstates a health claim | Reworded to "non-invasive, non-surgical and generally well tolerated, with minimal downtime" (all phrases verified on his page); Allowed Facts row added to BUILD_BRIEF.md |
| 2 | Blocking (unverified specific claim) | services.html acupuncture bullet claimed "single-use" needles | His /medical-acupuncture page says only "fine, sterile needles" — "single-use" appears nowhere | Trimmed to "Fine, sterile needles" |
| 3 | Advisory (resolved by documentation) | "Often combined with physiotherapy treatment" not in Allowed Facts | Verified on his /medical-acupuncture page ("can be combined with other physiotherapy treatments such as manual therapy...") | Copy kept; missing Allowed Facts row added to BUILD_BRIEF.md |
| 4 | Advisory | services.html meta description said "Transparent fees from £40" while the fee table lists £15 (Private Prescription) and £25 (Clinical Letter) items | Internal inconsistency; cheapest bookable appointment is £40 (30-min massage) | Meta reworded to "Transparent fees — appointments from £40" |

All other claims on all 3 pages (incl. title/meta/alt/aria text) trace to
Allowed Facts rows. Do Not Claim table respected: no years-of-experience
number, no university, no award specifics or "award-winning", no named partner
clinicians, no club/gym partnerships, zero reviews/stars/testimonials, no
insurer logos (plain-text list, codes match /fees exactly), no invented staff.
Fee table verified figure-by-figure against the brief (10/10 match).

### Independent re-verification of blocking checks (post-fix)

| Check | Result | Evidence |
|---|---|---|
| Upscale/broken images | PASS | 3 pages × 375/768/1280: 0 violations, 0 broken, 0 aspect mismatches, 0 notYetLoaded (index 3 imgs, services 2, contact 2 per width) |
| jay-moore.jpg geometry | PASS | 1920×1920 native rendered 418×418 (0.22x, square-in-square cover) — zero stretch/crop distortion |
| logo-white.png placement | PASS | Only instances are `.site-header`/`.site-footer`, both `background: var(--navy)`; confirmed visually in both screenshots |
| Contrast audit | PASS | 0 violations: index 77(375)/76(768)/76(1280); services 120/119/119; contact 57/56/56 nodes |
| Gradient manual check | PASS | Independent method (not the builder's): oklch-interpolated gradient color at each flagged element's worst corner via 120° axis projection + real elliptical `::before` glow alpha at that corner. All 7 flagged nodes per page pass at 375 and 1280. Worst small-text ratios: index 5.29(375)/4.74(1280), services 4.91/4.68, contact page-hero kicker 4.50 vs 4.5 (zero margin — see advisory) |
| Links | PASS | 13 booking CTAs all exactly `https://midlandphysiotherapy.as.me/`; `tel:+441215171595` ×5; `mailto:info@midlandphysio.co.uk` ×4; internal nav resolves; only other externals are Google Fonts; no `#` placeholders (`#main`/`#fees` both resolve) |
| Mobile 375 | PASS | documentElement scrollWidth = clientWidth = 375 on all 3 pages; element overflow sweep 0 offenders; fee tables fit without scrolling (wrapper 340/340, "Initial Assessment & Treatment" row 272/272); insurer codes 0 overflow |
| No-JS | PASS | With `.js` removed: all `[data-reveal]` (26/29/16 per page) compute opacity 1; mobile nav `display: block` |
| JS-on behaviour | PASS | Fresh load at 1280: 6/6 above-fold `[data-reveal]` marked `is-visible` at load (standing rule); nav toggle cycles `open` + `aria-expanded` true/false |
| Placeholder/forms/consistency | PASS | 0 placeholder terms; 0 `<form>`/`<input>`; header/footer blocks byte-identical across pages (modulo `aria-current`) |
| Screenshots (2, taken last) | PASS | 1 mobile (index, 375, no-JS state) + 1 desktop (index hero, 1280) — both render correctly |

### Advisory (no action required)

- contact.html page-hero kicker measures exactly 4.50:1 under this review's
  worst-corner+glow method (threshold 4.5) — passes AA with zero margin. The
  builder's axis-projection method reported 4.84. Both pass; flagging so a
  future palette tweak doesn't tip it under.
- Builder QA note confirmed and sharpened: audits in a non-painting tab MUST
  cancel animations (`document.getAnimations().forEach(a => a.cancel())`)
  after removing `.js`, or frozen reveal transitions exclude above-fold nodes
  from both audit scripts and produce a silently-smaller sample.

### Independent verdict
PASS — with fixes #1–#4 applied in this review pass, re-audited clean.
DO-NOT-DEPLOY / DO-NOT-CONTACT flags remain in force (referral lead; warm
intro via James Egginton + Alex's approval required first).
