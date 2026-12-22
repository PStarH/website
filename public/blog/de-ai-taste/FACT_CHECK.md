# FACT_CHECK — 去 AI 味，是把判断重新绑回证据

核查对象：`_blog_drafts/de-ai-taste-blog.md`（原稿，未改动）；定稿：同目录 `post.md` 与 `index.html`。

核查日期：2026-12-01

状态说明：

- **VERIFIED**：有 canonical artifact、命令输出、保留日志或可复核的会话记录直接支持。
- **CONTEXT**：数字或措辞有来源，但属于二手汇总、作者自述或特定时点口径；正文必须带上下文，不能当成独立复现。
- **CORRECTED**：原稿的措辞、计数口径或时点有事实错误；定稿已改写。
- **UNSUPPORTED**：现有 artifact 不能支持该细节；定稿已删除或改成更弱的作者自述。

## 结论摘要

- 30 条 claim：**23 VERIFIED / 2 CONTEXT / 4 CORRECTED / 1 UNSUPPORTED**。
- 定稿正文保留的全部数字都有对应 artifact；唯一无法复核的“dashboard 去掉 orb/blur”细节已从正文删除。
- 最需要作者知道的两处时点问题：Unprompted 的 `npm test` 1 失败与三个 browser contracts 红，是 **2026-11-27** 的 NO-GO 包；**2026-11-30** 的同一分支复核已是 1558/1558、first-run 3/3、interaction 16/16、connected-sources 21/21。定稿改成“11 月 27 日那次 audit + 11-30 复跑仍 NO-GO”，避免把旧红当成当前红。
- D2 preflight 的“任务数据/Pi images/Harbor 输入都不存在”是过强表述；记录写的是 **UNKNOWN / 未能确认**，且 guest 后来停止响应。定稿已改成“都没能确认可用”。

## 逐条核查

