# FACT_CHECK — 一个模型上的机制，换个模型还成立吗？

核查对象：`_blog_drafts/one-model-is-not-a-mechanism/post.md`
核查日期：2026-12-01
证据根目录：`pi-rsi/`（下表路径均相对于此）

状态说明：

- **VERIFIED**：canonical artifact、报告原文或直接重算支持该说法。
- **VERIFIED（context）**：数字正确，但只在指定任务、后端或口径下成立；正文已带上下文。
- **VERIFIED（lower bound）**：来源明确把该数字定义为下界，正文没有把它写成精确值。
- **BOUNDARY**：来源支持的是限制条件或“不可主张”，不是正向数值结论。
- **NOT CLAIMED**：正文刻意没有提出的主张。

## 逐条核查

| # | 文章中的说法 | 证据（路径:行） | 独立复核 | 状态 |
| ---: | :--- | :--- | :--- | :--- |
| 1 | 复跑后端是 `hiyo-cdn/deepseek-v4.1-flash-1017`，与基线走同一网关 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:5-6`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:5`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:810` | 96 条 panel 记录的 `model` 与 `provider` 均为该字符串/`hiyo-cdn`；`base_url` 为 `http://127.0.0.1:3425/v1` | VERIFIED |
| 2 | 两个后端各 96 次重建调用 + 2 次 canary；复跑 96/96 HTTP 200、96/96 `stop`，0 invalid、0 空内容、0 可见截断 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:8`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:470-478`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/analysis_output.txt:2-3` | 重算 `raw_calls.jsonl`：panel 96，HTTP 200 96，stop 96；`invalid=0`、`empty=0`、`visible_truncation=0` | VERIFIED |
| 3 | 复跑有 3 次重试，均为首次 429、随后 200 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:71`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:71` | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:483` 记录 `retries: 3`；报告完整性表列明 429→200 | VERIFIED |
| 4 | `plan.json`、`selection.json`、`marker_coding.json` 与基线逐字节相同 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:43,47`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:7-12`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:55` | 两侧 `shasum -a 256` 三对一致：`f529a3a9…`、`346d61d5…`、`d054fd78…`；`hashes.json` 18/18 校验通过 | VERIFIED |
| 5 | 设计是 2 任务 × 2 呈现 × 2 标记 × 6 item × 2 臂 = 96；exact 臂每个后端 48/48 正确 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:44-45,78`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:398-424`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:71` | 重算 panel：96 条；`arm=exact_resume_high` 共 48 条且 `correct=48` | VERIFIED |
| 6 | 基线 `discount_stack`：completed 6/6 vs 0/6（+6），mid-expression 4/6 vs 0/6（+4） | `v3_staging/crp5_state_completion_20261130T170259Z/REPORT.md:81-82`；`v3_staging/crp5_state_completion_20261130T170259Z/summary.json:531-535,606-610` | 同报告 §4 表；`task_table.csv` 对应行 6/6、4/6 | VERIFIED |
| 7 | 基线 `weighted_score`：两种呈现均 0/6 vs 0/6（0） | `v3_staging/crp5_state_completion_20261130T170259Z/REPORT.md:83-84`；`v3_staging/crp5_state_completion_20261130T170259Z/summary.json:681-685,756-760` | `task_table.csv` 四个 `weighted_score` 行 `perturbed_follow=0` | VERIFIED |
| 8 | 复跑 `discount_stack`：completed 5/6 vs 0/6（+5），mid-expression 3/6 vs 0/6（+3） | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:97-98`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:922-926,997-1001` | 重算 `task_table.csv` 对应两行：5/6、3/6；tentative 均 0/6 | VERIFIED |
| 9 | 复跑 `weighted_score`：两种呈现均 0/6 vs 0/6（0） | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:99-100`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:1072-1076,1147-1151` | `task_table.csv` 四个 `weighted_score` 行 `perturbed_follow=0`；8 个跨后端格全零 | VERIFIED |
| 10 | 严格 H_Task 差一个 item：`discount_stack` mid-expression 3/6 < 4/6，因此**第一次**跨模型运行的单次标签是 `TASK_IDENTITY_PARTIAL`，不是普遍迁移；第二次同路由复跑未确认该标签（见后记二） | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:14,25-30,129`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:229-231`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:11,67` | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:453-459` 中 `h_task_supported=false`，`discount_stack_mid_ge_4=false`；3/6 < 4/6 | VERIFIED（context） |
| 11 | 第一次复跑自己的预注册判定返回 `MIXED`；其单次标签 `TASK_IDENTITY_PARTIAL` 回答的是另一个问题，第二次同路由复跑未确认该标签 | `v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:830`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:467`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/analysis_output.txt` 末行 `substantive=MIXED` | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:467` 为 `"MIXED"`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:229` 为 `TASK_IDENTITY_PARTIAL` | VERIFIED（context） |
| 12 | H_Form 在两个后端都被拒绝：completed−mid 为 `discount_stack` +2/6、`weighted_score` 0/6 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:27,131`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:66`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:825` | 基线 `v3_staging/crp5_state_completion_20261130T170259Z/summary.json:46-49`、复跑 `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:434-437` 均为 +2/0，`h_form_supported=false` | VERIFIED |
| 13 | 合并 12 item：复跑 `discount_stack` 8/12 vs 0/12（p=0.0078125）；基线 10/12 vs 0/12（p=0.001953） | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:115`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:73`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:200-211` | `crossmodel_comparison.json` 的 `pooled_paired_12`：replication 8/0、baseline 10/0，p 值分别为 0.0078125、0.001953125 | VERIFIED |
| 14 | `weighted_score` 合并 12 item 在两个后端都是 0/12 vs 0/12 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:116`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:212-221` | `pooled_paired_12.weighted_score` 两侧 settled/tentative 均 0，p=1.0 | VERIFIED |
| 15 | 第二后端不遵守 `thinking_token_budget`：请求 8 / 32 / 512，返回 94 / 90 / 180 个 reasoning tokens；`max_tokens` 低端也不严格 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:53-55`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json:35-77`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:75` | `summary.json` 的 `budget_honoured=false`；`max_tokens_honoured=false`；探针三档数值与正文一致 | VERIFIED |
| 16 | 9/96 次调用超出协议 4× 预算；这个 9 是下界，因为 9/96 次没有报告 `reasoning_tokens` | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:41-42,142`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:75,86`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:857-859` | `summary.json:479` 为 `reasoning_over_budget_plus_2=9`；重算 `raw_calls.jsonl`：`reasoning_tokens` 缺失 9/96；`budget_compliant=false` 共 18 条，其中 9 条是观测超预算、9 条是缺失 | VERIFIED（lower bound） |
| 17 | 该路由没有 `system_fingerprint`；响应 id 有 14 种前缀；46/96 次只暴露 reasoning 摘要；“一个后端”是一条网关路由 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md:141,143`；`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json:345-352`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:863` | `summary.json:16` 为 `system_fingerprint_present=false`；`upstream_shape.distinct_id_prefixes=14`、`calls_with_reasoning_text=46` | VERIFIED（context） |
| 18 | 预算饱和“因果性截断”沿用 CRP-1/CRP-2；本次复跑没有重跑 `B_bind` vs `4x`，不新增因果估计 | `v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:867,880`；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md:77` | 复跑设计只有 `exact_resume_high` / `perturbed_resume_high` 两臂，无 `B_bind` vs `4x` 剂量臂 | VERIFIED（context） |
| 19 | 标记与 `weighted_score` 反转“一致，但不是其原因”；不能把跨后端差异归因于模型身份 | `v3_staging/synthesis_20261130/CRP5_CORRECTION.md:77`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:867-871`；`v3_staging/synthesis_20261130/BRIEF_CN_EN.md:306,325` | CRP-4 的保留数字阴性（去掉 `?` 仍 0/6→0/6）是“非因果”的来源；模型与有效预算同时变化 | BOUNDARY |
| 20 | 只有两个任务、三次运行（两次跨模型 + 一次同后端）；每格 n=6，区间很宽；不能外推为普遍机制 | `v3_staging/synthesis_20261130/CRP5_CORRECTION.md:81-87`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:875-879`；`v3_staging/synthesis_20261130/BRIEF_CN_EN.md:324` | 设计仅 2 个任务；每 task × presentation n=12；5/6 Wilson [43.6, 97.0]、3/6 [18.8, 81.2]、0/6 [0, 39.0] | BOUNDARY |

> 任务定义的概括依据：`v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/run_meta.json` 的 `task_definitions`。`discount_stack` 的 prompt 是连续 15% 折扣、再 10% 折扣、再加 8% 税；`weighted_score` 的 prompt 是 78/84/91/66 四个分数按 2/3/4/1 权重求加权平均。正文只用“连续折扣加税的最终价格题”和“加权平均题”作概括，没有用这些细节推出新结论。

## 后记核查：同后端复跑（2026-12-01）

后记对应 `post.md` 的“后记：4/6 不是稳定边界”。它不改变正文的跨模型单次标签，只补充“基线 mid 4/6 没有复现”这一更强 caveat。

| # | 后记中的说法 | 证据（路径:行） | 独立复核 | 状态 |
| ---: | :--- | :--- | :--- | :--- |
| 21 | 同一后端、同一 96-cell 面板复跑：`discount_stack` completed 6/6 vs 0/6；mid-expression 4/6 → 0/6；`weighted_score` 四格 0/6 | `v3_staging/crp5_repeat_linuxdo_20261201T024141Z/REPORT.md:13,85-90,99`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/repeatability.json`（`cells`） | 从 `coding.csv` 重算四格并与 `summary.json`/`task_table.csv` 对照：6/6、0/6、0/6、0/6；`analysis_output.txt` 的 `cells=` 行一致 | VERIFIED |
| 22 | 92/96 响应内容逐字节相同；4 个差异全部是 `discount_stack` mid/settled/perturbed 的 rep 2、3、4、7 | `v3_staging/crp5_repeat_linuxdo_20261201T024141Z/REPORT.md:103-115`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/verify_output.txt:23-26` | `repeatability.json` 的 `per_call_identity.content_identical=92`、`flips` 长度 4；`verify_output.txt` 明确列出 `crp5-r-006/-014/-022/-046` | VERIFIED |
| 23 | 复跑判定是 `MIXED`；`H_Task` 不再成立 | `v3_staging/crp5_repeat_linuxdo_20261201T024141Z/REPORT.md:23-31,132-138`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/summary.json`（`decision`） | `summary.json.decision.substantive="MIXED"`、`h_task_supported=false`、`h_form_supported=false`、`h_null_supported=false` | VERIFIED |
| 24 | 跨轮 exact McNemar p=0.125；这只证明 4/6 没有复现，不证明真实比率为 0 | `v3_staging/crp5_repeat_linuxdo_20261201T024141Z/REPORT.md:99,136,144`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/verify_output.txt:38`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/repeatability.json`（`cells[1].cross_run`） | 跨轮计数 baseline-only 4、repeat-only 0、`exact_mcnemar_p=0.125`；报告 §8 明确写“not the true rate is 0” | VERIFIED（context） |
| 25 | 96/96 HTTP 200、0 重试；请求字节 96/96、`prefix_used` 96/96 与基线一致 | `v3_staging/crp5_repeat_linuxdo_20261201T024141Z/REPORT.md:9,43,107-108`；`v3_staging/crp5_repeat_linuxdo_20261201T024141Z/verify_output.txt:5,7,19-20` | `verify_output.txt` 的 HTTP 200、attempts=1、request_sha256、prefix_used 行全部 PASS | VERIFIED |
| 26 | `TASK_IDENTITY_PARTIAL` 是第一次跨模型运行的单次标签，其基线 mid 4/6 腿不稳定；第二次同路由复跑未确认该标签 | `v3_staging/synthesis_20261130/CRP5_CORRECTION.md`（`Same-backend repeatability` 与 `Cross-model repeat` 节）；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:38,883`；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json` | 后记二的重算显示 `TASK_IDENTITY_PARTIAL` 只对应第一次运行；第二次判定 `MIXED`、`h_task_supported=false`、exact arm 44/48 | VERIFIED（context） |

