# FACT_CHECK — 重复 owner 组不等于唯一键冲突

核对对象：同目录 `post.md` 与 `index.html`。核对日期：2026-12-01（修订版）。

引用基准（本次直接阅读的本地快照）：

- `Q` = `Qbank`
- `W` = `Qbank-worktrees/qbank-annotation-integrity`

回退基准：工作分支为 `fix/annotation-integrity`，创建自 `3a98cae`
（`Q/artifacts/annotation_integrity_status_20261201.md:8`）。该 worktree 未提交，
行号是本次快照锚点；文件被编辑后需重新对齐。

判定口径：

- **已证实** — 来源文件明确陈述，且本次直接读过该行/该字段。
- **已证实（记录）** — 来源 artifact 明确记录，本次直接读取，但未复跑产生它的命令。
- **部分证实** — 文档承认限制，或只能由多个已证实事实推导。
- **未证实** — 没有一手依据；正文已避免此类表述。

## 断言表（22 条）

| # | 断言（对应正文） | 判定 | 来源 |
|---|---|---|---|
| 1 | 逻辑键是 `(owner, schema_version)`；标注/提示的 owner 是 `question_id`，点标注是 `mark_point_id` | 已证实 | `W/prep/ANNOTATION_INTEGRITY_MIGRATION.md:24-35`；`Q/artifacts/annotation_duplicate_distribution_20261201.md:51`（owner 列名） |
| 2 | 两个导入器按该键替换/拒绝，`source_hash` 是内容哈希而非身份键 | 已证实（记录；导入器源码本次未逐行复读） | `W/prep/ANNOTATION_INTEGRITY_MIGRATION.md:36-47` |
| 3 | 三张表行数：105,007 / 110,436 / 351,249 | 已证实（记录） | `Q/artifacts/annotation_duplicate_distribution_20261201.json`（`totals.total_rows`）；MD `:53-55` |
| 4 | distinct owner：84,577 / 84,577 / 294,266 | 已证实（记录） | 同上 JSON `totals.distinct_owners`；MD `:51-55` |
| 5 | distinct `(owner, schema_version)`：105,007 / 110,436 / 351,249，即 `distinct pairs == rows` | 已证实（记录） | JSON `totals.distinct_owner_schema_version_pairs`；MD `:57` |
| 6 | 三张表 `(owner, schema_version)` 重复组、重复行均为 **0**，无待清理行 | 已证实（记录） | JSON `duplicates_owner_schema_version.duplicate_groups/duplicate_rows` = 0；数组 `sample_duplicate_keys_top20` 为空；MD `:11-12`, `:53-55`, `:80` |
| 7 | 重复 owner 组：20,430 / 40,860 / max 2；25,859 / 51,718 / max 2；56,983 / 113,966 / max 2 | 已证实（记录） | JSON `repeated_owner_groups_any_schema_version`；MD `:65-71` |
| 8 | 每个重复 owner 恰好两行，且两行必然属于不同 `schema_version` | 已证实（记录 + 算术） | JSON 两组计数的关系；MD `:71`（「每版本内行数 = distinct owner 数」） |
| 9 | 20,430 / 25,859 是重复 owner 组，不是唯一键冲突；旧口径把它当阻塞证据是错的 | 已证实 | MD `:14`；修订前的 status/migration 文档（本次已被改写，见下方「修订记录」） |
| 10 | legacy 分布：annotations 19,487(v1)+943(v2)=20,430；hints 24,916+943=25,859；mark points 67,535(v1) | 已证实（记录 + 算术） | JSON `distribution_by_schema_version`；MD `:82-88`, `:101-107`, `:120-125` |
| 11 | 全表 100% `pending`；`approved`/`rejected`/NULL 均为 0（三表共 105,007 / 110,436 / 351,249） | 已证实（记录） | JSON `distribution_by_review_status`；MD `:90`, `:109`, `:127` |
| 12 | approved 为 0 ⇒ Option C 今天不约束任何行（vacuous） | 已证实（#11 + 定义） | MD `:166`；`Q/artifacts/annotation_integrity_status_20261201.md:85-86` |
| 13 | 扫描方法：每表单次全表 `NOT INDEXED` → 内存 TEMP 表，全部聚合在内存；无抽样 | 已证实（记录） | MD `:18-37`；JSON `method` |
| 14 | 扫描耗时 691.9 s / 1,122.7 s / 628.1 s；两进程并发时单表 600 s 内跑不完 | 已证实（记录） | JSON `scan_seconds`（691.868949 / 1122.710381 / 628.105129）；MD `:43-47` |
| 15 | mark points 行数约为 hints 的 3.2 倍，扫描时间约为其 56% | 已证实（算术） | 351,249 ÷ 110,436 ≈ 3.18；628.1 ÷ 1,122.7 ≈ 0.559。（来源 MD 写作「3.3×」，本次按原始计数修正为 3.2×） |
| 16 | 10,552 个 mark point 只有 legacy `v1`、无当前 schema 行；属覆盖缺口，不是唯一性问题 | 已证实（记录 + 算术） | 294,266 − 283,714 = 10,552；MD `:133`；JSON totals |
| 17 | `questions-review-gate.spec.ts` 在同一 `(question_id, 'question_hint.v1' / 'question_annotation.v1' / 'mark_point_annotation.v1')` 下 seed approved + pending；hint 另有 rejected | 已证实 | `W/qbank-backend-nest/test/questions-review-gate.spec.ts:216-238`, `:240-256`, `:258-274` |
| 18 | 三个目标 entity 当前无 `@Unique`；严格键会让该测试在写入时失败，`@Unique` 已回退 | 已证实 | `W/qbank-backend-nest/src/database/entities/question-annotation.entity.ts`、`question-hint.entity.ts`、`mark-point-annotation.entity.ts`（无 `Unique`）；文档陈述 `Q/artifacts/annotation_integrity_status_20261201.md:13-27`；测试行为见 #17 |
| 19 | opt-in 迁移不在默认 glob；`up()` 先数重复组再决定是否 DDL；`down()` 只删三个索引 | 已证实（记录） | `W/qbank-backend-nest/src/database/data-source.ts:95`；`W/qbank-backend-nest/src/database/migrations/opt-in/1700000009200-annotation-integrity.ts`（`up`/`down`，本次经文档转引） |
| 20 | Python 工具退出码 0/2/3，生产路径硬拒绝，apply 在同一连接重跑预检 | 已证实（记录） | `W/prep/ANNOTATION_INTEGRITY_MIGRATION.md:129`, `:251-254`, `:263-274` |
| 21 | 验证记录：Python 16 / 4 / 14 / 5，Jest 3 suites / 12 tests，`tsc --noEmit` 0，22 个默认迁移不含本迁移 | 已证实（记录，本次未复跑） | `Q/artifacts/annotation_integrity_status_20261201.md:113-124`；`W/prep/ANNOTATION_INTEGRITY_MIGRATION.md:143-159` |
| 22 | A/B/C 各需 0 行；C 不可移植到 MySQL；状态是 CONDITIONAL 而非 READY；无生产写入/导入/commit/push | 已证实 | JSON `option_estimates`（全为 0）；MD `:160-166`（选项与 C 的 MySQL 限制）；`Q/artifacts/annotation_integrity_status_20261201.md:3-11`, `:129-139`；`W/prep/ANNOTATION_INTEGRITY_MIGRATION.md:397-402` |

