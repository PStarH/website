# 测试全绿之后：第一版修复最容易漏掉的五个验证面

五个第一版修复或变更都被我打回了。

它们都不是“没修好原问题”：原问题能复现，原来的测试也变绿了，代码改动都不大。问题出在另一层：schema 拓扑、输入规模、传输语义、业务语义、渲染约束。

前两个案例是同一类故事：修复沿着局部因果走，测试也沿着局部因果写，结果在更大的拓扑或输入上制造了新回归。后三个案例不是新回归，而是同一个结论的不同表面：HTTP 200、repair 后 schema 通过、页面打开，这些绿色信号只覆盖了一个维度。

这些修复大多由 agent 生成，独立复核也由另一个 agent 执行。把“实现”和“验证”放在同一个上下文里，最大的风险不是模型不会写代码，而是它会把“我已经修好了”当成“它已经被证明”。

五个案例的关键数字

| 验证面 | 案例 | 第一版信号 | 复核输入 | 结果 |
| --- | --- | --- | --- | --- |
| schema 拓扑 | openapi-backend #727 | issue 复现通过，测试变绿 | 13/15/17 组件；另测 20 层 DAG | 10.9s / 38.9s / >120s；约 41–55ms |
| 输入规模 | feedsmith CDATA | 第一版 632 个相关测试通过 | 450KB（50,000 个未闭合 CDATA opener） | 亚毫秒 → 单次约 5s；复跑约 1.2–1.3s |
| 传输语义 | pi-rsi reasoning budget | HTTP 200、stop、内容非空 | 8/16 token 预算 | 各 18/24；两档共 12 条错误 |
| 业务语义 | QBank annotation | JSON 可解析，client 可返回 | 真实 pipeline 首跑 | 浮点难度被 repair 成 1/1/1/1 |
| 渲染约束 | Unprompted 320px | 常规测试通过 | 320px + 长连接标签 | scrollWidth 322 → 320 |

## 一、Schema 拓扑：修好一个 `$ref`，却把编译变成指数爆炸

`openapi-backend` 的 issue #727 很具体：`decycle()` 把所有重复出现的对象都当成循环引用。

当两个 sibling schema 共用同一个 `properties` map 时，第二次出现会被替换成：

```json
{
  "properties": {
    "$ref": "#/properties/requestBody/properties/active/properties"
  }
}
```

这个 `$ref` 落在了 `properties` map 里。Ajv 要求 `properties` 的每个值必须是 schema object 或 boolean，所以直接报：

```text
schema is invalid: data/properties/.../properties/$ref must be object,boolean
```

第一版修复很自然：只把当前递归栈上的对象当成循环，递归结束后从栈里删掉。这样共享的非循环对象会被深拷贝，不再生成 `$ref`。

测试通过。原 issue 的复现也通过。看起来可以提交了。

独立复核发现了一个新问题：**共享的非循环 schema DAG 会指数展开。**

同一台机器上，一个 13 个组件的 OpenAPI 文档，编译时间从 `45ms` 变成 `10.9s`；15 个组件从 `57ms` 变成 `38.9s`；17 个组件超过 `120s`。在一个 20 层的合成 DAG 上，第一版仅 decycle 就跑了 `24.5s`，堆增长约 `170MB`。

这里的关键不是“组件数量”，而是**共享子图的形状**。`dereference()` 会保留共享对象身份；一个 schema 被两个 `$ref` 指向时，它是同一个对象。只按“是否在递归栈上”判断，就会把这个 schema 的每个副本完整复制一遍；菱形越多，展开越严重。

最后真正可用的修复不是“删栈”，而是**按 schema 位置判断**：

- 重复的 **schema 对象**继续生成 `$ref`；
- 重复的 **非 schema 容器**，例如 `properties` map、`required` 数组、`allOf` 数组，才做深拷贝；
- 这样既不会把 `$ref` 放进 `properties` 里，也不会把共享 schema DAG 展开成树。

