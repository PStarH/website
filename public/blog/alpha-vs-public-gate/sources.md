# Sources

写作日期：2026-12-02。以下均为本地快照路径，未发布、未上传。

## 一手来源（本次实际阅读）

| 路径 | 用途 | 备注 |
| --- | --- | --- |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/STATUS.md` | 本地 alpha 准备状态、158 测试、manifest 的 `DECLARED`/`UNATTESTED` 说明 | 第 18–19 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/PUBLIC_RELEASE_GATE.md` | 公开门禁的 NO-GO 判定、五行主要缺口、非声明、GO 条件 | 第 3–20、26–37、41–53、57–66、104、110–118 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/SECURITY.md` | local-only 状态、non-goals、签名策略、残余风险、发布证据政策 | 第 3–14、23–24、86–126、128–138、160–166 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/RELEASE_CHECKLIST.md` | 本地发布范围、测试/归档/签名步骤、tag 与 no-push 规则、已知阻塞 | 第 3–17、44–57、96–109、111–157、159–188、190–208、237–250 行 |
| `<local>/Documents/GitHub/_blog_drafts/MAGPIE_30D_REVIEW.md` | 11 commits、50/50 manifest、tarball 前缀、NO-GO 候选角度 | 第 27–30、59、77 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/README.md` | v0.1.0-alpha 状态、158 测试记录、Apache-2.0 表述 | 第 7、41–48、68–71 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/LICENSE` | Apache License 2.0 文本 | 第 2 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/NOTICE` | Apache-2.0 许可与第三方依赖说明 | 第 1–5 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/.github/workflows/ci.yml` | CI 权限、lint/test/reproducible-build、无生产 secret | 第 7–60 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/release-manifest.json` | allowlist 50 项、demo bundle 26 项、license `DECLARED`、vcs `UNATTESTED` | 第 2、255、403–421 行 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/scripts/reproducible_build.py` | 两次构建、规范化元数据、明确“不是签名产物” | 第 1–5 行；`INCLUDE_FILES`/`INCLUDE_DIRS` 决定 103 个文件 |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/scripts/check_release_hygiene.py` | 仓库内 key material / CI secret 标记扫描 | 第 1–20 行；本次运行 `PASS` |
| `<local>/Documents/GitHub/_sol_2h_outputs/moonshot/workbench/artifacts/demo-bundle` | 未签名 demo bundle；验证器只读运行对象 | 无 `.sig`/`.pub`；`authenticity: not evaluated` |

## 本次实际运行的命令与输出

### Git 状态

```sh
git rev-list --count HEAD
# 11

git log --oneline --decorate -20
# 8bb9d2e (HEAD -> main) chore(release): refresh manifest after README trim
# ... 共 11 行

git tag --list
# （无输出）

git remote -v
# （无输出）

git status --porcelain
# （无输出）
```

### 测试

```sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tests -v
```

本次全量复跑未在核对时间内完成（临时目录位于慢速外部盘）。因此正文只引用文档记录的 `158 tests OK`，没有把它升级为“本次复跑通过”。`README.md:43-48`、`STATUS.md:19`、`RELEASE_CHECKLIST.md:52-57` 记录的是 `Ran 158 tests / OK`；已完成的 checkpoint-log 等子套件测试逐项通过。

### Manifest

```sh
python3 -m workbench.release_manifest verify workbench/release-manifest.json
# manifest: workbench/release-manifest.json
# schema: wildcard-release-manifest v1
# license: DECLARED
# vcs: UNATTESTED
# [PASS] schema: wildcard-release-manifest v1
# [PASS] metadata: license DECLARED, vcs UNATTESTED
# [PASS] allowlist: 50/50 files verified
# [PASS] demo_bundle: 26/26 files verified, root d81ea02c5614
# verification: PASS | 4 checks | 0 failed | 0 errors
# exit=0
```

### 可复现归档

```sh
python3 scripts/reproducible_build.py \
  --out <external>/tmp/opencode/wildcard-repro-check.tar.gz
