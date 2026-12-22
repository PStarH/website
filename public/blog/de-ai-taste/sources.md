# Sources — de-ai-taste

All paths are local and absolute as of 2026-12-01. The draft was not modified; the package is `_blog_drafts/de-ai-taste/`. No external posting, push, or account call was performed.

## Primary artifacts

| Artifact | Path | Used for |
| --- | --- | --- |
| Original draft (untouched) | `_blog_drafts/de-ai-taste-blog.md` | Baseline voice/argument; before/after wording |
| Cleaned post | `_blog_drafts/de-ai-taste/post.md` | Publish-ready Markdown |
| Static page | `_blog_drafts/de-ai-taste/index.html` | Inline-CSS HTML, no external JS |
| Fact-check | `_blog_drafts/de-ai-taste/FACT_CHECK.md` | 30 claims, 23 V / 2 C / 4 CORR / 1 U |
| This file | `_blog_drafts/de-ai-taste/sources.md` | Evidence map and reproduction commands |

## The bilingual PDF with 0 sources / UNKNOWN

| Artifact | Path | Key lines / facts |
| --- | --- | --- |
| Bad PDF | `_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.pdf` | 7 pages, A4, 10 internal links, 0 external links; cover says `BLOCKED`, `UNKNOWN`, `0 canonical files` |
| Bad PDF HTML | `_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.html` | `:250-266` cover/meta; `:273-278` blocked summary; `:334-365` source inventory; `:385-397` status vocabulary |
| Source inventory | `_sol_2h_outputs/pirsi/publication_report/source_inventory.json` | `:5-19` both paths count 0; `pre_generation_canonical_evidence_file_count: 0`; `:22` “The evidence set is UNKNOWN” |
| PDF verifier | `_sol_2h_outputs/pirsi/publication_report/verify_pdf.py` | Rejects non-fragment HTML links and external PDF links; checks hash parity |
| Delivery/rejection session | `~/.local/share/opencode/opencode.db`, session `ses_dede5876fffeBfhOREPU2QEnRR` | seq 18760 user rejection; seq 18761 assistant admission; seq 18774 subagent delivery note |

Important nuance: the bad PDF did **not** fabricate data. It explicitly reported `BLOCKED`, `UNKNOWN`, and 0 canonical files. The failure was delivering an evidence-availability report as the pi-rsi research deliverable. This is why the post says “它甚至没有假装有结果” and puts the error in the delivery judgment.

## pi-rsi research tree

