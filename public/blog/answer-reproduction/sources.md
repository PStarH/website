# Sources — answer-reproduction

主题来源：MAGPIE 30-day review 的预算机制条目（`MAGPIE_30D_REVIEW.md:20-24`、`:48`、`:65-68`）。精确数字与更正来自下列 Pi-RSI 原始 artifact 与发布包更正记录。本包只读，无模型调用，未发布。

## 主证据：CRP-2 重建回放

| 文件 | 位置 | 支持 |
| :--- | :--- | :--- |
| `pi-rsi/v3_staging/synthesis_20261130/CRP2_CORRECTION.md` | `:8-13` 元数据；`:17-54` §0 核验；`:58-73` §1 判定；`:76-98` §2.1/2.2 主终点与臂聚合；`:113-131` §2.4 完整性；`:135-167` §3 任务拆分；`:179-195` §4.1 观察 vs 推断；`:197-222` §4.2/§5；`:226-239` §6 主张边界；`:288-338` §9 复算脚本 | 138 调用、HTTP 200/stop、72/72 前缀哈希、复现 0/30 与 1/30、恢复 30/24/30、扰动 14/30、任务拆分 6/0/6/0/2、派生字段更正、全部边界 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/REPORT.md` | `:25` 保真门；`:84,123,126` 各臂计数；`:143` 截断残值；`:151-152,166` 结论 | 同预算 1/30 vs 高预算 0/30、24/30 正确率、1/30 的 rep 5 来源 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/summary.json` | `:216` 保真门注记；`:578` `low 1/30 vs high 0/30` | 端点机器记录 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/analysis.py` | `:423,663,671-672,686` | 派生字段更正逻辑与结论措辞 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/analysis_output.txt` | `:6-7` | `recovery_exact_low=24/30`、`fidelity_primary_low=1/30 high=0/30` |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/raw_calls.jsonl` | 全量 140 行（138 重建 + 2 canary） | 独立重算：字段 `http_status`、`finish_reason`、`saturation`、`correct`、`source_answer`、`content`、`reproduction`、前缀哈希 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/coding.csv` | 30 条 primary | 逐条复现/恢复/跟随编码 |
| `pi-rsi/v3_staging/crp2_reconstruction_replay_20261130T103629Z/selection.json` | `items[].perturbation.predicted` | 扰动跟随的预测值来源 |
| `pi-rsi/v3_staging/synthesis_20261130/EVIDENCE_LEDGER.csv` | `C09` 行（`:36`） | 复现 0/30/1/30、恢复 30/24/30 的账本条目与区间 |

## 1/30 与 24/30 的更正记录

| 文件 | 位置 | 支持 |
| :--- | :--- | :--- |
| `pi-rsi/v3_staging/PUBLICATION_KIT_V2.md` | `:42` 证据表；`:193` 检查表 13；`:278` 更正日志 #10；`:243` NO-PUBLISH blocker 1 | “same-budget replay 1/30”被拆为“1/30 答案复现”与“24/30 同预算正确率”；无预算执行路由 |
| `pi-rsi/v3_staging/PUBLICATION_KIT_REVIEW_V2.md` | `:4` verdict；`:18` Rev1 blocker 状态；`:36` claims vs artifacts；`:51-56` 禁止暗示；`:91-98` 剩余发布条件 | 更正已核验；无预算执行路由是发布阻断项；禁止因果越界 |
| `pi-rsi/v3_staging/synthesis_20261130/BRIEF_CN_EN.md` | `:8` CRP-2 补遗；`:221-224` 终点表；`:311,315` 跨模型/同后端复跑；`:328` 边界 | 数字双写与任务拆分不稳定 |
| `pi-rsi/v3_staging/synthesis_20261130/MECHANISM_SYNTHESIS.md` | `:26` CRP-2 补遗；`:336` R2 读法；`:549-560,589,604` 机制与边界 | 同预算重放不保证恢复；复现不是稳定前缀函数 |

## 边界文档

| 文件 | 位置 | 支持 |
| :--- | :--- | :--- |
| `pi-rsi/v3_staging/HARNESS_CONSTITUTION.md` | `:5` 当前边界；`:71-80` §4 预算合约规则（尤其 `:78`）；`:108-116` §6 标签规则；`:118-134` §7 复现/重复性标签；`:136-149` §8 因果非主张（`:147`）；`:151-159` §9 发布程序 | 不得在路由未执行预算时主张预算因果效应；不得由 follow/recompute 推内部状态；`UNSTABLE` 非公开标签 |
| `_blog_drafts/budget-as-censor/post.md` | `:3,40` | “HTTP 200 / stop / 非空”是传输层的真，不是答案层的真；同源边界 |
| `_blog_drafts/budget-as-censor/FACT_CHECK.md` | `:23-38` | 515 调用 0 `length`、饱和信号边界、单后端/合成面板边界 |
| `_blog_drafts/MAGPIE_30D_REVIEW.md` | `:21,23,48,65-68` | 30 天回顾的预算机制、CRP-5 不稳定更正、Top-1 过度主张风险 |

## 独立复算命令

在 `pi-rsi` 根目录运行（无网络、无模型调用，只读原始 artifact）：

```sh
nice -n 15 python3 - <<'PY'
import json, math, importlib.util, sys
from pathlib import Path
root = Path('.')
d = root / 'v3_staging/crp2_reconstruction_replay_20261130T103629Z'
rows = [json.loads(l) for l in open(d / 'raw_calls.jsonl')]
rec = [r for r in rows if r.get('kind') == 'reconstruction']
sel = {(i['task_id'], i['source_rep']): i for i in json.load(open(d / 'selection.json'))['items']}
spec = importlib.util.spec_from_file_location('parent', root / 'scripts/run_budget_knee_probe.py')
mod = importlib.util.module_from_spec(spec); sys.modules['parent'] = mod; spec.loader.exec_module(mod)
tasks = {t.task_id: t for t in mod.TASKS}
def eq(tid, a, b):
    if a is None or b is None: return False
    _, _, pa = mod.score(tasks[tid], a); _, _, pb = mod.score(tasks[tid], b)
    if pa is None or pb is None: return False
    if tasks[tid].kind == 'numeric':
        try: return math.isclose(float(pa), float(pb), rel_tol=1e-9, abs_tol=tasks[tid].tol)
        except (TypeError, ValueError): return False
    return pa == pb
primary = [r for r in rec if r['tier'] == 'primary']
key = lambda r: (r['task_id'], r['source_rep'])
high = {key(r): r for r in primary if r['arm'] == 'exact_resume_high'}
low  = {key(r): r for r in primary if r['arm'] == 'exact_resume_low'}
pert = {key(r): r for r in primary if r['arm'] == 'perturbed_resume_high'}
fresh= {key(r): r for r in primary if r['arm'] == 'fresh_high'}
print('http200', sum(r['http_status'] == 200 for r in rec), '/', len(rec))
print('stop', sum(r['finish_reason'] == 'stop' for r in rec), '/', len(rec))
print('repro_high', sum(eq(r['task_id'], r['source_answer'], r['content']) for r in high.values()), '/30')
print('repro_low ', sum(eq(r['task_id'], r['source_answer'], r['content']) for r in low.values()), '/30')
print('follow   ', sum(eq(r['task_id'], r['content'], sel[key(r)]['perturbation']['predicted']) for r in pert.values()), '/30')
print('recovery', *(sum(r['correct'] for r in a.values()) for a in (high, low, fresh)))
PY
```

本次运行输出：`http200 138/138`、`stop 138/138`、`repro_high 0/30`、`repro_low 1/30`、`follow 14/30`、`recovery 30 24 30`。