最终 20 层 DAG 编译回到亚秒级；PR 描述里保守写成约 `0.3s`，本机记录在约 `41–55ms` 之间。228 个 validation 测试通过。

**教训：** 修一个对象引用 bug 时，除了问“这是循环吗”，还要问“这个对象在 schema 里处于什么位置”。

## 二、输入规模：修好 CDATA，却把解析器变成 O(n²)

`feedsmith` 的 CDATA bug 也很典型：`stripComments()` 在分离 CDATA 之前就扫描 `<!--`，所以 CDATA 里的 `<!--more-->` 被当成 XML 注释删掉了。

WordPress 的 RSS `content:encoded` 正好会把 `<!--more-->` 放在 CDATA 里。于是解析后，摘要分隔符消失。

第一版修复按文档顺序扫描注释和 CDATA，功能上完全正确：CDATA 里的 comment marker 保留，CDATA 外的真注释删除。第一版修复提交上，632 个相关测试通过（另有 1 个 todo），全量 4,636 个测试通过（31 个 todo）。

然后复核跑了一个 450,000 字符的输入：50,000 个重复的 `<![CDATA[`，没有闭合的 `]]>`。

第一次审计的单次测量里，base 是亚毫秒级，第一版修复退化到约 5 秒；本机复跑同一输入形状，base 仍是亚毫秒级，第一版落在 1.2–1.3 秒。数值会随 JIT、机器状态和负载波动，但量级没有变：第一版进入了 O(n²)。

原因是每一轮循环都重新对剩余字符串做两次 `indexOf`，一次找 comment，一次找 CDATA。当其中一种 marker 不存在或很远时，每一轮都在重扫几乎整个后缀。功能测试发现不了，因为测试输入都很短。

最终修复缓存两个 marker 的下一次位置，并单独缓存 CDATA closer，只在越过它之后重新搜索。100,000 个 comment、100,000 个完整 CDATA、100,000 个未闭合 CDATA opener 的基准都回到毫秒级（约 `6–16ms`）。最终修复后，相关测试 633 个通过（1 个 todo），全量 4,637 个通过（31 个 todo）。

**教训：** 只要一段代码在循环里对剩余字符串做搜索，就必须补一个“长输入 + 单侧 marker 缺失”的性能测试。

## 三、传输语义：HTTP 200、`finish_reason=stop`，答案仍然可以是错的

`pi-rsi` 这轮测了 `linuxdo/deepseek-v4-1-flash-261017` 的 reasoning budget。

在这组 24 次运行（8 类题 × 3 次重复）上，默认预算 24/24 正确。把 `thinking_token_budget` 压到 8 或 16 时，正确率分别降到 18/24；两档各 6 条错误响应，共 12 条，集中在同样两类题上。这 12 条全部满足：

- HTTP 200；
- `finish_reason=stop`；
- `content` 非空；
- 没有 error，没有 `length`；reasoning 文本停在半句，但没有显式截断标记。

例如一道仓库计算题，预算 8 时 reasoning 停在“We need answer only final number. Need”，模型给出 `493`；预算 16 时停在“3 shelves *14 boxes”，给出 `252`；正确答案是 `241`。预算 32 回到 24/24。

这是 linuxdo 子集的 24 次运行、单一 reasoning model，不能外推成“所有低预算都会静默失败”。但在这组题上，它看起来不是随机的算术错误，而是推理被截断后仍然以成功的样子返回。只检查 HTTP 200 和非空 `content` 的 harness，很容易把这类样本记成正确。

**教训：** 成功信号必须绑定任务语义，而不是绑定 HTTP。

## 四、业务语义：JSON 通过、repair 后 schema 通过，难度却被 repair 成了 1/1/1/1

`QBank` 的 linuxdo 标注预检是一个更产品化的例子。

JSON 能解析，真实 annotation client 也能返回结果。但第一次跑 `question_annotation_pipeline` 时，原始 candidate 在 `difficulty_axes` 上过不了业务 schema，repair 后才通过。原始返回是：

