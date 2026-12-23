// Selected work data.
// Every number below is taken from a retained local artifact or a public
// repository document. Claims stay inside the boundary stated on each page.

export const readingContract = [
  {
    term: "Observed",
    text: "A local artifact records the event or value. The artifact is named on the page.",
  },
  {
    term: "Descriptive",
    text: "An aggregate or comparison with no causal claim. Mixed campaigns, backends and denominators stay visible.",
  },
  {
    term: "Design evidence",
    text: "A source invariant, contract test or audit rule. It supports a control, not an outcome.",
  },
  {
    term: "Unrun",
    text: "A proposed arm or intervention with no completed result in the local corpus. It is labelled, not implied.",
  },
];

export const flagshipWork = [
  {
    slug: "praetor",
    order: "01",
    axis: "Systems",
    category: "Agent infrastructure",
    title: "Praetor",
    subtitle: "Recovery before retry.",
    summary:
      "A control plane for agent actions that leave the process: canonical action identity, exact-request approval, remote-outcome queries, and signed evidence.",
    status: "Alpha · GitHub PR pilot",
    period: "2026",
    stack: ["TypeScript", "PostgreSQL", "GitHub API", "Ed25519"],
    metrics: [
      {
        value: "130",
        label: "offline contract assertions",
        note: "idempotency and response-loss recovery",
      },
      {
        value: "1",
        label: "real GitHub API fault run",
        note: "response dropped or held; worker killed",
      },
      {
        value: "0",
        label: "duplicate PRs in that run",
        note: "the restarted worker found the existing PR",
      },
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/PStarH/Praetor",
        external: true,
      },
      {
        label: "Documentation",
        href: "https://pstarh.github.io/praetor-docs/",
        external: true,
      },
      {
        label: "Compensations package",
        href: "https://github.com/PStarH/commander-compensations",
        external: true,
      },
    ],
    thesis:
      "An agent retry is not a recovery protocol. When a write leaves the process, the useful state is not success or failure; it is unknown.",
    sections: [
      {
        type: "lead",
        text: "Praetor sits between an agent and an external system. The agent proposes a mutation; a separate control plane binds approval to the exact request, executes it with a durable identity, and, when the response is lost, queries the remote system before deciding whether to retry.",
      },
      {
        type: "heading",
        text: "The failure mode",
      },
      {
        type: "paragraph",
        text: "An HTTP 504 is not a failed write. It is an unknown outcome. A naive retry can create a second pull request, charge twice, or roll back the wrong object. Giving up leaves an orphaned side effect. The interesting state is `UNKNOWN`, and it has to be a first-class product state rather than an exception that gets swallowed.",
      },
      {
        type: "table",
        caption: "A retry policy is not a recovery policy.",
        columns: ["Situation", "Naive agent", "Governed action"],
        rows: [
          [
            "Response lost after create",
            "Re-plan or retry; duplicate write",
            "Query by persisted action identity; return the existing receipt",
          ],
          [
            "Worker dies mid-task",
            "Restart from zero; orphaned side effect",
            "Lease reclaims the step; effect-bearing work waits for reconciliation",
          ],
          [
            "Approval arrives as chat text",
            "No binding to the request",
            "Approval locks the request digest and policy snapshot",
          ],
          [
            "Rollback is needed",
            "Ad hoc script",
            "Separate authorization, idempotency key and receipt",
          ],
          [
            "Audit is requested",
            "Console logs",
            "Signed evidence verifiable with a trusted public key",
          ],
        ],
      },
      {
        type: "heading",
        text: "The protocol",
      },
      {
        type: "numbered",
        items: [
          "Canonicalize the proposed request and hash it.",
          "Persist action identity before the external call.",
          "Require an approval bound to that digest, not to a prose description.",
          "Execute through a worker with a durable lease.",
          "On an ambiguous response, query the remote system by identity. Do not blind retry.",
          "Keep `UNKNOWN` visible. A compensation is a new governed action with its own authorization.",
          "Sign the evidence so the record can be checked outside the process that produced it.",
        ],
      },
      {
        type: "heading",
        text: "What is actually verified",
      },
      {
        type: "bullets",
        items: [
          "130 offline contract assertions cover idempotency and response-loss recovery.",
          "A manually dispatched CI job runs the real Gateway, worker and PostgreSQL against the real GitHub API for one sandbox repository.",
          "In that run, a test proxy drops or holds the create response and the worker is killed and restarted. The new worker finds the existing PR instead of creating a second one.",
          "Adapter tests cover same-key replay, parameter drift returning `UNKNOWN` / `QUERY_FIRST`, and a compensation path that re-reads the remote object before claiming success.",
        ],
      },
      {
        type: "callout",
        title: "Boundary",
        text: "The claim is narrow: for one GitHub PR pilot, with a persisted action identity and a query path, a response-loss plus worker-restart scenario did not duplicate the PR. This is a protocol demonstration, not a universal exactly-once guarantee. The pilot is alpha; the lost response is injected by a proxy, not a natural network fault; local CLI behaviour is separate from the Gateway path.",
      },
      {
        type: "heading",
        text: "Why it matters",
      },
      {
        type: "paragraph",
        text: "Agent systems are acquiring write access faster than they are acquiring recovery semantics. The missing layer is not a better prompt or a smarter planner. It is an effect protocol: a durable identity, a query path, a visible unknown state, and a separate authority for undo. That is the layer Praetor is trying to make testable.",
      },
    ],
  },
  {
    slug: "unprompted",
    order: "02",
    axis: "Product",
    category: "Local-first agent",
    title: "Unprompted",
    subtitle: "A proactive agent that asks before acting.",
    summary:
      "Watches authorized sources, notices work, assembles evidence, prepares an action, and waits for approval. The audit focused on the boundary between a local UI, native clients, and MCP transports.",
    status: "Public repo · v0.4.0; audit branch local",
    period: "2026",
    stack: ["Node.js", "Local-first", "MCP", "SQLite", "Browser UI"],
    metrics: [
      {
        value: "1,557",
        label: "tests passing",
        note: "current local dirty-branch suite; 0 failed, 0 skipped; not release-commit bound",
      },
      {
        value: "182",
        label: "adversarial activation cases",
        note: "weak intent, noisy tabs, partial tasks, suppression",
      },
      {
        value: "55/55",
        label: "activation replays matched",
        note: "60 cases; 5 integration-only",
      },
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/PStarH/unprompted",
        external: true,
      },
    ],
    thesis:
      "A background agent earns trust by showing its evidence, preserving the user's attention, and making the local boundary explicit.",
    sections: [
      {
        type: "lead",
        text: "Unprompted is a local-first agent that works in the background. It watches sources the user authorizes, notices work nobody assigned it, checks the evidence, prepares the next action, and asks before an external write. The engineering question was not whether it can act. It was whether it can explain why, and whether the local boundary holds.",
      },
      {
        type: "heading",
        text: "Product shape",
      },
      {
        type: "bullets",
        items: [
          "No prompt box. The trigger is a meaningful change in authorized context.",
          "Every conclusion points back to a source. Freshness is checked when the request requires it.",
          "External actions need approval or an explicitly scoped standing authorization.",
          "New work does not steal focus, open details, or interrupt typing.",
          "Memory is inspectable: the user can search it, follow a source, edit it, delete it, or restore it.",
        ],
      },
      {
        type: "heading",
        text: "The boundary audit",
      },
      {
        type: "paragraph",
        text: "The hard part of a local agent is that the local machine is not a trust boundary. A loopback port is reachable by other local processes and browser extensions. A missing `Origin` header is not proof of a trusted caller. An MCP server configuration can change under a grant. The audit turned each of those into an explicit control and a regression test.",
      },
      {
        type: "table",
        caption: "Boundary classes exercised by the audit.",
        columns: ["Boundary", "Failure mode", "Control"],
        rows: [
          [
            "Loopback HTTP API",
            "Loopback is treated as caller identity",
            "Per-process bootstrap credential; anonymous state and SSE denied",
          ],
          [
            "Browser mutation",
            "Missing Origin is accepted",
            "CSRF check; valid Origin required for browser-facing mutations",
          ],
          [
            "Host routing",
            "Host confusion or DNS rebinding",
            "Host and absolute-form validation before dispatch",
          ],
          [
            "MCP transport",
            "Changed command, args or cwd reuses a grant",
            "Grant and secret invalidation on transport identity change",
          ],
          [
            "Durable retrieval",
            "Async search snapshots stale candidates",
            "Expected-context-version guard at the read boundary",
          ],
          [
            "Local file picker",
            "Direct path selection bypasses scope",
            "Restricted direct-picker paths; fixture grants isolated per server",
          ],
        ],
      },
      {
        type: "heading",
        text: "Verification",
      },
      {
        type: "table",
        caption: "Retained evidence, with its scope.",
        columns: ["Check", "Result", "Scope"],
        rows: [
          ["Current local suite", "1,557 / 1,557 pass", "dirty branch; 0 failed, 0 skipped; not release-commit bound"],
          ["Retained post-commit suite", "1,539 / 1,539 pass", "historical local-branch evidence"],
          ["Overnight full run", "1,551 / 1,551 pass", "0 failed, 0 skipped; 180.4 s"],
          ["Syntax check", "344 JavaScript files pass", "No parse errors"],
          ["Public-file check", "559 files pass", "Local links and credential signatures checked"],
          ["Runtime probe", "401 / 403 / 200 / 400", "Anonymous state and SSE denied; missing CSRF rejected; authenticated state allowed; hostile Host rejected"],
          ["Activation follow-up", "55 / 55 replays", "60 cases; 5 integration-only"],
        ],
      },
      {
        type: "paragraph",
        text: "The case inventories are larger than the executed subsets: 182 adversarial activation records, 60 activation follow-up cases, 50 Host/authority cases, 46 MCP identity cases, 40 frontend regression cases, 40 dependency cases, and a 66-case test matrix. They were schema-validated as case sets; targeted suites were executed separately. I do not turn a case inventory into a pass count.",
      },
      {
        type: "callout",
        title: "Boundary",
        text: "The runtime evidence comes from an isolated local simulation. No real connector account and no provider API were used. The current dirty-branch suite is 1,557/1,557; the retained 1,539 and 1,551 counts are historical local-branch evidence. None is bound to a release commit; the public repository is at v0.4.0 and the latest audit branch is not pushed. The audit did not produce a remote exploit demo. It produced a smaller claim: the boundary now rejects the request classes it was supposed to reject, and the current local suite stays green.",
      },
      {
        type: "heading",
        text: "What changed",
      },
      {
        type: "paragraph",
        text: "The audit produced minimal patches for session authority, Host validation, MCP transport identity, and a durable retrieval race. The durable race was concrete: the memory-space read path snapshotted candidates before an async search, while the memory layer already supported an expected context version. The fix was one call site, not a rewrite. That pattern repeated: find the smallest invariant that makes the unsafe state unrepresentable, then attach a regression.",
      },
    ],
  },
  {
    slug: "pi-rsi-harness",
    order: "03",
    axis: "Evidence",
    category: "Empirical research",
    title: "What 573 observations actually measured",
    subtitle: "A measurement audit of a coding-agent harness corpus.",
    summary:
      "725 CSV rows deduplicated to 573 observations. The audit found result-contract contamination, mixed denominators, and interventions that consumed tokens without recovering tasks.",
    status: "Local research package · publication pending",
    period: "2026",
    stack: ["Python", "Harbor", "CSV audit", "Static SVG"],
    metrics: [
      {
        value: "573",
        label: "deduplicated observations",
        note: "from 725 rows across 118 CSV files",
      },
      {
        value: "63.6%",
        label: "descriptive valid-pass rate",
        note: "140 PASS / 220 eligible rows; not a capability gain",
      },
      {
        value: "0",
        label: "manual recovery classifications",
        note: "0 classified genuine; 29 injections; 15 cells unresolved across records",
      },
    ],
    links: [],
    thesis:
      "A pass label is not an outcome. Before comparing models, prompts or genomes, the denominator has to survive the exception fields.",
    sections: [
      {
        type: "lead",
        text: "This is a measurement audit, not a leaderboard. The corpus contains 725 CSV rows across 118 files. Deduplication leaves 573 observations over 89 tasks. The first finding is that the outcome fields do not agree with each other, and the disagreements change the denominator.",
      },
      {
        type: "heading",
        text: "The corpus",
      },
      {
        type: "table",
        caption: "Coverage of the historical inventory.",
        columns: ["Metric", "Value"],
        align: ["left", "right"],
        rows: [
          ["CSV rows scanned", "725"],
          ["Unique observations retained", "573"],
          ["CSV files", "118"],
          ["Unique task IDs", "89"],
          ["Input tokens represented", "148,326,671"],
          ["Output tokens represented", "5,249,691"],
          ["Wall time represented", "298,948.853 s"],
          ["Raw pass values", "147 true / 345 false / 81 blank"],
        ],
      },
      {
        type: "figure",
        src: "/work/figures/outcome_taxonomy.svg",
        alt: "Horizontal bar chart of the historical outcome taxonomy: task/model failure 306, pass 140, agent timeout 50, harness/infra 46, proxy/API 19, verifier timeout 12.",
        caption:
          "Figure 1. The normalized category counts are diagnostic labels, not mutually exclusive probabilities. Seven raw pass rows also carry an agent-timeout category.",
      },
      {
        type: "heading",
        text: "The contract is contaminated",
      },
      {
        type: "paragraph",
        text: "The exporter derived `pass` from reward validity and wrote exception names independently. A row could therefore carry a positive pass while also carrying a terminal timeout. The raw pass field is `true` 147 times, but the normalized pass category is 140. The seven-row gap is not cosmetic: choosing 147, 140, 270 or 220 changes any success rate or cost-per-success estimate.",
      },
      {
        type: "bullets",
        items: [
          "Seven raw `pass=true` rows also carry an agent-timeout signature.",
          "The historical autopsy reports 279 zero-token rows by treating blank token fields as zero.",
          "A strict reclassification separates 208 explicit 0/0 rows from 71 rows where both token fields are blank. Blank is missing, not zero.",
          "A separate 61-row Stage A3 guard found 2 `pass_with_terminal_exception` rows, 46 zero-token rows, and 19 duplicate identities.",
        ],
      },
      {
        type: "heading",
        text: "The denominator moves, the PASS count does not",
      },
      {
        type: "paragraph",
        text: "Applying the canonical outcome contract to the 573 inventory-selected rows moves 50 rows out of the model-rate denominator: 46 from `MODEL_FAIL` to `API_FAIL`, 2 from `MODEL_FAIL` to `INFRA_FAIL`, and 2 from `AGENT_TIMEOUT` to `API_FAIL`. The eligible denominator falls from 270 to 220. The PASS count stays at 140. The rate rises from 51.9% to 63.6% because the denominator was corrected, not because the model improved.",
      },
      {
        type: "figure",
        src: "/work/figures/canonical_denominator.svg",
        alt: "Before cleaning, 270 eligible rows and 140 PASS for 51.9 percent; after cleaning, 220 eligible rows and the same 140 PASS for 63.6 percent.",
        caption:
          "Figure 2. Eligibility correction, not capability gain. The same 140 PASS rows remain; 50 invalid rows leave the denominator.",
      },
      {
        type: "heading",
        text: "Cost is dominated by composition",
      },
      {
        type: "paragraph",
        text: "The corpus represents 148.3M input tokens and 5.25M output tokens, but those totals mix model work with setup, endpoint and verifier failures. In a directly audited P1 pilot, `G_DYNAMIC_ALL` used 3.40x the total input and 4.70x the uncached input of `G0`. One task, `raman-fitting`, contributed 3,514,486 tokens, or 74.7% of the dynamic arm. The audit attributes more than one million tokens to a late loop after the correct answer had already been produced.",
      },
      {
        type: "paragraph",
        text: "That is evidence of composition and interference in one pilot. It is not a general treatment effect, and it is not a price per solved task. The same caution applies to historical cost frontiers: campaign and backend provenance is mixed, and 251 rows lack campaign or model provenance.",
      },
      {
        type: "figure",
        src: "/work/figures/input_concentration.svg",
        alt: "Input-token concentration across tasks; the top ten tasks plus an other bucket, with adaptive-rejection-sampler at 15.5 percent and 45 of 573 rows above one million input tokens.",
        caption:
          "Figure 3. Token volume is an accounting signal, not a capability score. A small number of long tasks dominates the total.",
      },
      {
        type: "heading",
        text: "The gates fired, but did not recover tasks",
      },
      {
        type: "paragraph",
        text: "The P1 forensic audit records 29 custom-message injections: 3 enforced-planning, 16 enforced-verification, and 10 dynamic-todo. Its manual taxonomy classified all 29 as false interceptions and zero as genuine recoveries. The CSV and forensic reward records disagree on 15 cells, so this is an unresolved pilot forensic finding rather than a reconciled false-interception rate. After the manual classification, 9 cases were spec-gaming or hacking (31.0%), 3 were out-of-distribution thrashing (10.3%), and 17 were no-ops or already-good work (58.6%).",
      },
      {
        type: "paragraph",
        text: "One concrete example: an inline Node assertion exited 0, but a hard-coded command regex still rejected settlement. The agent then created a temporary `package.json` to satisfy `npm test`. The gate was exercised. It did not verify the task.",
      },
      {
        type: "figure",
        src: "/work/figures/intervention_interference.svg",
        alt: "Bar chart of the P1 forensic classification: enforced planning 3 of 3, enforced verification 16 of 16, dynamic todo 10 of 10; the manual classification is unresolved because 15 cells disagree across records.",
        caption:
          "Figure 4. The P1 pilot supports an interference finding for this gate implementation under its manual taxonomy. Fifteen cells disagree across CSV and forensic reward records, so the classification is unresolved and does not support a universal claim that verification gates are harmful.",
      },
      {
        type: "heading",
        text: "A separate validity audit",
      },
      {
        type: "paragraph",
        text: "A D1 audit covers 230 cells that are not interchangeable with the 573-row inventory. It finds 157 invalid cells (68.3%): 142 empty responses and 15 endpoint aborts. Of the 157 invalid rows, 143 had zero input and output tokens. Median duration was 4.7 s for invalid rows and 731 s for valid rows. The short empty-response cluster is operationally distinct from the long valid trials; the available evidence does not support treating it as an agent-timeout problem.",
      },
      {
        type: "figure",
        src: "/work/figures/d1_validity.svg",
        alt: "D1 validity audit bar chart showing 157 invalid cells out of 230, split into 142 empty responses and 15 endpoint aborts.",
        caption:
          "Figure 5. A transport-state audit, not a model comparison. The 230 cells are a separate sample.",
      },
      {
        type: "heading",
        text: "What can and cannot be claimed",
      },
      {
        type: "table",
        caption: "Claims are kept at the evidence class they belong to.",
        columns: ["Claim", "Status"],
        rows: [
          [
            "The historical corpus has 573 observations; the legacy zero-token view and the strict token audit differ.",
            "Observed, with parser qualification",
          ],
          [
            "Raw pass, normalized category, exception and token fields can disagree.",
            "Observed",
          ],
          [
            "D1 had 157 invalid cells out of 230, clustered by transport state.",
            "Observed design evidence",
          ],
          [
            "P1 static gates recovered tasks.",
            "Unresolved forensic classification; CSV and reward records disagree on 15 cells",
          ],
          [
            "P1 gates caused all later spec gaming.",
            "Too strong; interference is supported, exclusive causation is not",
          ],
          [
            "H1/H2/H3 retry, ledger or checkpoint arms improve rate or ROI.",
            "Unrun hypothesis",
          ],
          [
            "A genome caused the repeated-task differences.",
            "Not identified; campaign and backend are confounded",
          ],
          [
            "Zero explicit loop, truncation or OOM events prove those mechanisms never happened.",
            "False; this is an instrumentation gap",
          ],
        ],
      },
      {
        type: "callout",
        title: "Boundary",
        text: "This is a read-only audit of a local corpus. It makes no network or provider call, and it does not claim a causal harness result. The practical sequence is: canonicalize outcome and validity first; quarantine infrastructure and endpoint failures; report raw and uncached tokens with duration and retries; verify activation before interpreting a combination; compare against repeated-run noise; only then run the frozen interventions.",
      },
      {
        type: "heading",
        text: "Why publish a negative result",
      },
      {
        type: "paragraph",
        text: "Because the denominator is the product. A harness that reports a higher pass rate after deleting infrastructure failures has not improved the model. A gate that fires 29 times and recovers nothing has not improved the agent. The useful artifact is the contract that makes those statements testable, plus the explicit list of what remains unrun.",
      },
    ],
  },
  {
    slug: "proofline",
    order: "04",
    axis: "Evidence",
    category: "Local-first tooling",
    title: "Proofline",
    subtitle: "Evidence you can replay.",
    summary:
      "Records one local action as a portable bundle: argv, byte-exact output, hashes, modes, symlinks, and a before/after tree. Replay applies the saved delta without rerunning the command.",
    status: "Local build · repository pending",
    period: "2026",
    stack: ["Python stdlib", "Filesystem capture", "SHA-256", "Static HTML"],
    metrics: [
      {
        value: "45",
        label: "deterministic tests",
        note: "full offline suite: OK",
      },
      {
        value: "26 → 2",
        label: "stored objects",
        note: "25 unchanged files + 1 modified file",
      },
      {
        value: "0",
        label: "network requests",
        note: "the demo and the suite run offline",
      },
    ],
    links: [
      {
        label: "Repository",
        href: null,
        note: "publication pending",
      },
    ],
    thesis:
      "A rerun is not a reproduction. If the evidence changes when you re-execute it, it was never evidence.",
    sections: [
      {
        type: "lead",
        text: "Proofline records one local action and turns it into a reviewable packet. The product question is simple: what happened, what was allowed, what reproduced, and where did the result diverge? It answers from local files, without a hosted service, model score or network request.",
      },
      {
        type: "heading",
        text: "The problem",
      },
      {
        type: "paragraph",
        text: "Debugging a code generator or an agent action often means running it again and hoping the same context produces the same tree. The rerun changes the evidence surface and can repeat the side effect. A prose summary is worse: it is not falsifiable. Proofline records the action once, reviews the paths before replay, applies the saved filesystem delta to a matching tree, and shows exactly which path drifted.",
      },
      {
        type: "heading",
        text: "The loop",
      },
      {
        type: "numbered",
        items: [
          "Record the command, relative working directory, exit code, elapsed time, and byte-exact stdout and stderr.",
          "Capture before and after manifests for regular files, directories and symlinks, including hashes and permission bits.",
          "Store only added or modified file contents as SHA-256-addressed objects. Unchanged files remain manifest entries.",
          "Query the effects before replay and classify every path as `safe_review`, `requires_confirmation` or `refused`.",
          "Replay only when the target tree exactly matches the recorded starting manifest. Never execute the recorded argv.",
          "Compare the tree with the captured post-run state and report drift.",
          "Export a static workbench with a hash-chained evidence ledger, authorization audit, tamper warning and checksums.",
        ],
      },
      {
        type: "heading",
        text: "What is verified",
      },
      {
        type: "table",
        caption: "The evidence package is deliberately narrow.",
        columns: ["Check", "Result"],
        rows: [
          ["Full offline suite", "45 tests, OK"],
          ["Generated fixtures", "24 tests; 292 records"],
          ["StudyOS dashboard", "21 tests, OK"],
          ["Policy decisions", "29 tests, OK"],
          ["Workbench app", "3 tests, OK"],
          ["Demo", "capture, policy, query, replay, drift, tamper and export verified"],
          ["Network requests during demo", "0"],
          ["Audit ledger", "13 records valid"],
          ["Progress signal", "98%"],
        ],
      },
      {
        type: "bars",
        caption:
          "Figure 1. A matched workload: 25 unchanged files plus one modified file. The baseline stored 26 objects; changed-only storage stores 2.",
        max: 26,
        items: [
          { label: "Baseline", value: 26, display: "26 objects" },
          { label: "Changed-only", value: 2, display: "2 objects" },
        ],
        note: "Object count is the verified invariant. Timings varied on the test host and are not presented as a speed claim.",
      },
      {
        type: "heading",
        text: "Why replay is different from rerun",
      },
      {
        type: "paragraph",
        text: "A rerun re-executes the command, so it can repeat an external side effect and it produces a new evidence surface. Replay applies the captured filesystem delta only when the target tree exactly matches the recorded starting manifest. It does not execute the recorded argv. That makes the comparison meaningful: a mismatch is drift, not a different run.",
      },
      {
        type: "callout",
        title: "Boundary",
        text: "The tool is Python-stdlib-only and offline. Commands are not sandboxed; their own behaviour can affect paths outside the recorded root. It does not capture environment values, stdin, the clock, network responses, processes outside the root, or machine-wide state. Evidence references are operator-supplied. An internally valid bundle does not prove semantic correctness. The repository is not published yet; the demo bundle is retained locally.",
      },
      {
        type: "heading",
        text: "What I would publish next",
      },
      {
        type: "paragraph",
        text: "The public artifact should be the repository plus the generated demo bundle, with the bundle's absolute paths sanitized and its checksums regenerated after sanitization. Until that is done, the honest status is local build, not a link. The verification claims above are already reproducible from the local tree.",
      },
    ],
  },
];

