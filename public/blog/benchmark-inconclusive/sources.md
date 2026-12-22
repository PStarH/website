# Sources — benchmark-inconclusive

All paths are absolute as of 2026-12-01. The primary audit, protocol, acceptance, harness, tests, and legacy harness were read directly. The raw `/tmp` records and `<external>` acceptance artifacts are cited from the audit and `ACCEPTANCE.md`; they were not re-opened for this draft.

## Primary audit

| Artifact | Path | Used for |
| --- | --- | --- |
| Independent benchmark audit | `_sol_2h_outputs/mem-aimd/BENCHMARK_AUDIT.md` | Verdict, v1 defects, v2 corrections, remaining confounders, evidence appendix |
| Benchmark protocol / status | `_sol_2h_outputs/mem-aimd/BENCHMARK.md` | “NO CLAIM” status, protocol v2 definitions, preflight, positive control, verified/not-verified lists |
| Acceptance record | `_sol_2h_outputs/mem-aimd/ACCEPTANCE.md` | Single-run smoke table (31.13 s vs 18.76 s; 34,780 swapout pages), refusal evidence, test counts, not-verified list |
| Harness implementation | `_sol_2h_outputs/mem-aimd/bench/arm_bench.py` | Current v2 worker, preflight gates, role-based RSS, normalized rates, throughput, positive control |
| Harness tests | `_sol_2h_outputs/mem-aimd/bench/test_arm_bench.py` | Fixed-work behavior, aggregation, role split, incompressible pages, timeout semantics |
| Legacy sleep-based harness | `_sol_2h_outputs/mem-aimd/bench/synthetic_workers.py` | Corroborates the older time-boxed/sleep-style workload; retained as legacy |

## Key line anchors

These are the exact ranges used by `FACT_CHECK.md`.

- `BENCHMARK_AUDIT.md:13-31` — NO-SHIP verdict; `unlimited` fastest; time-boxed workload; test-only fast ramp.
- `BENCHMARK_AUDIT.md:84-104` — worker deadline, unaggregated `passes`, exit 0 vs completed, missing throughput.
- `BENCHMARK_AUDIT.md:106-108` — even a clean pressure run would structurally favor `unlimited` under the v1 worker.
- `BENCHMARK_AUDIT.md:110-131` — fast ramp is test-only; production configuration never exercised.
- `BENCHMARK_AUDIT.md:180-187` — RSS exclusion, raw counters, abort/wall-time definitions.
- `BENCHMARK_AUDIT.md:424-430` — unnormalized metrics over unequal wall times.
- `BENCHMARK_AUDIT.md:652-660` — bottom line: no measured speedup; harness cannot test the claim as written.
- `BENCHMARK.md:7-12` — status: no claim; no pressure run.
- `BENCHMARK.md:42-57` — fixed work, incompressible passes, throughput, completion semantics.
- `BENCHMARK.md:95-109` — role-based RSS and normalized counters.
- `BENCHMARK.md:113-147` — preflight gates and positive pressure control.
- `BENCHMARK.md:179` — “No pressure workload was executed.”
- `BENCHMARK.md:224-232` — not verified: speedup, pressure threshold, production ramp, real workloads.
- `ACCEPTANCE.md:93-115` — single-run timing table, swapout outlier, explicit no-speedup statement.
- `ACCEPTANCE.md:356-362` — pressure mode not run; production ramp not observed.
- `bench/arm_bench.py:105-203` — v2 worker: fixed units, incompressible page pool, timeout exit.
- `bench/arm_bench.py:424-613` — preflight policy.
- `bench/arm_bench.py:1172-1191` — worker/scheduler RSS role split.
- `bench/arm_bench.py:1620-1623` — throughput computation.
- `bench/arm_bench.py:1663-1684` — per-second rate normalization.
- `bench/arm_bench.py:1794-1801` — pressure fractions as medians.
- `bench/arm_bench.py:2013-2033` — positive pressure control.
- `bench/test_arm_bench.py:168-177` — worker command has fixed work, no `--duration`.
- `bench/test_arm_bench.py:222-243` — fixed-work smoke and pressure defaults.
- `bench/test_arm_bench.py:558-589` — unit aggregation and normalized rates.
- `bench/test_arm_bench.py:634-662` — worker/scheduler RSS separation.
- `bench/test_arm_bench.py:873-891` — incompressible worker and partial-work timeout.

## Raw records referenced by the audit

These are historical v1 artifacts under `/tmp`; they are cited from the audit and were not re-opened or modified for this draft. They are not reproducible from the current tree.

- `/tmp/memaimd-bench/memaimd-smoke.json` — 6 × 64 MB, 3 runs per arm.
- `/tmp/memaimd-bench/memaimd-smoke-8x128.json` — 8 × 128 MB, 3 runs per arm.
- `/tmp/memaimd-bench/memaimd-pressure-dryrun.json` — pressure preflight refusal.
- `/tmp/memaimd-bench/memaimd-pressure-dryrun.md` — human-readable refusal.

## Acceptance artifacts referenced by `ACCEPTANCE.md`

- `<external>/tmp/opencode/accept_unittest.log`
- `<external>/tmp/opencode/accept_bench.md` (pre-fix display wording; measured values unaffected)
- `<external>/tmp/opencode/accept_bench.json` (pre-fix display wording; measured values unaffected)
- `<external>/tmp/opencode/accept_bench.stderr.log`
- `<external>/tmp/opencode/accept2_benchtests.log`
- `<external>/tmp/opencode/accept2_dryrun/dryrun.md`
- `<external>/tmp/opencode/accept2_dryrun/dryrun.json`
- `<external>/tmp/opencode/accept_pressure_dryrun.md`
- `<external>/tmp/opencode/accept_pressure_dryrun.json`

## Scope notes

- No pressure run was executed for this post.
- No source-tree edits, commits, or pushes were made.
- The post does not claim that admission control is beneficial or harmful. The claim remains untested under protocol v2.
- Historical v1 records contain stale `seconds_per_added_slot=0.25` and `increase_every=15` production-default text; `BENCHMARK_AUDIT.md:236-249` flags this. They are cited only as legacy records, not as current configuration.