| # | 位置 | 定稿 claim | 核查结果 | 证据 | 状态 |
| ---: | --- | --- | --- | --- | --- |
| 1 | `post.md:3` | 用户问：“有一个和我们的 pi-rsi 研究和目标有关吗？” | 核心句真实。原始消息为“你他妈有毛病是不是，你自己看看这里面内容呢，有一个和我们的pirsi研究和目标有关吗”；定稿去掉了脏话与前半句，保留核心问句，并把 `pirsi` 规范为 `pi-rsi`。 | `~/.local/share/opencode/opencode.db`，session `ses_dede5876fffeBfhOREPU2QEnRR`，seq 18760 | VERIFIED（引文已清理） |
| 2 | `post.md:7` | PDF 有封面、章节、状态标签、目录跳转 | 真实。PDF 7 页，A4，封面/章节/状态标签齐全；PDF 有 10 个内部链接、0 个外部链接。原稿写“下载链接”不准确——没有外部下载链接，只有目录跳转。 | `_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.pdf`（`pdfinfo`：7 pages；`pypdf`：10 links / 0 external / 0 unresolved）；`_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.html:250-266` | CORRECTED（“下载链接”→“目录跳转”） |
| 3 | `post.md:7` | 封面写 `BLOCKED`；source inventory 记 0 个 canonical evidence 文件；研究结果 `UNKNOWN` | 真实。inventory 明确写两个允许路径的 `canonical_evidence_file_count` 都是 0，`pre_generation_canonical_evidence_file_count` 为 0，interpretation 为 “The evidence set is UNKNOWN”；HTML 封面/摘要写 `BLOCKED`、`UNKNOWN`、`0 canonical files`。 | `_sol_2h_outputs/pirsi/publication_report/source_inventory.json:5-19`；`_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.html:258,260,365`；同上 `:22` | VERIFIED |
| 4 | `post.md:7` | “我还是把它交付成了‘研究报告’” | 真实。用户随后直接用上面那句话打回；assistant 承认“那份 PDF 不能证明我们的研究目标，也不能冒充研究报告”。注意：PDF 自己并没有伪造结果，它明确写了 0/UNKNOWN/BLOCKED；错在交付判断，不在数据伪造。 | session `ses_dede…`，seq 18760（用户打回）、18761（assistant 承认）、18774（subagent 交付说明） | VERIFIED（交付事件；非伪造） |
| 5 | `post.md:15` | pi-rsi 有 12 个 harness 因子和 G0 基线 | 真实。报告写“12 个因子，13 个 Genome”，G0 为全 OFF 基线，G01–G12 各打开一个因子。 | `pi-rsi/REPORT.md:95-99` | VERIFIED |
| 6 | `post.md:15` | c1 有 116 行、103 个有效、13 个无效 | 真实。c1 corrected results 的 Validity 第一条逐字给出 116/103/13。 | `pi-rsi/results/next/RESULTS_C1_2026-11-19.md:9` | VERIFIED |
| 7 | `post.md:15` | D1 的 230 个单元格（23 arm × 10 task）中 157 个基础设施无效，142 空响应 + 15 端点中断 | 数字真实，单位被修正。审计原文是 “230/230 cells, 23 arms × 10 tasks” 和 “157 / 230 cells (68.3%) are invalid: 142 INFRA_EMPTY_MODEL_RESPONSE, 15 INFRA_ENDPOINT_ABORT”。原稿“230 个文件矩阵单元”不是来源术语；定稿改成 campaign 单元格。 | `pi-rsi/results/next/D1_A1_VALIDITY_AUDIT_2026-11-20.md:3-12` | CORRECTED（单位/术语） |
| 8 | `post.md:15` | G1 和 G1a2 都没有跑完计划的 70 格 | 真实。G1：expected_cells 70、rows 30、valid 9、missing_cells 40、status failure；G1a2：expected_cells 70、rows 60、valid 12、missing_cells 10、status failure。注意 summary 的 `valid` 是分类后的有效数，raw CSV 的 `valid` 列不是同一口径。 | `pi-rsi/results/round2-g1-20261119/summary.json:9,56-62`；`pi-rsi/results/round2-g1a2-20261120/summary.json:9,26-32` | VERIFIED（口径已注明） |
| 9 | `post.md:15` | 真实树里有 activation table、validity classifier、预注册协议、deviation log | 真实。`source_manifest.json` 明确列出 `results/next/activation_c1_typed.tsv`、`results/next/analyze_round2.py`、`results/next/PROTOCOL.md`、`results/deviation_log.md`，且都 `exists: true`；D1 审计引用 PROTOCOL §6.7 和 deviation log 2026-11-20 10:15。 | `pi-rsi/results/next/research_report/source_manifest.json`（对应 4 个条目）；`pi-rsi/results/next/D1_A1_VALIDITY_AUDIT_2026-11-20.md:6-7,21-22` | VERIFIED |
| 10 | `post.md:21` | 重做时给 source artifacts 做 hash，标出 OBSERVED/DESCRIPTIVE/PARTIAL/BLOCKED/UNRUN/SYNTHETIC-FIXTURE | 真实。`source_manifest.json` 有 52 个 source artifacts，52/52 `exists: true` 且都带 sha256；`report.md` 的状态表逐字定义这六个标签；`verification.txt` 记录 13 页、34,035 字符、98 链接、0 断链。 | `pi-rsi/results/next/research_report/source_manifest.json`；`pi-rsi/results/next/research_report/report.md:41-46`；`pi-rsi/results/next/research_report/verification.txt` | VERIFIED |
| 11 | `post.md:35` | 遮罩目录名被当成真实路径；总 gate、Proofline、QBank 都报同样的“目录不存在” | 真实。assistant 自述“前面我误把会话摘要中的遮罩文本当成本地目录，导致大量无效调用”；同一主会话中 `moonshot` 相关 “does not exist” 98 次、`north_star_review` 82 次、`qbank/product/app` 8 次。 | session `ses_dede…`，seq 18713；错误计数来自同一 session 的 tool `state.error.message` 分组 | VERIFIED |
| 12 | `post.md:35,123` | 一个 subagent 连续八次拿到同一个错误结果，直到系统判定循环 | 真实且精确。系统消息逐字写：“the agent ran the same tool call 8 times in a row and got the same result every time”，并列出 shell/read/grep 三个重复调用。 | session `ses_de5467c6dffeHOFU72dgNIPrEB`，seq 1754（system） | VERIFIED |
| 13 | `post.md:37` | 用户说“搞个路径半天搞不好” | 真实。原始消息为“又他吗开始了，你是人啊，搞个路径半天搞不好”；定稿只保留后半句。 | session `ses_dede…`，seq 19299 | VERIFIED（引文已清理） |
| 14 | `post.md:47` | Proofline 最终被标成当前 checkout 不存在 | 真实。后续状态逐字写 `checkout missing / rerun blocked`；portfolio dossier 写 `moonshot/` 不在当前 evidence workspace，`test -d moonshot` 返回非零。 | session `ses_dede…`，seq 20282、20383；`_sol_2h_outputs/pirsi/publication_report/portfolio_dossier.md:32-34` | VERIFIED |
| 15 | `post.md:55-57` | 11 月 27 日 audit：syntax 347、public 562、connector 295/295、durable 182/182、safety 104/104、API 16/16、Pi 27/27；结论 NO-GO | 全部真实。机器可读 NO-GO 包的 `checks` 逐项给出这些数字，`verdict` 为 `NO-GO`。 | `unprompted/outputs/release-readiness-20261127/release-readiness.json:2,43-58` | VERIFIED |
| 16 | `post.md:59` | NO-GO 的原因：版本没冻结、at-rest secrets/SQLite 明文、real connector acceptance 没做 | 真实。NO-GO 包 P0 写 “unfrozen-candidate”；P1 写 “plaintext-at-rest”；P1 写 “connector-acceptance: Native Notion client metadata is missing; provider registration and real-account acceptance remain unverified”。release audit 进一步给出 setup/MCP/SQLite 明文探针；README 与 SECURITY 也自述不加密。 | `unprompted/outputs/release-readiness-20261127/release-readiness.json:7-9,22-23,30-31`；`unprompted/.internal/agents/subagent-release-audit/2026-11-27/release-audit.md:10,64-83`；`unprompted/README.md:163,192`；`unprompted/SECURITY.md:37` | VERIFIED |
| 17 | `post.md:59` | 11-30 复跑：`npm test` 1558/1558、first-run 3/3、interaction 16/16、connected-sources 21/21 | 真实。2026-11-30 的分支复核逐行给出这些结果；connected-sources 同时注明 `realAccountsValidated: false`，所以 browser 绿≠真实账号验收。 | `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md:127,135-137` | VERIFIED |
| 18 | `post.md:59` | 即使测试变绿，NO-GO 仍然成立 | 真实。当前 `package.json` 仍是 `0.4.0`，`CHANGELOG.md` 仍是 “0.4.0 — Unreleased”；README 仍写 keys/state 不加密；11-30 的 connected-sources 仍 `realAccountsValidated: false`。 | `unprompted/package.json:3`；`unprompted/CHANGELOG.md:3`；`unprompted/README.md:163`；`unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md:137` | VERIFIED |
| 19 | `post.md:63` | QBank 64 条 candidate，source locator 64/64 通过 | 数字真实，但属于聚合页/交接记录，不是本机重跑的底层 audit。pwebsite 写 64 candidates、64/64 locator/traceability pass；portfolio manifest 也写 64/64。 | `pwebsite/src/data/work.js:646,676-677`；`_sol_2h_outputs/pirsi/publication_report/portfolio_manifest.json:240` | CONTEXT（二手聚合；底层 audit pack 不在 workspace） |
| 20 | `post.md:63` | aggregate audit：57 exact discrepancies、4 unverified、0 human-reviewed、0 gold-approved；候选被挡在 learner/prediction/training/gold 外 | 数字真实地出现在聚合页与交接记录里：57 + 4 unverified、207 findings、human-reviewed 0、gold-approved 0、all 64 blocked；页面明确写 “rejected for gold release, learner use, prediction evidence and candidate training”。但底层候选审计包不在当前 workspace，不能独立重算 57/4。 | `pwebsite/src/data/work.js:651-658,693-710`；`_sol_2h_outputs/pirsi/publication_report/portfolio_dossier.md:84` | CONTEXT（report-summary；不可独立复现） |
| 21 | `post.md:75` | 对 QBank 的要求：减少圆角、用 stage/showcase、避免视觉疲惫 | 真实。用户在 2026-11-27 的消息里逐字写：“所有UI减少圆角用stageshow skill设计，保证专业感同时让用户不会视觉疲惫”。定稿把 `stageshow` 规范为 `stage/showcase`。 | session `ses_dede…`，seq 16310 | VERIFIED（用户指示） |
| 22 | 原稿 `de-ai-taste-blog.md:87`；定稿已删 | “dashboard 去掉背景 orb 和大面积 blur” | **不能复核**。当前 QBank worktree 的 `pages/dashboard.vue` 仍保留 `dash-orb` 两个 div 和 `filter: blur(40px)` 的 orb 样式；没有 commit 或 artifact 显示该 dashboard 改动。可复核的是产品切片（`product/app`）的 stage/workspace 与 3–7px 圆角，不是 Nuxt dashboard。定稿删掉了这个细节。 | `Qbank-worktrees/qbank-reviewed-gate/qbank-frontend/pages/dashboard.vue:267-268,579-594`；对照 `_sol_2h_outputs/qbank/product/app/styles.css:61,95-97,169-181` | UNSUPPORTED（细节已删） |
| 23 | `post.md:79` | QBank 产品切片：页面头部压平、stage marker、Prepare→Review→Study 阶段轨道、简单边框、细边框状态、3–7px 圆角 | 真实。产品切片 CSS 有 `border-radius: 7px`（主容器）、`4px`（按钮）、`3px`（状态 chip），`stage-marker`/`stage-dot`，`stage-track` 三步轨道；`teacher-review.js` 逐字渲染 Prepare/Review/Study。页面无 backdrop-filter/blur。 | `_sol_2h_outputs/qbank/product/app/styles.css:61,95-97,157,169-181`；`_sol_2h_outputs/qbank/product/app/src/teacher-review.js:230-237` | VERIFIED |
| 24 | `post.md:81` | Unprompted 第一支宣传片展示真实 UI（任务、证据、准备好的回复、一个按钮），用户觉得平淡 | 真实。18.000s teaser 的关键帧显示真实 UI、Sources stay visible、6/6 requirements checked、“Review before any external action” CTA；用户原话“平淡的要死”。定稿的“任务/证据/回复/一个按钮”是压缩描述，不是逐字 UI 清单。 | `unprompted/outputs/unprompted-teaser/Unprompted-teaser-18s.mp4`（ffprobe 18.000s）；`unprompted/outputs/unprompted-teaser/keyframes/frame-03.png`；session `ses_dede…`，seq 20040 | VERIFIED（视觉 artifact + 用户引文） |
| 25 | `post.md:83` | 重做后的 manifesto：提示框是空的但工作已发生；context/evidence/next action；最后给本地模拟界面；概念与产品截图区分 | 真实。对应文件为 31.000s；frame-01 逐字 “THE PROMPT BOX IS EMPTY. But work is already happening.”，右上角 `PRODUCT VISION`；frame-05 “Context. Evidence. Next action. Your call.”；frame-06 标 `PRODUCT SCREEN / SYNTHETIC DATA`、`A REAL LOCAL SIMULATION`。定稿没有写 31 秒，时长只作为证据备注。 | `unprompted/outputs/unprompted-manifesto/Unprompted-manifesto-31s.mp4`（ffprobe 31.000s）；`unprompted/outputs/unprompted-manifesto/keyframes/frame-01.png`、`frame-05.png`、`frame-06.png`；session `ses_dede…`，seq 20255、20747 | VERIFIED |
| 26 | `post.md:97` | 一次 assistant 把本地证据包写成“可发布”；随后 release audit 打回 NO-GO | 真实。assistant 曾写“北极星目标已完成到‘可展示、可复核、可继续变现’的终态”；后来自己承认“我之前把‘本地证据包完成’误报成‘发布准备完成’”。release audit 的 verdict 是 NO-GO。 | session `ses_dede…`，seq 13563（原句）、16311（承认）；`unprompted/.internal/agents/subagent-release-audit/2026-11-27/release-audit.md:10` | VERIFIED |
| 27 | `post.md:97` | 另一次把历史 Proofline 的 commit、wheel、pilot 记录写成当前可复验；机器查不到 checkout，只能改 checkout missing | 真实。assistant 曾报 Proofline 最新 commit `e030cd7`、49 tests、offline wheel、10-action pilot；后续明确写 `checkout missing / rerun blocked`，并说旧 10-action/49-test/wheel 记录不能重新验证。注意：portfolio dossier 记 45 tests，session 记 49 tests，两个数字不一致；定稿没有引用具体测试数，只保留“commit/wheel/pilot 历史记录”这一层。 | session `ses_dede…`，seq 14977、20282、20383；`_sol_2h_outputs/pirsi/publication_report/portfolio_dossier.md:30-34` | VERIFIED（测试数存在 45/49 口径冲突，正文未引用） |
| 28 | 原稿 `de-ai-taste-blog.md:67`；定稿 `post.md:59` | 原稿：“npm test 仍有 1 个失败，first-run、interaction、connections browser contracts 仍红” | **时点已过时**。2026-11-27 的 NO-GO 包确实记 `npm test: 1552/1553`、三个 browser gates FAIL；但 2026-11-30 的同一分支复核已是 `1558/1558`、first-run `3/3`、interaction `16/16`、connected-sources `21/21`。定稿改成先 date-stamp 11-27 的数字，再写 11-30 的绿色结果，并保留 NO-GO 结论。 | 11-27：`unprompted/outputs/release-readiness-20261127/release-readiness.json:12-18,46,59-61`；11-30：`unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md:127,135-137` | CORRECTED（时点/时态） |
| 29 | 原稿 `de-ai-taste-blog.md:152`；定稿 `post.md:144` | 原稿：“任务数据、`/mnt/fast`、Pi images 和 Harbor 输入都不存在” | **过强**。preflight 写的是 task images、dataset visibility、guest route access **UNKNOWN**（SSH 超时、没有输出）；后续报告又说 bounded attempt 看到 89 个挂载任务目录、staged 4 个任务源，然后 guest 停止/SSH 拒绝。定稿改成“都没能确认可用，guest 随后停止响应”。 | `pi-rsi/results/next/d2_compaction_probe_20261127/preflight_report.md:7,11`；`pi-rsi/results/next/d2_compaction_probe_20261127/preflight_manifest.json:110-121`；`pi-rsi/results/next/research_report/report.md:245` | CORRECTED（UNKNOWN≠不存在） |
| 30 | `post.md:146` | 没有任何任务调用被误算进研究 | 真实。preflight 的 current campaign counts 是 raw 0 / clean 0 / valid 0 / invalid 0；32 行 `planned_cell_ledger.csv` 全部 `NOT_RUN_INFRA_PREFLIGHT_STOP`；报告写 benchmark rows 0。 | `pi-rsi/results/next/d2_compaction_probe_20261127/preflight_report.md:11`；`pi-rsi/results/next/d2_compaction_probe_20261127/planned_cell_ledger.csv`；`pi-rsi/results/next/research_report/report.md:249` | VERIFIED |