```json
{ "concept": 0.2, "procedure": 0.2, "algebra": 0.1, "visual": 0.0 }
```

QBank 的 validator 要求每个轴都是整数 `1..5`。repair prompt 的规则是“四舍五入到最近整数，再 clamp 到 1..5”。于是 `0.2 / 0.1 / 0.0` 全部落到下限 `1`，最终变成 `1/1/1/1`。

这不是模型不会输出 JSON，而是 prompt 和 validator 之间的语义缝隙：模型给了一个“看起来像难度”的浮点向量；JSON 层面它是个合法对象，但业务字段要求每个轴都是整数 `1..5`。

如果只看“JSON 合法”，这批数据会被误认为可入库。实际需要的是：JSON 可解析、业务 schema 通过、repair 路径可解释、内容经过人工或抽样复核，最后才进入 staging。

**教训：** 结构校验、语义校验、人工审核是三件事。不要用一个 green 代替另外两个。

## 五、渲染约束：320px 的 2px，测试通过的产品仍会横向溢出

`Unprompted` 的 320px 回归很小，但很有代表性。

分支里一个 touch-target 规则把 `#themeToggle` 强制到 44px。加上 `Service connected` 这个较长的连接状态标签，顶部栏在 320px viewport 下的文档 `scrollWidth` 变成 `322px`（`#themeToggle` 的布局右缘是 `322.22px`）。

按整数 `scrollWidth` 算只超出 2px；按布局右缘算则是 2.22px。桌面看不出来，普通测试也看不出来。但 320px 的窄屏就是会横向滚动。

最后通过一条窄屏 CSS 规则释放 4px：在 `max-width: 380px` 时把 `.connection` 的 `margin-right` 设为 `0`。`scrollWidth` 回到 320，`#themeToggle` 仍然保持 44px。并加了一个 browser regression test，断言 `scrollWidth === clientWidth`，同时确认 touch target 没有缩小。

```text
before: AssertionError: 322 !== 320
after:  checks 12 passed, errors 0
```

完整 `npm test` 1558/1558 通过。

**教训：** 响应式回归要测“文档是否溢出”，不能只测“元素是否存在”。

**五个案例并不是同一个故事。** 前两个是修复引入新回归；后三个是同一个结论的不同表面：绿色信号只覆盖一个维度。独立复核起作用，不是因为换了一个更聪明的模型，而是因为三件事：

1. **新的输入**：20 层 DAG、450KB 的未闭合 CDATA opener 序列、低 reasoning budget、320px viewport。原测试没有这些输入。
2. **不同的执行路径**：直接编译、全量解析、真实 gateway、浏览器布局。不是再跑一遍同一组单测。
3. **不继承实现者的假设**：复核 agent 只拿任务、diff 和运行输出，不拿“我已经考虑过了”的结论。

这三件事里，第一件最重要。让另一个模型读同一份代码，只能减少锚定偏差；只有新的对抗输入，才能把“看不见的回归”变成可观察的失败。

这也是 AI 生成测试最危险的地方：如果补丁和测试由同一个模型、同一个上下文生成，它们很容易共享同一个盲区。测试会绿，因为它只验证了实现者已经想到的那条路径。

所以现在每个非平凡修复，我都要求至少三类证据：

1. **原 bug 的 before/after**：它真的坏了，真的好了；
2. **对抗性输入**：长输入、共享拓扑、空值、截断、窄屏、非默认预算；
3. **独立复核**：fresh context，只看 diff 和运行结果，不继承作者的假设。

如果三类证据里缺一类，PR 可以继续开，但不能声称“完成”。

工程里的“AI 味”，最危险的形式，不是句子像机器写的，而是**完成感来得太早**。

测试绿了、HTTP 200 了、JSON 能解析了、页面能打开了——这些只说明这一层没拦住问题。

一个修复真正留下的，不是“我修好了”，而是那个能在同类输入上再次失败的测试。

## 附录：可复现证据

