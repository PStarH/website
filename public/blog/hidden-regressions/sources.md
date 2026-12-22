# Sources — hidden-regressions

## 来源清单

### 5.1 文章与核查文件

- `hidden-regressions.md`：定稿 Markdown。
- `index.html`：定稿静态 HTML。
- `FACT_CHECK.md`：36 项逐条核查与本轮定稿决定。
- `BLOG_PROMPT.md`：生成/复核提示与发布检查清单。
- `../hidden-regressions-blog.md`：作者原稿，未修改；SHA-256 见第 7 节。

### 5.2 案例证据

**openapi-backend #727**

- 仓库：`_v41_rising_oss/openapi-backend`，HEAD `4061385`。
- PR 描述：`_v41_rising_oss/pr-work/openapi-backend-727-pr-body.md`（`228 pass`、20 层约 `0.3s`）。
- 索引：`_v41_rising_oss/INDEX.md`（`20-level 63 nodes / 54.8ms`；最终 `228`；中间候选 `227/227` 的说明）。
- DAG 第一版数字：session `ses_dd573cb44ffe62wWUta0auIyoq` seq 638（`_probe-deref-dag.ts` / `_probe-dag.ts`；这两个脚本当前不在仓库内）。
- 最终 41ms：session `ses_dd472875effeD38JmcjRXOWAJY` seq 1071，脚本 `/private/tmp/ob-wt-final/probe-deref-dag.ts`（临时路径）。
- 复现 harness：`_v41_rising_oss/openapi-backend/qa_issue727_backend.ts`；另有 untracked `qa_dag_perf.ts`。

**feedsmith CDATA**

- 仓库：`_v41_rising_oss/pr-work/feedsmith`，HEAD `697bf0f`；第一版修复 `ce7b629`。
- 报告：`_v41_rising_oss/pr-work/feedsmith-cdata-report.md`。
- PR 描述：`_v41_rising_oss/pr-work/feedsmith-cdata-pr-body.md`。
- 复现：`_v41_rising_oss/pr-work/feedsmith-cdata-repro.ts`。
- 450KB 原始审计输入：`/tmp/feedsmith-audit.8esKpT/perf-existing-test-shape.ts`（临时路径；`'<![CDATA['.repeat(50000)`）。
- 复跑：`/private/tmp/fs-perf/perf.ts`（第一版 vs base）、`/private/tmp/fs-perf/perf-final.ts`（最终版 100k marker）（均为临时路径）。
- 回归测试：`src/common/utils.test.ts` 的 `should scan long runs of comments and CDATA in linear time`（100k × 3，总上限 1500ms）。
- 审计 session：`ses_dd573cb42ffegSIQQnYJT1tVWe`。

**pi-rsi reasoning budget**

- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/REPORT.md`。
- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/summary.json`。
- `pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/analysis_output.txt`。

**QBank annotation**

- `<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation.jsonl`（外部卷；发布前确认可访问或归档）。
- `<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation_summary.json`。
- `Qbank-worktrees/linuxdo-api-probe/prep/annotation_taxonomy/question_annotation.v1.schema.json`。
- `Qbank-worktrees/linuxdo-api-probe/prep/annotation_prompts.py`（规则 8）。

**Unprompted 320px**

- `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md`（2.2 节）。
- `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-evidence.json`。
- `unprompted/test/browser/memory-space.mjs`。
- `unprompted/public/page-focus.css:516`（`min-width:44px` 的来源规则，提交 `4ae13cc`）。

### 5.3 HTML 验证

- `<external>/tmp/opencode/hidden-regressions-verify/verify.js`：320/768/1280 + dark 检查脚本。
- `<external>/tmp/opencode/hidden-regressions-verify/report-final.jsonl`：本轮定稿文本修订后的复跑结果，`allPass:true`。
- `<external>/tmp/opencode/hidden-regressions-verify/report.jsonl`：修订前初检，`allPass:true`。