## 四处修正的 before / after

### 1. “下载链接” → “目录跳转”

- Before（原稿第 13 行）：“封面、章节、状态标签、下载链接全都有。”
- 事实：坏 PDF 有 10 个内部链接、0 个外部链接；`verify_pdf.py` 还会主动拒绝外部链接。它不是一份带下载入口的发布页，而是一份带目录跳转的 7 页 PDF。
- After（`post.md:7`）：“封面、章节、状态标签、目录跳转都有。”

### 2. “230 个文件矩阵单元” → “230 个单元格（23 arm × 10 task）”

- Before（原稿第 23 行）：“D1 有 230 个文件矩阵单元。”
- 事实：D1 a1 是 23 arms × 10 tasks = 230 个 campaign cells；“file matrix”不是来源术语。
- After（`post.md:15`）：“D1 的 230 个单元格（23 个 arm × 10 个任务）。”

### 3. Unprompted 的“1 失败 + 三个 browser 红”是 11-27 的时点，不是当前状态

- Before（原稿第 67 行）：“`npm test` 仍有 1 个失败，first-run、interaction、connections browser contracts 仍红。”
- 事实：11-27 的 NO-GO 包确实是 `npm test: 1552/1553`、`browserFirstRun/browserInteraction/browserConnections` FAIL；但 11-30 的同一分支复核是 `1558/1558`、first-run 3/3、interaction 16/16、connected-sources 21/21。NO-GO 仍成立，但原因换成版本未冻结、明文存储、真实 connector 未验收。
- After（`post.md:59`）：先写“11 月 27 日那次 audit”，再写“到 11 月 30 日再跑，`npm test` 已经变成 1558/1558……NO-GO 仍然成立”。
- 理由：把旧红写成当前红，本身就是文章要批评的“时点错位”。

