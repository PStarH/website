# Sources — 来源与证据索引

文章：`_blog_drafts/one-model-is-not-a-mechanism/post.md`
静态页：`_blog_drafts/one-model-is-not-a-mechanism/index.html`
核查表：`_blog_drafts/one-model-is-not-a-mechanism/FACT_CHECK.md`
日期：2026-12-01
证据根目录：`pi-rsi/`

## 一、主证据

| 来源 | 路径 | 用途 | 关键位置 |
| :--- | :--- | :--- | :--- |
| CRP-5 总结论 | `v3_staging/synthesis_20261130/CRP5_CORRECTION.md` | 基线判定、复跑判定、迁移标签、预算偏差、边界 | 11–13、15–27、53–77、81–87 |
| 机制综述 §13 | `v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md` | 跨模型复跑的整合叙述、三层结论、不可主张清单 | 38、808–881 |
| 中英简报 §5.5 | `v3_staging/synthesis_20261130/BRIEF_CN_EN.md` | 中文口径、表格、有效预算偏差、边界 | 284–306、312、324–325 |
| 复跑报告 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/REPORT.md` | 96 次调用、完整性、四格结果、预算探针、路由限制 | 5–8、14、25–30、41–59、63–82、95–116、129–145 |
| 基线报告 | `v3_staging/crp5_state_completion_20261130T170259Z/REPORT.md` | 基线 H_Task 支持、四格结果、H_Form 拒绝、单后端边界 | 11、17–20、49–84、143 |
| 复跑机读摘要 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/summary.json` | 模型、设计、判定、完整性、四格计数、预算探针 | 5、16、35–77、398–467、470–484、922–926、997–1001、1072–1076、1147–1151 |
| 基线机读摘要 | `v3_staging/crp5_state_completion_20261130T170259Z/summary.json` | 基线判定与四格计数 | 46–49、65–79、85–114、531–535、606–610、681–685、756–760 |
| 跨后端对照 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/crossmodel_comparison.json` | 逐格对照、合并 12 item、迁移标签、上游响应形状 | 7–12、158–231、345–352 |
| 复跑任务表 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/task_table.csv` | 四格 follow / recovery / Wilson 区间 | 全部 8 行 |
| 基线任务表 | `v3_staging/crp5_state_completion_20261130T170259Z/task_table.csv` | 四格 follow / recovery / Wilson 区间 | 全部 8 行 |
| 复跑原始记录 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/raw_calls.jsonl` | 96 panel + 2 canary；HTTP、stop、exact、follow、reasoning_tokens 重算 | 98 行 |
| 基线原始记录 | `v3_staging/crp5_state_completion_20261130T170259Z/raw_calls.jsonl` | 96 panel + 2 canary；对照用 | 98 行 |
| 后端契约探针 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/backend_contract.json` | 预算旋钮与 `max_tokens` 是否被遵守 | `budget_honoured`、`budget_probe`、`max_tokens_probe` |
| 复跑运行元数据 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/run_meta.json` | 路由头、canary、fingerprint、预算门、`task_definitions`（两个任务的 prompt） | 全文 |
| 复跑分析输出 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/analysis_output.txt` | 一屏头条计数，含 `substantive=MIXED` | 全文 |
| 基线分析输出 | `v3_staging/crp5_state_completion_20261130T170259Z/analysis_output.txt` | 一屏头条计数，含 `H_TASK_SUPPORTED` | 全文 |
| 哈希清单 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/hashes.json` | 18/18 文件完整性 | 全文 |
| 命令记录 | `v3_staging/crp5_crossmodel_hiyo_20261130T173929Z/commands.txt` | 复跑实际命令与引用脚本 | 全文 |
| 预注册协议 | `v3_staging/synthesis_20261130/CRP4_CORRECTION.md` §9 | CRP-5 的设计、判定规则与阈值来源 | §9.2–§9.3 |

## 二、关键数字的来源链

| 数字 | 一手位置 | 交叉位置 |
| :--- | :--- | :--- |
| 复跑 96/96 HTTP 200、96/96 `stop`、0 invalid | 复跑 `REPORT.md:8,63–69`；`summary.json:470–478` | `CRP5_CORRECTION.md:71`；`MECHANISM_SYNTHESIS.md:837` |
| 基线 `discount_stack` 6/6、4/6 | 基线 `REPORT.md:81–82`；`summary.json:531–535,606–610` | `CRP5_CORRECTION.md:33–34`；`MECHANISM_SYNTHESIS.md:818–819` |
| 复跑 `discount_stack` 5/6、3/6 | 复跑 `REPORT.md:97–98`；`summary.json:922–926,997–1001` | `CRP5_CORRECTION.md:59–60`；`MECHANISM_SYNTHESIS.md:818–819` |
| `weighted_score` 两侧均 0/6 | 基线 `REPORT.md:83–84`；复跑 `REPORT.md:99–100` | `summary.json` 对应四格；`MECHANISM_SYNTHESIS.md:820–821` |
| completed−mid +2 / 0 | 复跑 `REPORT.md:131`；`summary.json:434–437` | `CRP5_CORRECTION.md:66`；`MECHANISM_SYNTHESIS.md:825` |
| 合并 8/12 vs 0/12（p=0.0078125） | 复跑 `REPORT.md:115`；`crossmodel_comparison.json:200–211` | `CRP5_CORRECTION.md:73`；`MECHANISM_SYNTHESIS.md:830` |
| 基线 10/12 vs 0/12（p=0.001953） | `crossmodel_comparison.json:200–211` | `CRP5_CORRECTION.md:73`；`MECHANISM_SYNTHESIS.md:830` |
| 预算探针 8/32/512 → 94/90/180 | 复跑 `REPORT.md:53`；`summary.json:35–58` | `CRP5_CORRECTION.md:75`；`MECHANISM_SYNTHESIS.md:855` |
| 9/96 超 4× 预算（下界） | 复跑 `REPORT.md:41–42,142`；`summary.json:479–482` | `CRP5_CORRECTION.md:75,86`；`MECHANISM_SYNTHESIS.md:857–858` |
| 9/96 缺少 `reasoning_tokens` | 复跑 `REPORT.md:142`；`summary.json` 逐条记录 | `CRP5_CORRECTION.md:86`；`MECHANISM_SYNTHESIS.md:858` |
| 14 种响应 id 前缀；46/96 reasoning 摘要 | 复跑 `REPORT.md:143`；`crossmodel_comparison.json:345–352` | `MECHANISM_SYNTHESIS.md:863` |
| 三份刺激 SHA-256 与基线一致 | 复跑 `REPORT.md:43,47`；`crossmodel_comparison.json:7–12` | 本次 `shasum -a 256` 复核；`hashes.json` 18/18 |

## 三、本次实际执行的复核

工作目录：`pi-rsi/v3_staging/`

```bash
# 1. 逐条重算两个 raw_calls.jsonl
python3 - <<'PY'
# 读取 98 条记录，过滤 kind != canary 得到 96 条 panel
# 统计 http_status、finish_reason、arm、correct、perturbation_follow、
#       recompute、reasoning_tokens 缺失
PY

