# Sources — stability-rule-simulation

All paths are absolute as of 2026-12-02. The primary simulation report, JSON, specs, reviews, and changelog were read directly. No new experiment, model call, file edit to source artifacts, commit, or publication was performed for this draft.

## Primary artifacts

| Artifact | Path | Used for |
| --- | --- | --- |
| Power simulation report | `pi-rsi/v3_staging/crp6_design_20261201/POWER_SIM.md` | Legacy 100% `UNSTABLE`, exact binomial arithmetic, 5-run result, item-count sensitivity, SPEC_V2 calibration and `NOT_ASSESSABLE`, assumptions |
| Simulation results | `pi-rsi/v3_staging/crp6_design_20261201/power_sim_results.json` | `p_unstable`, `p_v2_unstable`, `p_v2_not_assessable`, `mean_v2_low_info`, `mean_max_cell_range` per scenario; `v2_thresholds` |
| Simulation code | `pi-rsi/v3_staging/crp6_design_20261201/power_sim.py` | Implemented rules, scenario definitions, seeds, V2 thresholds; cited through `POWER_SIM.md`, not re-run |
| SPEC V3 | `pi-rsi/v3_staging/crp6_design_20261201/SPEC_V3.md` | Retirement of `UNSTABLE` as a top-level label; non-gating diagnostic; `NOT_ASSESSABLE` descriptive only |
| SPEC V4 | `pi-rsi/v3_staging/crp6_design_20261201/SPEC_V4.md` | Preservation of the V3 non-gating decision; per-task `NOT_ASSESSABLE` |
| SPEC V5 | `pi-rsi/v3_staging/crp6_design_20261201/SPEC_V5.md` | Preservation of the non-gating decision; pending freeze gates G1/A6/G2; docs-only status |
| SPEC V5 changelog | `pi-rsi/v3_staging/crp6_design_20261201/SPEC_V5_CHANGELOG.md` | Rev 2 scope: four P2 notation residuals; no numbers changed |
| Review of V2 | `pi-rsi/v3_staging/crp6_design_20261201/CRP6_REVIEW_V2.md` | P0-1: `T = max Q_c` blind to the motivating 60pp swing; `0,6,6` and `0,0,6` examples |
| Review of V5 Rev 1 | `pi-rsi/v3_staging/crp6_design_20261201/CRP6_REVIEW_V5_REV1.md` | GO verdict; no remaining P0/P1; four non-blocking P2 residuals |
| 30-day review | `<local>/Documents/GitHub/_blog_drafts/MAGPIE_30D_REVIEW.md` | Timeline entry: V5 Rev 2 “CLEAN,” numbers unchanged, no experiment run; blog candidate framing |

## Key line anchors

These are the exact ranges used by `FACT_CHECK.md`.