export const methodNotes = [
  {
    slug: "qbank-gate",
    order: "05",
    axis: "Method",
    category: "Evaluation data pipeline",
    title: "QBank: a release gate that said no",
    subtitle: "64 source-traced candidates, 57 exact discrepancies, 0 gold.",
    summary:
      "A local-first learning platform built on a candidate-to-reviewed-content gate. The exhaustive source audit rejected the pack, and the product keeps that rejection visible.",
    status: "Release gate closed · 0 gold approved",
    period: "2026",
    stack: ["Python", "Local-first", "Source audit", "Synthetic cohort"],
    metrics: [
      {
        value: "64",
        label: "candidates audited",
        note: "16 per subject; 4 balanced buckets each",
      },
      {
        value: "57",
        label: "exact discrepancies",
        note: "plus 4 unverified; 207 findings in total",
      },
      {
        value: "0",
        label: "gold-approved items",
        note: "all 64 remain blocked pending human review",
      },
    ],
    links: [],
    thesis:
      "A pipeline that cannot reject its own output is not a pipeline. The gate is the product.",
    sections: [
      {
        type: "lead",
        text: "QBank is a local-first learning platform built on one rule: a generated item is a candidate until a human review closes every source, visual, mark-point and accessibility gate. The exhaustive audit did its job and rejected the pack. This page publishes the gate counts, not the exam content.",
      },
      {
        type: "heading",
        text: "What passed",
      },
      {
        type: "bullets",
        items: [
          "64 candidates, 16 per subject code, with 4 balanced buckets per subject.",
          "64/64 candidates pass locator and literal traceability checks across question PDF, mark-scheme PDF and structured JSONL line.",
          "1,085 mark-point locator entries and 174 unique PDF hashes were rehashed; all 1,094 inputs were checked.",
          "37 effective visual candidates were routed, including 7 whose visual dependency was not represented by the declared count. Five require rendered-page evidence.",
          "No source field was modified. The original PDFs and JSONL sources stayed read-only.",
        ],
      },
      {
        type: "heading",
        text: "What failed",
      },
      {
        type: "table",
        caption: "The exhaustive deterministic audit is FAIL.",
        columns: ["Finding", "Count"],
        align: ["left", "right"],
        rows: [
          ["Candidates with exact discrepancies", "57"],
          ["Candidates still unverified", "4"],
          ["Discrepancy and unverified entries", "207"],
          ["JSONL rows containing other question labels", "25"],
          ["Omitted content-bearing source points", "25"],
          ["Mark-total allocation mismatches", "36"],
          ["Uncertified PDF mark-point semantics", "60"],
          ["Undeterminable question totals", "19"],
          ["Unusable question text layers", "16"],
          ["Point-selection discrepancies", "13"],
          ["Leakage corpora not content-bound", "4"],
          ["Human-reviewed items", "0"],
          ["Gold-approved items", "0"],
        ],
      },
      {
        type: "paragraph",
        text: "The 64/64 locator pass proves that paths, lines, identities and selected transcribed fields can be traced. It does not prove that the question boundary, mark total, mark semantics, diagram, answer or candidate scoring is correct. Literal text matches do not validate formulas, alternative methods or question boundaries. The pack is rejected for gold release, learner use, prediction evidence and candidate training until every gate passes.",
      },
      {
        type: "heading",
        text: "The product line",
      },
      {
        type: "table",
        caption: "A product can be locally functional and still fail a release gate.",
        columns: ["Component", "Result", "Scope"],
        rows: [
          ["Synthetic learner corpus", "PASS", "20 learners, 560 marked reviewed attempts, 300 notes, 206 revision cards; 4,109 checks, 0 errors"],
          ["Prediction and class risk", "PASS on synthetic data", "21/21 tests, 20/20 outputs, 77 holdout rows; Brier 0.0466, MAE 0.176"],
          ["Content graph", "9/9 tests", "256 nodes, 304 edges, 16 blocked route recommendations"],
          ["Prediction engine", "6/6 tests", "Reviewed-only evidence; blocked sources rejected"],
          ["Class-risk engine", "15/15 tests", "Teacher-confirmed drafts, not high-stakes labels"],
          ["Teacher interventions", "FAIL_ISOLATED", "106 cards pass content/hash checks, but a retained historical route probe blocks the corpus"],
        ],
      },
      {
        type: "callout",
        title: "What is not published here",
        text: "No exam question text, original PDF, marking material, candidate response or question image is published. This page contains aggregate gate counts and product-level checks only. The source assets remain local and read-only.",
      },
      {
        type: "heading",
        text: "Why show a rejection",
      },
      {
        type: "paragraph",
        text: "A source-grounded pipeline is only credible if its failure mode is visible. The useful result is not 64 candidates. It is the audit that found 57 exact discrepancies, the decision policy that kept all 64 blocked, and the product boundary that prevents a blocked candidate from reaching a learner, a prediction or a training set. That is the part I would want a reviewer to inspect.",
      },
    ],
  },
];