## 正文中刻意收紧或未使用的表述

1. **不写「重复键冲突 20,430 个」。** 正文把该数字限定为「重复 owner 组」，并给出 P1/P2 两个谓词对照（#9）。
2. **不写「数据挡住建索引」。** 全量证据是 0 组；正文明确写「数据不挡索引」（#6）。
3. **不写「迁移已就绪 / 可以上线」。** 状态是 CONDITIONAL，缺产品决策（#22）。
4. **不写「测试证明生产兼容」。** 正文写「绿色只证明机制正确」（#21 的记录边界）。
5. **不写 20,430 是上界所以「接近」真实值。** 正文写的是上界不紧、按构造允许（#8、#9）。
6. **不写 `mark_point_annotations` 没有重复 owner 组。** 它实际有 56,983 组（#7）。
7. **不写 10,552 与唯一键有关。** 正文明确标为覆盖缺口（#16）。
8. **不写「已提交 / 已推送」。** 状态文档记录均为 none（#22）。
9. **不把 22 个迁移说成包含本迁移。** 正文写「不含这一个」（#21）。
10. **不暗示 fail-closed 预检还能挡生产。** 正文明确写：数据为 0 时预检会放行。

## 修订记录（与前稿的差异）

1. 标题从「加一个唯一索引，为什么变成了数据迁移项目」改为「重复 owner 组不等于唯一键冲突」。
2. 前稿断言 20,430 / 25,859「量级足够说明问题」，并据此写 BLOCKED。该推论已被全量扫描推翻；本稿保留该数字但重新归类为重复 owner 组。
3. 前稿写 `mark_point_annotations` 重复组「未测量」。现已测量：重复 owner 组 56,983，唯一键冲突 0。
4. 前稿把 A 描述为「按最新一行合并」。数据无需合并；本稿把 A 改为「直接应用严格两列唯一键」。
5. 前稿的核心张力是「数据 + 产品双重阻塞」。本稿只有产品阻塞；数据侧清白。

## 未复核清单与推论边界

1. 所有生产数字来自 `annotation_duplicate_distribution_20261201.{md,json}`，本次直接读取了这两个文件，但**没有**重新连接数据库复跑扫描（#3–#11）。JSON 自述 `read_only: true`，MD 记录副本以 `mode=ro&immutable=1` 打开。
2. 测试数量与 `tsc` 结果来自状态文档的验证表，本次未重新执行（#21）。
3. 导入器的键逻辑来自迁移文档转引，本次未逐行读 `import_annotation_assets.py` / `import_notes_bundle.py`（#2）。
4. `up()`/`down()` 的实现细节来自迁移文档与既有 sources 记录，本次未重新打开迁移源码逐行核对（#19）。
5. 「严格键会让 review-gate 测试失败」依据 #17 的 seed 数据与唯一键语义推导；本次未再运行该 Jest 测试观察红灯（#18）。这是逻辑推论，不是本次观测。
6. 快照时点：所有计数基于 2026-11-15 的副本；活库文件略新（约大 1 MB、mtime 更晚），因此正文所有数字都限定在「快照」语境，并要求上线前重跑（#3；MD `:193`）。
7. 构建索引的实际耗时没有被测量；正文只引用了扫描耗时，没有给出「建索引需要多久」的数字（#14）。
8. 早期排练记录披露过一次只读 `sqlite3.connect` + `SELECT count(*)` 探针刷新了 `qbank.full.db-shm`（`Q/artifacts/annotation_rehearsal_20261130.md:201-206`）；主库大小/mtime 与 WAL 未变。该次排练针对导入路径，本轮全量扫描只打开 `.bak` 副本，不改变「无生产写入」的结论。