| Artifact | Path | Key lines / facts |
| --- | --- | --- |
| Main report | `pi-rsi/REPORT.md` | `:95-99` 12 factors, 13 genomes, G0 baseline; broader Stage 1/2, endpoint and invalidity context |
| Frozen components | `pi-rsi/components.yaml` | `frozen_at: 2026-11-11`, `seed: 42`, 12 factors |
| c1 corrected results | `pi-rsi/results/next/RESULTS_C1_2026-11-19.md` | `:9` 116 rows / 103 valid / 13 invalid; `:3` command and activation table |
| D1 a1 validity audit | `pi-rsi/results/next/D1_A1_VALIDITY_AUDIT_2026-11-20.md` | `:3-12` 230/230 cells, 23 arms × 10 tasks, 157 invalid (142 empty + 15 abort); `:21-22` 15 under-valid arms |
| G1 summary | `pi-rsi/results/round2-g1-20261119/summary.json` | `:9` 70 expected; `:56-62` rows 30, valid 9, missing 40, status failure |
| G1a2 summary | `pi-rsi/results/round2-g1a2-20261120/summary.json` | `:9` 70 expected; `:26-32` rows 60, valid 12, missing 10, status failure |
| Rebuilt report source | `pi-rsi/results/next/research_report/report.md` | `:41-46` OBSERVED/DESCRIPTIVE/PARTIAL/BLOCKED/UNRUN/SYNTHETIC-FIXTURE; `:245-249` D2 preflight; `:159-161` D1a2 UNRUN |
| Source manifest | `pi-rsi/results/next/research_report/source_manifest.json` | 52 source artifacts; 52/52 `exists: true`, all with sha256; includes `activation_c1_typed.tsv`, `analyze_round2.py`, `PROTOCOL.md`, `deviation_log.md` |
| PDF verification | `pi-rsi/results/next/research_report/verification.txt` | 13 pages; 34,035 selectable chars; 98 links; 0 broken; bilingual markers PASS |
| Rebuilt PDF | `pi-rsi/results/next/research_report/report.pdf` | 13 pages, 351,090 bytes; `report.html` sibling |
| D2 preflight | `pi-rsi/results/next/d2_compaction_probe_20261127/preflight_report.md` | `:3-11` 2 Hiyo + 2 Sol canaries, Docker 29.1.3, task data/images/route UNKNOWN, 32 cells NOT_RUN, raw 0 |
| D2 manifest | `pi-rsi/results/next/d2_compaction_probe_20261127/preflight_manifest.json` | `:110-121` task images/data/route/harbor UNKNOWN; `:127` four image refs and `/mnt/fast` UNKNOWN |
| D2 ledger | `pi-rsi/results/next/d2_compaction_probe_20261127/planned_cell_ledger.csv` | 32 lines, every cell `NOT_RUN_INFRA_PREFLIGHT_STOP` |
| Prereg protocol | `pi-rsi/results/next/PROTOCOL.md` | Round-2 design; §6.7 `<6 valid cells` threshold |
| Deviation log | `pi-rsi/results/deviation_log.md` | D1 rescue rule 2026-11-20 10:15; D2 schedule deviation 2026-11-27 12:38 |
| Activation table | `pi-rsi/results/next/activation_c1_typed.tsv` | Typed per-task activation states used by c1 analysis |
| Validity/analysis code | `pi-rsi/results/next/analyze_round2.py` | Validity rules, beta~N(0,3^2) prior, typed activation gate |

## Unprompted release audit

| Artifact | Path | Key lines / facts |
| --- | --- | --- |
| NO-GO pack | `unprompted/outputs/release-readiness-20261127/release-readiness.json` | `:2` verdict NO-GO; `:7-9` unfrozen candidate; `:12-18` npm/browser red; `:22-23` plaintext; `:30-31` connector acceptance; `:43-58` 347/562/295/182/104/16/27; `:59-61` browser gates red; `:66-68` limitations |
| Code-level audit | `unprompted/.internal/agents/subagent-release-audit/2026-11-27/release-audit.md` | `:10` NO-GO verdict; `:64-83` at-rest plaintext probe; `:128` connector tests 33; `:156-166` command table; `:180` prior fixture-only bundle |
| 11-30 branch audit | `unprompted/.internal/agents/general/2026-11-30-f1-f4-memory-audit.md` | `:127` npm test 1558/1558; `:135` first-run 3/3; `:136` interaction 16/16; `:137` connected-sources 21/21, `realAccountsValidated: false` |
| Current version | `unprompted/package.json` | `:3` `"version": "0.4.0"` |
| Current changelog | `unprompted/CHANGELOG.md` | `:3` `## 0.4.0 — Unreleased` |
| Storage disclosure | `unprompted/README.md` | `:163`, `:192` local DB/tokens/keys not encrypted |
| Security disclosure | `unprompted/SECURITY.md` | `:37` local state not encrypted |
| 18s teaser | `unprompted/outputs/unprompted-teaser/Unprompted-teaser-18s.mp4` | ffprobe duration 18.000s |
| Teaser keyframe | `unprompted/outputs/unprompted-teaser/keyframes/frame-03.png` | Real UI; “Sources stay visible”; 6/6 requirements; “Review before any external action” |
| 31s manifesto | `unprompted/outputs/unprompted-manifesto/Unprompted-manifesto-31s.mp4` | ffprobe duration 31.000s |
| Manifesto keyframes | `unprompted/outputs/unprompted-manifesto/keyframes/` | `frame-01.png` empty prompt box/work happening; `frame-05.png` context/evidence/next action; `frame-06.png` product screen/synthetic data/local simulation |
| Film README | `unprompted/films/unprompted-vision/README.md` | “explicitly labelled product-vision film. Visuals are original concept animation, not product footage.” |

