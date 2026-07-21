# Build Brief — Midland Physiotherapy

Referral lead (via James Egginton, JE Sports Therapy — same building). NOT a cold
prospect. Demo must NOT be deployed or sent to anyone until James makes the
introduction and Alex approves. All facts below verified 2026-07-21 from the
business's own website.

**REBUILD 2026-07-21 (v2):** Alex reviewed the v1 3-page demo and correctly called
it out as thinner than the real site — the real site has 36 pages; ours had 3.
That comparison is why v1 failed: the whole pitch is "we do you more justice
than your current site," which cannot work from a smaller site. Alex decided,
explicitly: (1) full parity — mine all the real, patient-relevant content, not
just a 3-page skeleton; (2) "any pictures he uses we can use" — mirror his own
site's image choices rather than staying artificially photo-sparse. This brief
is now the v2 fact cache; the page plan below supersedes v1's 3-page scope.
v1's Builder QA results (below) are retained for the record but apply to the
old 3-page build, not this rebuild — QA must be re-run in full for v2.

## Contact
- Email: info@midlandphysio.co.uk — used consistently on 8+ pages (home, about, fees, physio, sports-injury, partners, collaboration, academic-support, centre-approval). **Do not use** `info@westmidlandsphysio.co.uk`, which appears exactly once, on `/independence---mobility` — almost certainly a stale/legacy address from before a rebrand. Flagged, not used.
- Email source URL: https://www.midlandphysio.co.uk/fees (also site footer, and 7 other pages)
- Rechecked date: 2026-07-21
- Phone: 0121 517 1595
- Address: Hawkstone House, Portland Mews, Leamington Spa, CV32 5HD (same building as JE Sports Therapy)

