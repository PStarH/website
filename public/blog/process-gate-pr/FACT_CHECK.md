# FACT_CHECK — PR 是对的，机器人还是关了它

核对对象：`post.md`。核对时间：2026-12-02。

核对范围是本地快照中的审计报告、索引、复盘和 PR body；没有在本次写作中重新请求 GitHub API，也没有把本地 PR body 的测试输出升级为上游 CI 结论。

## 断言表

| # | 断言（与正文对应） | 判定 | 来源 | 边界 |
| ---: | --- | --- | --- | --- |
| 1 | 审计是 2026-12-01 的只读审计，覆盖 10 个 open/merged PR | 已证实（审计） | `_v41_rising_oss/PR_CI_AUDIT.md:1-6` | 结论针对该快照，不代表之后的 GitHub 状态。 |
| 2 | 审计将可归因于 diff 的失败定义为 Code，将审批、assignment、分支保护定义为 Process | 已证实（审计） | `PR_CI_AUDIT.md:6` | 这是本次审计的分类口径，不是 GitHub 的官方分类。 |
| 3 | langgraph #9949 修复只读 legacy SQLite 在 setup 阶段被 WAL/DDL 写入阻塞的问题 | 已证实（PR body） | `pr-work/langgraph-readonly-pr-body.md:3-20` | 正文描述的是 PR body 声称修复的行为。 |
| 4 | langgraph 修复同步、异步 setup，并只忽略包含 `readonly database` 的相关错误 | 已证实（PR body） | `pr-work/langgraph-readonly-pr-body.md:22-27` | 这是补丁设计说明，不是本次重新审查代码。 |
| 5 | langgraph PR body 记录迁移测试 10 个、相关 SQLite/delta 测试 28 个通过 | 已证实（PR body） | `pr-work/langgraph-readonly-pr-body.md:49-64` | async 测试使用了本地 `sqlite3` stand-in，真实 `aiosqlite` 仍需 CI 重跑。 |
| 6 | langgraph #9949 的 `Require Issue Link` 因作者未被分配到 issue #9948 而失败三次 | 已证实（审计） | `PR_CI_AUDIT.md:20,29` | 失败文本是审计记录的 workflow 结果。 |
| 7 | langgraph #9949 关闭时 CI/bench 被取消，审计没有把它们算作代码测试失败 | 已证实（审计） | `PR_CI_AUDIT.md:20,29` | 取消状态只能说明 PR 关闭中断了工作，不能证明代码通过全部 CI。 |
| 8 | 依据该审计，langgraph #9949 是 assignment gate 关闭，而不是代码失败关闭 | 可由证据支持 | `PR_CI_AUDIT.md:20,29-30` | 结论限于“唯一已执行失败门”和审计的因果分类。 |
| 9 | pydantic-ai #15350 处理 FileUrl 类参数暴露 `force_download` 的问题 | 已证实（PR body） | `pr-work/pydantic-ai-14948-pr-body.md:1-23` | 这是安全边界的行为描述，不代表已在生产环境复现。 |
| 10 | pydantic-ai PR body 记录 46 个测试通过、ruff 通过，并给出前后复现差异 | 已证实（PR body） | `pr-work/pydantic-ai-14948-pr-body.md:25-42` | 属于 PR body 的本地验证记录。 |
| 11 | pydantic-ai #15350 关联的 issue #14948 未分配，PR 被 assignment bot 关闭 | 已证实（审计/索引） | `PR_CI_AUDIT.md:21,30,41`; `INDEX.md:18` | 关闭时间与当时状态来自快照。 |
| 12 | pydantic-ai 同时有 pyright、认知复杂度和覆盖率代码门失败 | 已证实（审计） | `PR_CI_AUDIT.md:21,30` | pyright 点名 `tests/test_function_schema.py:429`；复杂度为 16；覆盖率 99.99% 低于 100%，9 个 misses。 |
| 13 | pydantic-ai 的 `Package Label` 也是阻塞项，添加 `pkg:*` 标签需要 triage 权限 | 已证实（审计） | `PR_CI_AUDIT.md:21,30` | 标签失败与代码门失败是不同类型的阻塞。 |
| 14 | pydantic-ai #15350 不能被准确称为 process-only close | 可由证据支持 | `PR_CI_AUDIT.md:21,30`; `INDEX.md:18` | 正文保留 assignment、代码门、标签三者同时存在。 |
| 15 | feedsmith #557、llm #1960、cron-parser #491/#492、ref-parser #444 均出现 `action_required` 且没有执行检查 | 已证实（审计） | `PR_CI_AUDIT.md:13-18,28` | “没有执行检查”不等于代码正确，也不等于可合并。 |
| 16 | 这些 `action_required` 的原因是维护者审批 workflow；因此目前没有代码失败证据 | 已证实（审计） | `PR_CI_AUDIT.md:13-18,28` | 只表示没有失败日志可归因，不是 CI green 结论。 |
| 17 | openapi-backend #1067 已合并，14/14 已执行检查成功，并发布到 5.26.1 | 已证实（审计） | `PR_CI_AUDIT.md:17,31,37`; `INDEX.md:14` | `Publish`/`Release` 在审计中是 skipped；正文没有把 skipped 写成成功。 |
| 18 | llama-modchip #63 已合并，`preflight` 成功 | 已证实（审计） | `PR_CI_AUDIT.md:19,31,38`; `INDEX.md:16` | 审计没有声称执行了模型或 C++ 运行。 |
| 19 | 审计快照中没有 `queued`/`in_progress`，`action_required` 是唯一观察到的 pending 状态 | 已证实（审计） | `PR_CI_AUDIT.md:23` | 是该次样本的观察，不是所有 GitHub PR 的一般规律。 |
| 20 | 绿色本地测试是必要条件但不是充分交付条件 | 结论（基于证据） | `PR_CI_AUDIT.md:6,23,28-31`; `MAGPIE_30D_REVIEW.md:8-12,45-49` | 这是文章的工程判断，不是某个仓库的正式政策原文。 |

## 明确不写成的结论

- 不把 pydantic-ai #15350 写成“只有没分配 issue 才关闭”；审计明确记录了 pyright、复杂度、覆盖率和 `Package Label` 阻塞。
- 不把 `action_required` 写成测试失败或 CI 通过；该状态下零个 workflow check 执行。
- 不把 langgraph #9949 的本地测试记录写成 GitHub CI 全绿；PR 关闭后 CI/bench 被取消，async 验证还有真实 `aiosqlite` 重跑边界。
- 不把 openapi-backend 和 llama-modchip 的合并写成所有项目都能照搬的流程结果；这里只作为同一审计样本中的对照。
- 不把 issue assignment 说成错误规则；正文只指出它是会决定交付路径的流程门，并要求状态反馈清楚。