# archive: <external>/tmp/opencode/wildcard-repro-check.tar.gz
# root: wildcard-workbench-v0.1.0-alpha
# files: 103
# sha256: 5127057272db12d6c5fd3081583e01ef30db5d29ad2cf7a3ea6b070fd6208e68
# reproducible: YES (two builds byte-identical)

shasum -a 256 <external>/tmp/opencode/wildcard-repro-check.tar.gz
# 5127057272db12d6c5fd3081583e01ef30db5d29ad2cf7a3ea6b070fd6208e68
```

`dist/` 中的同名归档也是这个哈希；`dist/` 被 `.gitignore:7` 忽略，未进入 11 个提交。

### 只读验证与独立检查

```sh
./workbench/verify workbench/artifacts/demo-bundle
# mode: read-only (verified: no path changed)
# authenticity: not evaluated (internal consistency only)
# freshness: not evaluated (signature was not authenticated)
# evidence_level: semantic-complete
# [PASS] ...（11 checks）
# [SKIP] signature: no trust key or public key supplied; internal consistency only
# verification: PASS | evidence_level: semantic-complete | 11 checks | 0 failed | 1 skipped | 0 errors | 0 warnings
# exit=0

python3 independent_check.py workbench/artifacts/demo-bundle
# independent semantic check: PASS
# [PASS] effectprint_source (effectprint-bundle)
# [PASS] effectprint-query.json
# [PASS] effectprint-policy.json
# [PASS] studyos_source (studyos-workspace)
# [PASS] studyos-report.json
# [PASS] studyos-plan.json
# [PASS] studyos-verify.json
# [PASS] studyos-snapshot.json
# [PASS] studyos-dashboard.html
# verified: 9 | absent: 0
# exit=0
```

### 仓库内密钥扫描

```sh
python3 scripts/check_release_hygiene.py
# release hygiene: PASS (no key material found)
# exit=0
```

## 本文产物

| 路径 | 内容 |
| --- | --- |
| `<local>/Documents/GitHub/_blog_drafts/alpha-vs-public-gate/post.md` | 中文博客正文（约 1247 个汉字） |
| `<local>/Documents/GitHub/_blog_drafts/alpha-vs-public-gate/FACT_CHECK.md` | 20 条断言、判定、来源、未复核清单 |
| `<local>/Documents/GitHub/_blog_drafts/alpha-vs-public-gate/index.html` | 静态页面；无 JavaScript、无外部 CSS/字体/图片、无网络请求 |
| `<local>/Documents/GitHub/_blog_drafts/alpha-vs-public-gate/sources.md` | 本文件 |

## 证据状态与限制

1. **只读核对 + 临时构建**：没有修改 `_sol_2h_outputs/moonshot` 下的源码、文档、demo bundle 或 manifest；可复现构建输出到 `<external>/tmp/opencode/`，没有写入仓库 `dist/`。
2. **无 tag 锚点**：仓库当前没有 tag，只有 `HEAD 8bb9d2e`；引用行号是本次快照的行号，后续提交可能漂移。
3. **测试数字**：正文使用“测试记录是 `Ran 158 tests / OK`”，没有声称本次全量复跑已完成。全量复跑未在核对时间内完成；已完成的子套件测试通过。
4. **无公开 CI**：只有 `.github/workflows/ci.yml` 配置，没有 remote、没有公开 CI 日志；不能声称 CI 已运行。
5. **无历史 push 证明**：当前无 remote/tag，检查单禁止 push；但不能从本地状态证明过去从未向任何地方推送。
6. **未复现攻击**：same-UID 替换、checkpoint 回滚等来自文档威胁模型；本次没有构造攻击。
7. **无外部审计**：Apache-2.0 是 `LICENSE`/`NOTICE` 与 manifest 的声明，不是法律审查；NO-GO 是项目自设门禁结论，不是外部机构裁决。
8. **未发布**：没有外部发帖、没有 `git commit`/`git push`、没有部署静态页面。
