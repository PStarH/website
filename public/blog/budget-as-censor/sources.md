# Sources — budget-as-censor

All paths are absolute as of 2026-12-02. The probe reports, raw JSONL/CSV, Pi CLI wire capture, and the CRP-1/2/4/5 corrections were read directly. No new experiment, model call, edit to source artifacts, commit, or publication was performed for this draft.

## Primary artifacts

| Artifact | Path | Used for |
| --- | --- | --- |
| Easy-panel report | `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md` | 8 tasks × 3 reps; budget 8/16 = 18/24 with 6 silent-wrong; 32/64/128 = 24/24; 0 `finish_reason=length`; tool-turn completion tokens |
| Easy-panel analysis | `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/ANALYSIS.md` | 402 records / 492 HTTP calls; 0 transport failures; deterministic `warehouse` 493×3 and `discount_tax` 60×3; silent-wrong definition |
| Easy-panel raw records | `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/raw_calls.jsonl` | Independent recount of per-arm correctness, silent-wrong, status, finish reason |
| Hard-panel report | `pi-rsi/v3_staging/budget_knee_probe_20261130T055700Z/REPORT.md` | 12 tasks × 3 reps; 24/32/48/64 = 9/18/26/30; silent-wrong rows |
| Hard-panel analysis | `pi-rsi/v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md` | 515 calls; 0 `length`; focused `code_trace_2` 96 = 17/18, 104 = 9/10; 128 vs 127; 256 margin; `maxTokens` clamp; limitations |
| Hard-panel derived output | `pi-rsi/v3_staging/budget_knee_probe_20261130T055700Z/analysis_output.txt` | Wilson intervals; per-task first 3/3; focused budget table; 256 = 15/15 |
| Hard-panel summary | `pi-rsi/v3_staging/budget_knee_probe_20261130T055700Z/summary.json` | Condition definitions, 180 main records, aggregates |
| Hard-panel raw records | `pi-rsi/v3_staging/budget_knee_probe_20261130T055700Z/raw_calls.jsonl` + `extension_80_128/` + three `knee_refinement_code_trace*/` | 515 records; independent recount of 413 budgeted calls, 74 sat-wrong, 120 sat-correct, 0 unsat-wrong, 219 unsat-correct |
| Pi CLI report | `pi-rsi/v3_staging/pi_cli_budget_validation_20261130T081530Z/REPORT.md` | 96/128/256/1024 panel correctness; silent-wrong rows; wire table |
| Pi CLI analysis | `pi-rsi/v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md` | 288 wire calls verbatim; 256 max RT 246; 1024 max 330; binding task `logic_order`; adopt 256; limitations |
| Pi CLI raw wire | `pi-rsi/v3_staging/pi_cli_budget_validation_20261130T081530Z/raw_wire.jsonl` | 288 calls; independent recount of HTTP 200, budget presence, `max_completion_tokens >= budget + 1024` |
| Pi CLI run records | `pi-rsi/v3_staging/pi_cli_budget_validation_20261130T081530Z/runs.jsonl` | 240 panel runs; independent recount of 56/58/60/60 |
| Synthesis | `pi-rsi/v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md` | Mechanism framing; saturation 2×2; cost/tool contrast; constitution rules; boundaries |
| Derived statistics | `pi-rsi/v3_staging/synthesis_20261130/derived_stats.json` | 413 budgeted calls; 74/120/0/219; specificity 64.6%; PPV 38.1%; 96 reconciliation |
| CRP-1 correction | `pi-rsi/v3_staging/synthesis_20261130/CRP1_CORRECTION.md` | 32/85 literal prefix (37.6%); 44/85 prefix-family (51.8%); 85/85 recovery at 4× |
| CRP-2 correction | `pi-rsi/v3_staging/synthesis_20261130/CRP2_CORRECTION.md` | Exact-prefix reproduction 0/30; recovery 30/30; perturbation follow 14/30; task split 6/0/6/0/2 |
| CRP-4 correction | `pi-rsi/v3_staging/synthesis_20261130/CRP4_CORRECTION.md` | `?` marker: `discount_stack` 6/6→0/6; `weighted_score` 0/6→0/6; marker is task-specific |
| CRP-5 correction | `pi-rsi/v3_staging/synthesis_20261130/CRP5_CORRECTION.md` | Baseline mid 4/6; same-backend repeat 0/6; cross-model 5/6, 3/6; cross-model repeat MIXED; exact 44/48 |
| 30-day review | `<local>/Documents/GitHub/_blog_drafts/MAGPIE_30D_REVIEW.md` | Secondary index for the candidate framing and the overclaim checklist; not used as a primary numeric source |

## Key line anchors

These are the exact ranges used by `FACT_CHECK.md`.