Number drift note: the 11-27 pack records 347 syntax files / 562 public paths / `npm test` 1552/1553; the 11-30 audit records 349 syntax / 564 public / 1558/1558. The post uses 11-27 numbers for the 11-27 audit and 11-30 numbers for the later re-run. Do not merge the two.

## QBank

| Artifact | Path | Key lines / facts |
| --- | --- | --- |
| Product slice | `_sol_2h_outputs/qbank/product/app/` | Local-only teacher review + learner reviewed-only flow; synthetic examples |
| Product styles | `_sol_2h_outputs/qbank/product/app/styles.css` | `:61` 7px main radius; `:95-97` stage marker; `:157` 4px button radius; `:169-181` stage track; no backdrop-filter/blur |
| Stage rendering | `_sol_2h_outputs/qbank/product/app/src/teacher-review.js` | `:230-237` Prepare → Review → Study; “Production gate: closed” |
| Product README | `_sol_2h_outputs/qbank/product/app/README.md` | Production candidate hold fixed at 64; teacher actions do not change production state |
| Aggregate case page | `pwebsite/src/data/work.js` | `:638` “64 source-traced candidates, 57 exact discrepancies, 0 gold”; `:646-658` 64 / 57 / 0, plus 4 unverified, 207 findings; `:676-677` 64/64 locator; `:693-710` audit table + blocked from learner/prediction/training |
| Portfolio dossier | `_sol_2h_outputs/pirsi/publication_report/portfolio_dossier.md` | `:84` reported 64/64, 57 exact, 4 unverified, 207 entries, 0 human-reviewed, 0 gold-approved; underlying pack absent |
| Negative evidence | `Qbank-worktrees/qbank-reviewed-gate/qbank-frontend/pages/dashboard.vue` | `:267-268` `dash-orb` divs; `:579-594` `filter: blur(40px)`; current worktree does not show the claimed orb removal |

## Proofline / portfolio

| Artifact | Path | Key lines / facts |
| --- | --- | --- |
| Portfolio dossier | `_sol_2h_outputs/pirsi/publication_report/portfolio_dossier.md` | `:30` reported 45 tests, HEAD `df3dd1b`, 292 fixture records; `:32-34` `moonshot/` absent, `test -d` nonzero, checkout missing |
| Portfolio manifest | `_sol_2h_outputs/pirsi/publication_report/portfolio_manifest.json` | `:240` QBank aggregate; `:292` no candidate gold/learner/prediction/training; `:369` QBank blocked |

## Session evidence

The session store is a local SQLite database:

`~/.local/share/opencode/opencode.db`

Two sessions carry the claims:

- `ses_dede5876fffeBfhOREPU2QEnRR` — main build/orchestration session.
- `ses_de5467c6dffeHOFU72dgNIPrEB` — Proofline subagent with the 8-repeat loop.

Key sequence anchors:

| Seq | Session | Fact |
| ---: | --- | --- |
| 13563 | `ses_dede…` | assistant writes “可展示、可复核、可继续变现”的终态 |
| 14977 | `ses_dede…` | Proofline `e030cd7`, 49 tests, wheel, 10-action pilot reported |
| 16310 | `ses_dede…` | user asks for “所有UI减少圆角用stageshow skill设计…不会视觉疲惫” |
| 16311 | `ses_dede…` | assistant admits “把‘本地证据包完成’误报成‘发布准备完成’” |
| 1754 | `ses_de5467…` | system: same tool call ran 8 times in a row with the same result |
| 18713 | `ses_dede…` | assistant admits masked summary text was treated as a local directory |
| 18760 | `ses_dede…` | user rejection: “有一个和我们的pirsi研究和目标有关吗” |
| 18761 | `ses_dede…` | assistant: “那份 PDF 不能证明我们的研究目标，也不能冒充研究报告” |
| 18774 | `ses_dede…` | subagent delivery note for the bilingual PDF |
| 19299 | `ses_dede…` | user: “搞个路径半天搞不好” |
| 20040 | `ses_dede…` | user: Unprompted video “平淡的要死” |
| 20255 | `ses_dede…` | manifesto 31s; “工作已经发生 → context/evidence → prepared next action → 人保留决定” |
| 20282 | `ses_dede…` | Proofline `checkout missing / rerun blocked`; old 10-action/49-test/wheel not current |
| 20383 | `ses_dede…` | same checkout-missing status repeated |
| 20747 | `ses_dede…` | manifesto 31s done; release still NO-GO; Proofline checkout absent |

