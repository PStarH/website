# FACT_CHECK — Alpha 可以本地交付，公开仍然 NO-GO

核对对象：`post.md`。核对时间：2026-12-02。
快照路径：`<local>/Documents/GitHub/_sol_2h_outputs/moonshot/`，当前 `HEAD` 为 `8bb9d2e`，工作树干净。
该仓库当前没有 tag，也没有 remote；行号是本次快照的行号，不是发布锚点。

判定口径：

- **已证实（命令）** — 本次直接运行命令并读取输出。
- **已证实（文档）** — 来源文档明确陈述，且代码/配置与陈述一致，但本次未独立复现。
- **部分证实** — 文档承认或只有间接证据；正文已按较弱含义表述。

## 断言表

| # | 断言（与正文对应） | 判定 | 来源（路径:行） | 说明 |
| --- | --- | --- | --- | --- |
| 1 | 仓库有 11 个本地提交，HEAD 是 `8bb9d2e` | 已证实（命令） | `git rev-list --count HEAD` -> `11`；`git log --oneline`；`MAGPIE_30D_REVIEW.md:30` | 11 个提交都在 `main`；没有 tag、没有 remote。 |
| 2 | 没有 tag、没有 remote；检查单不包含 push | 已证实（当前状态）；“历史从未 push”部分证实 | `git tag --list` 空；`git remote -v` 空；`RELEASE_CHECKLIST.md:169-188`；`PUBLIC_RELEASE_GATE.md:152` | 只能证明当前无 tag/remote，以及检查单明确禁止 push；不能从本地状态证明历史上从未向别处 push 过。正文按“当前没有”表述。 |
| 3 | `LICENSE` 与 `NOTICE` 采用 Apache-2.0 | 已证实（文档） | `LICENSE:2`；`NOTICE:1-5`；`README.md:68-71`；`workbench/release-manifest.json:403-406` | manifest 把许可证标为 `DECLARED`，不是法律审查结论。 |
| 4 | CI 配置无生产签名 secret，权限 `contents: read`，执行 byte-compile、hygiene、测试、test-only fixture、可复现构建 | 已证实（配置） | `.github/workflows/ci.yml:7-11`、`:13-27`、`:29-46`、`:48-60`；`SECURITY.md:114-126` | 这是配置层面的事实；fixture 只用临时测试钥匙，不是发布签名。 |
| 5 | 有 CI 文件不等于有公开 CI 运行记录 | 已证实（文档/当前状态） | `git remote -v` 空；`PUBLIC_RELEASE_GATE.md:32`；`SECURITY.md:118-119` | 没有 remote，也没有公开 CI 日志；不能声称“CI 已通过”。 |
| 6 | 测试记录是 `Ran 158 tests / OK` | 已证实（文档）；本次全量复跑未完成 | `README.md:43-48`；`STATUS.md:19`；`RELEASE_CHECKLIST.md:52-57`；`SECURITY.md:138` | 正文写“测试记录是”，没有把文档数字说成本次独立复跑结果。 |
| 7 | `independent_check.py` 对 demo bundle 报 `PASS`，9 个派生件全部复算 | 已证实（命令） | 本次命令输出：`verified: 9 / absent: 0`；`PUBLIC_RELEASE_GATE.md:48` | 它是第二实现，但仍复刻生产规格，不是独立 oracle。 |
| 8 | `workbench/verify` 报 11 项检查、0 失败、1 跳过，`authenticity: not evaluated` | 已证实（命令） | 本次命令输出；`PUBLIC_RELEASE_GATE.md:28-31` | 只读运行；签名检查因未提供钥匙而 SKIP。 |
| 9 | release manifest 的 50 个 allowlist 文件 50/50 匹配 | 已证实（命令） | `python3 -m workbench.release_manifest verify ...` -> `[PASS] allowlist: 50/50 files verified`；`workbench/release-manifest.json:2`；`PUBLIC_RELEASE_GATE.md:47` | gate 附录里的 `41/41` 是旧数；正文使用本次 50/50，未混用。 |
| 10 | manifest 把许可证标成 `DECLARED`、VCS 标成 `UNATTESTED`，且没有签名 | 已证实（命令/文件） | `workbench/release-manifest.json:403-406`、`:419-421`；`scripts/reproducible_build.py:1-5`；`PUBLIC_RELEASE_GATE.md:47` | manifest 只证明 allowlist 字节仍匹配；任何人都能重算、重封。 |
| 11 | 本地归档 SHA-256 为 `512705…20e68`，两次构建字节一致 | 已证实（命令） | `python3 scripts/reproducible_build.py --out ...` -> `sha256: 5127057272db12d6c5fd3081583e01ef30db5d29ad2cf7a3ea6b070fd6208e68`、`reproducible: YES`；`shasum -a 256` 相同 | 本次独立重建，103 个文件，两次构建一致。 |
| 12 | 归档在 `dist/`，被 gitignore，不在 11 个提交里 | 已证实（命令/文件） | `.gitignore:7`；`git ls-files dist` 空；`RELEASE_CHECKLIST.md:96-109` | 归档是本地构建产物，不是仓库内容。 |
| 13 | 仓库里没有生产私钥；签名被设计为离线、仓库外执行 | 已证实（仓库范围） | `SECURITY.md:11-13`、`:114-126`；`python3 scripts/check_release_hygiene.py` -> `PASS`；`RELEASE_CHECKLIST.md:111-157` | 只证明仓库树内无 key material；不证明仓库外不存在任何钥匙。 |
| 14 | 公开门禁结论是 NO-GO | 已证实（文档） | `PUBLIC_RELEASE_GATE.md:7`、`:9-16`、`:37` | 这是项目自设门禁，不是外部监管或审计机构的结论。 |
| 15 | 缺少可信时间；`created_at` 只是生产者断言 | 已证实（文档） | `PUBLIC_RELEASE_GATE.md:61`；`SECURITY.md:90-91`；`RELEASE_CHECKLIST.md:152` | 没有 RFC 3161 时间戳或外部时钟。 |
| 16 | 缺少公开透明日志；本地 checkpoint log 不是公开日志 | 已证实（文档） | `PUBLIC_RELEASE_GATE.md:62`；`SECURITY.md:92-94`；`STATUS.md:18` | 本地日志有 inclusion/consistency proof，但没有公开 witness/gossip。 |
| 17 | 缺少公开撤销分发；撤销只是本地 trust store 操作 | 已证实（文档） | `PUBLIC_RELEASE_GATE.md:63`；`SECURITY.md:95-96` | 没有公开状态服务或撤销 feed。 |
| 18 | 缺少 same-UID 托管边界；同用户进程可替换钥匙/状态并重签 | 已证实（文档威胁模型）；未做攻击复现 | `PUBLIC_RELEASE_GATE.md:64`；`SECURITY.md:97-99`、`:130-138` | 文档明确承认；正文没有声称已复现该攻击。 |
| 19 | 缺少独立 conformance corpus；`independent_check.py` 复刻同一规格 | 已证实（文档） | `PUBLIC_RELEASE_GATE.md:48`、`:65`；`SECURITY.md:111-112` | 第二实现有价值，但不是独立 oracle，也不是 checked-in golden corpus。 |
| 20 | alpha 是 local-only，不是 public/acquisition-grade；最强声明有限 | 已证实（文档） | `SECURITY.md:3-14`、`:23-24`；`README.md:7`；`PUBLIC_RELEASE_GATE.md:37`、`:110-118` | 不能声称身份、可信时间、公开透明、公开撤销或非否认。 |

