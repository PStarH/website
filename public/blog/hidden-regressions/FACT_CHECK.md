# FACT_CHECK — 测试全绿之后

核查对象：`_blog_drafts/hidden-regressions-blog.md`（原稿，未改动）；定稿文件：同目录 `hidden-regressions.md` 与 `index.html`。

核查日期：2026-11-30

状态说明：

- **VERIFIED**：有 canonical artifact、命令输出或可复核的报告直接支持。
- **VERIFIED（context）**：数字本身正确，但只对某个提交/某个子集成立；正文必须带上下文。
- **VERIFIED（口径已定）**：来源值存在单次波动或口径差异，正文采用区间/量级，精确值保留在附录。
- **PARTIAL**：来源支持该说法，但精确值受机器、单次运行或口径影响，不能当成稳定常数。
- **CORRECTED**：原稿的措辞或计数口径有事实错误，已在 clean Markdown 中修正。
- **AUTHOR DECISION**：来源之间不一致，或作者需要选择发布口径。

没有发现完全没有来源的数字。原稿需要作者确认的口径集中在 `0.3s`、`5107.50ms`、450KB 输入构成，以及“24 道题/6 个错误”的计数方式。本轮已对前三项做出编辑决定：正文用量级或区间，精确值留在附录；450KB 输入按实际审计脚本写成 50,000 个未闭合 CDATA opener。第 4、5 项沿用此前的修正口径。

## 逐条核查

