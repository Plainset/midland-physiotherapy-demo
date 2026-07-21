# Pipeline Status

Operational handoff only. `LEADS.md` and `OUTREACH_LOG.md` remain the source of truth.

- Current phase: v2 BUILD + v2 REVIEW both complete (2026-07-21). The 9-page
  rebuild (per BUILD_BRIEF.md's "Page Plan — v2") passed both its own builder
  QA (QA_REPORT.md "v2 Build QA" section) and an independent adversarial
  review (QA_REPORT.md "Independent review — v2" section, run per
  `.pipeline/checklists/REVIEW.md`) — verdict PASS, 0 blocking issues on
  either pass. The independent review re-ran both shared audits live across
  all 9 pages × 375/768/1280 (0 violations, numbers matched the builder's
  claims exactly), re-verified all 3 builder-claimed bug fixes independently
  rather than trusting the report, fact-checked every claim on every page
  (including meta/title/alt/aria text) against BUILD_BRIEF.md, and directly
  fetched both real blog posts to verify advice.html doesn't reproduce their
  structure or wording. One advisory-only, non-blocking note logged (a single
  6-word quoted phrase in advice.html couldn't be fully cross-checked against
  the live source's exact current wording) — see QA_REPORT.md for detail.
- Last trusted commit: this commit (v2 9-page rebuild + independent review
  fixes/evidence) — see `git log` for the hash. Prior trusted state was
  66a5a5b (v2 build, builder-QA-only). Before that, bc21977 (v1's last
  commit, 3 pages, now superseded).
- Known untrusted state: none on disk — all 9 pages are v2, independently
  reviewed clean (0 contrast/upscale/overflow/broken-image/link violations
  across all 9 pages × 375/768/1280, both new v2 images visually confirmed
  content-accurate). Fully trusted per this pipeline's standard two-phase
  BUILD/REVIEW pattern.
- Next exact action: HOLD. Do not deploy or contact. This is a referral lead
  via James Egginton (JE Sports Therapy) — needs James's intro AND Alex's
  explicit approval of the rebuilt v2 scope before FIX+DEPLOY+DRAFT can run.
  Once both are given, proceed per AGENTS.md steps 6–7 (new GitHub repo under
  Plainset, enable Pages, confirm live, then draft outreach — though outreach
  here is the warm-intro path, not cold email, since DO NOT CONTACT is a
  standing flag for this lead specifically).
- Deploy URL: NONE — do not deploy. Referral lead via James Egginton; nothing
  goes public or gets sent until James makes the intro and Alex approves.
- Outreach state: DO NOT CONTACT. No email, no call. Warm-intro path only.
- Flags for Alex: £450 build / £25 month Care+ pricing already agreed for
  this referral (per Alex, 2026-07-21). v2 rebuild was triggered by Alex's
  own live review of v1 (correctly rejected as thinner than the real
  36-page site) — v2 now covers 9 pages of real, sourced patient-facing
  content instead of v1's 3-page skeleton, and has now cleared independent
  review too; worth Alex re-reviewing the rebuilt scope live before it goes
  anywhere near James/the client, since that's the same step that caught the
  v1 thinness issue in the first place — QA passing isn't a substitute for
  Alex's own judgment call on the pitch.
