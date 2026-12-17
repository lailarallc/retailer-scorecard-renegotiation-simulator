# Retailer Scorecard & Renegotiation Simulator — Current Work Plan

The current arc of work. Updated when the arc changes, not every
session. For session-by-session state, see HANDOFF.md.

---

## Goal

Build a deployed, self-explanatory interactive portfolio piece that
reveals which retailers actually make money after full cost attribution,
lets the user renegotiate terms via interactive levers to find a fix or
walk-away line, and models the redeployment consequence of dropping an
unprofitable account — all on synthetic Cinderhaven data, with the
Python cost-allocation engine built as a clean importable component for
the Question Engine Q1.

## Why this arc, why now

This is a high-value portfolio piece that compounds with shipped work
(Deduction Recovery, Where the Money Comes From) and directly supplies
the Question Engine Q1 verdict logic. The Question Engine is ~2–3 weeks
out (as of 2026-06-03), so the reusable component needs to be designed
now, not retrofitted later.

## Business question this arc answers

Which of your retail partners actually make you money after deductions,
trade spend, working-capital drag, compliance labor, swell, and
logistics are attributed — and what happens if you renegotiate terms or
walk away and redeploy?

## Scope (from /clarify — 2026-06-03)

**In scope:**
- Animated D3 ranking flip (gross revenue vs. true contribution) as hook
- Six cost layers fully modeled: deductions, trade spend, working-capital
  drag, labor overhead, swell/returns, logistics variance
- Interactive renegotiation simulator with levers per cost component,
  negotiability tags, and realistic ranges
- Redeployment math with capacity constraint sliders (CEO can adjust
  absorption assumptions per retailer)
- Trajectory view (24-month projection of compounding loss)
- Methodology panel (transparent, auditable breakdown)
- Python cost-allocation engine as clean importable component (for Q1)
- Self-explanatory UI — must land without narration for cold portfolio visitors
- Synthetic Cinderhaven data; gaps in platform schema get filled
- Deployment on Cloudflare Pages (static SPA)

**Out of scope:**
- Predicting buyer behavior or negotiation tactics
- Cross-industry generalization beyond specialty food retail
- Client data cleanup automation
- Rebuilding Where the Money Comes From (channel-level contribution)
- DTC-only or enterprise SaaS scenarios

## Tasks

Work in vertical slices — one section/feature end-to-end before moving
to the next. Visualizations get reviewed in their own slice, not
deferred to a polish phase.

- [x] Run /clarify to scope the work
- [x] Run /office-hours to stress-test the idea (green light)
- [x] Run /plan-ceo-review for product gate (ship it)
- [x] Run /plan-eng-review for architecture gate (sound)
- [x] /ce:brainstorm — requirements doc written
- [x] /ce:plan — implementation plan written + doc review (5 agents)
- [x] Address P1 doc review findings before building
- [x] Build U1: Cinderhaven schema audit + synthetic retailer profiles
- [x] Build U2: Python cost-allocation engine (test-first, 16 tests)
- [x] Build U3: Frontend scaffold + TypeScript engine (cross-validated)
- [x] Build U4: Ranking visualization with animated flip
- [x] Build U5: Entry point + navigation + methodology panel
- [x] Build U6: Renegotiation simulator with trajectory
- [x] Build U7: Walk-away toggle + redeployment view
- [x] Build U8: Design polish + Cloudflare Pages deployment
- [x] /ce:review — 10-agent review, 29 fixes applied and redeployed

## Definition of done for this arc

- [x] Deployed interactive tool on Cloudflare Pages accessible from portfolio
- [x] Visitor sees gross-vs-true ranking with animated inversion
- [x] Methodology panel explains all six cost layers transparently
- [x] Renegotiation levers with negotiability tags reshuffle rankings live
- [x] Redeployment math with capacity constraint sliders shows consequence
- [x] Trajectory view shows 24-month compounding loss projection
- [x] Python cost-allocation engine importable by Question Engine Q1
- [x] All data sourced from Cinderhaven platform (gaps filled)
- [x] UI fully self-explanatory without narration

---

## Active arc: Improvement pass 2026-12-16

**Goal:** Improvement pass: fix the trajectory labelling, test the untested suites in CI, bound client-mode rate inputs, refresh stale docs.

**Why this arc, why now:** Project improvement review on 2026-12-16 (batch /improve, no owner interview). Owner concerns taken from the 2026-09-23 audit: trajectory labels read ~12x too large; CI never ran Vitest or the engine tests and deploy was ungated; client mode accepted 25 for 0.25; README and HANDOFF stale.

**Tasks:**
- [x] Relabel the trajectory as annualized run-rate contribution on every surface (0fe3792)
- [x] Flag client-mode rate columns above 1.0 (c153a13)
- [x] Add tests.yml (pytest tree, validate_calculations, ESLint, Vitest); Vitest gate in deploy.yml (6e3f2a9, fb0b619)
- [x] Fix client-mode.yml stale version comment and per-repo secret hint (2c6ebbd)
- [x] README: test counts, Workers deploy, clone URL (fb9d0a9, d4fdac3)
- [x] ce-code-review fixes: tighter TrajectoryChart test, rate boundary tests, INPUT-SPEC paragraph (6a4c4a4, 90cd77e, eff7864)