- `POWER_SIM.md:3-7` — status, date, script, seed, 2,000 panels, 10,000 bootstrap; design arithmetic, not model evidence.
- `POWER_SIM.md:13-18` — bottom line: 100% legacy `UNSTABLE`; V2 0.85%/1.10% and 51.65%/99.95% `NOT_ASSESSABLE`.
- `POWER_SIM.md:26-33` — 8 tasks, 10 items, 4 test arms, exact arm, primary endpoints.
- `POWER_SIM.md:37-53` — generative model: baselines, 20–32pp effects, item heterogeneity, constant-rate null.
- `POWER_SIM.md:67` — priority order `INVALID > GUARD_FAILURE > UNSTABLE > ...`.
- `POWER_SIM.md:77` — literal `UNSTABLE` predicate.
- `POWER_SIM.md:98-108` — main stability table; 2,000/2,000 in every scenario; exact binomial cross-check.
- `POWER_SIM.md:110-134` — per-cell exact arithmetic; 77.62%, 1 − 1.6×10⁻²¹, mean range 2.643 successes (26.4pp; report prints 26.5pp); 0/6–6/6 caveat; 8-cluster bound.
- `POWER_SIM.md:136-146` — sign-flip clause and the “does not show the real model is stable” caveat.
- `POWER_SIM.md:154-166` — final label distribution: 100% `UNSTABLE`, all substantive labels 0.
- `POWER_SIM.md:228-237` — 3 vs 5 runs; 100% `UNSTABLE`; 52.2pp → 59.5pp mean max range.
- `POWER_SIM.md:239-247` — equal-total 5×6; 75.4pp mean max range.
- `POWER_SIM.md:314-333` — item-count sensitivity: n=100 → 39.7% at p=.5; ≈200/cell for <1%; 5% threshold at n=10 is 80pp.
- `POWER_SIM.md:350-360` — assumptions and limitations; synthetic, illustrative baselines, no model-behavior claim.
- `POWER_SIM.md:419-425` — V2 `Q_c`, `T`, `τ`, `LOW_INFO`, 25% `NOT_ASSESSABLE` rule.
- `POWER_SIM.md:429-438` — V2 null calibration table: 0.85%/1.10%; conditional 1.76%/1.46%; 51.65% null `NOT_ASSESSABLE`.
- `POWER_SIM.md:440-460` — V2 effect table: 99.95% `NOT_ASSESSABLE`; 0.05% cap; 3.35% at true 20pp; 5×6 arithmetic.
- `POWER_SIM.md:506-514` — V2 conclusions: calibrated `τ`, blocking `LOW_INFO`, do not freeze V2 §6 as written.
- `POWER_SIM.md:546-554` — V2 addendum limitations; design arithmetic, not model evidence.
- `SPEC_V3.md:6-17` — delta table: `UNSTABLE` retired; `NOT_ASSESSABLE` removed from priority; legacy rule retired.
- `SPEC_V3.md:66` — `NOT_ASSESSABLE` descriptive only; no `STABLE`/`PARTIALLY_STABLE`.
- `SPEC_V3.md:68-85` — non-gating diagnostic, permutation max-statistic, variance components, statuses, positive control.
- `SPEC_V4.md:18` — V3 non-gating decision preserved.
- `SPEC_V5.md:3` — docs only; G1, A6, G2 pending, not satisfied.
- `SPEC_V5.md:17` — V4 non-gating decision preserved.
- `SPEC_V5.md:64` — `NOT_ASSESSABLE` per task, descriptive only.
- `SPEC_V5_CHANGELOG.md:3` — Rev 2 docs-only; no power number, threshold, constant, call count, or yield changed.
- `SPEC_V5_CHANGELOG.md:64-70` — numbers unchanged; no remaining P2 from Rev 1; residual risks are disclosures, not text defects.
- `CRP6_REVIEW_V2.md:9` — P0-1: `0,6,6` gives `Q_c=10.0 < 12.92`; `0,0,6` is `LOW_INFO`.
- `CRP6_REVIEW_V5_REV1.md:3` — GO; no new P0/P1.
- `CRP6_REVIEW_V5_REV1.md:25` — no remaining P0/P1.
- `MAGPIE_30D_REVIEW.md:24` — V5 Rev 2 CLEAN; numbers unchanged; no experiment run.
- `MAGPIE_30D_REVIEW.md:56` — candidate framing and the 51.65% null `NOT_ASSESSABLE` number.

## JSON fields used

From `power_sim_results.json`:

- `scenarios.null_3.p_unstable = 1.0`
- `scenarios.effect_3.p_unstable = 1.0`
- `scenarios.null_5.p_unstable = 1.0`
- `scenarios.effect_5.p_unstable = 1.0`
- `scenarios.null_3.mean_max_cell_range = 0.54505` (54.5pp)
- `scenarios.effect_3.mean_max_cell_range = 0.52185` (52.2pp)
- `scenarios.null_5.mean_max_cell_range = 0.6121` (61.2pp)
- `scenarios.effect_5.mean_max_cell_range = 0.5952` (59.5pp)
- `scenarios.null_3.p_v2_unstable = 0.0085`
- `scenarios.null_5.p_v2_unstable = 0.011`
- `scenarios.null_3.p_v2_not_assessable = 0.5165`
- `scenarios.effect_3.p_v2_not_assessable = 0.9995`
- `scenarios.effect_at_20_3.p_v2_not_assessable = 0.965`
- `v2_thresholds.tau_3 ≈ 12.923`, `tau_5 ≈ 17.474894`, `low_info_min = 2`, `not_assessable_fraction = 0.25`

`mean_max_cell_range` is stored as a proportion; the post multiplies by 100 and reports pp.

## Scope notes

- The panels are synthetic Bernoulli draws. The post makes no claim about any real model's follow rates, item clustering, serving noise, or effect sizes.
- The 100% legacy result is conditional on the rule as implemented and the simulated panel shapes (8 tasks × 10 items × 4 test arms at 3 or 5 runs; equal-call 5×6). A different rule, item count, or cell-rate distribution can change it.
- The V2 percentages are conditional on the illustrative baselines `B = [.55,.45,.25,.30]`, the 20–32pp family effects, item logit-normal SD 0.55, item-effect SD 8pp, and 0% `other`. Different baselines shift `LOW_INFO` and `NOT_ASSESSABLE`.
- “V5 Rev 2 clean” is a review/documentation status: GO with no P0/P1 text defects. It is not a statement that the design has passed its freeze gates (G1/A6/G2 are pending) or produced empirical evidence.
- No API calls, no model runs, no new simulation, no edits to the cited artifacts, and no commit/push/publish were made for this blog package.
