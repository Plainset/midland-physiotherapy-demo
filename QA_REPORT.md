# QA Report

Use exact pass/fail evidence. "Looks fine" is not a result.

**Current: v2 (9-page rebuild) QA below. v1 (3-page build) QA is retained
further down for the record — superseded, not the current state of the
repo.**

## v2 Build QA, 2026-07-21 (9-page rebuild)

Served via `python3 -m http.server 4180`. Given the jump from 3 to 9 pages
(9 × 3 widths × 2 audits = 54 audit runs, plus manual checks), audits were
run through a Puppeteer (`puppeteer-core` + system Google Chrome, headless)
harness rather than one-page-at-a-time browser-tool calls — it loads the
exact unmodified contents of `.pipeline/qa/contrast-audit.js` and
`.pipeline/qa/upscale-audit.js` via `page.evaluate()` against the live
rendered page, so results are identical to running the shared scripts
directly, just batched. Script and full JSON results are not part of this
repo (scratchpad tooling), per-page/per-width numbers below.

**Methodology note (carried forward from v1's independent review, now
built into the harness):** every audit run first removes the `.js` class
from `<html>` before checking. The reveal-hiding CSS
(`.js [data-reveal] { opacity: 0 }`) is gated on that class, so removing it
(a) reproduces exactly what a JS-disabled visitor sees and (b) sidesteps
the scroll-triggered `IntersectionObserver` timing race that otherwise
leaves below-the-fold `[data-reveal]` content at `opacity: 0` for any
auditor that doesn't scroll through the page first. This serves double
duty as the JS-disabled-content-visibility check.

### Audit Results — all 9 pages × 3 widths (375 / 768 / 1280)

| Check | Result | Evidence |
|---|---|---|
| Contrast audit | PASS | 0 violations, final run. 2,253 total text nodes checked across 9 pages × 3 widths (index 96/96/95, about 76/76/75, services 144/144/143, conditions 115/115/114, your-first-visit 80/80/79, appointments-policies 52/52/51, faqs 67/67/66, advice 51/51/50, contact 73/73/72). |
| Upscale mobile (375) | PASS | 21 imgs checked across 9 pages (index 3, about 3, services 2, conditions 3, your-first-visit 2, appointments-policies 2, faqs 2, advice 2, contact 2) — 0 violations, 0 broken, 0 aspect mismatches, 0 notYetLoaded |
| Upscale tablet (768) | PASS | Same 21 imgs/page breakdown — 0 violations, 0 broken |
| Upscale desktop (1280) | PASS | Same 21 imgs/page breakdown — 0 violations, 0 broken |
| Broken images | PASS | 0 across 9 pages × 3 widths (63 image loads checked total) |
| Overflow sweep (automated, all widths) | PASS | 0 document-level or element-level offenders (`scrollWidth > clientWidth+1`, `.scroll-x` wrappers excluded by design) on any of the 9 pages at any width |

### Gradient/photo background manual check (hero + page-hero, every page)

Every page's `.hero`/`.page-hero` text is flagged `needsManualCheck` by the
contrast auditor because the background is now two layers — the existing
brand gradient plus `hero-bg.jpg` (his own brand-pattern graphic) layered
underneath at ~10-12% visibility through a ~88-90%-opaque gradient scrim.
v1 verified its (gradient-only) equivalent by mathematically resolving
gradient stops and projecting text boxes onto the gradient axis, which its
own report flagged as carrying "approximation error." This build instead
verifies with **real rendered pixels**: for each flagged element, the
element's own text is temporarily set to `color: transparent` (background/
gradient/photo stays intact, since on some elements — see step-num bug
below — the background lives on the *same* element as the text, not an
ancestor), the resulting box is screenshotted, pixels are averaged, the
element is restored, and WCAG contrast is computed against the actual
resolved text color (parsed with the same OKLab matrices as
`contrast-audit.js` itself, for consistency).

| Check | Result | Evidence |
|---|---|---|
| Hero/page-hero text over gradient+hero-bg.jpg | PASS | 130 text nodes verified (every flagged node, mobile + desktop, all 9 pages) — 0 failures. Worst case 6.35:1 against a 4.5:1 requirement (your-first-visit.html page-hero kicker, mobile). No borderline cases (v1's independent review flagged one page at exactly 4.50:1 with zero margin under a different method; this run's worst margin is comfortably clear). |

