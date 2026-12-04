# Sources — precision-na

文章：`_blog_drafts/precision-na/post.md`

静态页：`_blog_drafts/precision-na/index.html`

核查表：`_blog_drafts/precision-na/FACT_CHECK.md`

日期：2026-12-03

## 证据根目录与发布边界

本文横跨两个 sibling workspace，均非可发布产物：

- 记分卡侧：`/Users/sampan/Documents/GitHub/pi-rsi/` 的 `v3_staging/`。原始冻结报告字节未改动，复核只生成带时间戳的新快照；revalidation 状态为 `PASS_WITH_CORRECTIONS`。
- P13 侧：`/Users/sampan/Documents/GitHub/agent-autoresearch/results/continuous/p13/`。它是 Pi-RSI 当前工作区之外的 sibling source；外部发布前需按 publication kit 标记 external 或 vendoring。本文只引用本地 artifact。

## 记分卡侧 artifact

| Artifact | 路径 | 用途 |
| :--- | :--- | :--- |
| 复核报告 | `pi-rsi/v3_staging/OBS_AND_EARLY_EXIT_REVALIDATION_2026-11-30.md` | 冻结复现、六处报告缺陷、决策影响与边界 |
| 冻结快照（精确重放） | `pi-rsi/v3_staging/snapshots/OBS_AND_EARLY_EXIT_SIM_frozen_20261124T0805CST.md` | 40.4% / 0 行丢失 / Rule A 0 TP / Rule B 摧毁率的原表 |
| 冻结原报告（未改动） | `pi-rsi/v3_staging/OBS_AND_EARLY_EXIT_SIM.md` | 被复核的原始 artifact |
| 当前描述性快照 | `pi-rsi/v3_staging/snapshots/OBS_AND_EARLY_EXIT_SIM_current_20261130.md` | 46.4% 当前切片，描述性、不取代冻结版本 |
| 机器可读核查 | `pi-rsi/v3_staging/snapshots/OBS_AND_EARLY_EXIT_REVALIDATION_2026-11-30.json` | 期望值检查 |
| 记分卡行 | `pi-rsi/results/next/night1_g0/MORNING_STATUS_DAY2.md:35,41` | 旧行与 2026-11-30 更正记录 |
| 生成器与守卫 | `pi-rsi/v3_staging/g_obs_clean/offline_eval.py`、`revalidate_obs_artifact.py`、`test_offline_eval.py` | 离线重放、确定性守卫与 13 个回归测试 |

## P13 侧 artifact

| Artifact | 路径 | 用途 |
| :--- | :--- | :--- |
| P13 report | `agent-autoresearch/results/continuous/p13/report.md` | 结论、bootstrap 区间、敏感性、限制与独立复核摘要 |
| P13 summary | `agent-autoresearch/results/continuous/p13/summary.json` | 机器可读的 cohort、gate、terminal、bootstrap 计数 |
| 独立重算输出 | `agent-autoresearch/results/continuous/p13/independent/output.json` | 独立 Git-object reader 重算的 numerator/denominator |
| 独立审计代码 | `agent-autoresearch/results/continuous/p13/independent/audit.py` | 不导入主分析脚本的独立实现 |
| 冻结时间 | `agent-autoresearch/results/continuous/p13/frozen_utc.txt` | `2026-12-02T07:54:24.600429+00:00` |
| 协议 pin | `agent-autoresearch/results/continuous/p13/protocol.sha256` | `5fd13997…2db0f` → `experiments/post_fix_failure_exposure_protocol.md` |

关于 `independent/verification.txt`：任务所列的该文件名在本仓库树中仅存在于 `agent-autoresearch/results/continuous/p14/independent/verification.txt`，内容是 P14 的 receipt/terminal 身份重算（`ALL_MATCH True`）。它不是 P13 数字的来源；P13 的独立复核证据是上表的 `independent/output.json` 与 `independent/audit.py`。P14 的 verification.txt 只作为"不声称 agent 看到 receipt"这一边界的背景被查阅。

## 数据 pins

| 项目 | 值 |
| :--- | :--- |
| 冻结语料截止时间 | `2026-11-24T08:05:00+08:00` |
| 冻结切片 | 72 条轨迹；corpus fingerprint `aa254e52f1b972125fbab66fff279b3c81ab0349ff25e841663e6eebc820da65` |
| 当前切片 | 135 条轨迹；fingerprint `297c73be9b0fdcc0f360f7a1ac04d70ad0d2c98526ec6bbd98771a6ac18dbe37` |
| 冻结原报告 SHA-256 | `809d2e2031ed7b6ba2173348dde98075e4acc0b0754b0f6c073c57b35e11c63a` |
| P13 原始 grade 源提交 | `40a5b65aabf02063cd7a940a82bdee10fdbc91e6` |
| P13 协议 SHA-256 | `5fd139970a549547f8ebed431f4e928523cf123ece45726d0e2511144972db0f` |

静态页内联全部样式，不加载外部字体、脚本、图片或分析接口；原始 grade 文件与冻结报告保持未改动。

## 关键数字的来源链

| 数字或边界 | 一手来源 | 交叉来源 |
| :--- | :--- | :--- |
| 40.4% / 1,257,222 字符 / 0 行丢失 / 491 条关键行 | `revalidation:25-29`; `frozen snapshot:20-27` | `MAGPIE_30D_REVIEW.md:25` |
| 100% precision → n/a（0 TP / FP=0 / FN=11）、recall 0.0% | `revalidation:31,54-55,66,89`; `frozen snapshot:54-58,72` | `MAGPIE_30D_REVIEW.md:48` |
| 39.2 个百分点来自 head/tail、无专门进度条压缩器 | `frozen snapshot:31-43,75`; `revalidation:75-81` | — |
| Rule B Turn 15 摧毁 19/39 与 15/15 | `frozen snapshot:65`; `revalidation:33,56` | `revalidation:58`（机械投影，非 benchmark） |
| 244/646、37.8%、bootstrap 19.2–61.0% | `report.md:3`; `summary.json:43-44,56-59` | `independent/output.json:420-423,443-450` |
| 28/40 最终 resolved 且全部恢复、中位数 3 vs 28、38.3% / 42.0% | `report.md:3,5`; `summary.json:21-29,45-54` | `independent/output.json:398-441` |
| 描述性重放、不证明 receipt 可见、不支持因果 termination lag | `report.md:5,17`; `revalidation:3,112` | `HARNESS_CONSTITUTION.md:138-149` |

## 阅读口径

记分卡侧："40.4% 字符节省"与"0 条关键行丢失"是冻结语料上的真实计数，但它们不支撑检测器有效或通过率提升；n/a 是 0/0 的正确记号，不是高精确率。P13 侧："244/646"是最终判定遮蔽的失败状态暴露，用已记录步状态作分母；不向 agent 行为或因果终止滞后外推。所有数字均来自对已保存轨迹的离线重放。

本文没有调用模型、没有调用发布接口、没有修改原始 artifact，也没有 commit、push 或发布。