以下是本机复跑命令和 artifact 路径。完整的逐条数字核查、来源与本轮定稿决定见同目录 `FACT_CHECK.md`。

### 1. openapi-backend #727

仓库：`_v41_rising_oss/openapi-backend`，最终提交 `4061385`。

```bash
cd _v41_rising_oss/openapi-backend
git rev-parse HEAD
bun test src/validation.test.ts --max-concurrency=1
```

结果：`228 pass, 0 fail`。

第一版的 DAG 数字来自 13/15/17 个组件（level 12/14/16）的 `dereference()` → `compileSchema()` 复跑；最终 20 层复跑用同一组 `S_i = { type: "object", properties: { x: $ref(S_{i+1}), y: $ref(S_{i+1}) } }` 文档。原始会话：`ses_dd573cb44ffe62wWUta0auIyoq`。最终 20 层本机复跑 `compile_ms=41`；PR 描述写约 `0.3s`；`_v41_rising_oss/INDEX.md` 记同规模 20-level 63 nodes / `54.8ms`。正文使用 `41–55ms` 的区间。

### 2. feedsmith CDATA

仓库：`_v41_rising_oss/pr-work/feedsmith`，最终提交 `697bf0f`；第一版修复提交 `ce7b629`。

```bash
cd _v41_rising_oss/pr-work/feedsmith
bun test --max-concurrency=1 src/common/utils.test.ts src/feeds/rss/parse/index.test.ts
bun test --max-concurrency=1
```

结果（最终 `697bf0f`）：相关测试 `633 pass / 1 todo / 0 fail`；全量 `4,637 pass / 31 todo / 0 fail`。第一版 `ce7b629` 上是相关 `632 pass / 1 todo / 0 fail`、全量 `4,636 pass / 31 todo / 0 fail`。

450,000 字符复跑脚本（临时审计路径）：`/private/tmp/fs-perf/perf.ts`（第一版 vs base）和 `/private/tmp/fs-perf/perf-final.ts`（最终版 100k marker）。第一次审计脚本（临时审计路径）`/tmp/feedsmith-audit.8esKpT/perf-existing-test-shape.ts` 的输入是 `'<![CDATA['.repeat(50000)`，单次结果 base `0.41ms`、第一版 `5107.50ms`。本机复跑同一输入形状，3 次中位数 base `0.03ms`、第一版 `1,195.30ms`；同一脚本后续复跑为 `1,287.55ms`。

最终版 100k marker 基准：comment `16ms`、完整 CDATA `16ms`、未闭合 CDATA opener `6ms`（PR 记录的本机测量）。

### 3. pi-rsi reasoning budget

目录：`pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z/`。

```bash
cd pi-rsi/v3_staging/reasoning_budget_probe_20261130T043343Z
jq -r '.reasoning[] | select(.condition=="budget_8" or .condition=="budget_16") | [.condition,.task_id,.rep,.correct,.status,.finish_reason,.reasoning_tokens,.content] | @tsv' summary.json
```

`REPORT.md` 的表 1 给出 8 类题 × 3 次重复的汇总；`analysis_output.txt` 给出逐题和逐条错误输出。

### 4. QBank annotation

artifact：

```text
<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation.jsonl
<external>/tmp/opencode/qbank-linuxdo-probe/preflight/annotation_preflight_9709_1_probe_question_annotation_summary.json
```

schema：`Qbank-worktrees/linuxdo-api-probe/prep/annotation_taxonomy/question_annotation.v1.schema.json`
repair prompt：`Qbank-worktrees/linuxdo-api-probe/prep/annotation_prompts.py`

JSONL 中同时保留了 `extract` 的原始浮点 `difficulty_axes`、`repair` 后的 `1/1/1/1`，以及 `ok=true`。

### 5. Unprompted 320px

报告：`unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md`
机器可读证据：`unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-evidence.json`

```bash
cd unprompted
node test/browser/memory-space.mjs
npm test
```

结果：browser checks `12 passed / 12 total / 0 page errors`；完整测试 `1558/1558 pass`。
