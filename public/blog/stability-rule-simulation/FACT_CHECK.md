# FACT_CHECK — 先模拟你的稳定性规则：100% UNSTABLE 不是数据，是设计

Base directory for all relative paths below:
`pi-rsi/v3_staging/crp6_design_20261201/`

Status definitions:

- **VERIFIED** — directly supported by the cited artifact.
- **CONTEXT** — true but needs the stated qualification; not a standalone result.
- **CORRECTED** — a common reading is wrong; the cited artifact says otherwise.
- **UNSUPPORTED** — no artifact supports the statement.

| # | Claim | Status | Exact source |
| ---: | --- | --- | --- |
| 1 | The simulated panel is 8 tasks (4 structural families × 2 surface isomorphs) × 10 items × 4 test arms, plus a separate 10-call exact arm per task × run; 3 runs produce 32 task × syntax × punctuation cells. | **VERIFIED** | `POWER_SIM.md:26-33`; `POWER_SIM.md:98-101` |
| 2 | The legacy `UNSTABLE` rule fires if any of the 32 cells has a between-run range ≥20pp, or any primary effect changes sign across runs with a between-run difference ≥10pp; it supersedes the substantive labels. | **VERIFIED** | `POWER_SIM.md:67`; `POWER_SIM.md:77` |
| 3 | The simulation used 2,000 synthetic panels per scenario, 10,000 item-clustered bootstrap resamples per panel, master seed 20261201, Python stdlib only, and no API calls or model experiments. | **VERIFIED** | `POWER_SIM.md:3-7`; `POWER_SIM.md:367-382` |
| 4 | Under the strict constant-rate null at 3 runs, `P(UNSTABLE) = 100.0%` (2,000/2,000 panels). | **VERIFIED** | `POWER_SIM.md:100`; `POWER_SIM.md:108`; `power_sim_results.json` → `scenarios.null_3.p_unstable = 1.0` |
| 5 | Under the fixed 20–32pp effect at 3 runs, `P(UNSTABLE) = 100.0%` (2,000/2,000 panels). | **VERIFIED** | `POWER_SIM.md:101`; `POWER_SIM.md:108`; `power_sim_results.json` → `scenarios.effect_3.p_unstable = 1.0` |
| 6 | At 5 runs the rule still fires in 2,000/2,000 panels; in the fixed-effect scenario the mean maximum cell range rises from 52.2pp to 59.5pp. | **VERIFIED** | `POWER_SIM.md:104-105`; `POWER_SIM.md:234-235`; `POWER_SIM.md:237` |
| 7 | With the `UNSTABLE` override, the final label distribution is 100% `UNSTABLE` and 0% for `REPLICATION`, `REVERSAL`, `FAILURE`, and `INCONCLUSIVE` in the null, effect, over-dispersed, 5-run, and negative-control scenarios. | **VERIFIED** | `POWER_SIM.md:154-166` |
| 8 | At p≈.5, one cell's 3-run range is ≥20pp with probability 77.62%, and the maximum over 32 cells fires with probability 1 − 1.6×10⁻²¹; the exact mean range of three Binomial(10,.5) draws is 2.643 successes = 26.4pp (the report prints 2.65/26.5), already above the 20pp threshold. | **VERIFIED** | `POWER_SIM.md:108`; `POWER_SIM.md:123`; `POWER_SIM.md:134`; independently recomputed by exact enumeration |
| 9 | At p=.05, the per-cell probability is 20.87% and the 32-cell design probability is 99.94%; only a panel whose cells are all at the floor or ceiling (p<.02 or p>.98) has a material chance of avoiding `UNSTABLE`. | **VERIFIED** | `POWER_SIM.md:118`; `POWER_SIM.md:132` |
| 10 | The 100% result is not an artifact of treating all 32 cells as independent: with perfect within-task correlation and only 8 independent task clusters, the p=.5 probability is still 99.9994%. | **VERIFIED** | `POWER_SIM.md:132` |
| 11 | A 100% `UNSTABLE` result means the real model's runs are unstable. | **CORRECTED** | `POWER_SIM.md:146` and `POWER_SIM.md:350-360`: the simulation shows the rule is certain to fire under a constant-rate null; it cannot distinguish real instability from n=10 binomial noise. The 100% is a property of the rule, not behavioral evidence. |
| 12 | Five runs fix the stability failure. | **CORRECTED** | `POWER_SIM.md:237`: `P(UNSTABLE)` stays 100.0% and the mean maximum cell range increases from 52.2pp to 59.5pp; the range of more draws is stochastically larger. |
| 13 | The equal-call 5×6 design is a better stability design; raising items per cell to 50–100 alone fixes the rule. | **CORRECTED** | `POWER_SIM.md:243-247`: 5×6 has a mean maximum cell range of 75.4pp; `POWER_SIM.md:320-331`: at n=100, p=.5 the 20pp rule still has 39.7% family-wise false firing, and ≈200 items/cell is needed for <1%. |
| 14 | SPEC_V2 replaces the raw range with `T = max Q_c`, `τ = 12.923` (3 runs) / `17.475` (5 runs), excludes cells with `n·p̂·(1−p̂) < 2` as `LOW_INFO`, and returns `NOT_ASSESSABLE` when more than 25% of the 32 cells are `LOW_INFO`. | **VERIFIED** | `POWER_SIM.md:419-425`; `power_sim_results.json` → `v2_thresholds` |
| 15 | Under the constant-rate null, SPEC_V2's `P(UNSTABLE)` is 0.85% at 3 runs and 1.10% at 5 runs; conditional on being assessable, 1.76% and 1.46%. | **VERIFIED** | `POWER_SIM.md:433-436`; `power_sim_results.json` → `scenarios.null_3.p_v2_unstable = 0.0085`, `scenarios.null_5.p_v2_unstable = 0.011` |
| 16 | SPEC_V2 makes 51.65% of 3-run null panels and 99.95% of primary-effect panels `NOT_ASSESSABLE`; under its rank-2 priority, at most 0.05% of effect panels (1/2,000) can reach a substantive label, and the cap is 3.35% even at a true 20pp effect. | **VERIFIED** | `POWER_SIM.md:433`; `POWER_SIM.md:444`; `POWER_SIM.md:451`; `POWER_SIM.md:459`; `power_sim_results.json` → `scenarios.effect_3.p_v2_not_assessable = 0.9995` |
| 17 | The 0% `UNSTABLE` reported for SPEC_V2 effect panels is evidence of stability. | **CORRECTED** | `POWER_SIM.md:455`: the 0% “is therefore vacuous: it reflects the test not being assessable, not evidence of stability.” |
| 18 | SPEC_V2's stability test cannot be used at n=6: the maximum possible `n·p̂·(1−p̂)` is 1.5 < 2, so every cell is `LOW_INFO` and every 5×6 panel is `NOT_ASSESSABLE`. | **VERIFIED** | `POWER_SIM.md:460` |
| 19 | SPEC_V3 retires `UNSTABLE` as a top-level label and turns run heterogeneity into a non-gating diagnostic (exact conditional permutation max-statistic plus variance components); `NOT_ASSESSABLE` is descriptive only, and every substantive label is a claim about the 3-run average, not a latent stable rate. | **VERIFIED** | `SPEC_V3.md:10-11`; `SPEC_V3.md:66`; `SPEC_V3.md:83`; preserved in `SPEC_V4.md:18` and `SPEC_V5.md:17` |
| 20 | SPEC_V5 Rev 2 is “clean”: the Rev 1 review is GO with no new P0/P1, and Rev 2 is a docs-only notation cleanup with no power number, threshold, constant, call count, or yield changed. This is review status, not validation: G1, A6, and G2 freeze gates remain pending, and no experiment was run. | **CONTEXT** | `CRP6_REVIEW_V5_REV1.md:3`; `CRP6_REVIEW_V5_REV1.md:25`; `SPEC_V5.md:3-4`; `SPEC_V5_CHANGELOG.md:3`; `SPEC_V5_CHANGELOG.md:64-70`; `_blog_drafts/MAGPIE_30D_REVIEW.md:24` |

