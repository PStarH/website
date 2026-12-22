# PR 是对的，机器人还是关了它：未分配 issue 就是流程门

**从 langgraph #9949 和 pydantic-ai #15350 看，代码正确只是交付条件的一半**

一次只读审计看了十个开源项目的 PR。最容易误读的结果，不是某个测试失败，而是一个 PR 的修复有证据、机器人仍然把它关掉。原因写在 issue 的归属上：issue 没有分配给 PR 作者，`Require Issue Link` 就不让流程继续。

这不是说 assignment gate 没有意义。它可以是项目用来确认责任、避免无人跟进的流程门。但对贡献者来说，门被关在哪里，和代码是否有问题，是两件必须分开的事。

## langgraph：关闭原因确实是流程门

langgraph #9949 修的是一个具体的 SQLite 只读回归。旧数据库还没有 `task_path`，且 journal mode 仍是默认的 `delete` 时，`setup()` 会先执行 WAL 和建表语句，直接得到 `attempt to write a readonly database`；原本负责兼容只读数据库的列探测根本到不了。PR 同时处理同步和异步路径，只忽略这一步明确的只读错误，再继续已有探测。

PR body 给出了可复现的前后结果：修复前 `get_tuple`、`list` 和 delta 查询都失败，修复后返回数据；迁移测试 10 个通过，SQLite 及相关 delta 测试 28 个通过，`diff --check` 和 `py_compile` 也通过。就这个 bug 的行为证据看，它不是一份“什么都没验证”的 PR。

然而 #9949 关联的 issue #9948 没有分配给作者。审计记录显示，唯一执行后失败的门是 `Require Issue Link`，连续三次提示“PR author must be assigned to the linked issue”。PR 关闭时，CI 和 bench 工作被取消；因此那些取消状态不能被解读成测试失败。#9949 的关闭原因是 assignment gate，而不是代码失败。

## pydantic-ai：也是 assignment bot 关的，但不是纯流程故事

pydantic-ai #15350 的目标同样是真问题：`FileUrl`、`ImageUrl` 等工具参数生成的 JSON schema 暴露了 `force_download`，模型可以把它设成 `allow-local`，让真正的工具收到应用本应保留的选项。补丁从 schema 中移除字段，并在验证后递归重置为 `False`。PR body 记录了 46 个测试通过、ruff 通过，以及前后复现结果。

但这次不能写成“代码全绿，只因没分配 issue”。issue #14948 未分配，assignment bot 确实关闭了 PR；同一份上游审计也记录了真实的代码门阻塞：新增测试触发 pyright 的 `reportUnknownArgumentType`，`_schema_has_file_url` 的认知复杂度为 16、超过限制，覆盖率为 99.99% 而门槛是 100%，还有 9 个未覆盖语句。另有 `Package Label` 失败，这属于 triage 流程权限。准确的结论是：它是 assignment 关闭叠加代码、覆盖率和标签阻塞，不是干净的 process-only 案例。

## `action_required` 不是“测试失败”

同一批审计里，feedsmith #557、llm #1960、cron-parser #491/#492 和 json-schema-ref-parser #444 的工作流都是 `action_required`，而且零个检查真正运行。原因是首次贡献者的工作流等待维护者批准。这里可以说“目前没有代码失败证据”，不能说“代码已经通过 CI”；状态表示的是检查还没有获得运行机会。

对照组也很重要。openapi-backend #1067 已合并并发布到 `openapi-backend@5.26.1`，审计记录的 14 个已执行检查全部成功；llama-modchip #63 也已合并，`preflight` 成功。它们说明流程门一旦满足，修复才会从分支进入用户可用的版本。

## 交付的产品面包含 triage

这组结果把“PR 正确”拆成了几层：行为修复是否成立，类型、复杂度和覆盖率是否符合仓库规则，包标签和 issue 归属是否齐全，CI 是否被允许运行，以及评审和分支保护是否放行。绿色的本地测试只能回答第一层的一部分。它是必要条件，却没有替作者取得 issue assignment，也没有替维护者批准受保护的 workflow。

因此 triage 和流程不是代码完成后的行政尾巴，而是产品交付路径的一部分。一个修复如果没有被正确路由，用户仍然拿不到它；一个 `action_required` 如果被误读成失败，维护者会去修不存在的代码；一个 assignment close 如果被误读成代码否定，贡献者也会沿着错误方向返工。

更好的反馈应该把状态说具体：`blocked: issue assignment`、`blocked: workflow approval`、`failed: pyright` 和 `failed: coverage` 不应混成同一个红叉。贡献者在开工前需要确认 issue 归属，提交前跑项目自己的类型、复杂度、覆盖率和打包门；维护者则需要让机器人给出 issue 编号、所需动作和下一步入口。这样“代码没问题”和“现在能交付”都能被准确回答。

本次审计真正提醒人的，不是机器人太严格，而是交付有多个状态。测试全绿说明修复值得继续看；它不自动等于 PR 可合并。只有代码证据、可运行的检查、明确的归属和项目流程同时通过，修复才算抵达用户。
