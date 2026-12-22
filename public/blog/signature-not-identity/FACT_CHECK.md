# FACT_CHECK — 签名证明字节没变，不证明是谁、也不证明何时

核对对象：`post.md`。核对时间：2026-12-01。
行号基于本地快照 `_sol_2h_outputs/moonshot/`。
该目录在审计时不是 git 仓库（`workbench/RELEASE_AUDIT.md:4`），因此没有 commit hash 可以固定这些行号；引用是"路径 + 行号 + 原文语义"的快照锚点。

判定口径：

- **已证实** — 来源文档明确陈述，且代码/测试与该陈述一致。
- **部分证实** — 文档承认该限制或给出威胁分析，但本次写作未独立复现攻击或未独立运行测试。
- **未证实** — 没有找到可引用的一手依据。

## 断言表

| # | 断言（与正文对应） | 判定 | 来源（路径:行） | 说明 |
| --- | --- | --- | --- | --- |
| 1 | HMAC 验证需要与生产者相同的密钥，因此能验证的人也能伪造；分发验证能力等于分发伪造能力，无公开验证、无非否认 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:8-11`; `workbench/signing.py:1-7`; `workbench/RELEASE_AUDIT.md:141-142`, `:150` | 设计文档、模块 docstring 与审计三处表述一致；第三方要么拿到 secret（能伪造），要么无法验证 |
| 2 | HMAC 只证明"验证时提供的钥匙持有者"生成过该 checksum root，不含身份、时间或第三方含义 | 已证实 | `workbench/RELEASE_AUDIT.md:23` | 原文："shared secret. No identity, time, or third-party meaning." |
| 3 | 持有 HMAC 密钥的人可以改 bundle 文件、重封、重签，结果仍报 `authenticity: verified` | 已证实 | `workbench/RELEASE_AUDIT.md:66`, `:150` | 审计案例 17；正文的审计员示例即该案例的"加文件、重封、重签"路径 |
| 4 | v1/v2 HMAC envelope 报 `assurance: shared-key`，永不报 `public-key` | 已证实 | `workbench/signing.py:638`, `:823`; `workbench/ENVELOPE_V3_DESIGN.md:14-16` | 两条返回路径都硬编码 `shared-key` |
| 5 | v3 Ed25519 允许仅凭公钥做第三方验证并报 `assurance: public-key`；它去掉了验证者的伪造能力，但不覆盖实现漏洞 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:22-24`, `:127-142`, `:231`; `tests/test_signing_ed25519_prototype.py:74-117` | 测试用 `.pub` 验证并断言 `assurance == "public-key"`；威胁表 residual 写明实现 bug 仍在 |
| 6 | 错误公钥会被拒绝，错误信息指出 key id 不匹配 | 已证实 | `tests/test_signing_ed25519_prototype.py:119-127` | 断言 "does not match any trusted Ed25519 public key" |
| 7 | `key_id` 是域分离的 SHA-256 公钥指纹，不是姓名、组织或证书 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:70`; `workbench/signing_v3.py:58-59`, `:106-107` | 域串 `workbench-ed25519-key-id-v1\n`；文档写 "A fingerprint, not an identity" |
| 8 | 签名 checkpoint 是"某 sequence 对应某 root"的签名声明，不是时间戳 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:156-157`, `:76` | 原文："It is not a timestamp."；`created_at` 行写 "Producer assertion, not trusted time" |
| 9 | 完整 checkpoint 链校验（默认 `require_genesis=True`）强制 genesis、`prev_checkpoint` 摘要链接、sequence 严格递增、`bundle_id` 恒定、每个 checkpoint 由受信公钥验证 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:180-192`; `workbench/signing_v3.py:607-655` | 代码逐条实现，失败即 `SignatureError`；`require_genesis=False` 可只校验链的一段，这是显式参数而非默认 |
| 10 | 持有最新 checkpoint 的验证者会拒绝更旧的 bundle | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:194-195`; `tests/test_signing_ed25519_prototype.py:292-296`, `:412-429` | 测试断言 "stale or replayed" 且 CLI exit 1 |
| 11 | checkpoint 文件若被替换成更旧的有效 checkpoint，回滚保护失效 | 部分证实 | `workbench/ENVELOPE_V3_DESIGN.md:196-199`, `:235` | 文档明确承认，并给出"存到 bundle 外/独立信任域/外部锚点"的要求；本次未复现该替换攻击 |
| 12 | 没有 checkpoint 时，旧签名 bundle 永远有效 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:234`; `workbench/README.md:311-315` | 原文："Without a checkpoint, an old signed bundle remains valid forever." |
| 13 | `created_at` 被签名覆盖，但只是生产者断言，不是可信时钟 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:76`; `workbench/README.md:259-260`; `workbench/RELEASE_AUDIT.md:321` | 三处表述一致；篡改可被发现，时间本身不被证明 |
| 14 | v3 不证明签名者身份、可信时间、透明日志收录、撤销、语义真实性 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:31-39`, `:246-262`; `workbench/CAPABILITY_MATRIX.md:21`; `workbench/RELEASE_AUDIT.md:358-361` | 均为显式 non-goals 或 "still does not prove" 列表 |
| 15 | 不防 same-UID：同用户进程可读私钥、替换公钥/信任库/checkpoint、重写 bundle 并重签 | 部分证实 | `workbench/ENVELOPE_V3_DESIGN.md:36`, `:237`, `:253-256`; `workbench/EVIDENCE_BOUNDARIES.md:130-133` | 设计约束与威胁表明确；本次未做同 UID 攻击复现，`0600` 的边界来自代码检查而非红队测试 |
| 16 | 轮换通过重复 `--public-key` 实现；没有跨签名轮换声明、撤销列表或透明日志，旧密钥可签出同样可验证的冲突历史 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:201-219`; `tests/test_signing_ed25519_prototype.py:241-251` | 测试证明多锚点可选；文档明确 "Signing a successor across a rotation is intentionally not supported" |
| 17 | 签名只覆盖 checksum root；单个文件靠 `SHA256SUMS.txt` 间接覆盖；未列出的文件在签名之外 | 已证实 | `workbench/ENVELOPE_V3_DESIGN.md:230`; `workbench/RELEASE_AUDIT.md:38` | 威胁表 residual 与审计的 "signature covers the checksum root" 一致 |
| 18 | 当前状态是 opt-in prototype，不是 public-release-ready / acquisition-grade | 已证实（状态判断） | `workbench/ENVELOPE_V3_DESIGN.md:330-333`; `workbench/RELEASE_AUDIT.md:339-342`, `:368-369` | 原文："functionally review-ready as an opt-in v3 mode, but it is not yet public release ready"；"canonical acquisition/public-release claims are still NOT READY" |
| 19 | 测试记录为 Ed25519 prototype 17 tests OK、workbench verify 34 tests OK | 部分证实 | `workbench/RELEASE_AUDIT.md:365-366`; `tests/test_signing_ed25519_prototype.py:59-719` | 2026-12-01 本机独立复跑 Ed25519 套件：`PYTHONDONTWRITEBYTECODE=1 python3 -m unittest tests.test_signing_ed25519_prototype -q` → `Ran 17 tests`, `OK`（135.317s）；34-test workbench 套件未复跑 |
| 20 | 没有独立实现；生产者与验证者共用同一包，系统性 bug 可能自洽 | 已证实（范围声明） | `workbench/ENVELOPE_V3_DESIGN.md:39`, `:273-274` | 明确列为 non-goal / 残余风险，不是待修复的实现细节 |

