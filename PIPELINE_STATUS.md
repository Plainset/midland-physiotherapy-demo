# Pipeline Status

Operational handoff only. `LEADS.md` and `OUTREACH_LOG.md` remain the source of truth.

- Current phase: v2 BUILD complete (2026-07-21), awaiting v2 REVIEW. The 9-page
  rebuild (per BUILD_BRIEF.md's "Page Plan — v2") is built and has passed its
  own builder QA — see QA_REPORT.md "v2 Build QA" section and BUILD_BRIEF.md's
  "Builder QA (v2)" section for exact evidence. This is the builder's own
  pass, not an independent review — treat it as unverified until a second
  agent runs REVIEW per `.pipeline/checklists/REVIEW.md` (same two-phase
  pattern v1 used).
- Last trusted commit: this commit (v2 9-page rebuild: index/about/services/
  conditions/your-first-visit/appointments-policies/faqs/advice/contact.html
  + expanded shared stylesheet + QA docs) — see `git log` for the hash. Prior
  trusted state was bc21977 (v1's last commit, 3 pages, now superseded).
- Known untrusted state: none on disk — all 9 pages are v2, builder-QA-clean
  (0 contrast/upscale/overflow/broken-image violations across all 9 pages ×
  375/768/1280, 3 real bugs found and fixed during the QA pass — see
  QA_REPORT.md). Still needs an independent REVIEW pass before it's fully
  trusted, per this pipeline's standard two-phase pattern.
- Next exact action: run REVIEW phase (adversarial second pass, independent
  fact-check of every claim against BUILD_BRIEF.md's Allowed Facts / Do Not
  Claim tables, independent contrast+upscale re-audit) per
  `.pipeline/checklists/REVIEW.md`. Only after REVIEW passes: HOLD for
  James Egginton's intro + Alex's explicit approval before FIX+DEPLOY+DRAFT.
- Deploy URL: NONE — do not deploy. Referral lead via James Egginton; nothing
  goes public or gets sent until James makes the intro and Alex approves.
- Outreach state: DO NOT CONTACT. No email, no call. Warm-intro path only.
- Flags for Alex: £450 build / £25 month Care+ pricing already agreed for
  this referral (per Alex, 2026-07-21). v2 rebuild was triggered by Alex's
  own live review of v1 (correctly rejected as thinner than the real
  36-page site) — v2 now covers 9 pages of real, sourced patient-facing
  content instead of v1's 3-page skeleton; worth Alex re-reviewing the
  rebuilt scope before it goes anywhere near James/the client.