| # | 位置 | 原稿数字/claim | 核查结果 | 证据 | 状态 |
| ---: | --- | --- | --- | --- | --- |
| 1 | 标题、开头 | “五个验证面”“五个第一版修复” | 正文确有五个案例。原稿把五个都叫“修复”，但案例 3（pi-rsi）是预算探测，案例 4（QBank）是 pipeline 预检，案例 5（Unprompted）是样式变更；只有案例 1、2 严格是“修复引入新回归”。clean 版改为“五个第一版修复或变更”，并在开头区分“前两个是新回归，后三个是绿色信号只覆盖一个维度”。 | 原文结构；编辑复核记录 | CORRECTED（编辑口径） |
| 2 | 第 35 行 | “13 个组件”，编译 `45ms` → `10.9s` | 真实。`_probe-deref-dag.ts` 的 level 12 文档含 `S0..S12` 共 13 个组件：`PRISTINE level=12 deref_ms=29 compile_ms=45`；`PATCH level=12 deref_ms=167 compile_ms=10,919`。 | session `ses_dd573cb44ffe62wWUta0auIyoq`，seq 638；`_probe-deref-dag.ts` | VERIFIED |
| 3 | 第 35 行 | “15 个组件”，编译 `57ms` → `38.9s` | 真实。level 14（S0..S14，15 个组件）：`PRISTINE level=14 deref_ms=16 compile_ms=57`；`PATCH level=14 deref_ms=376 compile_ms=38,937`。 | 同上 | VERIFIED |
| 4 | 第 35 行 | “17 个组件超过 `120s`” | 真实。level 16（S0..S16，17 个组件）在 patch 上 `timed out after >120,000 ms`；pristine level 16 为 `deref_ms=211 compile_ms=390`。 | 同上 | VERIFIED |
| 5 | 第 35 行 | “20 层合成 DAG，第一版跑了 `24.5s`，堆增长约 `170MB`” | 真实，但这是 **decycle 单独**的测量，不是 Ajv compile：`PATCH level=20 decycle_ms=24,570.3 cloned_nodes=3,145,726 heap_delta_mb=170.5`。clean 版补了“第一版只做 decycle”以免误读。 | synthetic `_probe-dag.ts`；session seq 638 | VERIFIED（口径已澄清） |
| 6 | 第 45 行 | “最终 20 层 DAG 编译约 `0.3s`” | 来源支持，但不是稳定常数：PR body 写 `~0.3 s`；INDEX 记 `20-level 63 nodes / 54.8ms`；本机在最终 `4061385` 上用同一 `_probe-deref-dag.ts` 复跑 level 20 为 `compile_ms=41`。定稿正文写“亚秒级；PR 描述约 0.3s；本机记录约 41–55ms”，附录保留 `41`、`54.8ms`、`0.3s` 三个来源值。 | `pr-work/openapi-backend-727-pr-body.md` 第 41 行；`_v41_rising_oss/INDEX.md` 第 14 行；本机复跑 | VERIFIED（口径已定） |
| 7 | 第 45 行 | “228 个 validation 测试通过” | 真实（最终提交）。`bun test src/validation.test.ts --max-concurrency=1` 在 `4061385` 上为 `228 pass, 0 fail`；PR body 也写 `228 pass`。注意 INDEX 详细段落的 `227/227` 指中间候选 `3b5cb92`，不是最终提交。 | 本机复跑；PR body；INDEX 第 14、55 行 | VERIFIED（context） |
| 8 | 第 55 行 | “632 个相关测试通过” | 真实（第一版 `ce7b629`）。`bun test --max-concurrency=1 src/common/utils.test.ts src/feeds/rss/parse/index.test.ts` 为 `632 pass / 1 todo / 0 fail`，共 633 个测试。最终 `697bf0f` 是 `633 pass / 1 todo / 0 fail`，共 634 个测试（新增一个回归测试）。 | `pr-work/feedsmith-cdata-report.md` 第 112–122 行；本机最终测试 | VERIFIED（context） |
| 9 | 第 55 行 | “全量 4,636 个测试通过” | 真实（第一版 `ce7b629`）：`4,636 pass / 31 todo / 0 fail`，共 4,667 个测试。最终 `697bf0f` 为 `4,637 pass / 31 todo / 0 fail`，共 4,668 个测试。 | 同上；本机最终测试 | VERIFIED（context） |
| 10 | 第 57 行 | “一个 `450KB` 的输入：大量重复的 CDATA 和 comment marker” | 大小真实（50,000 × 9 = 450,000 ASCII 字符 = 450KB），但输入组成不是“CDATA 和 comment marker”混合，而是 **50,000 个重复且未闭合的 `<![CDATA[` opener**，没有 comment marker。原审计脚本是 `'<![CDATA['.repeat(50000)`。定稿正文、表格和综合段都已按此描述。 | `/tmp/feedsmith-audit.8esKpT/perf-existing-test-shape.ts`；session `ses_dd573cb42ffegSIQQnYJT1tVWe` | CORRECTED（描述） |
| 11 | 第 60 行 | `base: 0.41 ms` | 来源真实（原审计单次运行）。本机同一输入形状复跑中位数为 `0.03 ms`；绝对值受 JIT/机器状态影响。定稿正文写“亚毫秒级”，附录保留 `0.41ms` 与 `0.03ms`。 | 原审计输出；本机 `/private/tmp/fs-perf/perf.ts` | VERIFIED（单次；机器相关） |
| 12 | 第 61 行 | `patch: 5107.50 ms` | 来源真实（原审计单次运行），但本机用同一份 `ce7b629` 代码、同一 450,000 字符输入复跑中位数为 `1,195.30 ms`，后续复跑为 `1,287.55 ms`；单次值不是稳定常数。定稿正文写“单次约 5 秒；复跑约 1.2–1.3 秒”，附录保留 `5107.50ms`、`1,195.30ms`、`1,287.55ms`。O(n²) 方向和量级仍成立。 | 原审计；本机 `/private/tmp/fs-perf/perf.ts` | VERIFIED（口径已定） |
| 13 | 第 66 行 | “100,000 个 comment、100,000 个完整 CDATA、100,000 个未闭合 CDATA opener” | 真实。最终回归测试 `src/common/utils.test.ts:960–969` 正是这三个 100k 输入。 | `src/common/utils.test.ts`；PR body | VERIFIED |
| 14 | 第 66 行 | “`16ms / 16ms / 6ms`” | 来源真实：PR body 第 59 行记录 `measured 16 ms / 16 ms / 6 ms locally`。本机直接测 `stripComments` 为 `2.4 / 2.3 / 1.3ms`（不是同一 harness，仅说明最终实现确实是线性的）。定稿正文用 `6–16ms` 区间，附录保留 PR 记录的 16/16/6。 | `pr-work/feedsmith-cdata-pr-body.md` 第 59 行；本机 `/private/tmp/fs-perf/perf-final.ts` | VERIFIED（来源） |
| 15 | 第 66 行 | “全量测试 4,637 个通过” | 真实（最终 `697bf0f`）：`4,637 pass / 31 todo / 0 fail`。 | 本机 `bun test --max-concurrency=1` | VERIFIED |
| 16 | 第 74 行 | “这组 24 道题” | **计数口径错误**。报告明确写 “pooled over 8 deterministic tasks x 3 repetitions”，即 8 类题 × 3 次重复 = 24 次运行，不是 24 道不同的题。clean 版改为“24 次运行（8 类题 × 3 次重复）”。 | `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md` 第 15 行；`analysis_output.txt` | CORRECTED |
| 17 | 第 74 行 | “默认预算 24/24 正确” | 真实（24 次运行中 24 次正确）。 | 同报告表 1：`default 24/24` | VERIFIED |
| 18 | 第 74 行 | “预算 8 或 16 时，正确率分别降到 18/24” | 真实：`budget_8 18/24`，`budget_16 18/24`；每档 6 条错误。 | `REPORT.md` 第 22–23 行；`analysis_output.txt` 第 11–12 行 | VERIFIED |
| 19 | 第 74 行 | “6 个错误答案全部满足” | 原稿有歧义。实际是 **每个预算档各 6 条错误响应，共 12 条**；两档错误都集中在 `warehouse` 和 `discount_tax` 两类题（每类 3 次重复）。clean 版写成“两档各 6 条，共 12 条，集中在同样两类题”。 | `summary.json` 筛选：budget_8/budget_16 各 `wrong=6`，`wrong_tasks=[discount_tax, warehouse]` | CORRECTED / CLARIFIED |
| 20 | 第 76–79 行 | “HTTP 200；finish_reason=stop；content 非空；没有 error、length、reasoning 截断标记” | 12 条错误响应全部满足：`status=200`、`finish_reason=stop`、`content` 非空（493/252/60），reasoning tokens 正好为 8/16；没有 `finish_reason=length` 或空内容。注意 reasoning 文本确实停在半句，只是没有显式截断标记——clean 版把这一点写清楚了。 | `summary.json`；`analysis_output.txt` 第 37–40 行 | VERIFIED |
| 21 | 第 81 行 | “预算 8 → `493`；预算 16 → `252`；正确答案 `241`；预算 32 恢复” | 真实：`warehouse` 在 budget_8/16 的 3 次重复分别都是 493/252，budget_32 三次都是 241；budget_32 总体 `24/24`。 | `analysis_output.txt` 第 37–42 行；`REPORT.md` 第 24、41 行 | VERIFIED |
| 22 | 第 83 行 | “n=24、单一模型” | 部分口径：linuxdo 子集是 24 次运行、单一 reasoning model；整个 probe 还包含 `workbuddy-ai/deepseek-v4.1-flash-sg` 的 baseline 条件（144 次调用）。clean 版明确写“linuxdo 子集的 24 次运行、单一 reasoning model”。 | `REPORT.md` 第 0 节 provenance；`analysis_output.txt` 第 5 行 | PARTIAL / CLARIFIED |
| 23 | 第 94 行 | `{ "concept": 0.2, "procedure": 0.2, "algebra": 0.1, "visual": 0.0 }` | 真实。artifact 的 `extract.content` 原始 JSON 逐字包含该对象；`judge` 也原样返回。 | `<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation.jsonl` | VERIFIED |
| 24 | 第 97 行 | “validator 要求整数 `1..5`” | 真实。schema 对四个轴都定义 `type: integer`, `minimum: 1`, `maximum: 5`。 | `prep/annotation_taxonomy/question_annotation.v1.schema.json` | VERIFIED |
| 25 | 第 97 行 | “现有 repair 路径把它修正成了 `1/1/1/1`” | 真实。`repair.content` 的 `difficulty_axes` 为 `{concept:1, procedure:1, algebra:1, visual:1}`；summary `ok=1`, `repair_count=1`；repair prompt 规则 8 为“round to nearest integer, then clamp into 1..5”。 | 同 artifact；`prep/annotation_prompts.py` 规则 8 | VERIFIED |
| 26 | 第 109 行 | “touch-target 规则把 #themeToggle 强制到 `44px`” | 真实：`themeToggleWidth: 44`；CSS 规则在 `public/page-focus.css:516`，来源提交 `4ae13cc`。 | `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-evidence.json`；audit md | VERIFIED |
| 27 | 第 109 行 | “`320px` viewport” | 真实：`viewport: 320`。 | 同上 | VERIFIED |
| 28 | 第 109 行 | “文档 `scrollWidth` 变成 `322px`” | 真实：`documentScrollWidth: 322`。 | 同上 | VERIFIED |
| 29 | 第 109 行 | “元素布局宽度 `322.22px`” | 真实：`themeToggleRight: 322.22`。 | 同上 | VERIFIED |
| 30 | 第 111 行 | “只超出 `2px`” | 整数口径真实：`322 - 320 = 2`。按布局右缘算是 `2.22px`；原稿把两个口径放在一起容易误读，clean 版同时写明“整数口径 2px / 布局口径 2.22px”。 | 同上 | VERIFIED（口径已澄清） |
| 31 | 第 113 行 | “释放 `4px`” | 真实：修复后 `themeToggleRight` 从 `322.22` 变为 `318.22`，差 4px；CSS 规则为 `@media (max-width:380px) .topbar .top-actions .connection { margin-right:0; }`，保留 44px touch target。 | audit md 2.2 节；evidence JSON | VERIFIED |
| 32 | 第 116 行 | “before: AssertionError: `322 !== 320`” | 真实：audit md 记录 `AssertionError: 320px top bar overflows with "Service connected"`，下一行 `322 !== 320`。 | audit md 2.2 节 red/green proof | VERIFIED |
| 33 | 第 117 行 | “after: `checks 12 passed, errors 0`” | 真实：证据 JSON `checksPassed: 12`, `checksTotal: 12`, `pageErrors: 0`；audit 原文为 `checks 12 passed 12 errors 0`（12 项检查、12 通过、0 errors）。clean 版保留简写。 | evidence JSON；audit md | VERIFIED |
| 34 | 第 120 行 | “完整 `npm test` `1558/1558` 通过” | 真实：evidence JSON `1558/1558 pass, 0 fail`。 | evidence JSON | VERIFIED |
| 35 | 第 130 行 | “20 层 DAG、450KB marker、低 reasoning budget、320px viewport” | 20 层、低预算、320px 均有上述证据；450KB 是 50k 个未闭合 `<![CDATA[` opener 的 450,000 字符输入，不是混合 marker。定稿正文已写“450KB 的未闭合 CDATA opener 序列”。 | 同各节 | VERIFIED（描述已收紧） |
| 36 | 第 138–144 行 | “三类证据”“三件事” | 结构性/编辑性主张，不是外部数字；五个案例的复核输入与证据在正文各节和附录中均有对应。 | 正文案例；audit 记录 | VERIFIED（结构） |

