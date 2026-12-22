# Sources

写作日期：2026-12-02。本文是本地草稿，未发布、未提交、未上传。

## 主要证据

| 来源 | 用途 |
| --- | --- |
| [`_v41_rising_oss/PR_CI_AUDIT.md`](../../_v41_rising_oss/PR_CI_AUDIT.md) | 2026-12-01 的 10 个 PR 状态表、失败/阻塞检查、`action_required` 解释、langgraph 与 pydantic-ai 的因果分类、两个合并结果。重点为第 1–31、33–41 行。 |
| [`_v41_rising_oss/INDEX.md`](../../_v41_rising_oss/INDEX.md) | 项目索引和本地验证摘要。重点为第 14–20、30 行，以及第 115–120 行的状态记录。 |
| [`_blog_drafts/MAGPIE_30D_REVIEW.md`](../MAGPIE_30D_REVIEW.md) | 30 日复盘中的 PR 统计、两个 assignment close、阻塞项目和“process-only”边界。重点为第 8–12、45–49、60 行。 |

## PR body

| 来源 | 用途 |
| --- | --- |
| [`langgraph-readonly-pr-body.md`](../../_v41_rising_oss/pr-work/langgraph-readonly-pr-body.md) | 只读 SQLite 问题、同步/异步修复、复现结果、10+28 测试记录和 async stand-in 限制。 |
| [`pydantic-ai-14948-pr-body.md`](../../_v41_rising_oss/pr-work/pydantic-ai-14948-pr-body.md) | `force_download` 的 schema/验证问题、修复策略、46 个测试、ruff 和 issue assignment 说明。 |
| [`feedsmith-cdata-pr-body.md`](../../_v41_rising_oss/pr-work/feedsmith-cdata-pr-body.md) | feedsmith #557 的本地回归与测试背景；正文只引用审计中的 `action_required`，没有把本地结果当成上游 CI 结果。 |
| [`llm-tool-result-attachments-pr-body.md`](../../_v41_rising_oss/pr-work/llm-tool-result-attachments-pr-body.md) | llm #1960 的本地修复和测试背景；用于核对项目身份与 PR body。 |
| [`cron-parser-hrange-dom-pr-body.md`](../../_v41_rising_oss/pr-work/cron-parser-hrange-dom-pr-body.md) | cron-parser #492 的本地修复背景；审计中 #491/#492 的上游 workflow 均为 `action_required`。 |
| [`json-schema-ref-parser-canonical-id-pr-body.md`](../../_v41_rising_oss/pr-work/json-schema-ref-parser-canonical-id-pr-body.md) | ref-parser #444 的本地验证背景与 full Vitest 未运行的限制。 |
| [`openapi-backend-727-pr-body.md`](../../_v41_rising_oss/pr-work/openapi-backend-727-pr-body.md) | openapi-backend #1067 的修复与本地测试上下文；合并/发布状态以审计为准。 |
| [`llama-modchip-inkling-pr-body.md`](../../_v41_rising_oss/pr-work/llama-modchip-inkling-pr-body.md) | llama-modchip #63 的修复、5 个测试和 preflight 记录；合并状态以审计为准。 |

## 上游链接（审计报告中的引用）

- [langchain-ai/langgraph #9949](https://github.com/langchain-ai/langgraph/pull/9949)；关联 issue [#9948](https://github.com/langchain-ai/langgraph/issues/9948)。
- [pydantic/pydantic-ai #15350](https://github.com/pydantic/pydantic-ai/pull/15350)；关联 issue [#14948](https://github.com/pydantic/pydantic-ai/issues/14948)。
- [macieklamberski/feedsmith #557](https://github.com/macieklamberski/feedsmith/pull/557)。
- [simonw/llm #1960](https://github.com/simonw/llm/pull/1960)。
- [harrisiirak/cron-parser #491](https://github.com/harrisiirak/cron-parser/pull/491) 与 [#492](https://github.com/harrisiirak/cron-parser/pull/492)。
- [APIDevTools/json-schema-ref-parser #444](https://github.com/APIDevTools/json-schema-ref-parser/pull/444)。
- [openapistack/openapi-backend #1067](https://github.com/openapistack/openapi-backend/pull/1067)。
- [synchopate/llama-modchip #63](https://github.com/synchopate/llama-modchip/pull/63)。

## 证据限制

本次写作读取了上述本地文件，没有重新运行 GitHub API、workflow 或项目测试。`PR_CI_AUDIT.md` 说明其原始审计使用 GitHub check runs/logs，并将原始 JSON/check logs 放在 `<external>/tmp/opencode/pr-audit-1201/`；本文没有把未直接读取的原始日志另作独立证明。所有状态结论都应理解为审计快照结论，不能替代当前上游状态查询。