## 后记二核查：第二次跨模型复跑（2026-12-01）

后记二对应 `post.md` 的“后记二：第二次跨模型复跑——守卫失败”。它把 `TASK_IDENTITY_PARTIAL` 降为第一次运行的单次标签，并把“效应在重复间不稳定、exact-arm 守卫失败”作为最强主张。所有数字来自 `crp5_crossmodel_repeat_hiyo_20261201T063419Z/` 的 `repeatability.json`、`summary.json`、`coding.csv` 与 `raw_calls.jsonl`；`REPORT.md` §1/§4 表与这些文件一致，但 §5–§7 散文含拷贝自基线的旧数字（6/6、4/6、`linuxdo` 模型名），本核查不采用该散文。

| # | 后记二中的说法 | 证据（路径:行） | 独立复核 | 状态 |
| ---: | :--- | :--- | :--- | :--- |
| 27 | 同一 `hiyo-cdn/deepseek-v4.1-flash-1017` 路由、同一冻结 96-cell 面板：96/96 HTTP 200、0 重试、`request_sha256` 96/96 与第一次跨模型运行相同 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`route`、`panel_identity`、`per_call_identity`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`integrity`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/hashes.json` | 重算 `raw_calls.jsonl`：panel 96、HTTP 200 96、stop 96、`request_sha256` 96/96 与第一次跨模型相同；`retries=0`；`hashes.json` 12/12 文件匹配 | VERIFIED |
| 28 | `discount_stack`：completed 5/6 vs 1/6（+4），mid-expression 6/6 vs 3/6（+3） | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`cells`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`marker_effects`） | 从 `coding.csv` 重算八格，与 `task_table.csv` 一致；tentative completed 由 0/6 变为 1/6，mid settled 3/6→6/6、tentative 0/6→3/6 | VERIFIED |
| 29 | `weighted_score`：两种呈现均 1/6 vs 0/6（+1） | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`cells`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`marker_effects`） | 从 `coding.csv` 重算：两格 settled=1、tentative=0；第一次跨模型两格均为 0/6 | VERIFIED |
| 30 | 判定 `MIXED`，`H_Task` 不成立；`H_Form` 与 `H_null` 也不成立 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`decision`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/analysis_output.txt` | `decision.substantive="MIXED"`、`h_task_supported=false`、`h_form_supported=false`、`h_null_supported=false`；`h_task_checks.discount_stack_mid_ge_4=false`（效应 +3） | VERIFIED |
| 31 | exact-arm 守卫失败：44/48；`weighted_score:completed` 与 `:mid_expression` 各 10/12；错误答案 82.6、82.6、84.5、79.8，题目答案 83.8 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`exact_arm.repeat`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`manipulation_check.per_task_presentation`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/coding.csv` | 重算 exact 行 48、correct 44；错误 call_id `crp5-r-081`/`-089`（82.6）、`-085`（84.5）、`-087`（79.8）；两个 `weighted_score` 格均 10/12，低于 ≥11/12 | VERIFIED |
| 32 | 2 个扰动答案既非 follow 也非正确 recompute：`crp5-r-002` 返回 184.60（预测 199.37，正确 198.29），`crp5-r-016` 返回 198.02；分布 17 follow / 29 正确重算 / 2 其他 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`manipulation_check`）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/coding.csv`；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/raw_calls.jsonl` | 从 `coding.csv` 重算 48 个扰动行：17 follow、29 recompute、2 其他；两个其他值的 content/parsed_answer 与正文一致 | VERIFIED |
| 33 | 响应内容仅 63/96 与第一次跨模型运行相同；11 个 follow/recompute 翻转（1 个 follow→recompute，10 个 recompute→follow）；mid settled 3/6→6/6、tentative 0/6→3/6 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`per_call_identity`、`flips`、`flip_direction`、`cells`） | `content_identical=63`、`flips` 长度 11、`flip_direction.follow_to_recompute=1`、`recompute_to_follow=10`；`cells[1]` 的 repeat settled_reps 为 2–7、tentative_reps 4、5、7 | VERIFIED |
| 34 | 服务剖面变化：中位耗时 34.6 s→3.5 s；`reasoning_tokens` 报告 87/96→39/96（缺失 9/96→57/96），最大 886→128 | `v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/repeatability.json`（`serving_profile`） | `baseline.elapsed_s_median=34.619`、repeat `3.525`；`reasoning_tokens_reported` 87→39、`missing` 9→57、`max` 886→128 | VERIFIED |
| 35 | 第二次运行没有确认 `TASK_IDENTITY_PARTIAL`；最强主张是“效应在重复间不稳定，且 exact-arm 守卫失败” | `v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md`（§13.7）；`v3_staging/synthesis_20261130/CRP5_CORRECTION.md`（`Cross-model repeat` 节）；`v3_staging/crp5_crossmodel_repeat_hiyo_20261201T063419Z/summary.json`（`decision`、`manipulation_check.ok=false`） | 第二次判定 MIXED、H_Task 不成立、exact guard `ok=false`；第一次的 `TASK_IDENTITY_PARTIAL` 只是单次描述 | VERIFIED（context） |

> 第二次跨模型复跑与基线、第一次跨模型运行使用同一 `plan.json`、`selection.json`、`marker_coding.json`（SHA-256 `f529a3a9…`、`346d61d5…`、`d054fd78…` 三对一致）；`crp5_crossmodel_repeat_hiyo_20261201T063419Z/hashes.json` 12/12 校验通过。第二次跨模型运行的 `REPORT.md` §5–§7 散文含旧数字，本文引用其 §1/§4 表与 JSON/CSV，不引用该散文。

## 明确未主张

1. **没有主张模型身份的因果效应。** 第二后端同时改变了模型和有效预算；`budget-gate observe` 记录的是契约偏离，不是把模型当作唯一自变量。
2. **没有主张标记导致 `weighted_score` 反转。** 正文用的是“一致，但不是其原因”；CRP-4 的阴性结果支持这一边界。
3. **没有给出精确的超预算次数。** 9/96 是观测下界，另有 9/96 缺少 `reasoning_tokens`。
4. **没有把结论推广到两个任务之外。** 刺激是 2 个合成任务、6 个 item/格、两次跨模型复跑 + 一次同后端复跑；不是基准，也不是基率。
5. **没有说“任务身份稳定迁移”。** 第一次运行的单次标签是 `TASK_IDENTITY_PARTIAL`；第二次同路由复跑判定 `MIXED`、`H_Task` 不成立、exact-arm 守卫失败，标签未被确认。
6. **没有说“句法完成有效”。** H_Form 在基线、第一次跨模型和第二次跨模型上均被拒绝；completed−mid 为 +2/0、+2/0、+1/0。
7. **没有说 4/6 是稳定边界。** 同后端、同面板复跑是 0/6；这只说明基线 4/6 没有复现，n=6 下不足以把真实 mid-expression 比率钉在 0（跨轮 exact McNemar p=0.125）。
8. **没有把 `TASK_IDENTITY_PARTIAL` 写成稳定标签。** 它只是第一次跨模型运行的单次描述；第二次运行没有确认它，本文也不把它当作任何格子的比率。
9. **没有解释第二次跨模型复跑的 2 个“其他”扰动值。** `crp5-r-002`（184.60）和 `crp5-r-016`（198.02）既不是预测的 follow，也不是正确的 recompute；本文只记录，不归因。

## 本轮复核命令与结果

在 `pi-rsi/v3_staging/` 下执行：

```text
python3  # 读取两个 raw_calls.jsonl，重算 panel/HTTP/stop/exact/follow/reasoning_tokens
  第一次跨模型：panel=96, HTTP 200=96, stop=96, exact correct=48/48
  第一次跨模型 perturbed follow=8, correct recompute=40, other=0
  第一次跨模型 reasoning_tokens 缺失=9/96

shasum -a 256 {plan,selection,marker_coding}.json  # 两侧各三次
  三对哈希全部一致

python3  # 校验 crp5_crossmodel_hiyo_.../hashes.json
  18/18 files verified

python3  # 校验 crp5_repeat_linuxdo_.../hashes.json；重算 repeatability/summary
  18/18 files verified
  96/96 HTTP 200, 0 retries, 92/96 content identical
  exactly 4 flips: crp5-r-006/-014/-022/-046
  repeat decision MIXED; h_task_supported=false

python3  # 校验 crp5_crossmodel_repeat_hiyo_.../hashes.json；重算 repeatability/summary
  12/12 files verified
  96/96 HTTP 200, 0 retries, 96/96 request_sha256 identical, 63/96 content identical
  exact correct 44/48; weighted_score cells 10/12 each
  perturbed 17 follow / 29 recompute / 2 other
  repeat decision MIXED; h_task_supported=false; exact-arm guard ok=false
```

未修改任何原始 artifact；未 commit、未 push、未发布。