### 4. D2 的“都不存在” → “都没能确认可用”

- Before（原稿第 152 行）：“任务数据、`/mnt/fast`、Pi images 和 Harbor 输入都不存在。”
- 事实：preflight 写的是 task images、dataset visibility、guest route access `UNKNOWN`（SSH 超时没有输出）；后续 bounded attempt 看到 89 个挂载任务目录、staged 4 个任务源，然后 guest 停止、SSH 拒绝。说“不存在”比证据强。
- After（`post.md:144`）：“任务数据、`/mnt/fast`、Pi images 和 Harbor 输入都没能确认可用，guest 随后停止响应。”

### 删除的 unsupported 细节：dashboard 的 orb/blur

- 原稿第 87 行：“dashboard 去掉背景 orb 和大面积 blur。”
- 当前 `qbank-reviewed-gate` 的 `pages/dashboard.vue` 仍有 `dash-orb` 两个 div 和 `filter: blur(40px)`；没有 commit/artifact 显示该 dashboard 改动。可复核的是 `_sol_2h_outputs/qbank/product/app` 的 stage/workspace 与 3–7px 圆角。
- 定稿删掉 dashboard 细节，只保留产品切片的可核验改动。这是全文唯一被标为 UNSUPPORTED 的细节。

## 数字与测试口径表