## 本轮定稿决定

三项作者待决口径已按“正文用量级或区间，精确值留在附录”处理。以下为最终措辞与依据。

### 1. 最终 20 层 DAG：保留 PR 的 `0.3s`，正文用 `41–55ms` 区间

- 来源 A：PR body `~0.3 s`（保守、面向评审）。
- 来源 B：INDEX `20-level 63 nodes / 54.8ms`。
- 来源 C：本机最终 `4061385` 的 `_probe-deref-dag.ts` level 20 `compile_ms=41`。
- 定稿正文：“最终 20 层 DAG 编译回到亚秒级；PR 描述里保守写成约 `0.3s`，本机记录在约 `41–55ms` 之间。”
- 附录保留 `41`、`54.8ms`、`0.3s` 三个值。

理由：三个值来自不同运行或口径，强行选一个会制造虚假精度；`41–55ms` 覆盖本机两次记录，`0.3s` 明确标为 PR 的保守描述。

剩余选择（非阻塞）：如果作者希望正文只出现一个数字，可改为 `41ms`（本机）或 `54.8ms`（INDEX），但需要同时删掉 `0.3s` 的正文句。

### 2. 第一版 450KB 输入：正文用“单次约 5 秒；复跑约 1.2–1.3 秒”

- 原审计单次：`base 0.41ms`，`patch 5107.50ms`。
- 本机同一份 `ce7b629`、同一 450,000 字符输入：中位数 `base 0.03ms`、`patch 1,195.30ms`；后续复跑 `1,287.55ms`。
- 定稿正文：“第一次审计的单次测量里，base 是亚毫秒级，第一版修复退化到约 5 秒；本机复跑同一输入形状，base 仍是亚毫秒级，第一版落在 1.2–1.3 秒。”
- 附录保留 `0.41ms`、`5107.50ms`、`0.03ms`、`1,195.30ms`、`1,287.55ms`。

