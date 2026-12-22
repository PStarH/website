# Alpha 可以本地交付，公开仍然 NO-GO

**Wildcard 工作台 v0.1.0-alpha：11 个提交之后，还缺什么**

11 个本地提交，Apache-2.0 许可证，CI 配置里没有生产签名 secret，测试记录 158 个全绿，50 个 allowlist 文件全部匹配，同一脚本两次构建得到同一个 SHA-256。按一张普通的“发布前检查表”，这些足够准备一个本地 alpha。

Wildcard 工作台却在 `PUBLIC_RELEASE_GATE.md` 里给自己判了 **NO-GO**。不是测试挂了，也不是构建不可复现；是这两种发布说的不是同一句话。前者说“这份源码快照可以交给本地评估者”；后者说“陌生第三方可以独立核验这次发布”。中间隔着的不是更多测试，而是信任边界。

## 本地 alpha 已经有什么

先把能核验的列清楚。仓库有 11 个提交，HEAD 是 `8bb9d2e`；`LICENSE` 与 `NOTICE` 采用 Apache-2.0；CI 配置做 byte-compile、release hygiene、测试、test-only 签名 fixture 和两次可复现构建，`permissions: contents: read`，没有 `secrets.` 引用，也不接触生产签名密钥。测试记录是 `Ran 158 tests / OK`；`independent_check.py` 对 demo bundle 报 `PASS`，9 个派生件全部复算；`workbench/verify` 报 11 项检查、0 失败、1 跳过；release manifest 的 50 个 allowlist 文件 50/50 匹配；本地归档的 SHA-256 是 `5127057272db12d6c5fd3081583e01ef30db5d29ad2cf7a3ea6b070fd6208e68`，脚本连续构建两次字节一致。

这些数字说明内部一致性做得不错。它们不说明发布已经完成。manifest 把许可证标成 `DECLARED`，把 VCS 标成 `UNATTESTED`；它没有签名，任何人拿到这棵树都能重算、重封。归档在 `dist/`，被 gitignore，不在那 11 个提交里。demo bundle 仍是未签名件，验证器明确写 `authenticity: not evaluated`。仓库没有 tag，也没有 remote；检查单把 tag 命令写好了，但明确没有 push 步骤，也不发布。仓库里没有生产私钥，签名步骤被设计成离线、仓库外执行。

所以准确的说法是：**本地评估快照已经准备好，公开 release 没有发生。** 这两件事可以同时为真。

## 公开门禁卡在哪

`PUBLIC_RELEASE_GATE.md` 的 NO-GO 不是一句态度，它把缺口拆成了可检查的项。这是项目自设的门禁，不是外部机构的裁决。最关键的五个，都不是“再补一个测试”能关掉的：

1. **可信时间。** `created_at` 被签名覆盖，但只是生产者的断言；没有 RFC 3161 时间戳，也没有外部时钟。签名能证明“这些字节被某把钥匙签过”，不能证明“什么时候签的”。
2. **公开透明。** 本地 checkpoint log 有 inclusion/consistency proof，但日志只在本机；没有公开 append-only log、witness 或 gossip。第三方无法确认这个 bundle 被发布过、被谁看见过、排在什么位置。
3. **公开撤销。** 撤销是本地 trust store 的操作。验证者拿到更新后的 store 才会拒绝旧钥匙；没有公开状态服务或撤销分发，旧签名在数学上依然有效。
4. **same-UID 托管。** 私钥 `0600`、owner check、bundle 外存放，这些只挡其他用户。以同一 UID 运行的进程可以读走私钥、替换 trust store/checkpoint/bundle，再重签。文件权限不是托管边界。
5. **独立一致性。** `independent_check.py` 不 import 生产模块，值得肯定；但它复刻的是同一份规格，也没有 checked-in 的 golden corpus。`semantic-complete` 的意思是“用生产者的代码对 bundle 自己的字节重算通过”，不是“语义为真”，更不是独立审计。

门禁里还有 provenance/CI/license 这几项。本地 alpha 补上了 LICENSE、git 历史和 CI 配置，关闭了其中一部分；但没有公开 CI 运行记录、没有 VCS attestation，也没有 signed release artifact 或安装包元数据，所以 composite gate 仍是 NO-GO。这也是为什么“有 CI 文件”不等于“CI 证明了这次发布”。

## 为什么不能靠多写一段文档解决

这五个缺口的共同点是：它们都要求一个**外部锚**。可信时间要外部时钟，透明要公开日志和 witness，撤销要分发渠道，same-UID 要另一个 UID/HSM/air-gapped signer，独立一致性要另一套实现和一个不跟着生产者规格走的 corpus。每一个都要改运行方式或增加基础设施，不是加一段 README 就能补上的。

测试数证明的是“同一套代码在自己的规格下自洽”。公开门禁问的是“一个不信任你的陌生人，能不能只靠公开材料得到同样的结论”。前者是工程质量，后者是问责结构。158 个测试可以全绿，仍然回答不了“谁在什么时候发布了它”。

## 那这个 alpha 还能怎么用

可以用于本地留证、双边试点、交付物完整性核对：确认字节在捕获后没有变，确认 bundle 是某个你信任的 checkpoint 的后继，确认签名来自某把带外获得的钥匙。这些场景里，它比“再跑一遍命令看看”可靠得多。

但不能把它说成“已认证的公开 release”“可信时间戳”“透明日志收录”或“签名者身份”。当前能说的最强句子仍然是：**某把特定钥匙的持有者签过这些确切的字节，且这些字节此后没有被改动；如果你持有某个受信任的 checkpoint，这个 bundle 是它的后继。**

“能跑”和“能公开”是两个动词。11 个提交、158 个测试、一个可复现的 tarball，证明前者；五个外部锚，决定后者。门禁拦住自己的发布，不是自我否定，而是把这两件事分开写清楚了。
