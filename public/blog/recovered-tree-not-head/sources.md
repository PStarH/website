# Sources

写作日期：2026-12-02。所有来源均为本地快照或本地保留日志；本包不发布、不推送、不调用模型或外部服务。

## 恢复与时间线证据

| 路径 | 用途 | 采用范围 |
|---|---|---|
| `<local>/Documents/GitHub/_blog_drafts/MAGPIE_30D_REVIEW.md` | Wildcard recovery、30 tests、33/33、后续 hardening 与 alpha 候选 | 第 27–30、45–49、58、75–78 行；是历史 review 记录，不是恢复操作的原始日志 |
| `<local>/Documents/GitHub/_blog_drafts/mined_evidence.md` | “真实仓库”与“旧结果链接”的区分原则 | 第 25–31、79–84、93–99 行；支持把 recovered baseline 与 current-head verification 分开 |
| `<local>/Documents/GitHub/_sol_2h_outputs/MORNING_BRIEFING.md` | Wildcard alpha 时间线、HEAD、manifest 口径、归档和门禁 | 第 1–8、94–102、165–171 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/ALPHA_FINAL_AUDIT.md` | current HEAD、旧文档冲突、保留日志、非目标 | 第 10–27、29–61、63–117、118–154、156–204 行 |

当前可见证据中没有另一个独立的 `recovery.log` 或恢复操作 transcript。因而正文把“canonical path 被删除、恢复基线通过本地测试”标为历史保留记录，并明确没有把它升级为当前 HEAD 的 VCS 证明。

## 指定审计与门禁材料

| 路径 | 用途 | 采用范围 |
|---|---|---|
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/RELEASE_AUDIT.md` | verifier 层级、HMAC/Ed25519 边界、freshness、后续 addenda | 第 11–40、131–187、191–237、312–369 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/STATUS.md` | milestone 与测试/机制记录 | 第 15–19 行；特别是 158 tests、trust store、checkpoint log、alpha prep |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/PUBLIC_RELEASE_GATE.md` | public gate NO-GO、alpha addendum、八项 gate、非声明 | 第 3–20、24–37、41–53、57–70、74–118、122–152 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/TRUST_GAP_DESIGN.md` | 六类信任边界与设计态非声明 | 第 15–69、73–101、189–209、314–321、325–471、475–570、573–594 行 |

## Alpha 文件与原始记录

| 路径 | 用途 | 关键事实 |
|---|---|---|
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/LICENSE` | 许可证文本 | Apache License 2.0 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/NOTICE` | notice 文件 | Wildcard、Effectprint、StudyOS 与可选依赖说明 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/.github/workflows/ci.yml` | CI 配置 | lint/byte-compile、测试、可复现构建；不含生产签名 secret |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/release-manifest.json` | alpha manifest | 当前 alpha 审计记录 50 个 allowlist 文件；字段将 license 标为 `DECLARED`、VCS 标为 `UNATTESTED` |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/scripts/reproducible_build.py` | 源归档构建脚本 | 103 文件归档，两次构建字节一致；归档不是签名发布 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/verification/checkpoint-log-hardening-full-suite.log` | 全量测试保留记录 | `Ran 158 tests in 182.230s`、`OK`、`exit=0` |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/verification/checkpoint-log-default-verify.log` | demo bundle 验证记录 | 11 checks、0 failed、1 skipped；`authenticity: not evaluated` |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/verification/ed25519-prototype-tests.log` | Ed25519 原型记录 | 17 tests、`OK`；不是 signed release evidence |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/verification/trust-store-hardening-tests.log` | trust-store 与 Ed25519 组合记录 | 53 tests、`OK`；trust store 仍是 local-only |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/verification/checkpoint-log-tests.log` | checkpoint log 记录 | 当前记录为 19 tests；完整 milestone 计数见 `STATUS.md:18` 的 25 tests |

## 事实层级与引用规则

文章按以下层级使用材料：

1. 当前树的文件、Git 状态和 alpha audit 用于当前快照判断。
2. `MAGPIE_30D_REVIEW.md` 与 recovery 相关素材用于历史恢复事件，不替代当前树的 VCS 证据。
3. `STATUS.md`、verification logs 和 gate 文档用于记录测试/机制曾经运行过；如果 audit 明确说没有新鲜复跑，正文保留“记录”措辞。
4. 文档中出现的 41-file/41/41 与 alpha 时点的 50/50 分开保存。当前 alpha audit 把 41 项标为旧口径；正文不制造跨阶段的连续 manifest。
5. `Apache-2.0` 只表示仓库包含许可证和 notice，并遵循来源中的 `DECLARED` 语义；不延伸为法律意见。
6. Ed25519、trust store、checkpoint log 和 independent checker 的机制与测试不延伸为身份、可信时间、透明性、公共撤销、same-UID custody 或 semantic truth。

没有使用外部网页、没有进行发布或推送，也没有调用模型来补足缺失的恢复日志。