- `reasoning_budget_probe.../REPORT.md:5` — 360 reasoning calls + 42 tool conversations.
- `reasoning_budget_probe.../REPORT.md:19-26` — linuxdo matrix: 8/16 = 18/24; 32/64/128 = 24/24; `finish=length` 0.
- `reasoning_budget_probe.../REPORT.md:55-58` — tool-turn completion tokens 49.2 → 47.0 at budget 8.
- `reasoning_budget_probe.../ANALYSIS.md:5` — 402 conversation records, 492 HTTP calls.
- `reasoning_budget_probe.../ANALYSIS.md:44-48` — 360/360 reasoning 200; 42/42 tool conversations HTTP-ok; 48/48 off-switch 200; 0 failures.
- `reasoning_budget_probe.../ANALYSIS.md:78-85` — six deterministic failures at budget 8 and 16; `warehouse` 493×3 / 252×3; `discount_tax` 60×3; 200/stop/non-empty.
- `reasoning_budget_probe.../ANALYSIS.md:87` — `finish_reason=length` 0 in every condition.
- `budget_knee_probe.../REPORT.md:7-13` — 24/32/48/64 = 9/18/26/30, 6 silent-wrong at 64.
- `budget_knee_probe.../ANALYSIS.md:56-76` — main and extension tables; 96/112/128 = 36/36.
- `budget_knee_probe.../ANALYSIS.md:99-115` — focused `code_trace_2`: 96 = 17/18, 104 = 9/10, 128 = 18/18, 256 = 15/15; 127 max; 96 is a point estimate; 256 has headroom.
- `budget_knee_probe.../ANALYSIS.md:119-125` — all failures 200/stop/non-empty; `length` 0/515; saturation at the cut.
- `budget_knee_probe.../ANALYSIS.md:146` — `maxTokens >= budget + 1024`; small `maxTokens` omits the field.
- `budget_knee_probe.../ANALYSIS.md:163-170` — one backend, synthetic panel, temperature 0 not deterministic, small n.
- `budget_knee_probe.../analysis_output.txt:7-19` — main and extension aggregates with Wilson intervals.
- `budget_knee_probe.../analysis_output.txt:36-49` — focused table: 84/88/90/92/94/96/100/104/112/128/256.
- `budget_knee_probe.../analysis_output.txt:58` — all failures returned `stop`, non-empty, `reasoning_tokens == budget`.
- `budget_knee_probe.../analysis_output.txt:64-68` — knee bracket (80, 96]; 128 still inside observed max; use ≥256 for margin.
- `budget_knee_probe.../payload_verification/PAYLOAD_REPORT.md:7-16` — 8/8 payload cases PASS; `clamped_absent` max out 600, field absent.
- `pi_cli_budget_validation.../ANALYSIS.md:16-21` — 96 = 56/60, 128 = 58/60, 256 = 60/60, 1024 = 60/60.
- `pi_cli_budget_validation.../ANALYSIS.md:68-73` — RT max 96/128/246/330; CT mean 70.38/72.02/85.95/86.27.
- `pi_cli_budget_validation.../ANALYSIS.md:96` — binding task is `logic_order`; max 330 at 1024; 128 has two wrong (`Cai`, `Dee`).
- `pi_cli_budget_validation.../ANALYSIS.md:128-139` — 288 chat calls; verbatim and not clamped 288/288; 4 × 72.
- `pi_cli_budget_validation.../ANALYSIS.md:159-164` — 256 vs 1024 completion tokens 85.95/86.27; max 246 vs 330; adopt 256; 1024 fallback.
- `pi_cli_budget_validation.../ANALYSIS.md:194-200` — synthetic panel, n=5, one backend, Pi startup latency caveat.
- `synthesis_20261130/derived_stats.json:193-203` — 413 budgeted; 74/120/0/219; sensitivity 1.0; specificity 0.646; PPV 0.3814.
- `synthesis_20261130/derived_stats.json:225-257` — 96 reconciliation: 17/18 including 3 extension reps; 14/15 focused only.
- `synthesis_20261130/MECHANISM_SYNTHESIS.md:44` — Chinese abstract: budget is a censor; 74/74 saturated; 120 correct saturated; specificity 64.6%.
- `synthesis_20261130/MECHANISM_SYNTHESIS.md:166-178` — saturation 2×2 and reading; 120/194 saturated calls are correct; PPV 38.1%.
- `synthesis_20261130/MECHANISM_SYNTHESIS.md:236-243` — tool-turn immunity: 6/6 at budget 8, 49.17 → 47.00 CT, 4.4%; value is robustness, not cost.
- `synthesis_20261130/CRP1_CORRECTION.md:25-29` — 32/85, 44/85, 85/85 recovery, 85/85 step-prefix.
- `synthesis_20261130/CRP1_CORRECTION.md:142-144` — rule A/B/B-tight counts.
- `synthesis_20261130/CRP1_CORRECTION.md:173-175` — recovery 85/85; `4x` 0/96 silent-wrong.
- `synthesis_20261130/CRP2_CORRECTION.md:80-87` — exact high 0/30; low 1/30; follow 14/30; recovery 30/30; fresh 30/30.
- `synthesis_20261130/CRP2_CORRECTION.md:139-156` — task split 6/0/6/0/2 and per-task Wilson intervals.
- `synthesis_20261130/CRP4_CORRECTION.md:117-124` — per task × marker follow table.
- `synthesis_20261130/CRP4_CORRECTION.md:94` — marker is consistent with, not causal of, the `weighted_score` reversal.
- `synthesis_20261130/CRP5_CORRECTION.md:35-38` — baseline: 6/6 vs 0/6 completed, 4/6 vs 0/6 mid; `weighted_score` 0/6 both.
- `synthesis_20261130/CRP5_CORRECTION.md:85-90` — same-backend repeat: 6/6, 0/6, 0/6, 0/6; mid 4/6 → 0/6.
- `synthesis_20261130/CRP5_CORRECTION.md:100-113` — cross-model repeat: 5/6 vs 1/6, 6/6 vs 3/6; MIXED; exact guard 44/48.
- `_blog_drafts/MAGPIE_30D_REVIEW.md:21` — 492 calls / 0 failures; 8/16 → 18/24; 96 not a floor; 256 margin; Pi CLI 288/288.
- `_blog_drafts/MAGPIE_30D_REVIEW.md:53` — candidate framing: silent-wrong as a class; 74/74 saturated, 120 correct also.
- `_blog_drafts/MAGPIE_30D_REVIEW.md:65-68` — top-3 framing and the overclaim checklist: specificity 64.6%, one backend, 256 is a margin.

