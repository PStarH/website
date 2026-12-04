# FACT_CHECK — HTTP 200，1/30：同预算 replay 不是回答复现

核查对象：`_blog_drafts/answer-reproduction/post.md`

核查日期：2026-12-04

主要证据根目录：`/Users/sampan/Documents/GitHub/pi-rsi/v3_staging/`

状态说明：**VERIFIED** = 原始 artifact 直接支持且我独立重算一致；**CONTEXT** = 数字正确但必须保留正文限定；**CORRECTION** = 记录来源文档里的更正；**BOUNDARY** = 来源支持的是不可主张的边界。

独立核验方法：用 `CRP2_CORRECTION.md` §9 的复算脚本读 `crp2_reconstruction_replay_20261130T103629Z/raw_calls.jsonl` 与 `selection.json`，调用父评分器 `scripts/run_budget_knee_probe.py`，不读 `summary.json`。我得到 `recon 138 / primary 120`、`http_status 200 = 138/138`、`finish_reason stop = 138/138`、`repro_high 0/30`、`repro_low 1/30`、`follow 14/30`、`recovery high/low/fresh 30/24/30`、任务拆分 `6/0/6/0/2`；与 CRP-2 报告一致。

| # | 文章中的说法 | 状态 | 精确来源 |
| ---: | :--- | :--- | :--- |
| 1 | CRP-2 共 138 次重建调用 + 2 次 canary = 140 条原始记录；主样本 120 次，次级 18 次。 | **VERIFIED** | `CRP2_CORRECTION.md:10-11`（证据与协议）；§0 核验表 `:23-24`；我重算 `records 140 / recon 138 / primary 120` |
| 2 | 5 个主任务 × 6 items × 4 臂 + `base_seven` 6 × 3 臂。 | **VERIFIED** | `CRP2_CORRECTION.md:8,10-11,139-146` |
| 3 | 138/138 为 HTTP 200，138/138 `finish_reason=stop`，0 次 `length`、0 空内容、0 invalid、0 可见截断、0 重试。 | **VERIFIED** | `CRP2_CORRECTION.md:25-27`（§0）、`:117-124`（§2.4）；我重算 `http_status` 138/138、`stop` 138/138 |
| 4 | 精确前缀哈希 72/72、扰动前缀 30/30、fresh 无前缀 36/36。 | **VERIFIED** | `CRP2_CORRECTION.md:28-30,126-128` |
| 5 | fingerprint 稳定为 `vllm-0.34.0-dp8-ep-eb648798`。 | **VERIFIED** | `CRP2_CORRECTION.md:125,228`（§2.4、§6.1） |
| 6 | 同预算臂复现原错误答案 1/30 = 3.3%，Wilson 0.6–16.7。 | **VERIFIED** | `CRP2_CORRECTION.md:32,68,83,199,345`；`crp2.../REPORT.md:151`；我用 `eq(source_answer, content)` 重算 = 1/30 |
| 7 | 高预算臂复现原错误答案 0/30 = 0.0%，Wilson 0.0–11.4。 | **VERIFIED** | `CRP2_CORRECTION.md:31,82,199,345`；我重算 = 0/30 |
| 8 | 同预算臂答对 24/30 = 80.0%，Wilson 62.7–90.5；高预算臂与 fresh 臂各 30/30。 | **VERIFIED** | `CRP2_CORRECTION.md:34-36,85-87,347`；我重算 `correct` = 30/24/30 |
| 9 | 扰动最后一个可见状态在 14/30 改变答案 = 46.7%，Wilson 30.2–63.9。 | **VERIFIED** | `CRP2_CORRECTION.md:33,70,84,173`；我重算 `follow` = 14/30 |
| 10 | 逐任务拆分 `discount_stack` 6/6、`schedule_breaks` 0/6、`profit_two` 6/6、`weighted_score` 0/6、`code_trace_2` 2/6。 | **VERIFIED** | `CRP2_CORRECTION.md:39,139-156,346`；我重算逐任务 follow = 6/0/6/0/2 |
| 11 | 复现判定用父评分器归一比较，数值任务按容差判定，不是逐字比字符串。 | **VERIFIED** | `CRP2_CORRECTION.md:308-315`（§9 复算脚本 `eq()` 用 `math.isclose(rel_tol=1e-9, abs_tol=tol)`）；§0 `:19` |
| 12 | Rev 1 把同预算结果写成含混的“same-budget replay 1/30”；Rev 2 拆为“1/30 答案复现”与“24/30 同预算正确率”。 | **CORRECTION** | `PUBLICATION_KIT_V2.md:278`（更正日志 #10：`reproduction_exact_low` vs `recovery_exact_low`）、`:193`（检查表 13）；`PUBLICATION_KIT_REVIEW_V2.md:18,36` |
| 13 | 运行器原始 `reproduction` 字段在低预算臂是 0/30；分析脚本从原始 `source_answer` 重算只改一条记录（`code_trace_2` rep 5，答案 1），得 1/30。 | **CORRECTION** | `CRP2_CORRECTION.md:54`（派生字段更正）；`analysis.py:671`；我核对原始记录 `source_answer=1, content=1, reproduction=False, correct=False` |
| 14 | 同预算臂 18/30 饱和、6/30 非正确；6 个非正确多为截断残值，不是原答案复现（唯一例外即 rep 5）。 | **VERIFIED** | `CRP2_CORRECTION.md:94,98,183`；我重算低预算臂 `saturation` 18/30、`correct` 24/30 |
| 15 | 低预算臂不是原截断的干净重放：前缀免费，且额外获得 `B_bind` 个新推理 token。 | **BOUNDARY** | `CRP2_CORRECTION.md:72,231`（§6.4）、`:232`（保真门仅一项之差）；`REPORT.md:25` |
| 16 | 温度 0 不完全确定；配对设计只减小、不消除采样波动。 | **BOUNDARY** | `CRP2_CORRECTION.md:233`（§6.6）；`budget_knee_probe_20261130T055700Z/ANALYSIS.md:163-170` |
| 17 | 当前没有有效的预算执行路由；路由接受但不执行 `thinking_token_budget` 时不得主张有效的预算因果效应。 | **BOUNDARY** | `PUBLICATION_KIT_REVIEW_V2.md:93`（无路由可强制预算）、`:98`；`HARNESS_CONSTITUTION.md:5,78,147` |
| 18 | 证据来自一个模型/后端、一个合成面板；选择在因变量上（CRP-1 失败项），每任务 n=6、区间宽。 | **BOUNDARY** | `CRP2_CORRECTION.md:228-230`（§6.1–6.3） |
| 19 | 任务拆分是行为学解释，不是内部机制证明；跨模型与同后端复跑为 `MIXED`，mid-expression 4/6→0/6，exact-arm 守卫 44/48。 | **BOUNDARY** | `CRP2_CORRECTION.md:194,235`（§6.8）；`BRIEF_CN_EN.md:311,315`；`MAGPIE_30D_REVIEW.md:23` |
| 20 | 全部 138 次调用按协议停止条件有效；这是行为学探针，不是内部机制证明。 | **BOUNDARY** | `CRP2_CORRECTION.md:131,231`（§2.4、§6.4）、`:237`（§6.10） |
| 21 | 传输成功、轨迹完整、语义正确、精确复现是四个不同端点；HTTP 200 只覆盖第一层。 | **CONTEXT** | 由 #3/#4/#8/#6 四项分别支撑；`CRP2_CORRECTION.md` §0 核验表、§2.4 完整性表、§2.1 主终点表分列；`budget-as-censor/post.md:3,40` 同源边界 |

## 不主张清单

- 不主张“模型非确定性导致不复现”：没有受控的预算执行路由，且低预算臂前缀免费并带新 token（#15–#17）。
- 不把 1/30 读成“同预算下只有 1/30 答对”：正确率是 24/30（#8、#12）。
- 不把 6/6、0/6 的任务拆分当稳定分类器或内部机制（#19）。
- 不把 0/30 高预算复现写成“答案永远不可复现”：Wilson 上界 11.4%，样本依赖（#7、#18）。
- 不新增模型调用，不发布；本包仅为草稿。