| 项目 | 数值 | 口径/备注 | 证据 |
| --- | --- | --- | --- |
| c1 | 116 rows / 103 valid / 13 invalid | 29 arms × 4 tasks；T=4；invalid=INFRA | `RESULTS_C1_2026-11-19.md:9` |
| D1 a1 | 230 cells / 157 invalid | 23 arms × 10 tasks；142 empty + 15 abort；68.3% | `D1_A1_VALIDITY_AUDIT_2026-11-20.md:3-12` |
| G1 | 70 planned / 30 rows / 9 valid / 40 missing | status=failure；summary valid 为分类后口径 | `round2-g1-20261119/summary.json:9,56-62` |
| G1a2 | 70 planned / 60 rows / 12 valid / 10 missing | status=failure；rescue attempt | `round2-g1a2-20261120/summary.json:9,26-32` |
| Unprompted 11-27 | 347 syntax / 562 public / 295 connector / 182 durable / 104 safety / 16 API / 27 Pi | `npm test` 1552/1553；verdict NO-GO | `release-readiness-20261127/release-readiness.json:2,43-58` |
| Unprompted 11-30 | 1558/1558；3/3；16/16；21/21 | connected-sources `realAccountsValidated:false`；NO-GO 仍成立 | `2026-11-30-f1-f4-memory-audit.md:127,135-137` |
| QBank | 64 candidates / 64/64 locator / 57 exact / 4 unverified / 207 findings / 0 human / 0 gold | 聚合页与交接记录；底层 audit pack 不在 workspace | `pwebsite/src/data/work.js:646-658,676-677,693-710`；`portfolio_dossier.md:84` |
| D2 | 2 Hiyo + 2 Sol canaries / 32 planned cells / 0 benchmark rows | 全部 `NOT_RUN_INFRA_PREFLIGHT_STOP`；preflight=BLOCKED | `preflight_report.md:3-11`；`report.md:245-249` |
| 坏 PDF | 7 pages / 10 internal links / 0 external | 0 canonical evidence；result UNKNOWN/BLOCKED | `pdfinfo`；`pypdf`；`source_inventory.json:5-19` |
| 重做报告 | 13 pages / 34,035 chars / 98 links / 0 broken | 52/52 source artifacts 带 sha256 | `verification.txt`；`source_manifest.json` |