理由：绝对值受 JIT、机器状态和负载影响；O(n²) 的方向和量级不变，正文不应把任一次单次值写成常数。

剩余选择（非阻塞）：无。若作者希望保留精确值，附录已经完整保留。

### 3. 450KB 输入组成：50,000 个未闭合 CDATA opener

- 原稿写“大量重复的 CDATA 和 comment marker”。
- 实际审计脚本为 `'<![CDATA['.repeat(50000)`，即 50,000 个重复且未闭合的 `<![CDATA[` opener，没有 comment marker。
- 定稿正文、metrics table 和综合段均写“450,000 字符 / 50,000 个未闭合 CDATA opener”。

理由：这是输入事实，不是文风选择。若作者记忆中确实是混合 marker，需要重新跑混合输入并重测，不能沿用当前数字。

### 4. “24 道题”和“6 个错误答案”

- 报告写的是 `8 deterministic tasks x 3 repetitions`，即 24 次运行，不是 24 道不同的题。
- 两个低预算档各 6 条错误响应，共 12 条；错误集中在 `warehouse` 和 `discount_tax` 两类题。
- 定稿已写“24 次运行（8 类题 × 3 次重复）”和“两档各 6 条错误响应，共 12 条”。

这不是可选的文风问题，而是计数口径错误；按定稿口径发布。

