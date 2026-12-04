# FACT_CHECK — 精确率 n/a：省下 40.4% 的分数卡，一个真阳性都没有

核查对象：`_blog_drafts/precision-na/post.md`

核查日期：2026-12-03

主要证据根目录：
- 记分卡侧：`/Users/sampan/Documents/GitHub/pi-rsi/`
- P13 侧：`/Users/sampan/Documents/GitHub/agent-autoresearch/results/continuous/p13/`

状态说明：**VERIFIED** 表示原始 artifact 直接支持；**CONTEXT** 表示数字正确但必须保留正文限定；**BOUNDARY** 表示来源支持的是可识别范围或不可主张的边界；**CORRECTED** 表示正文描述的是被修正的旧口径。

| # | 文章中的说法 | 状态 | 精确来源 |
| ---: | :--- | :--- | :--- |
| 1 | 记分卡原行曾写 "15.0% chars saved / 0 Tracebacks Lost / 100% Turn 15 Precision — Approved"，2026-11-30 复核后改为 40.4% / 0 / n/a（0 TP）/ 0.0% recall。 | **CORRECTED** | `revalidation:83-89`; `MORNING_STATUS_DAY2.md:35,41` |
| 2 | 冻结语料 all-text 原始 3,114,828 字符 → 清洗后 1,857,606 字符，省下 40.4%（1,257,222 字符）。 | **VERIFIED** | `revalidation:25-28`; `frozen snapshot:20-22` |
| 3 | 冻结切片为 72 条轨迹、1,643 条文本观察，其中 1,552 条来自 bash。 | **VERIFIED** | `revalidation:18,25`; `frozen snapshot:4,7,18` |
| 4 | 关键诊断行 491 条，逐行匹配后丢失 0 条。 | **VERIFIED** | `revalidation:29,68`; `frozen snapshot:26-27` |
| 5 | 旧审计用 `^` 锚定整段观察，只有首行可命中（164 `findall` vs 537 per-line / 491 distinct）；改为逐行后 0 丢失仍成立。 | **VERIFIED** | `revalidation:68` |
| 6 | Rule A 在 Turn 15 为 TP=0、FP=0、FN=11。 | **VERIFIED** | `frozen snapshot:54-58`; `revalidation:31,54` |
| 7 | Turn 15 精确率是 n/a，含义为"没有做过阳性预测"，不是 100%。 | **CORRECTED** | `revalidation:66,89`; `frozen snapshot:72` |
| 8 | Rule A 在失败样本上的召回率为 0.0%。 | **VERIFIED** | `frozen snapshot:56-58,72`; `revalidation:55` |
| 9 | 生成器过去把 TP=FP=0 时的精确率硬编码为 100.0%，现已改为 n/a。 | **VERIFIED** | `revalidation:66` |
| 10 | 重复看门狗未被验证为有用检测器（0 TP、0 recall、n/a precision）。 | **VERIFIED** | `revalidation:91`; `frozen snapshot:72-76` |
| 11 | 硬截断 Rule B 在 Turn 15 摧毁 19/39（48.7%）个通过的 run 与 15/15 个长通过 run。 | **VERIFIED** | `frozen snapshot:65`; `revalidation:33,56` |
| 12 | 40.4% 主要来自 head/tail 折叠约 39.2 个百分点；ANSI 去除 0.1%，重复行合并 1.1%。 | **VERIFIED** | `frozen snapshot:31-43,75`; `revalidation:75-81` |
| 13 | 实现中没有专门的进度条压缩器，`\r` 被 `str.splitlines()` 当作换行符处理。 | **VERIFIED** | `frozen snapshot:39-43`; `revalidation:81` |
| 14 | 开着却没有被触发的 cleaner 只是 offer effect，不是测得的通过率收益。 | **VERIFIED** | `frozen snapshot:76` |
| 15 | 当前切片 46.4%（135 条轨迹）只是描述性，不取代冻结版本。 | **CONTEXT** | `revalidation:19,48,60` |
| 16 | 复核为离线重放，不运行 benchmark、container 或 provider，不做机制有效性主张。 | **BOUNDARY** | `revalidation:3,112`; `frozen snapshot:9-10` |
| 17 | D2 执行仍为 NO-GO：guest systemd 冻结、Docker 不可用。 | **VERIFIED** | `MAGPIE_30D_REVIEW.md:25`; `revalidation:112` |
| 18 | P13 主队列 `qwen3coder_verified_minisweagent` 有 500 条轨迹，其中 175 条出现过第一个通过检查点。 | **VERIFIED** | `report.md:3`; `summary.json:7-10`; `independent/output.json:353-387` |
| 19 | 首次通过之后记录的 646 个显式失败检查点中，244 个（37.8%）来自最终被判为 resolved 的轨迹。 | **VERIFIED** | `report.md:3`; `summary.json:43-44`; `independent/output.json:420-423` |
| 20 | 该比例的 task-bootstrap 95% 区间为 19.2–61.0%。 | **VERIFIED** | `summary.json:56-59`; `independent/output.json:443-450` |
| 21 | 40 条贡献失败的轨迹中 28 条最终 resolved 且全部在已记录检查点恢复；失败检查点中位数 3 vs 28；把 null 计为失败得 38.3%；去掉最大贡献者得 42.0%。 | **VERIFIED** | `report.md:3,5`; `summary.json:21-29,45-54`; `independent/output.json:398-441` |
| 22 | P13 是描述性档案重放：检查点可重复已评估 patch，分母是记录步状态；不证明 agent 看到 receipt，不支持 causal termination-lag 主张。 | **BOUNDARY** | `report.md:5,17`; `HARNESS_CONSTITUTION.md:138-149`; `MAGPIE_30D_REVIEW.md:54` |

路径缩写：`revalidation` = `pi-rsi/v3_staging/OBS_AND_EARLY_EXIT_REVALIDATION_2026-11-30.md`；`frozen snapshot` = `pi-rsi/v3_staging/snapshots/OBS_AND_EARLY_EXIT_SIM_frozen_20261124T0805CST.md`；`MORNING_STATUS_DAY2.md` = `pi-rsi/results/next/night1_g0/MORNING_STATUS_DAY2.md`；`HARNESS_CONSTITUTION.md` = `pi-rsi/v3_staging/HARNESS_CONSTITUTION.md`；P13 侧文件相对于 `agent-autoresearch/results/continuous/p13/`。

## 明确未主张

1. 不把"省下 40.4% 字符"写成检测器有效或通过率提升的证据；它只描述清洗后的字符体积。
2. 不把 n/a 写成 100% 精确率；0/0 没有定义。
3. 不把 0 TP、0 recall 写成"重复模式不存在"，只写成检测器在本语料上未被验证。
4. 不把当前切片 46.4% 写成冻结结论，也不把机械 pass-rate 投影（78.0%→40.0%）写成 benchmark 结果。
5. 不把 P13 的 244/646 写成 agent 行为或终止滞后的成因；它是最终判定遮蔽的失败状态暴露。
6. 不声称 agent 看到了任何 receipt，也不声称 stale receipt 造成了 termination lag。
7. 不把"最终 resolved"写成"过程中没有失败检查点"，也不为缺失的终点快照补造记录。
8. 不调用模型、不调用发布接口；本文为草稿，未发布。