## Notes

- Claims 4–10 and 12–13 describe the **legacy v1 rule** at the simulated panel shape. They are design arithmetic, not estimates of any real model's behavior.
- Claim 8's 77.62% and 1 − 1.6×10⁻²¹ are the **homogeneous Binomial(10,p)** calculation used in `POWER_SIM.md` §2.2. The Monte Carlo panels include item-level logit-normal heterogeneity; the 2,000/2,000 result is the simulation evidence, and the exact calculation is the analytic cross-check. They answer slightly different questions and are not independent replicates of each other.
- Claim 8's 2.643 successes (26.4pp) is the exact enumeration value; `POWER_SIM.md:134` prints 2.65 successes (26.5pp), a 0.007-success rounding difference. The post uses the exact value.
- Claim 9's “material chance” is bounded by `POWER_SIM.md:116-131`: at p=.02 the 32-cell design probability is 78.1%, at p=.01 it is 33.4%. The statement is not that any single extreme cell makes the panel safe.
- Claim 12 is not a claim that 5 runs is useless for precision: `POWER_SIM.md:237` and §5.1 show it narrows the pooled CI (10.6pp → 8.5pp) and raises δ=20 raw replication power (95.9% → 99.0%). It does not fix the stability rule.
- Claim 16's “at most 0.05%” is an **upper bound** computed as `1 − P(NOT_ASSESSABLE) − P(UNSTABLE)`, not the observed substantive-label rate; in the primary effect scenario only 1 of 2,000 panels survives the gates.
- Claim 20 uses “clean” in the review's sense: no remaining P0/P1 text defects. The V5 design still has pending freeze gates and no empirical run; “clean spec” must not be cited as “validated design” or “model result.”
- All percentages depend on the illustrative baselines `B = [.55,.45,.25,.30]`, the 20–32pp family effects, the item heterogeneity assumptions, and the absence of `other`/invalid calls. `POWER_SIM.md:350-360` states these limits; a different battery will move the exact percentages. The 100% legacy-rule result is robust across moderate cell rates and fails to hold only when every cell is at the floor or ceiling.
