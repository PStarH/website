# FACT_CHECK — 仓库恢复出来了，不等于它就是当前 HEAD

核对对象：`post.md`。核对日期：2026-12-02。本文只使用本地文件与保留日志；没有发布、推送或模型调用。

判定口径：

- **VERIFIED**：来源文件或保留命令输出直接支持。
- **BOUNDED**：事实成立，但只在指定时间、范围或证据等级内成立。
- **INTERPRETATION**：由多个来源合并出的写作结论，正文已使用较窄表述。

## 断言表

| # | 正文断言 | 判定 | 来源 | 边界与说明 |
|---:|---|---|---|---|
| 1 | Wildcard 的 canonical path 曾被删除，后来找回了副本 | VERIFIED（历史记录） | `_blog_drafts/MAGPIE_30D_REVIEW.md:27-30,58` | 这是 review 中的恢复记录；当前树中没有独立的删除/恢复原始日志，因此不写成可由当前 Git 重新证明的事件。 |
| 2 | 恢复基线先有 30 个本地测试通过 | BOUNDED | `_blog_drafts/MAGPIE_30D_REVIEW.md:28` | 是保留叙述中的测试结果，不宣称本次重新执行。 |
| 3 | 随后加入审计链、owner-aware init 和三个回归测试，记录为 33/33 | VERIFIED（历史记录） | `_blog_drafts/MAGPIE_30D_REVIEW.md:28-29` | 只说明该阶段的记录；不把 33/33 绑定到后来 alpha HEAD。 |
| 4 | 恢复物应被称作 recovered baseline，而不是当前 HEAD | INTERPRETATION | `_blog_drafts/MAGPIE_30D_REVIEW.md:58`；`_blog_drafts/mined_evidence.md:79-84` | 来源明确要求区分历史证据与 current-head verification；这是文章的核心判断。 |
| 5 | 后来的语义验证、HMAC、freshness、Ed25519、trust store、checkpoint log、independent checker 是增量能力 | VERIFIED | `_sol_2h_outputs/moonshot/STATUS.md:15-19`；`workbench/RELEASE_AUDIT.md:312-369` | 状态表按 milestone 记录这些后续能力；“增量”描述时间顺序，不声称每一步都有外部发布锚。 |
| 6 | 这些后续能力没有被 VCS attestation 证明 | BOUNDED | `_sol_2h_outputs/moonshot/ALPHA_FINAL_AUDIT.md:33-36,48-49` | 当前 manifest 的 `vcs.status` 是 `UNATTESTED`；本地 commit 存在不等于 manifest 绑定了该 commit。 |
| 7 | Ed25519 是 opt-in prototype，不自动等于公开发布真实性 | VERIFIED | `_sol_2h_outputs/moonshot/workbench/RELEASE_AUDIT.md:339-369`；`PUBLIC_RELEASE_GATE.md:18-20,26-29` | prototype 测试通过的报告存在，但没有随 release 交付的签名 bundle、公开 key 或 raw release verification log。 |
| 8 | trust store 与 checkpoint log 提供的是本地生命周期/链检查 | VERIFIED | `STATUS.md:17-18`；`ALPHA_FINAL_AUDIT.md:55-57` | trust store 有撤销/轮换测试，checkpoint log 有 inclusion/consistency 机制；两者都仍是 local-only。 |
| 9 | independent checker 是第二实现，但不是独立 oracle | VERIFIED | `PUBLIC_RELEASE_GATE.md:47-51,65`；`ALPHA_FINAL_AUDIT.md:53-54` | 它不 import 生产模块并能复算现有派生件，但镜像同一规格且没有 checked-in conformance corpus。 |
| 10 | alpha 有 Apache-2.0 `LICENSE`/`NOTICE` | VERIFIED | `MORNING_BRIEFING.md:96-101`；`moonshot/LICENSE`；`moonshot/NOTICE` | 这是文件存在与 manifest 的 `DECLARED`；不是法律审查或外部授权证明。 |
| 11 | alpha 有 CI 配置，且不含生产签名 secret | VERIFIED（配置层） | `MORNING_BRIEFING.md:100`；`moonshot/.github/workflows/ci.yml`；`ALPHA_FINAL_AUDIT.md:44-45` | 证明 workflow 的设计与权限；不证明发生过公开 CI run 或该 run 绑定了 release。 |
| 12 | alpha 有 158-test 的通过记录 | VERIFIED（保留记录） | `STATUS.md:19`；`workbench/verification/checkpoint-log-hardening-full-suite.log:1-6` | 日志记录 `Ran 158 tests / OK`。ALPHA audit 说明其审计时限内的新鲜全量复跑超时，因此正文不写“本次复跑通过”。 |
| 13 | alpha 时点 manifest 是 50/50，demo inventory 是 26/26 | VERIFIED | `MORNING_BRIEFING.md:98`；`ALPHA_FINAL_AUDIT.md:48,68-73` | 50/50 是 allowlist 覆盖数，26/26 是 demo bundle；不是“仓库所有文件”。 |
| 14 | 材料中还出现约 41/50、以及旧文档里的 41/41 manifest 记录 | VERIFIED（历史口径） | `MORNING_BRIEFING.md:7`；`PUBLIC_RELEASE_GATE.md:47-51`；`ALPHA_FINAL_AUDIT.md:128,133` | 这些是更早或不同阶段/范围/分母的记录；当前 alpha audit 把 41 项解释为 stale，不与 50/50 合并计算。正文的“约 41/50”是对 41-file 相对 alpha 50 项范围的窄化描述。 |
| 15 | 源归档有 103 个文件且两次构建字节一致 | VERIFIED | `MORNING_BRIEFING.md:99`；`ALPHA_FINAL_AUDIT.md:58,91-96` | 可复现性只说明相同输入流程得到相同字节；归档未因此获得签名、发布者或 commit provenance。 |
| 16 | 当前没有 tag、remote、push 形成的公共发布锚 | BOUNDED | `MORNING_BRIEFING.md:96`；`ALPHA_FINAL_AUDIT.md:35-36` | 当前状态没有 tag/remote，发布准备也明确 no push；不能由此证明历史上任何地方绝对从未 push。 |
| 17 | checked-in demo bundle 未签名，authenticity 是 not evaluated | VERIFIED | `PUBLIC_RELEASE_GATE.md:20,26-29`；`workbench/verification/checkpoint-log-default-verify.log:1-17` | 验证器的 1 个 signature check 是 intentional skip；内部一致性 PASS 不等于已认证。 |
| 18 | 字节完整性与真实性不同 | VERIFIED | `RELEASE_AUDIT.md:15-24,34-40`；`TRUST_GAP_DESIGN.md:17-28` | 哈希/manifest 可是 self-referential；Ed25519 只增加对签名字节与私钥持有的验证，不补齐身份、时间或来源。 |
| 19 | provenance 与 byte integrity 不同 | VERIFIED | `ALPHA_FINAL_AUDIT.md:36,48-49,137-154`；`PUBLIC_RELEASE_GATE.md:45-51` | 固定 allowlist 的 hash agreement 不是 commit/tag/CI/source archive 的完整绑定。 |
| 20 | `created_at` 不是可信时间 | VERIFIED | `RELEASE_AUDIT.md:318-321,331-335`；`TRUST_GAP_DESIGN.md:75-90` | 它是生产者断言；没有 TSA 或外部时钟，不能证明签名何时存在。 |
| 21 | 本地 checkpoint log 不是 public transparency | VERIFIED | `STATUS.md:18`；`PUBLIC_RELEASE_GATE.md:61-64`；`TRUST_GAP_DESIGN.md:189-209,314-321` | 没有独立公开 operator、witness/gossip 或公共发布渠道；本地 inclusion proof 不改变这个边界。 |
| 22 | `0600`/owner check 不是 same-UID custody | VERIFIED | `PUBLIC_RELEASE_GATE.md:35`；`TRUST_GAP_DESIGN.md:475-494`；`SECURITY.md:63-66,97-99` | 同一 UID 的进程仍可能替换 key、trust store、checkpoint 或 bundle 后重签；正文没有声称已复现攻击。 |
| 23 | public gate 仍是 NO-GO，不能作 acquisition-grade claim | VERIFIED | `PUBLIC_RELEASE_GATE.md:7-18,37,57-70`；`ALPHA_FINAL_AUDIT.md:10-22,181-204` | NO-GO 是项目自设门禁；它支持公开发布证据不足的结论，不是外部机构认证。 |
| 24 | 本文不作 acquisition-grade chain-of-custody 声明 | BOUNDED | `PUBLIC_RELEASE_GATE.md:108-118`；`SECURITY.md:3-14,160-166` | 文章只保留 local-only alpha、恢复基线和证据边界，不把测试/归档/签名原型升级成收购级证明。 |

## 未升级为强断言的项目

1. 没有把 `33/33` 写成当前 alpha 的新鲜复跑。
2. 没有把 158-test 日志写成此次审计重新跑出的结果。
3. 没有把 50/50 说成所有源码文件，也没有抹掉 41-file 旧口径。
4. 没有把 Apache-2.0 的声明写成法律审查通过。
5. 没有把 CI 配置写成公开 CI 已运行或已证明本次 release。
6. 没有把 Ed25519 key-id、trust store 或 checkpoint 写成身份、可信时间、透明性或托管证明。
7. 没有把项目自设 NO-GO 写成外部审计裁决。
