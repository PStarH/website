# FACT_CHECK — 预算不是成本旋钮，是推理链的截断器

核查对象：`_blog_drafts/budget-as-censor/post.md`
核查日期：2026-12-02
证据根目录：`pi-rsi/`（下表路径均相对于此）

状态说明：

- **VERIFIED**：canonical artifact、报告原文或直接重算支持该说法。
- **VERIFIED（context）**：数字正确，但只在指定任务、后端、口径或样本下成立；正文已带上下文。
- **VERIFIED（derived）**：由 artifact 的原始计数直接算出的派生量，未引用报告的结论字段。
- **BOUNDARY**：来源支持的是限制条件或“不可主张”，不是正向数值结论。
- **NOT CLAIMED**：正文刻意没有提出的主张。

## 逐条核查

| # | 文章中的说法 | 证据（路径:行） | 独立复核 | 状态 |
| ---: | :--- | :--- | :--- | :--- |
| 1 | 8 题易面板、每题 3 次重复；这一轮探针共 492 次 HTTP 调用、0 次传输失败 | `v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md:5,19-26`；`v3_staging/reasoning_budget_probe_20261130T043343Z/ANALYSIS.md:5,44-48` | 重算 `raw_calls.jsonl`：402 条记录 = 360 次 reasoning + 42 个 tool 对话；42 个 tool 对话 × 2 轮 + 48 次 off-switch = 492 次 HTTP；360/360 reasoning 为 200，42/42 tool 对话全部轮次 HTTP-ok，48/48 off-switch 为 200；0 次失败 | VERIFIED |
| 2 | 预算 8 和 16 都是 18/24，各带 6 个静默错误；两个任务各 3 次重复，同一任务内输出逐字相同 | `v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md:22-23`；`v3_staging/reasoning_budget_probe_20261130T043343Z/ANALYSIS.md:78-85` | 按 `model_key=linuxdo` 重算：b8 18/24、b16 18/24；各 6 个错误，`warehouse` 3 次、`discount_tax` 3 次；`warehouse` b8 为 493×3、b16 为 252×3；`discount_tax` 两档均为 60×3 | VERIFIED |
| 3 | 预算 32 及以上回到 24/24 | `v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md:24-26` | 重算 b32、b64、b128 均为 24/24，0 个静默错误 | VERIFIED |
| 4 | 12 题难面板 24/32/48/64 的正确数是 9/18/26/30（每档 36 次），64 仍有 6 个静默错误 | `v3_staging/budget_knee_probe_20261130T055700Z/REPORT.md:7-13`；`v3_staging/budget_knee_probe_20261130T055700Z/analysis_output.txt:7-11` | 重算主网格 180 条记录：24=9/36（27 SW）、32=18/36（18 SW）、48=26/36（10 SW）、64=30/36（6 SW） | VERIFIED |
| 5 | 515 次网关调用里 `finish_reason=length` 为 0；所有失败都是 200、stop、非空 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:119-125`；`v3_staging/budget_knee_probe_20261130T055700Z/REPORT.md:58`；`v3_staging/budget_knee_probe_20261130T055700Z/analysis_output.txt:58` | 重算 515 条记录（180 主网格 + 180 上延 + 155 聚焦）：515/515 HTTP 200、515/515 `stop`、0 个 `length`；74 个静默错误全部非空 | VERIFIED |
| 6 | 96 的网格是 36/36，但 `code_trace_2` 聚焦合并为 17/18，含 1 个静默错误；104 是 9/10 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:99-115`；`v3_staging/budget_knee_probe_20261130T055700Z/analysis_output.txt:36-49`；`v3_staging/synthesis_20261130/derived_stats.json:225-257` | 重算 `code_trace_2` 的 96 行：15 次聚焦 14/15 + 3 次上延 3/3 = 17/18；104 为 9/10 | VERIFIED（context：17/18 只指 `code_trace_2`，不是 12 题聚合） |
| 7 | Pi CLI：96 是 56/60（4 个静默错误），128 是 58/60（2 个），256 和 1024 都是 60/60 | `v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:16-21`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/REPORT.md:14-20` | 重算 `runs.jsonl` 的 240 条 panel 记录：56/60、58/60、60/60、60/60；错误数为 4、2、0、0；报告把这 6 条归为 silent-wrong | VERIFIED |
| 8 | 288 次线缆调用逐字发送了配置的预算 | `v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:128-139`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/REPORT.md:43-52` | 重算 `raw_wire.jsonl`：288 条、288 条 HTTP 200；288 个请求体都带 `thinking_token_budget`，且 `max_completion_tokens=16384 >= budget+1024`；4 档各 72 条 | VERIFIED |
| 9 | 128 只比 `code_trace_2` 观察到的天然最大长度 127 高一个 token；Pi 128 的 2 个静默错误落在 `logic_order`，其天然长度可到 330 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:99,115`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:96` | 重算 raw HTTP 的 `code_trace_2` default 36 次：max=127；`logic_order` default max=352（主网格 6 次），Pi 1024 的 max=330；Pi 128 的 silent-wrong 行是 `logic_order` rep 4/5（Cai、Dee） | VERIFIED（context） |
| 10 | 256 在原始 HTTP 的聚焦复跑是 15/15，在 Pi CLI 面板是 60/60；最大推理长度 246 | `v3_staging/budget_knee_probe_20261130T055700Z/analysis_output.txt:48`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:20,72,161` | 重算 256 聚焦 15/15；Pi 256 的 60 条 panel 全部正确，`reasoning_tokens` max=246 | VERIFIED |
| 11 | 413 个受预算约束调用中，74 个静默错误全部饱和，219 个未饱和调用没有一个错；120 个正确答案也饱和；敏感度 100%、特异度 64.6%、PPV 38.1% | `v3_staging/synthesis_20261130/derived_stats.json:193-203`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:166-178` | 从 515 条 knee 记录重算：413 个 budgeted；74 sat-wrong、120 sat-correct、0 unsat-wrong、219 unsat-correct；敏感度 74/74；特异度 219/(219+120)=64.6%；PPV 74/(74+120)=38.1% | VERIFIED（derived） |
| 12 | 工具轮次里预算 8 把平均 completion token 从 49.17 压到 47.00，只省 4.4%；算术正确率掉了 25 个百分点 | `v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md:22-23,57-58`；`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:236-243` | 47.00/49.17=0.9559，降幅 4.4%；18/24 vs 24/24 = −25pp。两个数字来自不同任务类，正文用分号并列，没有把工具轮次的节省外推到算术 | VERIFIED（context：不同任务类，成本为描述性） |
| 13 | Pi 在 256 与 1024 的平均 completion token 是 85.95 与 86.27 | `v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:159` | 对照 §3 表：CT mean 85.95 / 86.27；差 0.32，约 0.4% | VERIFIED |
| 14 | CRP-1：85 个静默错误里 32 个（37.6%）等于字面前缀值，前缀家族 44 个（51.8%）；85/85 在 4 倍预算下恢复，且沿同一操作前缀继续 | `v3_staging/synthesis_20261130/CRP1_CORRECTION.md:25-29,142-144,173-175` | 重算 `coding.csv`：`answer_prefix_A=1` 32/85；`answer_prefix_B=1` 44/85；`recovered=1` 85/85；`step_prefix=1` 85/85 | VERIFIED |
| 15 | CRP-2：精确前缀回放只复现 0/30 个原错误答案，给足空间恢复 30/30；扰动最后可见状态只有 14/30 沿用扰动值；分布 6/6、0/6、6/6、0/6、2/6 | `v3_staging/synthesis_20261130/CRP2_CORRECTION.md:80-87,139-156` | 重算 `coding.csv` 的 30 条 primary：`exact_high_reproduction` 0/30；`exact_high_correct` 30/30；`perturbed_follow` 14/30；逐任务 6、0、6、0、2 | VERIFIED |
| 16 | CRP-4：末尾 `?` 在 `discount_stack` 有效（6/6→0/6），在 `weighted_score` 完全无效（0/6→0/6） | `v3_staging/synthesis_20261130/CRP4_CORRECTION.md:117-124` | 重算 `coding.csv` 的 perturbed 臂：`discount_stack` settled 6/6、tentative 0/6；`weighted_score` settled 0/6、tentative 0/6 | VERIFIED（context：两个任务、每格 n=6；标记是任务特定杠杆，不是一般原因） |
| 17 | CRP-5：基线 mid-expression 4/6；同后端复跑 0/6；第一次跨模型 5/6、3/6，标签为单次 `TASK_IDENTITY_PARTIAL`；第二次跨模型 5/6 vs 1/6、6/6 vs 3/6，判定 MIXED；exact-arm 44/48；H_Form 在基线与跨模型上均被拒绝 | `v3_staging/synthesis_20261130/CRP5_CORRECTION.md:35-49,85-90,100-113` | 重算四个 `coding.csv`：基线 6/6、4/6、0/6、0/6；同后端复跑 6/6、0/6、0/6、0/6；第一次跨模型 5/6、3/6、0/6、0/6；第二次 `discount_stack` 5/6 vs 1/6、6/6 vs 3/6，`weighted_score` 1/6 vs 0/6 两格；exact 48/48、48/48、48/48、44/48 | VERIFIED（context：n=6/格；效应在重复间不稳定） |
| 18 | `maxTokens` 小到留不出 1024 个答案 token 时（`maxTokens ≤ 1024`），预算字段会静默消失；要保证配置值原样到达，`maxTokens` 至少要是预算加 1024 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:22-48,146`；`v3_staging/budget_knee_probe_20261130T055700Z/payload_verification/PAYLOAD_REPORT.md:7-16` | 8 个 payload case 全 PASS；`clamped_absent` 的 `max out=600`、实际字段为 None；正文没有说所有小于 budget+1024 的情况都必然消失，只把 `maxTokens ≤ 1024` 写成字段消失的条件 | VERIFIED（wire plane；mock server，只验证出站请求） |
| 19 | 这些证据来自一个后端（`vllm-0.34.0-dp8-ep-eb648798`）、合成任务、小样本；温度 0 也不完全确定 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:163-170`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:194-200` | 515 条 knee 记录的 `system_fingerprint` 515/515 都是该字符串；Pi CLI 报告同样只列一个后端；两份 limitations 都写明合成任务、n 小、温度 0 非完全确定 | BOUNDARY |
| 20 | 256 是这个面板的余量，不是通用地板；96 和 128 都不安全 | `v3_staging/budget_knee_probe_20261130T055700Z/ANALYSIS.md:115,154`；`v3_staging/pi_cli_budget_validation_20261130T081530Z/ANALYSIS.md:161-164`；`<local>/Documents/GitHub/_blog_drafts/MAGPIE_30D_REVIEW.md:21,68` | 96 在 Pi CLI 是 56/60（4 SW），128 是 58/60（2 SW）；256 是 60/60，但 max RT=246，离 cap 只有 10；报告把 1024 列为保守回退 | BOUNDARY |

## 明确未主张

1. **没有说饱和导致错误。** 饱和是静默错误的必要条件（74/74），不是充分条件（120 个正确调用也饱和）；正文只把饱和当重试触发器。
2. **没有说 96 或 128 安全。** 96 在 `code_trace_2` 聚焦复跑是 17/18，在 Pi CLI 是 56/60；128 在 Pi CLI 是 58/60，2 个静默错误落在 `logic_order`。
3. **没有说 256 是通用地板。** 256 只在这一个 12 题合成面板、一个后端、这一轮运行里是 60/60；最大推理长度 246，余量只有 10 个 token。
4. **没有把 37.6% 当基率。** CRP-1 的 85 个失败来自已知易感任务，是条件样本，不是所有任务的静默错误中“字面前缀”的占比。
5. **没有说任务标签、切点或标点能预测失败。** CRP-2 的任务分裂在 CRP-5 的同后端复跑中没有稳定复现；CRP-3 的切点交叉也没有通过 H_C/H_Task（`v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md:30`）；CRP-4 的 `?` 标记、CRP-5 的句法完成也都没有通过作为一般分类器的检验。正文明确要求独立重算。
6. **没有把 4.4% 的 token 节省当成普遍成本系数。** 它来自两个两轮工具案例、每臂 6 次对话；正文用它说明“低预算不等于省钱”，没有给出成本模型。
7. **没有说一个后端、合成任务、温度 0 的结果可以外推。** 正文末段把后端、任务类型、样本量和采样非确定性都列为边界。
8. **没有说 288/288 证明预算值足够。** 它只证明 Pi 把配置值逐字放到线上；值本身是否足够，要由任务类天然长度决定。
9. **没有说 `finish_reason=length` 会出现。** 515 次 knee 调用中为 0；正文把它当作“客户端没有可见截断信号”的证据，而不是“截断不存在”。
10. **没有说 120 个饱和正确答案是错误。** 它们说明 saturation 的特异度只有 64.6%，不能单独判错。

## 本轮复核命令与结果

在 `pi-rsi/v3_staging/` 下，用 Python 标准库读取原始 JSONL/CSV，不调用模型、不修改 artifact：

```text
python3  # 读取 reasoning_budget_probe.../raw_calls.jsonl
  402 records = 360 reasoning + 42 tool
  linuxdo b8 18/24 (6 SW), b16 18/24 (6 SW), b32/b64/b128 24/24
  finish_reason=length = 0

