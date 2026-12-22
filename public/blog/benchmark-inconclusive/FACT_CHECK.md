# FACT_CHECK — 基准测试跑不出结论时，先别宣布加速

Base directory for all relative paths below:
`_sol_2h_outputs/mem-aimd/`

Status definitions:
- **VERIFIED** — directly supported by the cited artifact.
- **CONTEXT** — true but needs the stated qualification; not a standalone result.
- **CORRECTED** — a common reading is wrong; the cited artifact says otherwise.
- **UNSUPPORTED** — no artifact supports the statement.

| # | Claim | Status | Exact source |
| ---: | --- | --- | --- |
| 1 | The original benchmark used time-boxed workers: each worker exits at a wall-clock deadline, even after completing zero useful writes. | **VERIFIED** | `BENCHMARK_AUDIT.md:23-26`; `BENCHMARK_AUDIT.md:84-88` (quoting v1 `bench/arm_bench.py:104-111`) |
| 2 | Workers reported `passes`, but `RunResult` did not carry it and neither tables nor JSON aggregated it. | **VERIFIED** | `BENCHMARK_AUDIT.md:85-88`; `BENCHMARK_AUDIT.md:624` |
| 3 | Exit 0 was counted as `completed`; “all children exited 0” proved liveness, not useful work. | **VERIFIED** | `BENCHMARK_AUDIT.md:99-101` |
| 4 | The original benchmark never computed throughput: no bytes/s or passes/s comparison. | **VERIFIED** | `BENCHMARK_AUDIT.md:102-104` |
| 5 | `memaimd` server and wrapper RSS were excluded from peak RSS, while fixed/unlimited worker roots were included. | **VERIFIED** | `BENCHMARK_AUDIT.md:180`; `BENCHMARK_AUDIT.md:626` |
| 6 | Pressure/pageout counters were raw sums over runs with unequal wall times; no normalization was applied. | **VERIFIED** | `BENCHMARK_AUDIT.md:182-183`; `BENCHMARK_AUDIT.md:424-430` |
| 7 | The `memaimd` arm was a test-only 2 s fast ramp with `max_slots=3`, not the production ramp (`increase_interval_s=30`, `cooldown_s=60`, `max_slots=2`); observed slots stayed `1 -> 1` because the baseline was unhealthy. | **VERIFIED** | `BENCHMARK_AUDIT.md:27-31`; `BENCHMARK_AUDIT.md:110-131`; `BENCHMARK.md:74-88`; `ACCEPTANCE.md:99` |
| 8 | In the 3-run records, `unlimited` was fastest and `memaimd` was at best comparable to `fixed-1` (8×128 MB: 3.36 s vs 25.07 s; 6×64 MB: 3.27 s vs 19.10 s). | **VERIFIED** | `BENCHMARK_AUDIT.md:19-22`; `BENCHMARK_AUDIT.md:62-71` |
| 9 | The ACCEPTANCE 6×64 MB single run had `memaimd` at 31.13 s vs `fixed-1` at 18.76 s, with 34,780 swapout pages; no run had `memaimd` beat `unlimited`. | **CONTEXT** | `ACCEPTANCE.md:93-99`; `ACCEPTANCE.md:101-109`; `BENCHMARK_AUDIT.md:19-22`; `BENCHMARK_AUDIT.md:73-76` |
| 10 | The evidence is plumbing/tooling evidence only, not evidence for or against an admission speedup. | **VERIFIED** | `BENCHMARK_AUDIT.md:13-17`; `BENCHMARK_AUDIT.md:165-169`; `BENCHMARK.md:7-12` |
| 11 | Protocol v2 uses fixed work and incompressible per-page data, and counts a process as completed only when it exits 0 with all planned units. | **VERIFIED** | `BENCHMARK.md:42-57`; `bench/arm_bench.py:105-203`; `bench/arm_bench.py:1604-1618` |
| 12 | Protocol v2 computes throughput as completed units per wall second, in units/s and MB/s. | **VERIFIED** | `BENCHMARK.md:55`; `bench/arm_bench.py:1620-1623` |
| 13 | Protocol v2 reports pageout/swapout/compression/decompression rates per second and pressure fractions as medians, not raw sums across unequal runs. | **VERIFIED** | `BENCHMARK.md:103-109`; `bench/arm_bench.py:1663-1684`; `bench/arm_bench.py:1794-1801` |
| 14 | Protocol v2 separates `worker_peak`, `scheduler_peak`, and `combined_peak`; worker-only RSS is not called an upper bound. | **VERIFIED** | `BENCHMARK.md:95-102`; `bench/arm_bench.py:1172-1191`; `bench/arm_bench.py:1630-1634` |
| 15 | Protocol v2 has a positive pressure control and labels a run with no observed pressure as INCONCLUSIVE. | **VERIFIED** | `BENCHMARK.md:137-147`; `bench/arm_bench.py:2013-2033`; `bench/arm_bench.py:2086-2092` |
| 16 | No pressure run has been executed; the dry run on this machine was refused and launched nothing. | **VERIFIED** | `BENCHMARK.md:11-12`; `BENCHMARK.md:179`; `BENCHMARK.md:186-196`; `ACCEPTANCE.md:356-362` |
| 17 | No speedup or completion-time benefit is claimed; speedup, production ramp, and real workloads remain unverified. | **VERIFIED** | `BENCHMARK.md:224-232`; `BENCHMARK_AUDIT.md:652-660` |
| 18 | The audit's NO-SHIP verdict says anything about whether admission control is good or bad, or whether the scheduler helps or hurts. | **UNSUPPORTED** | No artifact measures either outcome. `BENCHMARK.md:224-232` lists speedup and ramp as not verified; `BENCHMARK_AUDIT.md:11-17` explicitly says no speedup is measured, estimated, or claimed. |
| 19 | A clean machine baseline alone would have made the original time-boxed benchmark a valid speedup test. | **CORRECTED** | `BENCHMARK_AUDIT.md:106-108`: “Even a perfectly clean pressure run with this worker would produce a table in which unlimited is structurally favored.” |
| 20 | The audit's 27 bench tests are the current count; the harness has 27 tests. | **CONTEXT** | `BENCHMARK_AUDIT.md:231` records 27/27 on the audited tree; the current tree documents 51 tests in `BENCHMARK.md:183`, and `bench/test_arm_bench.py` contains 51 `def test_` methods. The 27 is historical, not current. |

## Notes

- Claims 1–9 describe the **legacy v1** benchmark and its records. They are not descriptions of the current v2 harness; claims 10–17 describe v2.
- Claim 9 is marked CONTEXT because the 31.13 s vs 18.76 s difference is a single run on a dirty baseline with a 34,780-page swapout outlier; `ACCEPTANCE.md:111-115` explicitly says no speedup is claimed and the difference cannot be attributed to the scheduler.
- Claim 19 is the key correction: cleaning the baseline would not fix the **structural** bias created by time-boxed workers with no aggregated work metric.
- Claim 20 prevents citing the audit's test count as the current count. The audit ran before the v2 test expansion.
- Line references to `bench/arm_bench.py` **inside quoted audit text** point to the pre-v2 file the audit examined. They do not map onto the current v2 file. The separate `bench/arm_bench.py:...` references in this table were checked against the present tree.