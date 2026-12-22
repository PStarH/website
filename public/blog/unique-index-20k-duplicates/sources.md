# Sources — 引用来源清单

本目录所有文件均为未发布草稿。所有引用指向本机快照，非 git 提交；worktree
未提交，行号可能随文件编辑漂移。核对日期：2026-12-01（修订版）。

## 一手 artifact（本轮直接阅读）

| 简称 | 路径 | 用途 | 关键位置 |
|---|---|---|---|
| 全量分布（MD） | `Qbank/artifacts/annotation_duplicate_distribution_20261201.md` | 方法、行数、重复组/重复 owner 组对照、逐表分布、选项估算、限制 | `:9-16`, `:18-47`, `:49-73`, `:75-133`, `:154-180`, `:191-198` |
| 全量分布（JSON） | `Qbank/artifacts/annotation_duplicate_distribution_20261201.json` | 机器可读计数：`totals`、`repeated_owner_groups_any_schema_version`、`duplicates_owner_schema_version`、`distribution_*`、`option_estimates`、`scan_seconds` | 三个表节点 `question_annotations` / `question_hints` / `mark_point_annotations` |
| 状态页 | `Qbank/artifacts/annotation_integrity_status_20261201.md` | CONDITIONAL 状态、0 重复组、重复 owner 口径、全 pending、A/B/C 数据账、验证摘要、非生产就绪声明 | `:1-11`, `:13-27`, `:29-98`, `:113-139` |
| 迁移方案 | `Qbank-worktrees/qbank-annotation-integrity/prep/ANNOTATION_INTEGRITY_MIGRATION.md` | 逻辑键、全量证据、产品阻塞、五个选项、上线闸门、禁止操作 | `:16-23`, `:24-47`, `:49-86`, `:88-120`, `:122-141`, `:162-221`, `:328-348`, `:349-369`, `:399-402` |

## 代码与测试（本轮直接阅读或经文档转引）

| 简称 | 路径 | 用途 | 关键位置 |
|---|---|---|---|
| review gate 测试 | `Qbank-worktrees/qbank-annotation-integrity/qbank-backend-nest/test/questions-review-gate.spec.ts` | 同键 approved + pending 是受支持行为（hint 另有 rejected） | `:194-285`, `:216-238`, `:240-256`, `:258-274` |
| 三个目标 entity | `.../qbank-backend-nest/src/database/entities/{question-annotation,question-hint,mark-point-annotation}.entity.ts` | 当前均无 `@Unique` 装饰器 | 文件头 import 与 class 定义 |
| 数据源 | `.../qbank-backend-nest/src/database/data-source.ts` | 默认 glob 为 `src/database/migrations/*.ts`，不含 `opt-in/` | `:95` |
| opt-in 迁移 | `.../qbank-backend-nest/src/database/migrations/opt-in/1700000009200-annotation-integrity.ts` | 三个索引名、`up()` 预检先于 DDL、`down()` 只删自有索引 | 经迁移文档 `:123-130` 转引；本轮未逐行重读 |
| Python 预检/排练 | `.../prep/annotation_integrity.py` | 目标表定义、路径拒绝、退出码、apply 内重跑预检 | 经迁移文档 `:129`, `:251-254`, `:263-274` 转引 |
| 导入器 | `.../prep/import_annotation_assets.py`、`prep/import_notes_bundle.py` | 按 `(owner, schema_version)` 替换/拒绝 | 经迁移文档 `:36-47` 转引；本轮未逐行重读 |

## 命令与原始输出（转引，本轮未复跑）

| 内容 | 路径 |
|---|---|
| 本轮验证原始日志 | `Qbank-worktrees/qbank-annotation-integrity/artifacts/annotation_integrity_verification_20261201.txt` |
| Jest 日志 | `<external>/tmp/opencode/qbank-annotation-integrity/jest.log` |
| tsc 日志 | `<external>/tmp/opencode/qbank-annotation-integrity/tsc.log` |

## 未采用 / 未引用的来源

- 生产数据库 `cache/qbank.full.db` 与其 `.bak` 副本 — 本轮未连接、未查询；所有数字转引自全量分布 artifact。
- `annotation_rehearsal_20261130.md` 的 READY 结论 — 属于临时库导入排练，不作为唯一索引就绪的证据（其 `-shm` 探针披露仅在 FACT_CHECK 的边界说明中提及）。
- 「建索引需要多久」— 没有任何 artifact 测量过；正文只给扫描耗时，不给索引构建耗时。

## 引用纪律

1. 数字只写 artifact 明确记录的值：105,007 / 110,436 / 351,249；84,577 / 84,577 / 294,266；20,430 / 25,859 / 56,983；40,860 / 51,718 / 113,966；19,487 / 24,916 / 943 / 67,535；283,714；10,552；22。
2. `20,430` / `25,859` 必须紧跟「重复 owner 组」限定，不得简写为「重复键」或「唯一键冲突」。
3. 唯一键冲突数只写 **0**，并注明是 2026-11-15 副本的全量扫描结果。
4. 状态只写 CONDITIONAL / 非生产就绪，不写 ready、不写 approved、不写 BLOCKED。
5. 不引用任何生产执行结果；扫描、预检与排练都在只读副本/临时库上完成。
6. 比率类表述（3.2 倍、56%）由原始计数现算，不复用来源文档的近似值。