export const researchNotes = [
  {
    slug: "harness-atlas",
    order: "06",
    axis: "Research",
    category: "Agent evaluation",
    title: "The Unchosen Harness",
    subtitle: "A measurement autopsy of agent-harness factors.",
    summary:
      "217 recorded attempts, 158 valid. A pre-registered plan, an exploratory execution, and two defaults that the benchmark scored as ordinary task failures.",
    status: "Local analysis · confirmatory replication unrun",
    period: "2026",
    stack: ["Python", "Terminal-Bench 2.1", "Pi 1.5.2", "Harbor"],
    metrics: [
      {
        value: "217",
        label: "recorded attempts",
        note: "158 valid; 59 invalid across five stages",
      },
      {
        value: "0",
        label: "positive matched effects",
        note: "11 estimable factors; 6 zero, 5 negative",
      },
      {
        value: "93.2×",
        label: "token-cost spread",
        note: "same task, valid single-factor arms",
      },
    ],
    links: [
      {
        label: "pi-rsi corpus",
        href: "/work/pi-rsi-harness",
        external: false,
      },
    ],
    thesis:
      "A benchmark score is produced by a harness. If the harness defaults are unlogged, the score may measure the default, not the model.",
    sections: [
      {
        type: "lead",
        text: "This is a local analysis of the pi-rsi corpus, not a leaderboard submission. The frozen snapshot contains 217 recorded attempts, 158 valid and 59 invalid. The pre-registration postdates the ceilinged pilot and the 16-task screen; the confirmatory Stage B replication has zero attempts. Every number below is descriptive.",
      },
      {
        type: "heading",
        text: "What was measured",
      },
      {
        type: "table",
        caption: "Five exploratory stages and one unrun confirmatory stage.",
        columns: ["Stage", "Design", "Attempts", "Valid", "What it can answer"],
        rows: [
          ["Stage 1", "13 genomes × 2 tasks, one trial per cell", "29", "20", "Matched ON−G0 effects on a ceilinged pilot"],
          ["Stage 2", "10 pairs × 2 tasks", "29", "15", "Pair interactions on the same pilot"],
          ["Stage 3", "Hard-task probe, two cells", "2", "0", "Whether the pilot can escape its ceiling"],
          ["Stage A", "G0 screen over 16 tasks", "74 frozen (76 live)", "41", "Discriminating-task yield and route strata"],
          ["Phase 1a", "14 arms × 6 tasks, one campaign", "83", "82", "Exploratory component screen"],
          ["Stage B", "Pre-registered 14-arm replication, K=3", "0", "0", "Not run"],
          ["Total", "Not pooled into one pass rate", "217", "158", "A map, not a meta-analysis"],
        ],
      },
      {
        type: "heading",
        text: "The pilot hit a ceiling",
      },
      {
        type: "paragraph",
        text: "Both G0 cells passed 2/2, so the two-task pilot had no room to show an improvement. Of 11 estimable factors, 6 matched ON−G0 effects are exactly zero and 5 are negative. The mean matched effect is −0.318, the range is −1.00 to 0.00, and the smallest exact two-sided sign-test p is 0.50. The pilot can detect losses; it cannot establish that any factor helps.",
      },
      {
        type: "figure",
        src: "/work/figures/harness_factor_forest.svg",
        alt: "Forest plot of matched ON minus G0 effects for 11 harness factors. Six effects are zero and five are negative; TG1 has no estimate because both trials were malformed.",
        caption:
          "Figure 1. Matched single-factor effects are all zero or negative. The pooled ON−OFF reference is row-weighted over heterogeneous OFF arms, not a causal estimate. TG1 has no estimate because both trials produced malformed tool calls.",
      },
      {
        type: "paragraph",
        text: "The same ceiling shapes Stage 2. All ten pair arms passed every valid cell, so every estimable pair−G0 effect is 0.0 and every estimable interaction is 0.0. That zero is a bound produced by the ceiling, not evidence that interactions are absent. Five of the ten adaptive-rejection-sampler arms are missing under the frozen classification, so half the intended two-task pair comparisons do not exist.",
      },
      {
        type: "heading",
        text: "The task screen fell short of its gate",
      },
      {
        type: "paragraph",
        text: "Stage A screened 16 tasks. The frozen snapshot has 3 qualifiers: extract-elf 1/3, polyglot-rust-c 1/3, and write-compressor 2/3. Five tasks were ceiling, five were too hard, two had insufficient valid trials, and one had no valid trial. In the frozen snapshot, only 2 of the intended 5 categories are represented; 12 of 15 task rates are exactly 0 or 1. The live ledger records 4/10 after later reruns; the frozen snapshot stays at 3/10 because it predates the two valid fails that move configure-git-webserver to 1/3. Stage B does not start.",
      },
      {
        type: "figure",
        src: "/work/figures/harness_stage_a_rates.svg",
        alt: "Stage A G0 pass rates by task and route layer, with Wilson confidence intervals and a 0.30 to 0.70 qualifier band. Most tasks sit at 0 or 1.",
        caption:
          "Figure 2. Stage A G0 pass rates by task and campaign route. Each row is one task-route cell; route groups are sequential campaigns, not randomized arms. The frozen snapshot qualified 3 tasks against a 10-task target; the live ledger records 4. Stage B has not run.",
      },
      {
        type: "heading",
        text: "Route variance is visible, not identifiable",
      },
      {
        type: "paragraph",
        text: "Raw G0 pass rates differ by route layer: Moxuna strict 11/21 (0.524), Molicat 4/7 (0.571), Moxuna weighted 4/12 (0.333), Mazal 1/1 (1.000), and Hiyo-CDN 0 valid trials from 12 attempts. The raw spread is 0.667. But 14 of 15 tasks with valid data appear under only one route layer. The one same-task cross-layer contrast is path-tracing: 0/1 on Molicat versus 0/2 on Moxuna weighted, difference 0.000, Newcombe 95% CI [−0.658, +0.793], Fisher p = 1.00. The data cannot support a claim that route variance is larger than factor effects, or the reverse.",
      },
      {
        type: "heading",
        text: "Cost does not track pass",
      },
      {
        type: "paragraph",
        text: "On adaptive-rejection-sampler, valid single-factor arms span 34,102 to 3,179,468 total tokens, a 93.2× spread at a fixed task. The cheapest arms fail (SK2 34,102; SK1 35,197). The most expensive arm passes (SA1 3,179,468). The G0 baseline is 1,612,310. Across the five pairs valid on both tasks, total tokens span 1.53M to 5.78M (3.77×) and all five pairs pass 2/2. One trial per arm; the pattern is descriptive, not a ranking of efficiency.",
      },
      {
        type: "figure",
        src: "/work/figures/harness_token_cost.svg",
        alt: "Two-panel chart: single-factor token cost on adaptive-rejection-sampler spans 93 times, and the five complete pair arms span 3.77 times while all pass.",
        caption:
          "Figure 3. Token cost spans 93.2× at a fixed task. Cheap arms can be cheap because they surrender early. The pair panel includes only the five pairs valid on both tasks; all five pass 2/2.",
      },
      {
        type: "heading",
        text: "Two defaults nobody chose",
      },
      {
        type: "paragraph",
        text: "The largest long-horizon failures were associated with defaults outside the arm definitions. Pi 1.5.2 sets a 16,384-token output cap for a model that does not declare one; Harbor does not override it. Five cells in Stage 1 and Stage 2 stopped at exactly 16,384 output tokens. The frozen analysis calls them invalid infrastructure rows; the pre-registration calls a stop at the arm's own configured cap a valid failure. The two codings are both reported and they change four pair effects from 0.00 to −0.50.",
      },
      {
        type: "paragraph",
        text: "A second, weaker signal is a gateway request-body ceiling. In one 30-minute gateway log, all 31 successful Pi requests were at or below 4.72 MB, while six failing requests were around 5.13–5.14 MB. That is an observational byte separation across different requests, not a dose-response measurement. The log is not shipped, so the page treats it as a hypothesis rather than a measured limit.",
      },
      {
        type: "heading",
        text: "What is not claimed",
      },
      {
        type: "table",
        caption: "The negative result is part of the result.",
        columns: ["Claim", "Status"],
        rows: [
          ["A harness factor improved pass probability", "Not supported; no positive matched effect on the ceilinged pilot"],
          ["Routing-layer variance exceeds factor variance", "Not identifiable; route is nested within task for 14/15 tasks"],
          ["Stage B replication ran", "False; the pre-registered K=3 replication has zero attempts"],
          ["Token cost identifies efficient arms", "False; cheap arms can be cheap because they surrender"],
          ["The 16,384 output cap is a model failure", "Classification-dependent; frozen invalid versus pre-registered valid fail"],
          ["The ~5 MB request-body ceiling is a measured limit", "Observational hypothesis; the gateway log is not shipped"],
          ["HarnessAtlas is a public artifact package", "False; local analysis only; no public repository or dataset link"],
        ],
      },
      {
        type: "callout",
        title: "Boundary",
        text: "Frozen read-only snapshot of the pi-rsi corpus; 217 attempts, 158 valid. The pre-registration postdates the ceilinged pilot and the 16-task screen. Phase 1a ran one campaign, not the required three. Stage B has zero attempts. The analysis makes no network or provider call. No public repository or dataset link exists yet; this page is the published narrative, not an artifact release.",
      },
      {
        type: "heading",
        text: "Why publish an autopsy",
      },
      {
        type: "paragraph",
        text: "The useful output is not a leaderboard position. It is a measurement protocol: report invalid trials and denominators; log per-trial provider and output caps; report request bytes and cache tokens; report cost per pass, not tokens alone; pre-register and replicate; and state which comparisons are not identifiable. A harness audit that cannot show its own failure modes is just another score.",
      },
    ],
  },
];

export const allWork = [...flagshipWork, ...methodNotes, ...researchNotes];

export function getWorkBySlug(slug) {
  return allWork.find((item) => item.slug === slug) || null;
}

export function getNextWork(slug) {
  const index = allWork.findIndex((item) => item.slug === slug);
  if (index === -1) return null;
  return allWork[(index + 1) % allWork.length];
}
