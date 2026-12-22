# Sources — receipt-not-at-terminal

文章：`_blog_drafts/receipt-not-at-terminal/post.md`

静态页：`_blog_drafts/receipt-not-at-terminal/index.html`

核查表：`_blog_drafts/receipt-not-at-terminal/FACT_CHECK.md`

日期：2026-12-02

## 证据根目录与发布边界

P14 原始证据根目录为 `agent-autoresearch/results/continuous/p14/`。它是 Pi-RSI 当前工作区之外的 sibling workspace source；Pi-RSI 的发布 kit 明确要求在外部发布前复制或 vendoring，并在此之前标记为 external。本文只引用本地 artifact，不把 sibling 路径写成 Pi-RSI 已包含的发布文件。

| Artifact | 路径 | 用途 |
| :--- | :--- | :--- |
| P14 report | `agent-autoresearch/results/continuous/p14/report.md` | 结论、终点暴露、key conflict、限制与独立复核摘要 |
| P14 summary | `agent-autoresearch/results/continuous/p14/summary.json` | 机器可读的 cohort、gate、terminal、key、typing 计数 |
| Frozen protocol | `agent-autoresearch/results/continuous/p14/protocol.md` | step/checkpoint 语义、receipt typing、key、terminal gate 与不可识别主张 |
| Source manifest | `agent-autoresearch/results/continuous/p14/sources.json` | dataset revision、文件大小、LFS SHA-256、代码 pin 与 URL |
| Acquisition note | `agent-autoresearch/results/continuous/p14/acquisition.md` | paired 文件获取、LFS 比对与 P14a calibration 边界 |
| Independent verification | `agent-autoresearch/results/continuous/p14/independent/verification.txt` | 独立重算的 13 个比较端点与 `ALL_MATCH True` |

## 数据 pins

| 项目 | 值 |
| :--- | :--- |
| Dataset | `musacim/termination-lag-trajectories` |
| Revision | `15b2cea1f2bbf8c9945dea1f6311613ccb0b9ebe` |
| trajectories | `7,257,543` bytes; `a996fe79ea7104de123f756ce076e1d6cf7e5e811c7edb15836a16841b159a2e` |
| patches | `41,062,562` bytes; `028e3a1b8dfdf38fd8224b8ceda7ddddef9280b587c36b55f17fad73c68dc0cf` |
| Recorder semantics | `musacim/termination-lag@40a5b65aabf02063cd7a940a82bdee10fdbc91e6` |
| P14 protocol SHA-256 | `f8b45e2f24e4e0c4046e6c0688b0d17a4e1f4d5f50a5e490bf1d6a10d9d56ccf` |

原始 dataset 的文件 URL 记录在 `sources.json:7-17`。本文的静态页不加载这些外部 URL，也不包含外部字体、脚本、图片或分析调用。

## 关键数字的来源链

| 数字或边界 | 一手来源 | 交叉来源 |
| :--- | :--- | :--- |
| 567 exact-code receipts / 566 exact stages | `summary.json:168-207`; `report.md:16-36` | `independent/verification.txt:1-5` |
| 355/404 terminal binary groups; 237/270 stale trajectories; 28 fresh at final digest | `summary.json:150-166`; `report.md:85-100` | `independent/verification.txt:10-12` |
| 95/500 outside-sequence final patches; terminal gate false | `summary.json:20-43`; `protocol.md:77-85` | `report.md:28-36` |
| 209 exact terminal-identity trajectories | `report.md:100` | `checkpoint.md:20` |
| source + argv + cwd: no binary conflict, one code conflict | `summary.json:45-63`; `report.md:102-111` | `independent/verification.txt:9` |
| runtime fingerprint / dependency closure unavailable | `summary.json:53-72`; `protocol.md:27,55-69` | `pi-rsi/v3_staging/PUBLICATION_KIT_V2.md:100-123` |

## Pi-RSI / MAGPIE boundary records

| Artifact | 路径 | 采用的边界 |
| :--- | :--- | :--- |
| Harness constitution | `pi-rsi/v3_staging/HARNESS_CONSTITUTION.md:138-159` | P14 只允许 bounded exact terminal/checkpoint identity；禁止 causal termination-lag claim；sibling source 要标记 external |
| Publication kit | `pi-rsi/v3_staging/PUBLICATION_KIT_V2.md:86-123` | P14 source 需 vendoring；runtime/dependency closure 未发布；95 outside-sequence 与 3 null 终点不可识别 |
| MAGPIE 30-day review | `_blog_drafts/MAGPIE_30D_REVIEW.md:37-49` | 当前 blog drafts 为未发布工作；草稿需保留证据核查与未发布边界 |

## 阅读口径

P14 的 `terminal` 计数先描述全部有 receipt 的 cohort，以显示终点暴露和 gate 失败；凡是把 receipt 解释为“最终代码的可验证观察”，正文把范围收窄到 209 条同时具备 receipt 与 in-sequence final patch 的轨迹。对其余 61 条不做终点身份推断。

本文没有调用模型、没有调用发布接口、没有修改原始 P14 artifact，也没有 commit、push 或发布。