## 本次复跑与未复核

1. **158 个测试**：启动了全量 `PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tests -v`，但在外部临时盘上过慢，未在核对时间内完成。正文因此只引用文档记录，不声称“本次复跑通过”；已完成的子套件测试均通过。
2. **same-UID 攻击未复现**：正文的“可以读走私钥、替换状态并重签”来自威胁模型与残余风险表，不是本次构造的攻击。
3. **历史 push 未直接证明**：只能证明当前没有 remote/tag，且检查单禁止 push；不能证明过去从未向任何地方推送。
4. **公开 CI 未发生**：只有本地 CI 配置，没有公开运行记录；正文没有说“CI 已通过”。
5. **没有外部审计**：所有结论来自仓库内文档、配置与本地命令；没有第三方审计、法律意见或收购尽调结论。
6. **行号可能漂移**：仓库没有 tag，`HEAD` 为 `8bb9d2e`；若后续提交变化，引用行号需要重新对齐。

## 明确禁止的过度解读

- 不写“已签名的 release”或“已认证的 release”：checked-in demo bundle 未签名，验证器报 `authenticity: not evaluated`。
- 不写“可信时间戳”“公开透明日志”“公开撤销服务”：三者都明确列为 non-goals。
- 不写“签名者身份已验证”“non-repudiation”：`key_id` 只是指纹，签名只证明私钥持有者签过字节。
- 不写“独立 oracle”或“语义为真”：`independent_check.py` 复刻同一规格，`semantic-complete` 只用生产者代码重算。
- 不写“公开 CI 已通过”或“已打 tag 发布”：没有 remote、没有 tag、没有公开 CI 日志。
- 不把 `50/50` 说成“仓库所有文件”：它是 allowlist 的 50 个文件；demo bundle 另计 26/26。
- 不把 Apache-2.0 说成“法律审查通过”：manifest 只把许可证标为 `DECLARED`。