**Out of scope:**
- Rescaling trajectory values to true monthly figures (moves live figures and the Q1 engine API; owner call).
- Blocking, rather than warning, on out-of-range rates (needs an error-severity option in engagement-template).
- npm audit: 28 dev-only advisories (0 in production deps); fixing means upgrading packages, which this batch does not do.
- README "Python 3.13" vs CI 3.12 (pre-existing; both work).
- CLAUDE.md "Stack is TBD" section is stale (stack is React/Vite/TS/D3 + Python engine); left for the owner since CLAUDE.md edits were not in this pass.

**Definition of done:**
- No surface in the diff calls a trajectory point a month's contribution; TrajectoryChart.test.tsx passes.
- A deductions_rate of 25 produces an out-of-range finding in the scorecard; 1.0 and growth 1.5 do not.
- tests.yml runs the full pytest tree, validate_calculations.py, ESLint and Vitest; all pass locally (30 pytest, 91 Vitest).

---

## Arc history

When an arc completes, archive its goal, completion date, and outcome
here. Then start a new arc above. Provides continuity without bloating
the active plan.

### 2026-06-03 — Retailer Scorecard & Renegotiation Simulator
- Outcome: Shipped to retailer-scorecard.lailarallc.com. 6 retailers,
  animated ranking flip, renegotiation simulator with 5 levers +
  trajectory, walk-away + redeployment view, methodology panel. Python
  cost engine importable by Q1. 93 tests. /ce:review complete (29 fixes).
  /ce:compound complete — `docs/solutions/architecture-patterns/dual-engine-cross-validation-2026-06-03.md` written.
- Tag: (pending)

---

## Improvement history

Track when this project was reviewed and improved via /improve.
Each entry records what was found, what was fixed, and when to
check again.

<!-- Entries are added by /improve — don't delete this section -->

### 2026-06-04 — Improvement pass
- **Trigger:** User-initiated, first /improve on this project
- **What was reviewed:** Code quality (ESLint, TypeScript), project structure, Python dependencies, security (10-point OWASP audit), git hygiene, README, project health tracker
- **What was fixed:**
  - Added requirements.txt for Python engine dependencies
  - Fixed 2 ESLint errors: setState-in-effect in useAnimatedNumber.ts (rAF pattern) and RedeploymentView.tsx (removed redundant cleanup effect)
  - Fixed 2 ESLint warnings: unstable useMemo deps in SimulatorView.tsx (wrapped overrides in useMemo)
  - Removed orphan src/ directory (contained only boilerplate CLAUDE.md, no code)
  - Added Cloudflare Pages security headers (_headers file: CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy)
  - Fixed Postgres DSN password encoding in export_data.py (keyword args instead of string interpolation)
  - Updated project health tracker (dep audit: yes, 0 npm vulnerabilities)
- **Deferred:** Cloudflare API token rotation (manual action, flagged to user). Ranking chart CONTAINER_WIDTH hardcode (cosmetic, viewBox handles scaling). AppView type rename (correct for usage, not worth renaming per project rules).
- **Next review:** 2026-07-04

### 2026-09-23 — Audit (health check only)
- **Findings:** 1 critical, 3 important, 4 nice-to-have
- **Top concerns:** The live 24-month trajectory chart labels points M1–M24 but each point is an annualized contribution (projectTrajectory / project_trajectory scale annual revenue), so the "monthly" figures read ~12x too large. CI never runs the 87 Vitest tests or the engine unit tests and deploy is not gated on tests; client mode accepts rate columns with no upper bound (25 instead of 0.25 passes preflight). README, HANDOFF (last entry 2026-06-25) and this file's review date are stale. Automated /security-review, /ce:review and data-science-reviewer replaced by a manual pass.
- **Action taken:** Audit only — no fixes this session
- **Next review:** 2026-12-22

### 2026-12-16 — Improvement pass
- **Trigger:** scheduled review (batch /improve; due 2026-12-22; first full pass since 2026-06-04)
- **What was reviewed:** workflow files, code, tests, CI workflows, dependencies (npm audit), README, secrets (gitleaks history + tree), ce-code-review (6 reviewers), manual security and data review
- **What was fixed:** trajectory relabelled as annualized run-rate; client-mode rate columns capped at 1.0 (warning); new tests.yml + Vitest gate in deploy; client-mode.yml stale comment and secret hint; README counts/stack/clone URL; review-driven test tightening; INPUT-SPEC note
- **Deferred:** monthly rescale of trajectory (owner); blocking on out-of-range rates (engagement-template); dev-dependency advisories; CLAUDE.md stack section
- **Next review:** 2027-01-13