# 复跑：panel=96, HTTP 200=96, stop=96, exact correct=48/48,
#       perturbed follow=8, correct recompute=40, other=0,
#       reasoning_tokens 缺失=9/96
# 基线：panel=96, HTTP 200=96, stop=96, exact correct=48/48,
#       perturbed follow=10, correct recompute=38, other=0,
#       reasoning_tokens 缺失=0/96

# 2. 校验刺激逐字节一致
shasum -a 256 \
  crp5_crossmodel_hiyo_20261130T173929Z/{plan,selection,marker_coding}.json \
  crp5_state_completion_20261130T170259Z/{plan,selection,marker_coding}.json

# 三对哈希均一致：
# plan.json            f529a3a9f5eed037f8bb80cd18eea297a510384d0588ee0993a07421e4b6d174
# selection.json       346d61d56e9f6af551a6084f5b0ce0c349baa2167d93a66f69a4f3845037f866
# marker_coding.json   d054fd78f8f8af772412c65de6e8dbb38041d438ad762efa188be6adf8450b09

# 3. 校验哈希清单
python3 - <<'PY'
# 读取 crp5_crossmodel_hiyo_20261130T173929Z/hashes.json，
# 对每个文件重算 SHA-256
PY
# 结果：18/18 files verified
```

## 四、引用与发布状态

- 本文只使用本地 artifact；没有引用外部网页、外部数据集或未落盘的分析包。
- 原始 artifact 未被修改；没有 commit、push 或发布。
- 文章中的“上周/此前”类时间表述已避免，统一使用 CRP-1…CRP-5 的实验标识。
- 第二后端只以 `hiyo-cdn/deepseek-v4.1-flash-1017` 这一网关路由标识出现；没有把它等同于一台已认证的物理服务器。
- 网关地址 `http://127.0.0.1:3425/v1` 仅作为 artifact 元数据保留，不构成对外服务声明。