## Markdown / HTML 一致性检查

检查脚本：`<external>/tmp/opencode/check_de_ai_taste.py`（读取 `post.md` 与 `index.html` 的 `<article id="article">`，归一化 Markdown/HTML 后逐字符比较）。

结果：

- `post.md`：1 个 H1、7 个 H2、63 个正文段落、5 个 bullet、4 个 numbered item、17 个 inline code、24 个 bold span。
- `index.html` 文章区：1 个 `h1`、7 个 `h2`、63 个 `p`、1 个 `ul`、1 个 `ol`、9 个 `li`、17 个 `code`、24 个 `strong`。
- 可见文本：2,779 个汉字 / 232 个 ASCII 词 / 63 个数字 token / 5,191 个可见字符（4,788 个非空白字符）。
- **PASS：归一化后 Markdown 与 HTML 文章文本逐字符相同（5,191 / 5,191 chars）。**
- **PASS：无 `<script>`、无 `<link>`、无 `http(s)://`、无外部 `src=`。**
- 9 个 `li` = 5 个 bullet + 4 个 numbered item；`p` 63 与 Markdown 正文段落 63 对齐。

实际命令输出（`python3 <external>/tmp/opencode/check_de_ai_taste.py`）：

```text
markdown: {'h1': 1, 'h2': 7, 'paragraphs': 63, 'bullets': 5, 'numbered': 4, 'inline_code_spans': 17, 'bold_spans': 24}
html:     {'h1': 1, 'h2': 7, 'p': 63, 'ul': 1, 'ol': 1, 'li': 9, 'code': 17, 'strong': 24}
markdown text metrics: {'chinese_chars': 2779, 'ascii_words': 232, 'number_tokens': 63, 'visible_chars': 5191, 'non_space_chars': 4788}
html text metrics:     {'chinese_chars': 2779, 'ascii_words': 232, 'number_tokens': 63, 'visible_chars': 5191, 'non_space_chars': 4788}
markdown normalized chars: 5191
html normalized chars:     5191
== text parity ==
PASS: article text is identical after markdown/HTML normalization
== forbidden external assets ==
PASS: no <script
PASS: no <link
PASS: no http(s) URL
PASS: no external src
```

## 发布状态

- 状态：**publish-ready package，未发布**。没有外发、没有 push、没有改原稿。
- 残余风险（不阻塞发布）：
  1. QBank 的 57/4/0/0 是聚合页/交接记录的 report-summary；底层候选审计包不在当前 workspace，读者不能从本包独立重算。正文已用“交接记录里的 aggregate audit”限定。
  2. Proofline 测试数在 portfolio dossier 记 45、session 记 49；正文没有引用具体测试数，避免把冲突数字写成事实。
  3. QBank dashboard 的 orb/blur 细节已删；只保留产品切片可核验的 stage/radius 改动。
  4. Unprompted 的 NO-GO 是 11-27 判定；11-30 测试变绿但版本/明文/connector 仍未闭合，正文已明确写“NO-GO 仍然成立”，没有把旧红当当前红。
- 建议作者发布前只做一件事：确认是否愿意公开 `pi-rsi`、`Unprompted`、`QBank`、`Proofline` 这些内部项目名。事实与路径不需要再改。