## Independent recount

All counts below were recomputed with Python's standard library from the raw JSONL/CSV; no network, no model calls, no writes to source artifacts.

```text
easy panel:
  402 records = 360 reasoning + 42 tool
  linuxdo budget_8  18/24, 6 silent-wrong (warehouse 3, discount_tax 3)
  linuxdo budget_16 18/24, 6 silent-wrong (warehouse 3, discount_tax 3)
  linuxdo budget_32 24/24
  linuxdo budget_64 24/24
  linuxdo budget_128 24/24
  finish_reason=length 0

hard panel:
  515 records (180 main + 180 extension + 155 focused)
  HTTP 200 515; finish_reason=stop 515; length 0
  budgeted 413; sat-wrong 74; sat-correct 120; unsat-wrong 0; unsat-correct 219
  specificity = 219 / (219 + 120) = 0.6460
  PPV = 74 / (74 + 120) = 0.3814
  system_fingerprint = vllm-0.34.0-dp8-ep-eb648798 (515/515)

Pi CLI:
  raw_wire 288; HTTP 200 288; thinking_token_budget present 288
  max_completion_tokens = 16384; >= budget + 1024 288/288
  panel 96=56/60, 128=58/60, 256=60/60, 1024=60/60
  256 max reasoning_tokens=246; 1024 max=330

CRP-1:
  prefixA 32/85; prefixB 44/85; recovered 85/85; step_prefix 85/85

CRP-2:
  exact_high reproduction 0/30; exact_high correct 30/30
  perturbed_follow 14/30; per task 6, 0, 6, 0, 2

CRP-4:
  discount_stack settled 6/6, tentative 0/6
  weighted_score settled 0/6, tentative 0/6

CRP-5:
  baseline discount_stack completed 6/6 vs 0/6; mid 4/6 vs 0/6
  same-backend repeat completed 6/6 vs 0/6; mid 0/6 vs 0/6
  first cross-model completed 5/6 vs 0/6; mid 3/6 vs 0/6
  cross-model repeat completed 5/6 vs 1/6; mid 6/6 vs 3/6
  exact arm 48/48, 48/48, 48/48, 44/48
```

## Scope notes

- The 492-call figure is the easy panel: 360 reasoning calls + 42 tool conversations (84 HTTP turns) + 48 off-switch calls. The 515-call figure is the hard-panel sweep: 180 main + 180 extension + 155 focused. They are not pooled.
- The 413 budgeted-call 2×2 is the hard-panel sweep only. It excludes default calls and the easy panel.
- `code_trace_2` at 96 is 17/18 only when the 3 extension reps are added to the 15 focused reps; the focused-only figure is 14/15. The aggregate 12-task grid at 96 is 36/36.
- The Pi CLI 256 result is 60/60 with 0 silent-wrong and 0/60 saturated, but the maximum observed reasoning length is 246, only 10 tokens below the cap; 1024 remains the conservative fallback.
- The CRP-1 37.6% literal-prefix share is conditional on six known-susceptible tasks and one model/backend; it is not a base rate for all tasks.
- The CRP-2 task split is one cut position per task, six items per task; CRP-5 shows the mid-expression 4/6 does not replicate on the same backend, so no stable task-identity rate is claimed.
- The CRP-4 marker effect is task-specific: `discount_stack` 6/6→0/6, `profit_two` 6/6→4/6, `weighted_score` 0/6→0/6, `code_trace_2` 3/6→0/6. The post cites only the clean positive and the clean null.
- The post does not claim that saturation causes errors, that 96/128 are safe, that 256 is a universal floor, or that the results transfer beyond one backend, synthetic tasks, and this sample.
- The `MAGPIE_30D_REVIEW.md` is a secondary index; its numbers were checked against the primary artifacts above before use.
- No API calls, no model runs, no edits to the cited artifacts, and no commit/push/publish were made for this blog package.
