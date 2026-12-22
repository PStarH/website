# FACT_CHECK — 有 receipt，不等于它验证了最终代码

核查对象：`_blog_drafts/receipt-not-at-terminal/post.md`

核查日期：2026-12-02

主要证据根目录：`agent-autoresearch/results/continuous/p14/`

状态说明：**VERIFIED** 表示原始 artifact 直接支持；**CONTEXT** 表示数字正确但必须保留正文限定；**BOUNDARY** 表示来源支持的是可识别范围或不可主张的边界。

| # | 文章中的说法 | 状态 | 精确来源 |
| ---: | :--- | :--- | :--- |
| 1 | P14 分析的是固定 revision 的 mini-SWE trajectories 与 patches 配对文件。 | **VERIFIED** | `protocol.md:9-17`; `sources.json:2-20` |
| 2 | 两份 parquet 被匿名获取，且 SHA-256 与发布的 LFS 元数据匹配。 | **VERIFIED** | `acquisition.md:3-10`; `report.md:5-14` |
| 3 | trajectories 文件的 SHA-256 是 `a996fe79ea7104de123f756ce076e1d6cf7e5e811c7edb15836a16841b159a2e`。 | **VERIFIED** | `sources.json:7-11`; `summary.json:144-147` |
| 4 | patches 文件的 SHA-256 是 `028e3a1b8dfdf38fd8224b8ceda7ddddef9280b587c36b55f17fad73c68dc0cf`。 | **VERIFIED** | `sources.json:13-17`; `summary.json:137-140` |
| 5 | cohort 有 500 条 trajectories。 | **VERIFIED** | `summary.json:7-11,41`; `report.md:3` |
| 6 | 567 条 eligible receipt 有精确整数退出码。 | **VERIFIED** | `summary.json:8,168-194`; `report.md:38-52` |
| 7 | 566 条 receipt 能绑定到精确 checkpoint，1 条 stage ambiguous。 | **VERIFIED** | `summary.json:200-202`; `report.md:28-36` |
| 8 | 404 个 binary command group 中，355 个在最终 digest 没有 binary receipt。 | **VERIFIED** | `summary.json:150-166`; `report.md:85-100`; `independent/verification.txt:10` |
| 9 | 270 条有 receipt 的轨迹中，237 条至少有一个 stale binary group。 | **VERIFIED（CONTEXT）** | `summary.json:155,163-166`; `report.md:87-100`; `independent/verification.txt:11` |
| 10 | 只有 28 条轨迹有 binary receipt 在最终 digest。 | **VERIFIED** | `summary.json:157-163`; `report.md:91-100`; `independent/verification.txt:12` |
| 11 | 500 条轨迹中，95 条 final patch 在 step sequence 外，另有 3 条为 null。 | **VERIFIED** | `summary.json:25-29`; `report.md:28-36` |
| 12 | terminal identity gate 要求 final patch 在序列中的比例至少 95%，本次 gate 为 false。 | **VERIFIED** | `protocol.md:77-85`; `summary.json:13-18`; `report.md:36` |
| 13 | 有 receipt 且 final patch 在 step sequence 的轨迹共有 209 条；另有 61 条终点无法由已发布 checkpoint 识别。 | **VERIFIED（BOUNDARY）** | `report.md:100-100`; `protocol.md:85-89` |
| 14 | 在 source + argv + cwd（runtime_id 为 null）的 key 上没有 binary conflict。 | **VERIFIED** | `summary.json:45-63`; `report.md:102-111`; `independent/verification.txt:9` |
| 15 | 同一 source、argv、cwd 仍有一个 exact-code conflict。 | **VERIFIED** | `summary.json:45-55`; `report.md:106-111`; `independent/verification.txt:9` |
| 16 | runtime fingerprint 没有释放，所有 receipt 的 `runtime_id` 都是 null。 | **VERIFIED** | `summary.json:53-56`; `report.md:102-111`; `protocol.md:27,53-55` |
| 17 | 依赖闭包没有释放；声明 target path 的 freshness 只是下界。 | **VERIFIED** | `summary.json:65-72,125-132`; `report.md:56-68,117-125`; `protocol.md:57-69` |
| 18 | P14 不识别 agent 是否依赖某条 receipt。 | **BOUNDARY** | `report.md:117-126`; `protocol.md:87-89` |
| 19 | P14 不支持“stale receipt 导致 termination lag”的因果主张。 | **BOUNDARY** | `pi-rsi/v3_staging/HARNESS_CONSTITUTION.md:138-149`; `pi-rsi/v3_staging/PUBLICATION_KIT_V2.md:15,31,122-123` |
| 20 | 独立审计在不导入分析脚本的情况下匹配 13 个比较端点。 | **VERIFIED** | `report.md:128-132`; `independent/verification.txt:1-14` |

## 明确未主张

1. 不把 567 条 receipt 写成 567 条最终 patch 的验证。
2. 不把 237/270 写成所有终点都失败；它表示有 receipt 的轨迹中至少存在一个 stale binary group。
3. 不把 28 条 final-digest binary receipt 写成整个 500 条 cohort 的覆盖率。
4. 不为 95 条 outside-sequence 或 3 条 null final patch 插入缺失 checkpoint。
5. 不把 source + argv + cwd 的无 binary conflict 写成运行环境充分相同。
6. 不把 target-path freshness 下界写成依赖闭包的精确结果。
7. 不声称 agent 看到了 receipt 就据此决定停止。
8. 不声称 receipt stale 造成了 termination lag；P14 是 observational identity audit。

P14 源包仍位于 `agent-autoresearch` sibling workspace；它在 Pi-RSI 发布包中应被标记为 external，不能假写成已 vendored。本文为草稿，未发布。