python3  # 读取 budget_knee.../raw_calls.jsonl + extension + 3 个 focused
  515 records; HTTP 200 515; finish_reason=stop 515; length 0
  budgeted 413; sat-wrong 74; sat-correct 120; unsat-wrong 0; unsat-correct 219
  specificity 0.6460; PPV 0.3814

python3  # 读取 pi_cli.../raw_wire.jsonl
  288 records; HTTP 200 288; thinking_token_budget present 288
  max_completion_tokens >= budget+1024 288; 4 档各 72

python3  # 读取 pi_cli.../runs.jsonl
  panel 240; 96=56/60, 128=58/60, 256=60/60, 1024=60/60
  256 max reasoning_tokens=246; 1024 max=330

python3  # 读取 CRP-1/2/4/5 的 coding.csv
  CRP-1: prefixA 32/85; prefixB 44/85; recovered 85/85; step_prefix 85/85
  CRP-2: exact_high reproduction 0/30; exact_high correct 30/30; perturbed_follow 14/30
  CRP-4: discount_stack settled 6/6, tentative 0/6; weighted_score 0/6, 0/6
  CRP-5: baseline 6/6, 4/6; repeat 6/6, 0/6; cross-model 5/6, 3/6; cross-model repeat 5/6, 6/6; exact 44/48
```

未修改任何原始 artifact；未 commit、未 push、未发布；没有新的模型调用。