### 5. “n=24、单一模型”的适用范围

- linuxdo 子集：24 次运行，单一 reasoning model。
- 整个 probe 还包含 workbuddy baseline（144 次调用），所以“单一模型”不能描述整个实验。
- 定稿已写“linuxdo 子集的 24 次运行、单一 reasoning model”。

**剩余作者决定：无阻塞项。** 唯一可选的是第 1 项是否只保留一个 DAG 数字；当前定稿已按区间处理，不改也能发布。

## 已解决但容易误读的上下文

- **openapi 227 vs 228**：`227/227` 是中间候选 `3b5cb92` 的测试数；最终 `4061385` 是 `228 pass`。正文使用最终 228。
- **feedsmith 632/4,636 vs 633/4,637**：`632/4,636` 是第一版修复 `ce7b629`；`633/4,637` 是最终 `697bf0f`（新增一个回归测试）。正文分别标注了“第一版修复提交”和“最终修复后”。
- **feedsmith 16/16/6ms**：来自 PR body 的本地测量；最终实现确实有 100k ×3 的线性时间回归测试（`utils.test.ts:960–969`，总上限 1500ms）。
- **Unprompted 322 vs 322.22**：322 是整数 `scrollWidth`，322.22 是 `#themeToggle` 的布局右缘；两者不是同一个测量值，不能当成四舍五入错误。

## 复现证据索引

- `_v41_rising_oss/INDEX.md` 第 14–15 行、第 49–65 行
- `_v41_rising_oss/pr-work/openapi-backend-727-pr-body.md` 第 24–41 行
- `_v41_rising_oss/pr-work/feedsmith-cdata-report.md` 第 100–130 行
- `_v41_rising_oss/pr-work/feedsmith-cdata-pr-body.md` 第 56–59 行
- `/tmp/feedsmith-audit.8esKpT/perf-existing-test-shape.ts`（原审计 450KB 输入；临时路径）
- `/private/tmp/fs-perf/perf.ts`（450KB 复跑，中位数 1,195.30ms；临时路径）
- `/private/tmp/fs-perf/perf-final.ts`（最终版 100k marker；临时路径）
- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md` 第 15–41 行
- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/analysis_output.txt` 第 10–42 行
- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/summary.json`
- `Qbank-worktrees/linuxdo-api-probe/prep/annotation_taxonomy/question_annotation.v1.schema.json`
- `Qbank-worktrees/linuxdo-api-probe/prep/annotation_prompts.py` 规则 8
- `<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation.jsonl`
- `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md` 第 57–100 行
- `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-evidence.json`
- OpenCode 会话：`ses_dd573cb44ffe62wWUta0auIyoq`（openapi DAG）、`ses_dd573cb42ffegSIQQnYJT1tVWe`（feedsmith 审计）

## 本轮交付检查

- HTML：Playwright（系统 Chrome headless）在 320/768/1280 三个 viewport 检查，`document.documentElement.scrollWidth === clientWidth` 均为 true，`body.scrollWidth` 等于 viewport；无页面级横向滚动。
- 结构：5 个 `<section class="case">`、1 个 `<aside>` 附录、1 个表格；0 个 `<script>`、0 个外部 stylesheet、0 个 `<img>`。
- 装饰样式：CSS 文本与所有元素 computed style 均无 gradient、backdrop-filter、box-shadow、text-shadow、animation、filter；表格和 `<pre>` 均为 `overflow-x: auto`。
- 测试复跑：openapi `228 pass / 0 fail`；feedsmith 相关 `633 pass / 1 todo / 0 fail`，全量 `4,637 pass / 31 todo / 0 fail`。
- Markdown/HTML 对照：99 个块级内容逐项一致；本轮仅补了 HTML 已有的表标题 `五个案例的关键数字`，并在两版中把 2px / 2.22px 的测量口径写明。
- HTML 证据输出：初检 `<external>/tmp/opencode/hidden-regressions-verify/report.jsonl`；定稿文本修订后复跑 `report-final.jsonl`（`allPass:true`）。

## 原稿完整性

- 原稿路径：`_blog_drafts/hidden-regressions-blog.md`
- 核查前后 SHA-256：`c6724ee4a1fae6288a9aab50087142886c40cdad8b0d291e31fa361c35396168`
- 原稿未被修改、未被移动、未被覆盖。