Reproduction examples:

```sh
sqlite3 "file:$HOME/.local/share/opencode/opencode.db?immutable=1" \
  "select seq, substr(data,1,400) from session_message
   where session_id='ses_dede5876fffeBfhOREPU2QEnRR' and seq=18760;"

sqlite3 "file:$HOME/.local/share/opencode/opencode.db?immutable=1" \
  "select seq, substr(data,1,400) from session_message
   where session_id='ses_de5467c6dffeHOFU72dgNIPrEB' and seq=1754;"
```

The 8-repeat count is exact: seq 1754 is a system message that says “the agent ran the same tool call 8 times in a row and got the same result every time” and lists the repeated shell/read/grep calls. Do not inflate it to “dozens” just because the broader subagent session accumulated more failed attempts.

## Reproduction commands

```sh
# Bad PDF page/link inventory
pdfinfo _sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.pdf
python3 - <<'PY'
from pypdf import PdfReader
r=PdfReader('_sol_2h_outputs/pirsi/publication_report/pi_rsi_research_report.pdf')
links=0; ext=[]; unresolved=0
for p in r.pages:
    for a in (p.get('/Annots') or []):
        o=a.get_object()
        if o.get('/Subtype')!='/Link': continue
        links+=1
        act=o.get('/A')
        if act is not None:
            act=act.get_object()
            if act.get('/URI'): ext.append(str(act.get('/URI')))
            if act.get('/S')=='/GoTo' and act.get('/D') is None: unresolved+=1
        elif o.get('/Dest') is None: unresolved+=1
print('pages',len(r.pages),'links',links,'external',ext,'unresolved',unresolved)
PY

# Rebuilt report verification
cat pi-rsi/results/next/research_report/verification.txt

# Manifest counts
python3 - <<'PY'
import json
d=json.load(open('pi-rsi/results/next/research_report/source_manifest.json'))
a=d['source_artifacts']
print('artifacts',len(a),'exists',sum(x.get('exists') is True for x in a),'sha',sum(bool(x.get('sha256')) for x in a))
PY

# Video durations
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 \
  unprompted/outputs/unprompted-teaser/Unprompted-teaser-18s.mp4
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 \
  unprompted/outputs/unprompted-manifesto/Unprompted-manifesto-31s.mp4

# Markdown/HTML parity + counts
python3 <external>/tmp/opencode/check_de_ai_taste.py
```

## Scope notes

- The original draft was read-only; no edits were made to `de-ai-taste-blog.md`.
- The local series index `_blog_drafts/BLOG_INDEX.md` and `_blog_drafts/index.html` were updated with entry 06 (`de-ai-taste/`). No other files were changed.
- No external posting, push, PR, package publish, account call, or provider call was performed.
- The session store is local and private. This package quotes only the minimal user sentences needed for fact-checking; it does not reproduce private context, credentials, or unrelated session content.
- The bad PDF is retained as evidence of the failure; it was not modified.
- The QBank 57/4/0/0 numbers are report-summary from the curated case page and portfolio dossier; the underlying candidate audit pack is not in this workspace. The post says “交接记录里的 aggregate audit”, not “我重新跑出了 57”.
- The QBank dashboard orb/blur detail is unsupported by the current worktree and was removed; the product-slice stage/radius change is supported by `product/app/styles.css` and `teacher-review.js`.
- Proofline’s reported test count conflicts (45 in the dossier, 49 in the session). The post deliberately avoids citing a specific count.