## 未证实 / 未复核清单

1. **同 UID 攻击未复现**：正文说"同用户进程可读走私钥并重签"来自设计威胁表（#15），本轮没有构造真实攻击。
2. **checkpoint 回滚替换未复现**：#11 只有文档承认，没有对应测试用例。
3. **`34 tests` 未复跑**：#19 仅独立复跑了 Ed25519 套件的 17 个测试，`workbench verify` 的 34-test 记录仍来自仓库审计文档。
4. **"acquisition-grade" 不是可证明的密码学命题**：它是文档给出的发布状态判断（#18），依据是缺口列表，不是形式化验证。
5. **行号可漂移**：快照不是 git 仓库，没有 commit 可用于校验；若文件被编辑，行号需要重新对齐。

## 明确禁止的过度解读

- 不写 "non-repudiation"：`workbench/ENVELOPE_V3_DESIGN.md:272` 明确说法律意义上的非否认需要密钥保管、身份绑定、意图声明、审计，通常还需要 HSM 或时间戳机构。
- 不写 "trusted timestamp"：`created_at` 只是生产者断言（#13）；checkpoint 提供顺序，不提供时间。
- 不写 "public transparency"：没有 append-only 日志、inclusion proof 或 gossip（`workbench/ENVELOPE_V3_DESIGN.md:250-252`）。
- 不写 "identity verified"：`key_id` 只是指纹，身份需要带外绑定（`workbench/ENVELOPE_V3_DESIGN.md:257-259`）。