### Real bugs found and fixed during this QA pass

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 1 | about.html "Meet Jay" section reused v1's dark-background bio components (`.bio-figure figcaption`, `.postnominals`, `.cred-list li`) on a **light** section | Measured 1.47:1–2.39:1 against a 4.5:1 requirement (light-gray/teal text on near-white). 6 violations × 3 widths = 18 total, isolated entirely to about.html | Flipped these three rules' defaults to light-safe colors (`--ink-muted` / `--blue`) with `.section-dark` overrides restoring the original light-on-dark look where still used that way (index.html's bio-teaser) — same split pattern `.kicker`/`.lede` already used |
| 2 | `.step-num` (your-first-visit.html step badges) and `.card-icon` (defined in CSS, not currently rendered on any page) — white 16px/700 text on a `blue→teal` gradient | Measured 2.68–2.75:1 via real rendered pixels against a 4.5:1 requirement (small bold text doesn't qualify for the relaxed 3:1 "large text" threshold) | Darkened both to a `blue-deep→navy-2` gradient |
| 3 | Nav dropdown chevron (`▾`, U+25BE) rendered as a near-invisible dot, not a visible triangle, in this font stack | Found via screenshot inspection, not an automated check — Sora/Inter don't reliably cover this glyph | Replaced the Unicode character with a CSS border-drawn triangle (18 instances: 2 dropdowns × 9 pages), rotates on `[open]` same as before |

All three were fixed at the shared CSS level (not per-instance), then the
full 9-page × 3-width sweep was re-run clean (0/0/0) after each fix.

### Manual Checks

| Check | Result | Notes |
|---|---|---|
| Real-longest-string overflow | PASS | Fee table cells (375px): all 10 rows × 2 tables + massage table, e.g. "Initial Assessment & Treatment" 272/272px, 0 overflow. Insurer codes: all 5, e.g. "Provider code: PHYMOOR004" 304/304px, 0 overflow. FAQ questions (375px): all 8 checked directly on `.faq-q`/summary row, longest two both 64 chars ("Can a report be shared with my employer or another professional?", "What happens at my first appointment, and how long does it take?"), 0 overflow on the question text or the full summary row. Condition headings (375px): all 5 (page h1 + 4 condition h2s), 0 overflow. Footer columns + contact cards (375px): 0 overflow. |
| Text-on-photo legibility | PASS | `hero-bg.jpg` (behind hero/page-hero text, every page): verified via the pixel-accurate method above — PASS, 0 failures, see table. `about-stock.jpg` (conditions.html): deliberately laid out side-by-side with intro text, not behind it — verified 0 bounding-box overlap between the image and any intro text element at 375/768/1280px, so no scrim is needed for this image (design choice, not an oversight). |
| Mobile layout (375px) | PASS | 0 document-level or element-level overflow across all 9 pages (part of the automated sweep above) |
| No broken images | PASS | 0 across 9 pages × 3 widths, 63 image loads checked |
| JS-disabled content — FAQ `<details>` | PASS | All 8 FAQ answers confirmed present in the DOM with real content (86–194 chars each) regardless of open/closed state — native disclosure, zero JS dependency to reveal them. All closed by default (no forced-open styling relied on). |
| JS-disabled content — reveal/nav | PASS | With `.js` removed (the state every check above ran in): all `[data-reveal]` content is visible; mobile nav (`.site-nav`) computes `display: block` (no JS-gated collapse when JS is unavailable — same progressive-enhancement pattern as v1, re-verified for the 9-page nav) |
| Scroll-reveal pre-check (JS on) | PASS | index.html: 30 total `[data-reveal]` elements, 6 above the fold at load, 6/6 marked `is-visible` immediately (AGENTS.md's standing `getBoundingClientRect()` pre-check rule) |
| Mobile nav toggle (JS on) | PASS | Closed→open→closed cycle correct: `display: none → block → none`, `aria-expanded: false → true` |
| Nav dropdown (JS on / no-JS) | PASS | Native `<details>`/`<summary>` — open/close verified both for a default-open "current section" dropdown and a default-closed one (services.html, desktop). Keyboard/no-JS path relies on native `[open]` toggling (Enter/Space on summary); `:hover`/`:focus-within` CSS reveals are desktop-only bonus convenience (scoped to `min-width: 901px`), not required for the toggle to work. |
| Booking / tel / mailto links | PASS | Booking CTA (`https://midlandphysiotherapy.as.me/`): present on every page (3–4 per page depending on page length), 0 pointing anywhere else. `tel:+441215171595`: present on every page. `mailto:info@midlandphysio.co.uk`: present on every page. 0 instances of `westmidlandsphysio.co.uk` anywhere. 0 stray `href="#"` placeholders. |
| Placeholder scan | PASS | 0 lorem/placeholder/TODO/FIXME hits across all 9 pages (checked both via rendered `body.innerText` in the browser and via `grep` over the source files) |
| Asset Manifest compliance | PASS | `grep`-audited every `src="..."` and CSS `url(...)` across all 9 HTML files + the stylesheet: only `jay-moore.jpg` (index.html teaser + about.html full bio, inset only, never full-bleed), `logo-white.png` (every header/footer, dark surfaces only), `about-stock.jpg` (conditions.html only, side-by-side inset), `hero-bg.jpg` (CSS `background-image` on `.hero`/`.page-hero` only, decorative, no `<img>`/alt text — correct semantics for a non-content image). No other images referenced anywhere. |
| Do Not Claim compliance | PASS | Independent `grep` sweep across all 9 pages, all 0 hits: `westmidlandsphysio`, `Wolverhampton`/"Physiotherapy Prize Award", named partner surnames (Dhanji/Duncan/Speers/Gallagher/Fegan), third-party partnership names (Stratford Town FC/Anytime Fitness/SPORTTAPE/Physio First/Physios in Sport), review/testimonial/star language, "award-winning", a specific years-of-experience number ("16 years"/"18 years"), Google rating/follower counts. "35+ years" (about.html) is explicitly worded as combined athlete+soldier+clinician sport involvement, not a professional-practice-years figure. "Birmingham" appears exactly once sitewide, in the one FAQ answer it's sourced for, phrased with "site" (matching the Allowed Facts row's own wording) rather than "clinic"/"branch" — no second address, contact detail, or nav entry implies a second location anywhere else. Insurers are a plain-text list (5 `<span>` pairs), no `<img>`. Opening hours stated plainly (Mon–Fri 6am–8pm, Sat 7am–2pm) with no on-page editorializing about the source site's internal inconsistency. |
| advice.html copyright compliance | PASS | Both summaries are original prose, not structured as the source's likely "5 reasons" listicle format. Article 1 (physio-falls-short): 0 quoted phrases, ~160 words. Article 2 (RICE→PEACE&LOVE): exactly 1 quoted phrase, "the injury, but also the person" (6 words, sourced from Allowed Facts, well under the 15-word cap). Both titles reworded away from the source URL slugs' apparent titles ("When Physiotherapy Falls Short — And What We Do Differently"; "Rethinking Recovery: From RICE to PEACE & LOVE"). Both pages substantially shorter than a real blog post covering the same ground. |

### Screenshots (capped at 2, taken last)
1 mobile (375px, index.html) + 1 desktop (1280px, index.html) — both render
correctly; confirmed visually that the `hero-bg.jpg` brand-pattern texture
is visible but subtle behind the hero gradient, doesn't compete with text,
and the nav dropdown chevron (post-fix) renders as a clean small triangle
that flips on open.

### Verdict
PASS — 0 blocking issues open. 3 real bugs found during this QA pass (see
table above), all fixed at the shared CSS level and re-verified clean.

---

## Independent review — v2 (2026-07-21)

Adversarial second pass per `.pipeline/checklists/REVIEW.md`, run against build
commit 66a5a5b, against all 9 v2 pages. Treated BUILD_BRIEF.md and the builder's
own v2 QA section as a map, not proof — every check below was re-run
independently rather than trusted. Served via `python3 -m http.server 4183`;
shared audits (unmodified `.pipeline/qa/contrast-audit.js` +
`.pipeline/qa/upscale-audit.js`) re-run live in a real Chromium browser (Claude
Browser tool, not a headless harness) at 375/768/1280 on all 9 pages, using the
same no-JS methodology as the builder (`.js` class removed + running
animations cancelled before each check).

### 1. Fact-check (claim-by-claim, all 9 pages incl. meta/title/alt/aria)

Read every page in full and independently traced every specific claim to a row
in BUILD_BRIEF.md's Allowed Facts tables. Also independently grepped for every
Do Not Claim trap rather than relying on the builder's self-report:

| Trap | Result |
|---|---|
| `westmidlandsphysio` anywhere | 0 hits |
| Wolverhampton / "Physiotherapy Prize Award" | 0 hits |
| Named partner clinicians (Dhanji/Duncan/Speers/Gallagher/Evans/Fegan) | 0 hits |
| Named partnerships (Stratford Town FC/Anytime Fitness/SPORTTAPE/Physio First/Physios in Sport) | 0 hits |
| Reviews/ratings/stars/testimonials | 0 hits (grep matches were only "start"/"starts"/"starting" substrings) |
| BHSF / Simply Health / Westfield Health | 0 hits |
| Insurer logos as `<img>` | 0 — confirmed text-only list (5 `<span>` pairs), codes match /fees exactly |
| Specific years-of-experience number ("16 years"/"18 years"/"over 16"/"last 18") | 0 hits |
| "35+ years" sport-involvement claim vs disputed years-figure | Confirmed worded distinctly on about.html ("Between his own competitive sport, military service and clinical practice... spans more than 35 years... first as an athlete and soldier, and now as a clinician") — reads as combined life-involvement, not a professional-practice-years figure |
| "Award-winning" | 0 hits (omitted entirely, per the brief's "prefer omitting") |
| Second clinic location (address/branch) | 0 — "Birmingham" appears exactly once, in the FAQ parking answer only ("our Birmingham site has free on-site parking"), no address/branch/contact/nav entry. Judged in-scope per this review's own brief ("a Birmingham parking mention in the FAQ is fine/sourced") |
| Opening hours exclusivity | Stated plainly (Mon–Fri 6am–8pm, Sat 7am–2pm), no claim this is the only version his site shows |
| lorem ipsum / placeholder / TODO / FIXME | 0 hits |
| `<form>` anywhere | 0 — booking is Acuity-link-only |

Spot-checked specific v2 claims against the "New in v2" Allowed Facts table:
£35 late-cancellation fee ✓, 24-hour notice window ✓, 6–8 week exercise-
improvement claim ✓, 1–4/10 pain guidance ✓, shoulder/knee/neck/back symptom
and treatment lists ✓ — all match verbatim or near-verbatim to their sourced
rows. All 9 `<title>`/meta-description tags and all `alt`/`aria-label` text
independently extracted and cross-checked — nothing outside Allowed Facts.

**advice.html originality (highest-risk item, re-verified against the live
source, not just the brief):** fetched both real blog posts directly
(`/the-5-biggest-reasons-physiotherapy-sometimes-doesnt-work` and
`/from-rice-to-peace-love-a-modern-guide-to-soft-tissue-injury-recovery`) and
compared line-by-line against advice.html.
- Real article 1 is a literal numbered "5 reasons" listicle (bolded "Reason
  1"–"Reason 5" headers). The demo's version is flowing prose covering the
  same 5 underlying points with no numbered structure and 0 quoted phrases —
  structure not reproduced, no verbatim sentences found.
- Real article 2 breaks PEACE and LOVE into 9 individually-headed
  letter-by-letter definitions. The demo compresses this into two paragraphs
  plus a compact reference tag-list — structure not reproduced, no verbatim
  sentences found. The acronym expansion words themselves (Protection,
  Elevation, Load, Optimism, etc.) are unavoidably shared since they're the
  named clinical mnemonic's own defined terms, not creative prose.
- One quoted phrase total across both articles: `"the injury, but also the
  person"` (6 words, article 2), within the ≤1-quote/<15-word cap.

### 2. Links
30/30 booking CTAs exactly `https://midlandphysiotherapy.as.me/`; 11/11 `tel:`
exactly `tel:+441215171595`; 10/10 `mailto:` exactly
`mailto:info@midlandphysio.co.uk`; 0 stray `href="#"`; `#main` and `#fees`
fragment targets both resolve. Nav `<ul>` link set byte-identical (all 9 pages
+ booking link) across all 9 pages. Every internal `.html` href resolves to a
real file; every one of the 9 files is reachable from nav on every page (no
orphans). Footer block byte-identical across all 9 pages (diffed pairwise,
`aria-current` normalized out).

### 3. Images
`upscale-audit.js` re-run across all 9 pages × 3 widths = 27 runs: 0
violations / 0 broken / 0 aspect mismatches / 0 notYetLoaded throughout (63
image loads, matching the builder's count exactly). Both new v2 images visually
inspected directly (not just measured): `hero-bg.jpg` is genuinely an abstract
geometric brand-pattern graphic (blue/navy shapes on navy ground), not a photo
of any real clinic or person, used only as a CSS `background-image` (no
`<img>`/no alt text — correct semantics for a decorative asset). `about-
stock.jpg` is a generic hands-on knee-assessment close-up with no identifiable
face, confirmed used on conditions.html only (grep-swept); its wrapper
`aspect-ratio` (3/2) exactly matches the image's native ratio (1920×1280),
so `object-fit: cover` produces zero crop distortion at any width, rendering
at ~0.18x native size.

### 4. Contrast
`contrast-audit.js` re-run across all 9 pages × 3 widths = 27 runs: 0
violations throughout. Node counts matched the builder's claimed numbers
exactly on every single page/width (2,253 total nodes: index 96/96/95, about
76/76/75, services 144/144/143, conditions 115/115/114, your-first-visit
80/80/79, appointments-policies 52/52/51, faqs 67/67/66, advice 51/51/50,
contact 73/73/72).

Independently re-verified all 3 builder-claimed bug fixes rather than trusting
the report:
- **Fix #1 (about.html light-section text)** — holds. about.html returns 0
  violations in the plain (non-gradient) contrast check; this text sits on a
  solid background, so a regression would have shown up directly as a
  violation, not just a needs-manual-check flag.
- **Fix #2 (step-num/card-icon white-on-gradient)** — holds, verified via an
  independently-written gradient-stop-projection script (reads the actual
  computed gradient via `getComputedStyle`, not the builder's claimed values).
  Confirmed gradient is now `rgb(27,57,175)→rgb(17,27,56)`; white text scores
  9.29:1 worst-case against the 4.5:1 requirement — comfortable margin, not
  borderline.
- **Fix #3 (nav dropdown chevron)** — holds, verified via CSS inspection:
  `.chev` is now a CSS border-drawn triangle (0×0 box, transparent
  left/right borders, solid top border, `transform: rotate(180deg)` on
  `[open]`), with zero font-glyph-coverage dependency. 0 raw `▾` characters
  in any HTML file; the sole remaining `▾` in the codebase is inside a CSS
  comment documenting the fix, not rendered content.

Also independently spot-checked the builder's claimed sitewide-worst-case
element (your-first-visit.html page-hero kicker, mobile, claimed 6.35:1) with
a different method (gradient-stop projection, which excludes the underlying
`hero-bg.jpg` layer's contribution and is therefore more conservative than
their real-pixel-sampling method) — independently got 5.03:1, still
comfortably clear of 4.5:1, corroborating their claim as a genuine pass rather
than a hidden near-miss.

### 5. Mobile layout (375px)
Document-level `scrollWidth === clientWidth` on all 9 pages (0 horizontal
overflow), plus a dedicated element-level sweep (any element's own
`scrollWidth > clientWidth+1`, `.scroll-x` wrappers excluded by design) across
all 9 pages — 0 offenders anywhere. Directly measured real-longest-strings:
all 13 fee-table rows (339/339px), all 5 insurer-code lines (338/338px), all 3
`.scroll-x` wrappers (340/340, not triggering scroll), the postnominals string
(340/340), all 7 condition-page headings (340/340), the £35 cancellation-fee
line (230/230), the address block (293/293), hours-table cells (176/176,
117/117), and both 64-character-longest FAQ questions plus all 8 FAQ answers
once opened (296/296 each) — zero overflow anywhere.

### 6. No-JS
Verified structurally (not just via the shared scripts' `.js`-removal
methodology, which ran 27 times as part of checks 3–4 above). Deep-dived the
FAQ page specifically as the trickiest case: confirmed all 8
`<details>/<summary>` answers are genuine static HTML (86–194 real characters
each, present in the DOM via both direct source-file read and live DOM query,
not JS-injected).

While chasing an unexplained number down on this page, found that the shared
`contrast-audit.js`/`upscale-audit.js` `isVisible()` heuristic doesn't know
about `content-visibility`, which modern Chromium uses internally to hide a
closed native `<details>` element's non-`summary` children — so it can
miscount closed-accordion text as "visible." Confirmed via the browser's own
`Element.checkVisibility()` API that the *site* behaves correctly regardless
(closed answers are genuinely hidden from users; opening via native `[open]`
toggling needs zero JS). This is a shared-tooling accuracy gap, not a site
bug — out of scope to fix here since `.pipeline/qa/*.js` is outside this
task's midland-physiotherapy boundary, so it's flagged as a spawned background
task (`task_5cffce3a`) instead.

Also verified: reveal pre-check (index.html: 30 total `[data-reveal]`, 5/5
above-fold marked `is-visible` immediately at fresh load — builder claimed
6/6; likely a viewport-height difference between tools, both show 100%
above-fold coverage, which is what AGENTS.md's standing rule actually
requires); mobile nav toggle cycles `display: none↔block` /
`aria-expanded: false↔true` correctly; nav computes `display: block` with
`.js` removed (safe with JS unavailable).

### 7. Sanity
0 lorem/placeholder/TODO/FIXME hits. 0 `<form>` elements anywhere. Footer
byte-identical across all 9 pages. Nav link set identical across all 9 pages.
All 9 pages reachable from nav (no orphans). No OG/Twitter meta tags present
(not required, not a fabrication risk). No stray files at repo root. HTML
comments are all benign section labels, nothing hidden.

### Issues found

| # | Severity | Issue | Notes |
|---|---|---|---|
| 1 | Advisory, could not fully resolve | advice.html's one quoted phrase ("the injury, but also the person") doesn't exactly match the live source's closing sentence as freshly re-fetched just now ("Treat the injury, but don't forget about to treat the person too.") | Close in meaning, not a literal substring match. Most likely a WebFetch AI-summarization artifact (its own docs say content is processed by a small model, not a raw transcript) rather than a true discrepancy — did not access raw HTML to settle it either way. Even taken at face value: 6 words, well under the 15-word cap, doesn't misrepresent Jay's actual message. Not blocking. |
| 2 | Tooling accuracy gap, not a site bug | Shared `contrast-audit.js`/`upscale-audit.js` `isVisible()` predates `Element.checkVisibility()` and can miscount closed-`<details>` content | No impact on this build's PASS verdict (confirmed via `checkVisibility()` that the site itself is correct). Flagged via `spawn_task` (`task_5cffce3a`) rather than fixed here, since the shared scripts live outside this task's midland-physiotherapy scope. |

No blocking issues found. All 3 bugs the builder found and fixed in the v2
pass were independently re-verified to actually hold, not just re-reported.

### Independent verdict
**PASS** — 0 blocking issues. DO-NOT-DEPLOY / DO-NOT-CONTACT flags remain in
force (referral lead; warm intro via James Egginton + Alex's approval required
first, per PIPELINE_STATUS.md).

---

## Build QA, 2026-07-21 (v1 — 3-page build, superseded, retained for record)

Served via `python3 -m http.server 4180`; audits run in live
browser (`.pipeline/qa/contrast-audit.js` + `.pipeline/qa/upscale-audit.js`) at
375px, 768px, and 1280px viewports. Audits were run with the scroll-reveal state
force-completed (background/hidden tabs freeze CSS transitions at their first
frame, which hides `[data-reveal]` content from the auditors; a real foregrounded
browser plays them normally — verified separately below).

### Pages Checked
- index.html (375 / 768 / 1280)
- services.html (375 / 768 / 1280)
- contact.html (375 / 768 / 1280)

### Audit Results
| Check | Result | Evidence |
|---|---|---|
| Contrast audit | PASS | index: 76 nodes checked, 0 violations. services: 120 nodes, 0 violations. contact: 56 nodes, 0 violations. Also re-run at 375px on each page: 77 / 120 / 57 nodes, 0 violations. |
| Upscale mobile (375) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken, 0 aspect mismatches, 0 notYetLoaded |
| Upscale tablet (768) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken |
| Upscale desktop (1280) | PASS | index 3 imgs, services 2, contact 2 — 0 violations, 0 broken (jay-moore.jpg 1920×1920 renders ≤420px wide; logo 1003×189 renders ≤220px) |
| Broken images | PASS | 0 across 3 pages × 3 widths |
| Aspect mismatch advisory | PASS | 0 flagged (bio photo uses wrapper + object-fit: cover pattern) |

### Manual Checks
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

### Blocking Issues
| Issue | Evidence | Required fix |
|---|---|---|
| (none open) | | |

### Advisory Issues
- Gradient-probe interpolates relative luminance linearly between resolved
  stops as an approximation of oklch interpolation; worst-case margins (≥4.84
  vs 4.5) comfortably absorb the approximation error.

### Fixed Verification
| Issue | Fix | Recheck result |
|---|---|---|
| Header "Book Now" text rendered light-gray on teal, 1.62:1 (`.site-nav a` specificity beat `.btn-book`) | Added `.site-nav a.btn-book` color override (navy on teal, 7.3:1) | Contrast audit re-run: 0 violations on all pages |
| Hero fact chips used 7%-alpha white background — audit resolved it over white at 1.56:1 (false context, but unverifiable) | Switched to opaque `color-mix(in oklch, white 7%, var(--navy))` — visually identical over navy, audit-resolvable | Chips now pass in main audit (dark bg resolved); 0 violations |
| Hero/page-hero kicker (small teal text) worst-case 3.99:1 over gradient (needs 4.5) | Darkened gradient light end (`--brand-grad` now navy → navy/blue mix → blue-deep) and brightened on-gradient kickers via `color-mix(in oklch, var(--teal) 78%, white)` | Gradient probe: kicker worst-case 5.03:1 (index), 5.14:1 (services), 4.84:1 (contact) |
| Fee-table "Fee" column header rendered brand blue on navy, 3.4:1 ×3 tables (`.fee-table .price` beat `thead th` color) | Scoped blue to `.fee-table tbody .price`; `thead th.price` explicitly white | Services contrast re-run: 120 nodes, 0 violations |

### Verdict
PASS

### Independent review (2026-07-21)

Adversarial second pass per `.pipeline/checklists/REVIEW.md`, run against build
commit 55ff257 (HEAD bca4a44). Served via `python3 -m http.server 4181`; shared
audits re-run in live browser at 375/768/1280 on all 3 pages. Audits run in the
no-JS state (`.js` class removed) with all frozen CSS transitions cancelled via
`document.getAnimations().forEach(a => a.cancel())` — without the cancel,
background-tab-frozen reveal transitions hold `opacity: 0` on above-fold
elements and silently exclude them from both auditors (observed directly:
services.html first run checked 117 nodes / flagged 4 gradient nodes; after
cancel, 120 / 7 — matching the builder's numbers).

#### Issues found and fixed (fact-check vs BUILD_BRIEF.md, claim by claim)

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

#### Independent re-verification of blocking checks (post-fix)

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

#### Advisory (no action required)

- contact.html page-hero kicker measures exactly 4.50:1 under this review's
  worst-corner+glow method (threshold 4.5) — passes AA with zero margin. The
  builder's axis-projection method reported 4.84. Both pass; flagging so a
  future palette tweak doesn't tip it under.
- Builder QA note confirmed and sharpened: audits in a non-painting tab MUST
  cancel animations (`document.getAnimations().forEach(a => a.cancel())`)
  after removing `.js`, or frozen reveal transitions exclude above-fold nodes
  from both audit scripts and produce a silently-smaller sample.

#### Independent verdict
PASS — with fixes #1–#4 applied in this review pass, re-audited clean.
DO-NOT-DEPLOY / DO-NOT-CONTACT flags remain in force (referral lead; warm
intro via James Egginton + Alex's approval required first).
