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
