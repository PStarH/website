# 重复 owner 组不等于唯一键冲突

一个索引决策，我差点用错口径定死。

QBank 的三张标注表——`question_annotations`、`question_hints`、`mark_point_annotations`——逻辑身份是 `(owner, schema_version)`。两个导入脚本早就按这个键替换或拒绝，数据库里却没有对应约束。我写了一个只读预检，跑出一串数字，然后把状态写成了 **BLOCKED：数据挡住索引**。

那个结论是错的。

全量扫描之后，三张表的 `(owner, schema_version)` 重复组都是 **0**。之前写进文档的 20,430 / 25,859，是**重复 owner 组**：同一个 owner 名下有两行，但两行的 `schema_version` 不同。严格唯一键允许这种形状。它们从来不是唯一键冲突。

这篇文章讲两件事：这个数字是怎么被误读的，以及数据洗清之后，为什么索引仍然不能上线。

## 一、两个谓词，一个数字

先看两个 SQL。它们长得像，问的不是一件事。

```sql
-- 谓词 P1：重复 owner（不分 schema 版本）
SELECT owner, COUNT(*) FROM t
GROUP BY owner HAVING COUNT(*) > 1;

-- 谓词 P2：唯一键冲突（两列一起分组）
SELECT owner, schema_version, COUNT(*) FROM t
GROUP BY owner, schema_version HAVING COUNT(*) > 1;
```

P1 把「同一道题同时有 v1 和 v2」算成重复。P2 不会——版本不同，键就不同。

我最初只跑了 P1，因为 `owner` 上有单列索引，`GROUP BY owner` 很快；`schema_version` 不在任何索引里，P2 要走全表扫描。外置卷只有 ~10 MB/s，一次单表扫描要十几分钟，所以 P2 被推迟了。文档里留了一句「P1 是 P2 的上界」，然后 20,430 / 25,859 这两个数字被当成阻塞证据，一路写进了状态页和迁移方案。

问题在于：**上界只有在紧的时候才有决策价值。**

P1 数的是「一个 owner 有几行」，P2 数的是「一个 owner 的同一个版本有几行」。当前数据里，每个重复 owner 恰好两行，而这两行必然属于不同版本——因为每个版本内部，行数等于 distinct owner 数。所以 P1 的每一组都落在 P2 的允许范围内。上界离真实值有多远，不是差一点，是全部。

一个宽松的上界对「能不能建索引」这个问题，信息量为零。它只说明「不用立刻担心有几百万组」，不说明「有多少组」。把上界写进结论，等于把「还没测」说成了「测出来很糟」。

## 二、全量扫描：0

修正靠的是把 P2 真正跑完。三个表各扫一遍，`NOT INDEXED`，一次性物化进内存临时表，后续聚合都在内存里做；没有抽样，没有并发扫描。只读副本以 `mode=ro&immutable=1` 打开。

| 表 | 行数 | distinct owner | distinct `(owner, schema_version)` | 重复组 |
|---|---:|---:|---:|---:|
| `question_annotations` | 105,007 | 84,577 | 105,007 | **0** |
| `question_hints` | 110,436 | 84,577 | 110,436 | **0** |
| `mark_point_annotations` | 351,249 | 294,266 | 351,249 | **0** |

两个独立信号指向同一结论：每张表 `distinct pairs == rows`；组大小直方图是「size 1 → 全部行」。这不是「重复很少」，是没有重复。

代价也记录一下：单次扫描分别是 691.9 s、1,122.7 s、628.1 s。行数不预测耗时——`mark_point_annotations` 行数是 `question_hints` 的 3.2 倍，扫描时间却只有 56%。页的局部性比行数更能决定成本。两个扫描进程同时跑时，单独 691.9 s 能完成的表在 600 s 内跑不完，所以必须串行。

### 那些「重复」到底是什么

它们是同一张表里的两代 schema 命名。

| 表 | 当前 schema 行 | legacy `v1` | legacy `v2` | legacy 合计 |
|---|---:|---:|---:|---:|
| `question_annotations` | 84,577 | 19,487 | 943 | 20,430 |
| `question_hints` | 84,577 | 24,916 | 943 | 25,859 |
| `mark_point_annotations` | 283,714 | 67,535 | — | 67,535 |

`question_annotations` 和 `question_hints` 的 legacy 合计，精确等于重复 owner 组数。这说明每条 legacy 行都落在一个已经有当前行的 owner 上——正是 P2 允许的「同 owner、不同版本」。mark points 的 67,535 条 legacy 行里，56,983 条属于这种共存；剩下 10,552 条是另一回事：这些 mark point 只有 legacy `v1`，没有当前 schema 的行。这是**覆盖缺口**，不是唯一性问题；只有当读路径不再读 `v1` 时才会变成问题。

