# Sources

写作日期：2026-12-01。以下均为本地快照路径，未发布、未上传。

## 一手来源（本次实际阅读）

| 路径 | 用途 | 备注 |
| --- | --- | --- |
| `_sol_2h_outputs/moonshot/workbench/ENVELOPE_V3_DESIGN.md` | v3 schema、威胁模型、non-goals、freshness 与轮换边界、prototype 合并结论 | 主要事实来源；第 8–11、22–39、70–76、156–199、201–219、230–274、330–333 行 |
| `_sol_2h_outputs/moonshot/workbench/RELEASE_AUDIT.md` | HMAC 审计结论、案例 17、Ed25519 addendum、发布状态判定 | 主要事实来源；第 4、23、38、66、141–150、321、331–334、339–369 行 |
| `_sol_2h_outputs/moonshot/workbench/EVIDENCE_BOUNDARIES.md` | 共享密钥边界、Ed25519 边界、可信声明原文 | 第 101–112、114–135、162–171 行 |
| `_sol_2h_outputs/moonshot/workbench/CAPABILITY_MATRIX.md` | HMAC 与 public-key 能力的对照表述 | 第 19、21 行 |
| `_sol_2h_outputs/moonshot/workbench/README.md` | Ed25519 模式、freshness 语义、密钥处理与回滚说明 | 第 146–195、197–263、311–315 行 |
| `_sol_2h_outputs/moonshot/tests/test_signing_ed25519_prototype.py` | 公钥验证、错误公钥、checkpoint 链、replay、轮换、key-id pinning 的行为证据 | 第 74–127、241–296、331–429 行 |
| `_sol_2h_outputs/moonshot/workbench/signing_v3.py` | 域分离常量、key_id 推导、checkpoint 链校验、freshness 状态机 | 第 58–59、106–107、607–655、958–1050 行 |
| `_sol_2h_outputs/moonshot/workbench/signing.py` | HMAC 模块 docstring、`shared-key` 报告、HMAC 计算与比较 | 第 1–7、638、768–823 行 |

## 本文产物

| 路径 | 内容 |
| --- | --- |
| `_blog_drafts/signature-not-identity/post.md` | 中文博客正文（约 1000 个汉字） |
| `_blog_drafts/signature-not-identity/FACT_CHECK.md` | 20 条断言、判定、精确行号、未证实清单 |
| `_blog_drafts/signature-not-identity/index.html` | 静态页面；无外部 JS、无外部 CSS、无网络请求 |
| `_blog_drafts/signature-not-identity/sources.md` | 本文件 |

## 证据状态与限制

1. **只读核对 + 一次测试复跑**：没有修改 `_sol_2h_outputs/moonshot` 下的任何文件；为核对测试数字，用 `PYTHONDONTWRITEBYTECODE=1` 在临时目录独立运行了 Ed25519 prototype 套件（`Ran 17 tests`, `OK`, 135.317s）。
2. **无 commit 锚点**：`workbench/RELEASE_AUDIT.md:4` 记录该目录在审计时不是 git 仓库，因此无法用 commit hash 固定引用版本；`FACT_CHECK.md` 中的行号是本次快照的行号。
3. **测试数字**：`RELEASE_AUDIT.md:365-366` 记录的 `17 tests OK` 已由本次独立复跑确认；`34 tests OK` 未复跑，已在 `FACT_CHECK.md` 第 19 条标为部分证实。
4. **未复现的攻击**：同 UID 密钥替换、checkpoint 回滚替换均为文档承认的威胁，本次未构造攻击；已在 `FACT_CHECK.md` 第 11、15 条标注。
5. **发布状态**：opt-in prototype、非 acquisition-grade 的判断来自 `ENVELOPE_V3_DESIGN.md:330-333` 与 `RELEASE_AUDIT.md:368-369`，属于文档结论，不是形式化证明。
6. **未发布**：没有外部发帖、没有 `git commit`/`git push`、没有部署静态页面。