## Business State Check
- Status: still open at logged address
- Checked sources: midlandphysio.co.uk homepage + 25 subpages, sitemap.xml — all fetched 2026-07-21. Duda `PublicationDate: 'Jul 18, 2026'` (site actively republished 3 days before this brief).
- Notes: single location; booking live via Acuity (https://midlandphysiotherapy.as.me/ → HTTP 200, checked 2026-07-21).
- **Unresolved discrepancy on his own site — flag to Alex/James/Jay before this goes live, do not silently pick a side:** opening hours conflict between two clusters of his own pages. Homepage, /fees, /about, /physio, /sports-injury all say **Mon–Fri 6am–8pm, Sat 7am–2pm**. But /back-pain, /faqs, /attendance, /cancellations, /our-approach, /academic-support, /independence---mobility all say **Mon–Fri 7am–7pm, Sat 7am–1pm**. This demo uses the first (homepage/fees) version as primary since those are the two most central pages, but this is a real unresolved conflict on the source site, not a demo error — say so if asked.
- Build decision: proceed

## Page Plan — v2, supersedes v1's 3-page scope
- Scope: 9 pages (full-parity tier, per Alex's explicit decision)
- Pages:
  1. `index.html` — Home: hero, USP band, services preview, short bio teaser → links to About, CTA band. (mostly retained from v1)
  2. `about.html` — **NEW.** Jay Moore's full bio (military background, quals, career), clinic description/philosophy, HCPC/CSP membership, BNI membership, YMCA Awards Approved Centre + academic/student support (teaching side), partnership/collaboration philosophy. Consolidates /about, /meet-your-physio, /bni, /centre-approval, /academic-support, /collaboration into one coherent page rather than 6 thin ones — see Design Notes for why.
  3. `services.html` — retained from v1: full service list, fee table, insurer codes. Trimmed slightly now that condition-specific detail has moved to its own page.
  4. `conditions.html` — **NEW.** "Conditions We Treat": shoulder, knee, neck, back pain — symptoms + treatment approach for each, drawn directly from his own condition pages.
  5. `your-first-visit.html` — **NEW.** Merges /patient-journey + /your-first-appointment: step-by-step process, what to bring, what to expect, under-16 policy.
  6. `appointments-policies.html` — **NEW.** Attendance policy + cancellation policy (real £35 late-cancellation fee, 24-hour notice window) — practical trust-building content.
  7. `faqs.html` — **NEW.** Real FAQ list: general, physiotherapy-specific, sports-massage-specific.
  8. `advice.html` — **NEW.** Two short, originally-worded summaries of his real blog posts ("why physio sometimes falls short," "modern PEACE & LOVE vs RICE recovery framework") — paraphrased in our own words, not copied, per copyright practice. Mirrors his real news/blog presence.
  9. `contact.html` — retained from v1: booking panel, contact cards, hours, pre-visit info.
- Reason for extra pages: direct response to Alex's feedback that the v1 3-page site was thinner than the real 36-page site. These 9 pages surface the real depth (condition guides, patient journey, policies, FAQs, advice) that a prospective patient would actually value, without inventing anything — every fact below traces to a specific real page.
- Deliberately NOT built as separate pages (consolidated into About, or omitted) — disclosed, not a coverage gap: `/degree-classifications`, `/physiotherapy-textbooks`, `/university-application-support*` (thin, administrative, aimed at placement students not patients — not part of the patient-facing pitch); `/partners-2`, `/referrals` (appear to duplicate /partners + /collaboration, which are already covered); `/news` (listing page only — its 2 real posts are covered directly on advice.html); `/terms` (legal boilerplate, no differentiating content, not part of any other demo in this pipeline either).

## Pitch Hook
- Verified observation: His homepage still contains an unedited Duda template gallery with default captions ("City skyline", "Blurred Lines", "Birthday Sparks", "Fashion Magazine" — each ×2 in the served HTML); social icons link to bare instagram.com/facebook.com/youtube.com with no account paths; there is no contact page anywhere in the sitemap (/contact returns 404); the site's own pages disagree with each other on opening hours (see Business State Check); one page still shows a stale email domain. A clinician this credentialed (five Afghanistan tours, First Class Honours, independent prescriber, YMCA-approved teaching centre) is presented by a template with placeholder artifacts and internal inconsistencies.
- Source URL: https://www.midlandphysio.co.uk/ (served HTML, grepped 2026-07-21) + sitemap.xml

## Allowed Facts

### Carried over from v1 (unchanged, includes 2 rows added by v1's independent review)
| Fact | Source URL | Used where |
|---|---|---|
| Business name: Midland Physiotherapy | homepage | all pages |
| Tagline on site: "Specialist Physio & Sports Injury Clinic in the Midlands" | homepage | reference for tone |
| Jay Moore, Clinical Director and Advanced Practice Physiotherapist | /meet-your-physio | about |
| Post-nominals: PgDip, PgCert, BSc (Hons), HCPC, MCSP, MAACP, MAPPN | /meet-your-physio | about |
| First Class Honours degree in Physiotherapy (no university named) | /meet-your-physio | about |
| Independent prescriber; diagnostic medical ultrasound imaging qualifications | /meet-your-physio | about + services |
| Ex-military: paratrooper, commando-trained; physical training instructor; clinical rehabilitation instructor | /meet-your-physio | about |
| Five tours of duty in Afghanistan | /meet-your-physio | about |
| Postings: Army School of Physical Training, Defence Medical Rehabilitation Centre, garrison rehab centres UK + Germany, Canada, Cyprus, Poland, Dubai | /meet-your-physio | about (compress) |
| Competed in powerlifting and strongman representing British Armed Forces | /meet-your-physio | about (optional) |
| Career across NHS, armed forces, private practice, elite sport | /about, /meet-your-physio | about |
| Supported over 4,000 students and junior clinicians | /meet-your-physio | about (optional trust stat) |
| HCPC registered; Member, Chartered Society of Physiotherapy (CSP) | /about | about + footer trust band |
| Services: physiotherapy, sports injury rehab, sports massage, shockwave therapy, medical acupuncture, manual therapy, exercise therapy, injection therapy, independent prescribing, diagnostic ultrasound imaging, taping, isokinetic testing | homepage, /why-choose-us | services |
| Shockwave: acoustic waves; non-invasive, non-surgical, generally well tolerated, "minimal downtime" (avoid high-impact exercise ~48h post-session — never claim "no downtime"); typical session 10–20 min; most patients improve within 4–6 sessions; NICE-approved for MSK conditions (his site's claim); treats plantar fasciitis, Achilles tendinopathy, tennis elbow, rotator cuff tendinopathy, shin splints etc. | /shockwave-therapyf35c068c (re-verified 2026-07-21, v1 independent review) | services |
| Acupuncture: modern evidence-based adaptation of traditional acupuncture; fine, sterile needles; sessions 20–30 min; can be combined with other physiotherapy treatment (manual therapy, exercise rehab, massage) | /medical-acupuncture (re-verified 2026-07-21, v1 independent review) | services |
| Sports massage: pre-event, post-event, maintenance formats | /sports-massagef371fbbe | services |
| Fees — Physiotherapy: Assessment Only £55; Initial Assessment & Treatment £75; Treatment Session £50; Extended Treatment Session £60; Clinical Letter £25; Private Prescription £15 | /fees | services fee table |
| Fees — Shockwave: Initial Assessment & Treatment £65; Treatment Session £55 | /fees | services fee table |
| Fees — Soft Tissue: 30-Minute Sports Massage £40; 45-Minute Sports Massage £50 | /fees | services fee table |
| Payment: card or cash | /fees | services/contact |
| Insurers recognised, with provider codes: AXA PPP JM11621 · Aviva 600182748 · WPA 921480618 · Healix PHYMOOR004 · Allianz 8051659 | /fees | services (text list, no logos) |
| Hours (primary — see Business State Check): Mon–Fri 6am–8pm; Sat 7am–2pm | homepage, /fees | contact + footer |
| Appointments within 24–48 hours; same-day subject to availability; no waiting lists; self-referral welcome (no GP referral needed) | /why-choose-us, homepage | home USP band |
| Booking: online via https://midlandphysiotherapy.as.me/ (Acuity) — verified HTTP 200 | homepage, /fees | every Book CTA |
| MDT referral network incl. GP, consultant anaesthetist (pain), consultant in sport & exercise medicine, consultant podiatrist, consultant midwife, consultant nurse practitioner | /partners | about/services (disciplines only — see Do Not Claim) |
| Multi-disciplinary and functional-medicine approach; root-cause focus; personalised plans; dedicated aftercare | /about, /why-choose-us | about |

### New in v2
| Fact | Source URL | Used where |
|---|---|---|
| MSK physiotherapy definition: "assesses, diagnoses and treats injuries and conditions affecting the soft tissues, joints, muscles, tendons, ligaments, nerves, and connective tissue" | /physio | services intro |
| Physio treatment methods: hands-on (manual) treatment, stretching, exercise, advice, equipment/devices, rehabilitation, education | /physio | services intro |
| Sports-injury positioning: "as both an ex-athlete and soldier, our physiotherapist understands an athlete's expectations" | /sports-injury | conditions or services intro |
| "35+ years involvement across amateur to elite sports" (ex-athlete + military + clinical combined — a broader claim than his professional-practice years; do not merge with the disputed 16/18-years figure, see Do Not Claim) | /sports-injury | conditions or about, worded distinctly from career-years claims |
| Long-term relationships with local sports teams, athletic clubs, gyms, "Hyrox, and CrossFit communities" (no specific team/club/gym named) | /sports-injury | conditions/services tone |
| Approach philosophy, 3-phase model: Assessment → Treatment → Rehabilitation; "Clarity. Confidence. Results."; explains diagnoses "in simple, plain English" | /our-approach | about |
| Recovery philosophy: rest alone insufficient beyond initial 24-72h for severe injury; "movement is medicine"; earlier physiotherapy → quicker recovery | /our-approach | about or advice |
| Conditions — Shoulder: rotator cuff injuries, impingement, frozen shoulder, bursitis/tendonitis, dislocation/instability, arthritis, repetitive strain, referred pain from neck/upper back; treatment: manual therapy, sports massage, kinesiology taping, exercise rehab, postural/ergonomic guidance, education, electrotherapy (TENS/interferential/ultrasound), shockwave for chronic cases | /shoulder-pain | conditions.html |
| Conditions — Knee: ligament sprains/tears (ACL/MCL), meniscus tears, patellofemoral pain, ITB syndrome, runner's knee, osteoarthritis, post-surgical rehab; same treatment modality list plus biomechanical assessment | /knee-pain | conditions.html |
| Conditions — Neck: postural neck pain, muscle tension/spasm, facet joint dysfunction, whiplash, cervicogenic headaches, disc herniation w/ radiating symptoms, degenerative change; same treatment modality list | /neck-pain04007ba2 | conditions.html |
| Conditions — Back: muscle strain/ligament sprain, sciatica (nerve compression), degenerative disc issues, postural problems, spinal joint dysfunction, arthritis, sports injury/trauma; quote: "we don't just treat the symptoms, we look at the whole picture — your posture, movement patterns, lifestyle, and goals" | /back-pain | conditions.html |
| Patient journey: arrive early (registration/policies) → bring insurance details/authorisation code if applicable → full medical history taken → physical examination and movement tests → findings discussed using diagrams/anatomical models/rehab software, treatment timeframe given → GP/specialist liaison for complex cases if needed → ongoing treatment per plan → follow-up to confirm resolution | /patient-journey | your-first-visit.html |
| First appointment specifics: bring referral letters/scan reports if held; arrive 5-10 min early; friend/relative may accompany; under-16s need parent/guardian present for initial assessment (12-16 may attend follow-ups alone at clinician's discretion); some techniques can briefly worsen symptoms before relieving them | /your-first-appointment | your-first-visit.html |
| Attendance policy: arrive 5-10 min early, dressed appropriately; late-arrival handling (under 10 min: wait or reschedule; over 10 min: treated as missed, fee still due); persistent lateness/rescheduling may lead to discharge | /attendance | appointments-policies.html |
| Cancellation policy: 24+ hours' notice = no charge; under 24 hours = £35 late-cancellation fee; no-show = full appointment fee may be charged; genuine emergencies assessed individually; cancel via phone/email/online booking, not voicemail | /cancellations | appointments-policies.html |
| FAQ — parking: Birmingham site has free on-site parking; Leamington has paid street parking plus free parking within walking distance (confirms clinic operates from more than one town — see Do Not Claim, do not assert a second full clinic location beyond what's written here) | /faqs | faqs.html |
| FAQ — no GP referral required, self-referral accepted | /faqs | faqs.html |
| FAQ — first appointment: history-taking + physical assessment + initial treatment, ~30-45 min total; follow-ups up to 30 min | /faqs | faqs.html |
| FAQ — exercises typically take 6-8 weeks to show significant improvement (their stated research claim) | /faqs | faqs.html |
| FAQ — mild discomfort (1-4/10) during rehab exercise is normal; pain above 4/10 means stop/modify | /faqs | faqs.html |
| FAQ — reports/recommendations can be provided to employers with consent; referrals accepted from solicitors, insurers, surgeons, sports teams, employers, occupational health | /faqs | faqs.html |
| FAQ — sports massage: weekly/fortnightly for regular training, monthly for maintenance; avoid intense exercise 24h after; mild soreness/redness/fatigue possible, subsides within days | /faqs | faqs.html |
| BNI membership: "officially joined BNI (Business Network International)," a business-networking/referral organisation — described as building community connections and professional partnerships | /bni | about (one paragraph, not a full page) |
| YMCA Awards Approved Centre (from 1 July 2025): offers health/fitness qualifications for physiotherapists, sports therapists, fitness coaches; "we don't just treat — we also teach" | /centre-approval | about (one paragraph) |
| Academic/student support services offered: assignment/presentation guidance, exam prep, viva/OSCE prep, case study analysis, evidence-based training | /academic-support | about (one paragraph, folded in — see Page Plan) |
| Partnership/collaboration philosophy: open to working with GPs, surgeons, occupational therapists, sports teams, gym owners, personal trainers, insurers, solicitors; "collaboration leads to better care and services, stronger communities, and meaningful growth" | /collaboration | about (one paragraph) |
| Blog 1 (paraphrase only, not verbatim): 5 reasons physiotherapy sometimes underdelivers — symptom-only focus, generic programmes, unrealistic quick-fix expectations, passive patient participation, rushed appointments — and how thorough assessment/personalisation/clear timelines/collaboration/unhurried appointments address each | /the-5-biggest-reasons-physiotherapy-sometimes-doesnt-work | advice.html (original wording, ≤1 short quoted phrase) |
| Blog 2 (paraphrase only, not verbatim): evolution from RICE to POLICE to PEACE & LOVE recovery frameworks — PEACE (protection, elevation, avoid anti-inflammatories, compression, education) in days 1-3, LOVE (load, optimism, vascular activity, exercise) ongoing; modern approach treats "the injury, but also the person" | /from-rice-to-peace-love-a-modern-guide-to-soft-tissue-injury-recovery | advice.html (original wording, ≤1 short quoted phrase) |

## Do Not Claim
| Claim or uncertainty | Reason |
|---|---|
| Years of experience as a specific number | His own site conflicts: "over 16 years" (/about) vs "last 18 years" (/meet-your-physio). Use qualitative wording only. Keep the separate "35+ years" (/sports-injury) claim distinct — that's total time around sport as athlete+soldier+clinician combined, not a professional-practice-years figure; wording must not let a reader conflate the two. |
| University of Wolverhampton / "Physiotherapy Prize Award" | Only surfaced in third-party search results, not on his own site. |
| Any named partner individual (Dr K Dhanji, Dr F Duncan, Dr C Speers, Mr M Gallagher, Mrs P Evans, Mrs E Fegan) | Third parties; do not put their names in a demo. Refer to network by discipline only. |
| Stratford Town FC / Anytime Fitness / SPORTTAPE / Physio First / Physios in Sport partnerships | Logos appear on his site but no partnership wording was verified. Omit entirely. |
| Any review, rating, review count, or testimonial | None found on his site. Zero reviews in demo — no stars, no quotes. |
| "Award-winning" | Homepage says it, but no specific award is named on his site; if used at all, use only the exact unadorned phrase "award-winning" with no invented specifics. Prefer omitting. |
| Insurer logos as images (Aviva, AXA, WPA, Healix, Allianz, BHSF, Simply Health, Westfield Health) | Third-party trademarks; demo uses a plain-text insurer list instead. BHSF/Simply Health/Westfield appear as logos only with no codes — omit those three. |
| Google rating/listing, social follower counts, client volume | Not verified. |
| Any second staff member or clinic photo beyond the 2 approved v2 additions | Only Jay's headshot is a real photo of a person. See Asset Manifest for the 2 additional real images now approved (a generic stock clinical photo and an abstract brand-pattern background, both already used on his own real site). |
| `info@westmidlandsphysio.co.uk` | Stale/legacy email, appears once on one page. Always use info@midlandphysio.co.uk. |
| A single, specific opening-hours statement presented as uncontested | His own site disagrees with itself (see Business State Check). Demo uses the homepage/fees version as primary; do not claim this is the only version his site shows if asked directly. |
| A second physical clinic location (e.g. a Birmingham branch) | The FAQ mentions Birmingham parking, implying some Birmingham presence, but no Birmingham address/branch is confirmed anywhere on his site. Do not assert a second location — the demo's only confirmed address is Hawkstone House, Leamington Spa. |
| Verbatim reproduction of either blog post | Copyright practice: summarise in original wording, ≤1 short quoted phrase per post, substantially shorter than the source. |
| Presenting the YMCA-Approved-Centre/academic-support content as equally prominent to patient services | It's a real, valid trust signal (multi-disciplinary credibility) but a different business line (education) from patient treatment — keep it to one supporting section on About, not the main pitch. |

## Asset Manifest
| File | Source URL | Native size | License/credit | Watermark checked | Intended section | Copy match |
|---|---|---|---|---|---|---|
| assets/img/jay-moore.jpg | https://irp.cdn-website.com/37ce2f61/dms3rep/multi/IMG_8399.JPG (his /meet-your-physio page) | 1920×1920 | Business's own site | yes — none | About "Meet your physiotherapist" bio (inset, not full-bleed) | yes |
| assets/img/logo-white.png | https://irp.cdn-website.com/37ce2f61/dms3rep/multi/Full+Logo+-+Midland+Physiotherapy+-+White+Text.png | 1003×189 | Business's own brand mark (white-text variant — dark backgrounds only) | yes — none | header/footer on dark surfaces | yes |
| **assets/img/about-stock.jpg (NEW v2)** | https://irp.cdn-website.com/37ce2f61/dms3rep/multi/pexels-photo-20860603.jpeg (his own /about page) | 1920×1280 | Pexels stock, used by the business itself on their own site | yes — none | Generic clinical/manual-therapy image (close-up hands-on knee assessment, no identifiable face) — conditions.html or services.html supporting image. Approved by Alex explicitly ("any pictures he uses we can use") since it mirrors his own site's actual image choice, not a new invented asset. | yes — generic MSK/manual-therapy imagery matches conditions/services content |
| **assets/img/hero-bg.jpg (NEW v2)** | https://irp.cdn-website.com/37ce2f61/dms3rep/multi/MP+Web+Parallex+BG+AW.jpg (his own homepage hero) | 1754×2480 | Business's own site — this is actually his own brand's geometric shape motif (matches the logo marks) rendered large as a decorative background, not a photo of anyone | yes — none, it's an abstract brand-pattern graphic | Hero/page-hero decorative background texture on one or more pages, replacing or supplementing the current CSS-gradient-only hero treatment | yes — literally his own brand shapes |

## Design Notes
- Palette: from his real logo — royal blue #3860d8 (primary), periwinkle #6888f8, teal #38b0d0; near-black navy for text surfaces; off-white ground. Distinct from JE Sports Therapy demo. Derive tints/shades with color-mix()/oklch(from ...); brand gradients in oklch.
- Image layout pattern: wrapper cover-fill for jay-moore.jpg (square 1920×1920 — inset card, never full-bleed). about-stock.jpg (1920×1280, landscape, generic clinical close-up) can run larger/inset on conditions.html or services.html — still not full-bleed hero given it's a stock photo, not a real clinic photo. hero-bg.jpg (1754×2480, portrait, abstract brand pattern) is a decorative background layer, not a content image — use as a low-opacity/blended background texture behind hero or section content, not as a standalone photo.
- Consolidation choice (disclosed, not a gap): BNI, YMCA-Approved-Centre, academic-support, and collaboration/partnership content are real but each individually thin — folded into short sections on about.html rather than built as 4 separate near-empty pages. This keeps the 9-page structure meaningful rather than padded.
- Risk notes: fee-table and insurer-code overflow checks from v1 still apply. New risk: conditions.html and faqs.html are long-form text pages — use `<details>/<summary>` for FAQ entries per AGENTS.md (long-form, genuinely benefits from progressive disclosure — this is the documented exception to "don't hide essential content," since FAQs are optional-depth by nature, not a fact a visitor came specifically to find like pricing or credentials). Conditions.html should NOT hide symptoms/treatment behind interaction — keep those as plain visible content, one section per condition. Advice.html must read as clearly original writing, not a copy-paste of his blog — re-verify this specifically in review.

## Builder QA (v1 — 3-page build, superseded, retained for record only)
- Contrast: PASS — 0 violations on all 3 pages (76/120/56 nodes at 1280px; re-run at 375px: 77/120/57). 7 gradient-backed nodes per gradient page verified numerically via stop-interpolation probe; worst case 4.84:1 vs 4.5 threshold. 4 real violations found and fixed during build (header Book Now specificity, hero chips alpha bg, on-gradient kicker, fee-table thead price color) — see QA_REPORT.md Fixed Verification.
- Upscale mobile: PASS — 375px, 0 violations / 0 broken (index 3 imgs, services 2, contact 2)
- Upscale tablet: PASS — 768px, 0 violations / 0 broken
- Upscale desktop: PASS — 1280px, 0 violations / 0 broken (jay-moore.jpg 1920×1920 renders ≤420px; logo ≤220px)
- Broken images: PASS — 0 across 3 pages × 3 widths
- Manual checks: PASS — no doc-level or element-level overflow at 375px with real longest strings; no text over photos; no-JS state fully visible; reveal pre-check correct; nav works; 13 booking CTAs correct; tel/mailto real; zero placeholder text; zero fabricated claims. Verdict: PASS — see QA_REPORT.md (v1).

## Builder QA (v2 — 9-page rebuild, complete 2026-07-21)
- Contrast: PASS — 0 violations, final run. 2,253 text nodes checked across 9 pages × 3 widths (375/768/1280). Gradient+hero-bg.jpg backgrounds on every hero/page-hero (needsManualCheck, 130 nodes) verified via real-rendered-pixel sampling (not math approximation) — 0 failures, worst case 6.35:1 vs 4.5:1 required.
- Upscale mobile: PASS — 21 imgs across 9 pages, 0 violations / 0 broken / 0 aspect mismatches
- Upscale tablet: PASS — same 21 imgs, 0 violations / 0 broken
- Upscale desktop: PASS — same 21 imgs, 0 violations / 0 broken
- Broken images: PASS — 0 across 9 pages × 3 widths (63 image loads)
- Manual checks: PASS — real-longest-string overflow 0 (fee tables, insurer codes, all 8 FAQ questions incl. both 64-char longest, condition headings, footer/contact cards); text-on-photo legibility PASS (hero-bg.jpg verified via pixel-accurate contrast, about-stock.jpg laid out side-by-side with 0 text-overlap so no scrim needed); mobile 375px 0 overflow; JS-disabled FAQ `<details>` content confirmed present in DOM (all 8, native disclosure, zero JS dependency); reveal pre-check + mobile nav toggle + nav dropdown all verified working; 30 booking CTAs correct, 0 stale-email hits, 0 placeholder text; Do Not Claim table independently grep-swept clean (westmidlandsphysio, Wolverhampton, named partners, 3rd-party partnerships, reviews/testimonials, "award-winning", specific years-number, Google ratings — all 0 hits; "Birmingham" appears exactly once, confined to its sourced FAQ answer). advice.html: original prose, 1 short sourced quote total (6 words), titles reworded from source slugs, substantially shorter than a real blog post.
- **3 real bugs found and fixed during this pass** (all at the shared CSS level, full sweep re-run clean after each): (1) about.html's "Meet Jay" section reused v1's dark-background text colors on a light section — 1.47–2.39:1, fixed by splitting `.postnominals`/`.cred-list li`/`.bio-figure figcaption` into light-default + `.section-dark` override, same pattern as `.kicker`; (2) `.step-num`/`.card-icon` white text on a blue→teal gradient measured 2.68–2.75:1, darkened to blue-deep→navy-2; (3) nav dropdown chevron (▾ character) rendered as a near-invisible dot in this font stack, replaced with a CSS border-drawn triangle.
- Full evidence: QA_REPORT.md "v2 Build QA" section.