顺带一个必须说清的事实：三张表所有行都是 `pending`。`approved` = 0，`rejected` = 0，NULL = 0。这个数字在后面的选项分析里会决定 C 是不是一句空话。

## 三、数据不挡了，为什么还是不能上

如果故事停在「0 重复」，下一步就是建索引。但真正卡住的是另一件事。

`questions-review-gate.spec.ts` 里，同一道题的同一个 `schema_version` 下，同时存在 approved 和 pending 两条标注；hint 还会再多一条 rejected。这不是测试写错了。reviewer 视图要同时看到待审和已通过的内容，学习者视图只取 approved；审核是原地改 `review_status`，一行可以从 pending 走到 approved。

我按最直觉的做法给三个 entity 加了 `@Unique`。测试当场变红。选择很清楚：改测试去迁就约束，还是撤约束。我选后者，`@Unique` 全部回退。

于是三个选项摆出来，数据账都是 0：

- **A** `UNIQUE (owner, schema_version)`：0 行要清理，和导入器的身份判断一致；但它拒绝 review gate 的 approved + pending 共存。
- **B** `UNIQUE (owner, schema_version, review_status)`：0 行要清理，满足 gate；代价是键和导入器不一致，而且同键同状态仍只能有一行。
- **C** approved-only 部分唯一索引：0 行要清理，但今天 `approved` 行是 0，所以它什么都不约束；而且 MySQL 不支持。

另外两个选项也在这张桌上：**D** 不加数据库约束，**E** 先归档再上严格键——E 今天可归档的行同样是 0，等于 A 加两张空表。

「0 行要清理」只回答 DDL 会不会失败，不回答键选得对不对。A 和 B 都能建，差别不在数据，在产品允不允许一个键对应多种审核状态。这个决定不该由迁移脚本替产品做。

所以状态从 **BLOCKED** 改成了 **CONDITIONAL**：数据侧清白，产品侧待定。不是 READY。

## 四、这一轮交付的东西

不是可上线的迁移，而是一套「就算被误跑也不会伤到数据」的工具：

- opt-in 的 TypeORM 迁移，放在 `migrations/opt-in/` 下，默认 `db:migrate` 的 glob 扫不到；`up()` 先数重复组，有重复就在任何 DDL 之前抛错。
- 显式 runner：`db:migrate:annotation-integrity` 与 `db:revert:annotation-integrity`，revert 只删它自己建的那三个索引。
- SQLite 排练孪生 `prep/annotation_integrity.py`：preflight 只读，apply 在同一连接里先重跑预检，rollback 只删自己的索引；生产路径硬拒绝，即使传了 `--allow-non-temp-db`。
- 退出码当契约：0 干净，2 被重复挡住，3 路径不安全。

验证跑过：Python 16 + 4 + 14 + 5 个测试通过，Jest 3 个 suite / 12 个测试通过，`tsc --noEmit` 退出 0；合成 legacy 库上 up 建出 3 个索引加 1 行 migration 记录，revert 回到 0 / 0；默认 DataSource 的 22 个迁移里不含这一个。

这些绿色只证明机制正确。它们不证明产品语义正确，也不构成上线授权。有一个细节值得记住：数据干净之后，迁移里的 fail-closed 预检**不会**再拦住任何东西——它会放行。防线仍然正确，但它已经不是这道题的闸门了。

## 五、三个可以带走的教训

**1. 报数字必须报谓词。** 「20,430 个重复组」这句话里，真正决定含义的是 `GROUP BY` 后面那串列。列换了，20,430 就从「严重冲突」变成「正常的多版本共存」。数字是对的，标签是错的，结论就整个反过来。以后写 artifact，数字旁边直接贴谓词，不写「重复组」这种省掉主语的简称。

**2. 松上界不能替代测量。** 说「P1 是 P2 的上界」在逻辑上没错，但它保护不了决策，因为上界可能离真实值无限远。上界只适合排除最坏情况，不适合下结论。如果某个数字会影响「做不做」，就必须把它测成点估计，而不是留着区间。

**3. 数据干净不等于可以上线。** 索引的合法性由两件事决定：存量数据是否满足键，以及产品是否允许这个键的未来写入。第一件这次测清楚了，第二件还在人手里。把两件事混成一个「BLOCKED」，看起来谨慎，其实是把产品决策藏进了数据结论里；修掉它，不是放松标准，是把问题放回正确的位置。

## 小结

起点是一行索引。中途我把它写成了「被几万组重复挡住」，那是把重复 owner 组当成了唯一键冲突。全量扫描推翻了它：0 组冲突，0 行要迁移，三张表全部是 pending。

但结论不是「可以上了」。真正没解决的是 review gate：一个键能不能对应多种审核状态。数据说 A 能建，产品还没说 A 能不能活。状态因此是 CONDITIONAL——比 BLOCKED 准确，离 READY 还有一个人做的决定。