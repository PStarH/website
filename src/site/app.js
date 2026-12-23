/* ============================================================
       CURATED BEST PROJECTS + FULL MEDIUM BLOG & RESEARCH DATA
       ============================================================ */
    const CURATED_PROJECTS = [
      {
        num: "01",
        name: "Praetor & commander-compensations",
        year: "2026 · TypeScript",
        summary: "An approval and recovery plane for agent actions that leave the process.",
        summaryZh: "为离开进程的智能体动作提供审批与恢复平面。",
        detail: "TypeScript monorepo with a Postgres kernel, Ed25519-signed evidence, and rollback adapters for Stripe, GitHub and Slack. Approval is bound to an immutable action digest plus policy snapshot; uncertain external writes return QUERY_FIRST instead of blind retry. 2,004 commits, 649 test files, alpha.",
        detailZh: "TypeScript monorepo：Postgres 内核、Ed25519 签名证据，以及 Stripe / GitHub / Slack 的回滚适配器。审批绑定不可变的动作摘要与策略快照；外部写入结果不确定时返回 QUERY_FIRST，而不是盲目重试。2,004 次提交、649 个测试文件，目前为 alpha。",
        url: "https://github.com/PStarH/Praetor"
      },
      {
        num: "02",
        name: "unprompted",
        year: "2026 · JavaScript",
        summary: "A local-first proactive agent that gathers evidence and waits for human sign-off before external writes.",
        summaryZh: "本地优先的主动式智能体：先收集证据，外部写入前等待人类确认。",
        detail: "Node + SQLite (one runtime dependency), 12 connectors including Apple-native sources, AES-256-GCM credential sealing, 234 test files. Authority is single-use and re-checked at dispatch; claims without a concrete source ID are rejected.",
        detailZh: "Node + SQLite（唯一运行时依赖）、12 个连接器（含 Apple 原生数据源）、AES-256-GCM 凭据密封、234 个测试文件。授权是一次性的，并在真正派发时重新校验；没有具体来源 ID 的结论会被拒绝。",
        url: "https://github.com/PStarH/unprompted"
      },
      {
        num: "03",
        name: "llama-modchip · upstream",
        year: "2026 · C++ / Metal · 13 PRs",
        summary: "Thirteen merged PRs into a CPU/Metal inference engine for frontier MoE models.",
        summaryZh: "向一个面向前沿 MoE 模型的 CPU/Metal 推理引擎提交并合并了 13 个 PR。",
        detail: "Contributor #2 on synchopate/llama-modchip (1.4k stars): HARP radix prefix cache (native FNV-1a hashing, O(1) parent tracking, collision eviction), EAKV quantization, vectorized RoPE, macOS vm_stat memory accounting, trunk-q4/q5 profiles, and SSE tool-call fixes.",
        detailZh: "synchopate/llama-modchip（1.4k stars）贡献者第 2：HARP 基数前缀缓存（原生 FNV-1a 哈希、O(1) 父节点追踪、冲突驱逐）、EAKV 量化、向量化 RoPE、macOS vm_stat 内存核算、trunk-q4/q5 配置与 SSE 工具调用修复。",
        url: "https://github.com/synchopate/llama-modchip"
      },
      {
        num: "04",
        name: "trnrt · upstream",
        year: "2026 · Python / Trainium · 3 PRs",
        summary: "Three merged PRs into an AWS Trainium serving engine for million-token context.",
        summaryZh: "向一个面向百万 token 上下文的 AWS Trainium 推理引擎提交并合并了 3 个 PR。",
        detail: "Contributor #4 on RunanywhereAI/trnrt (1.6k stars): moved JSON parsing and prefix-tree walks off the router event loop, added incremental O(n) streaming tool-argument parsing, and 400-level validation for malformed tools / parallel_tool_calls.",
        detailZh: "RunanywhereAI/trnrt（1.6k stars）贡献者第 4：把 JSON 解析与前缀树遍历移出 router 事件循环，加入增量 O(n) 流式工具参数解析，并对畸形 tools / parallel_tool_calls 做 400 级校验。",
        url: "https://github.com/RunanywhereAI/trnrt"
      },
      {
        num: "05",
        name: "MoodNotes",
        year: "2025 · Vue / Electron",
        summary: "A local-first diary I built for myself — a quiet place for moods, habits and small things.",
        summaryZh: "给自己做的一个本地优先日记应用——安静地记下心情、习惯和日常的小事。",
        detail: "The goal was never a productivity system, but a calm, private space that works offline: rich text, moods/weather, habits, charts, search, media, backups and zh/en, kept in IndexedDB. Built with Vue 3 + Electron, with contextIsolation, an IPC whitelist, path checks and atomic writes — a diary should feel safe first.",
        detailZh: "初心不是做一套生产力系统，而是一个安静、私密、离线可用的地方：富文本、心情/天气、习惯、图表、搜索、媒体、备份与中英双语，数据只存在本地 IndexedDB。用 Vue 3 + Electron 实现，打开 contextIsolation、IPC 白名单、路径校验与原子写入——日记首先应该让人安心。",
        url: "https://github.com/PStarH/MoodNotes"
      }
    ];

    const UPSTREAM_PRS = [
      { repo: "synchopate/llama-modchip", meta: "13 PRs merged", metaZh: "合并 13 个 PR", note: "KV cache, HARP cache, tool-call streaming, quantization and macOS memory readiness.", noteZh: "KV 缓存、HARP 缓存、工具调用流式输出、量化与 macOS 内存就绪。", url: "https://github.com/synchopate/llama-modchip" },
      { repo: "RunanywhereAI/trnrt", meta: "3 PRs merged", metaZh: "合并 3 个 PR", note: "Streamed tool arguments, malformed-tools validation and offloading router work.", noteZh: "工具参数流式传输、畸形工具校验与路由任务卸载。", url: "https://github.com/RunanywhereAI/trnrt" },
      { repo: "Four single-PR fixes", meta: "4 PRs merged", metaZh: "合并 4 个 PR", note: "llama_index, ragflow, python-chess, python-fastjsonschema — utility error handling, RAG API docs, PGN validation and regex $ anchoring.", noteZh: "llama_index、ragflow、python-chess、python-fastjsonschema——工具错误处理、RAG API 文档、PGN 校验与正则 $ 锚点。", url: "https://github.com/PStarH" },
      { repo: "Second-Me · dify-docs · cs-self-learning", meta: "3 PRs merged", metaZh: "合并 3 个 PR", note: "ChromaDB dimension-mismatch handling, SearXNG setup docs, and CMU/MIT/NYU courses.", noteZh: "ChromaDB 维度不匹配处理、SearXNG 配置文档，以及 CMU / MIT / NYU 课程。", url: "https://github.com/mindverse/Second-Me/pull/207" }
    ];

    const DOING_THEMES = [
      { id: 0, tagEn: "01 · Model Architecture", tagZh: "01 · 拆解模型架构" },
      { id: 1, tagEn: "02 · Trustworthy Agents", tagZh: "02 · 打磨智能体" },
      { id: 2, tagEn: "03 · Frontend Craft",     tagZh: "03 · 琢磨前端质感" }
    ];

    const BLOG_ITEMS = [
      // Zone 01: Dissecting Model Architectures (6 items: 3 Left + 3 Right)
      {
        theme: 0, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "NVIDIA’s Nemotron and the Hybrid Transformer–Mamba Moment",
        titleZh: "NVIDIA Nemotron 与 Transformer–Mamba 混合架构时刻",
        descEn: "Architectural breakdown of interleaving Transformer attention with Mamba state-space blocks and the real stability cost of going hybrid.",
        descZh: "深入拆解注意力机制与 Mamba 状态空间模块交错排布的设计取舍，以及混合架构背后的真实训练稳定性代价。",
        url: "https://medium.com/@sampan090611/nvidias-nemotron-and-the-hybrid-transformer-mamba-moment-bca35bb096c2"
      },
      {
        theme: 0, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "DeepSeek Engram Explained: Conditional Memory & O(1) Lookups",
        titleZh: "DeepSeek Engram 详解：条件记忆与 O(1) 查表如何治好模型失忆",
        descEn: "Deep dive into Conditional Memory, U-shaped sparsity scaling, multi-head hashing, and PCIe host-memory prefetching.",
        descZh: "从条件记忆、U 型稀疏缩放规律到多头哈希与 PCIe 主存预取，拆解把记忆与计算解耦的新效率轴。",
        url: "https://medium.com/@sampan090611/deepseek-engram-explained-how-conditional-memory-and-o-1-lookups-fix-llm-amnesia-50fce3937bb8"
      },
      {
        theme: 0, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "DeepSeek mHC Explained: Manifold-Constrained Hyper-Connections",
        titleZh: "DeepSeek mHC 详解：流形约束超连接如何重构残差流",
        descEn: "Why widening residual streams breaks standard scaling, and how manifold constraints + TileLang kernel fusion keep 27B training stable.",
        descZh: "为什么拓宽残差流会击穿标准缩放，以及流形约束配合 TileLang 算子融合如何稳住 27B 规模训练。",
        url: "https://medium.com/@sampan090611/deepseek-mhc-explained-how-manifold-constrained-hyper-connections-redefine-residual-connections-in-2902b6cdaea3"
      },
      {
        theme: 0, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Google Created the Transformer. With ‘Titans,’ They Might Kill It",
        titleZh: "Google 发明了 Transformer，如今正用 Titans 亲手打破它",
        descEn: "Technical dive into test-time memorization, the surprise metric, and how Titans compares against RWKV, Mamba, and Transformers.",
        descZh: "解析测试时记忆更新与“惊奇度”指标，横向对比 Titans 与 RWKV、Mamba 及经典 Transformer 的边界。",
        url: "https://medium.com/@sampan090611/google-created-the-transformer-now-with-titans-they-might-finally-kill-it-a136caad9751"
      },
      {
        theme: 0, cat: "paper", kindEn: "arXiv · 2025", kindZh: "arXiv 论文",
        titleEn: "RWKV-7 & Expressive State Evolution",
        titleZh: "RWKV-7 与更具表达力的线性状态演化",
        descEn: "Linear-time sequence modeling research co-authored in the RWKV ecosystem, pushing recurrent state tracking without quadratic attention.",
        descZh: "参与 RWKV 社区共同完成的线性时间序列建模研究，在无需二次方注意力的前提下推进循环状态追踪。",
        url: "https://arxiv.org/abs/2502.15485"
      },
      {
        theme: 0, cat: "paper", kindEn: "arXiv · 2025", kindZh: "arXiv 论文",
        titleEn: "Scaling Linear-Attention Architectures",
        titleZh: "线性注意力架构的扩展性实证研究",
        descEn: "Empirical findings on long-context state retention and throughput scaling without quadratic KV-cache bottlenecks.",
        descZh: "探讨长上下文状态保持与吞吐扩展的实证规律，避开传统 KV 缓存的二次方显存瓶颈。",
        url: "https://arxiv.org/abs/2502.14620"
      },
      // Zone 02: Building Trustworthy AI Agents (4 items: 2 Left + 2 Right)
      {
        theme: 1, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "A Critical Vulnerability & a Deeper Problem in LLM Frameworks",
        titleZh: "一场严重漏洞与更深的问题：LangChain 事件揭示了什么",
        descEn: "Why LLM output is always untrusted input, and why explicit data flow and minimal abstractions beat over-abstracted agent frameworks.",
        descZh: "为什么大模型输出永远是不可信输入，以及显式数据流与克制抽象为何胜过过度封装的智能体框架。",
        url: "https://medium.com/@sampan090611/a-critical-vulnerability-and-a-deeper-problem-what-the-langchain-incident-reveals-about-llm-5ede3fa96086"
      },
      {
        theme: 1, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Experiences on Claude Code’s Subagent & Practical Field Tips",
        titleZh: "Claude Code 子智能体实战手记与避坑指南",
        descEn: "Practical field notes on delegating tasks to Claude Code subagents, managing context boundaries, and preventing drift.",
        descZh: "记录用 Claude Code 子智能体拆分复杂任务、隔离上下文边界与防止多轮漂移的一线经验。",
        url: "https://medium.com/@sampan090611/experiences-on-claude-codes-subagent-and-little-tips-for-using-claude-code-c4759cd375a7"
      },
      {
        theme: 1, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "How I Got Tricked by a Predatory Journal — And What to Know",
        titleZh: "我是如何踩进掠夺性期刊陷阱的——给科研新手的避坑记录",
        descEn: "A candid post-mortem on spotting fake peer-review pipelines, unverified editorial emails, and protecting academic trust.",
        descZh: "复盘一次真实踩坑经历：如何识破空洞审稿、异常收费与伪造编辑部邮件，守住研究工作的可信底线。",
        url: "https://medium.com/@sampan090611/how-i-got-tricked-by-a-predatory-journal-and-what-you-should-know-ba08018561da"
      },
      {
        theme: 1, cat: "code", kindEn: "Open Source", kindZh: "开源架构",
        titleEn: "Praetor & Unprompted: Approval Planes for Real-World Agents",
        titleZh: "Praetor 与 Unprompted：面向真实世界的智能体审批与回滚层",
        descEn: "Design notes on separating background context gathering from irreversible external writes via explicit human approval and rollback.",
        descZh: "探讨如何将后台信息准备与外部不可逆操作彻底解耦，通过显式人工确认与补偿回滚让智能体真正可托付。",
        url: "https://github.com/PStarH/Praetor"
      },
      // Zone 03: Crafting Tactile Web & UI (2 items: 1 Left + 1 Right)
      {
        theme: 2, cat: "blog", kindEn: "Essay · 01", kindZh: "站内长文",
        articleId: "removing-ai-slop",
        titleEn: "Removing the “AI Slop” from Frontend: Practical UI Principles",
        titleZh: "去掉前端的“AI 味”：高频用 AI 写界面的实战原则",
        descEn: "Four dimensions—functional UI, docs, narrative sites, and typography—for exercising editorial deletion when iterating interfaces with AI.",
        descZh: "按功能型 UI、官网文档站、艺术叙事站与底层排版四个维度，拆解高频用 AI 迭代前端时真正能落地的实战原则与“删除权”。"
      },
      {
        theme: 2, cat: "medium", kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Vue 3.6 Vapor Mode: Opening the Virtual-DOM-Free Era",
        titleZh: "Vue 3.6 Vapor 模式：迈向无虚拟 DOM 的细粒度时代",
        descEn: "How Vue 3.6 Vapor Mode compiles templates directly to fine-grained DOM operations without Virtual DOM overhead.",
        descZh: "解析 Vue 3.6 Vapor 模式如何跳过虚拟 DOM 对比，将模板直接编译为细粒度原生 DOM 更新指令。",
        url: "https://medium.com/@sampan090611/vue-3-6-vapor-mode-opening-virtual-dom-era-dfd10023cd05"
      }
    ];

    const state = {
      paperActive: true,
      isBurning: false,
      currentPage: "experience", // experience | projects | blog | about
      blogFilter: "all",
      activeAnchor: 0,
      scenePos: 0,
      transFrom: 0,
      transTo: 0,
      transT: 1,
      transDur: 0.82,
      catTargetX: null,
      catTargetZ: null
    };

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("is-visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2000);
    }

    function copyText(text, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(msg), () => fallbackCopy(text, msg));
      } else {
        fallbackCopy(text, msg);
      }
    }

    function fallbackCopy(text, msg) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); showToast(msg); } catch (e) { showToast(text); }
      document.body.removeChild(ta);
    }

    /* ============================================================
       DEDICATED PAGE ROUTING (EXPERIENCE / PROJECTS / BLOG / ABOUT)
       ============================================================ */
    function switchPage(page, blogTab, fromHistory) {
      state.currentPage = page;
      const isExp = page === "experience";

      const expEl = document.getElementById("view-experience");
      expEl.classList.toggle("is-hidden", !isExp);
      expEl.setAttribute("aria-hidden", String(!isExp));
      expEl.inert = !isExp;
      const hdr = document.getElementById("site-header");
      hdr.classList.toggle("is-solid", !isExp);
      hdr.classList.remove("is-dark");
      if (page !== "projects" && typeof PianoBookStage !== "undefined" && PianoBookStage.stop) {
        PianoBookStage.stop();
      }

      ["experience-map", "projects", "blog", "article", "about"].forEach((id) => {
        const el = document.getElementById("view-" + id);
        const active = page === id;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-hidden", String(!active));
        el.inert = !active;
        if (active) el.scrollTop = 0;
      });

      const progBar = document.getElementById("article-progress");
      if (progBar) progBar.style.width = "0%";

      const navHighlight = page === "article" ? "blog" : page;
      document.querySelectorAll(".nav-link").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-page") === navHighlight);
      });

      if (page === "about") {
        LockerAbout.onEnter();
      }

      if (page === "blog") {
        if (blogTab) state.blogFilter = blogTab;
        renderBlog();
        initBlogWindowInteractions();
        requestAnimationFrame(() => { if (window._jzUpdateFlyingNotes) window._jzUpdateFlyingNotes(); });
        setTimeout(() => { if (window._jzUpdateFlyingNotes) window._jzUpdateFlyingNotes(); }, 120);
        setTimeout(() => { if (window._jzUpdateFlyingNotes) window._jzUpdateFlyingNotes(); }, 460);
      } else if (window._jzUpdateFlyingNotes) {
        window._jzUpdateFlyingNotes();
      }

      if (page === "experience-map" && typeof ExperienceMap3D !== "undefined" && ExperienceMap3D.resize) {
        requestAnimationFrame(() => ExperienceMap3D.resize());
      }
      if (!fromHistory) { try { history.pushState({ page }, "", "#" + page); } catch (e) {} }
    }

    function goToAnchor(idx) {
      const clamped = Math.max(0, Math.min(3, idx));
      if (clamped === state.activeAnchor && state.transT >= 1) return;
      state.activeAnchor = clamped;
      state.transFrom = state.scenePos;
      state.transTo = clamped;
      state.transT = 0;
      state.catTargetX = null;
      state.catTargetZ = null;
      document.querySelectorAll(".anchor-btn").forEach((b) => {
        b.classList.toggle("is-active", Number(b.getAttribute("data-anchor")) === clamped);
      });
    }

    /* ============================================================
       RENDERERS FOR PROJECTS & BLOG PAGES
       ============================================================ */
    /* ============================================================
       PROJECTS PIANO-BOOK INTERACTIVE STAGE (Merry-Go-Round of Life · Verified G minor 3/4)
       ============================================================ */
    const PianoBookStage = (() => {
      // 16 white keys spanning G3 .. A5 so EVERY melody note up to A5 has its own real physical key!
      const WHITE_KEYS = [
        { id: "G3", label: null, bookIdx: -1 },
        { id: "A3", label: null, bookIdx: -1 },
        { id: "B3", label: "Praetor", bookIdx: 0 },
        { id: "C4", label: null, bookIdx: -1 },
        { id: "D4", label: "unprompted", bookIdx: 1 },
        { id: "E4", label: null, bookIdx: -1 },
        { id: "F4", label: "llama-modchip", bookIdx: 2 },
        { id: "G4", label: null, bookIdx: -1 },
        { id: "A4", label: "trnrt", bookIdx: 3 },
        { id: "B4", label: null, bookIdx: -1 },
        { id: "C5", label: "MoodNotes", bookIdx: 4 },
        { id: "D5", label: null, bookIdx: -1 },
        { id: "E5", label: "Upstream", bookIdx: 5 },
        { id: "F5", label: null, bookIdx: -1 },
        { id: "G5", label: null, bookIdx: -1 },
        { id: "A5", label: null, bookIdx: -1 }
      ];

      // True chromatic black keys across G3 .. A5 (no black keys between B-C or E-F)
      const BLACK_KEYS = [
        { id: "Ab3", afterIdx: 0 },
        { id: "Bb3", afterIdx: 1 },
        { id: "Db4", afterIdx: 3 },
        { id: "Eb4", afterIdx: 4 },
        { id: "Fs4", afterIdx: 6 },
        { id: "Ab4", afterIdx: 7 },
        { id: "Bb4", afterIdx: 8 },
        { id: "Db5", afterIdx: 10 },
        { id: "Eb5", afterIdx: 11 },
        { id: "Fs5", afterIdx: 13 },
        { id: "Ab5", afterIdx: 14 }
      ];

      const FREQ = {
        D3: 146.83, Eb3: 155.56, F3: 174.61, Fs3: 185.00,
        G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
        C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99,
        G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
        C5: 523.25, Db5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99,
        G5: 783.99, Ab5: 830.61, A5: 880.00
      };

      // Joe Hisaishi — "Merry-Go-Round of Life" (Howl's Moving Castle)
      // Verified G minor 3/4 main waltz theme:
      // Phrase 1: D4 G4 Bb4 | D5 — D5 | C5 Bb4 A4 | Bb4 — —
      // Phrase 2: G4 Bb4 D5 | G5 — —  | G5 F5 Eb5 | F5 — —
      // Phrase 3: Bb4 D5 F5 | A5 — G5 | F5 E5 F5  | G5 — F5 (E5)
      // Phrase 4: D5 C5 Bb4 | C5 D5 C5 | G4 — A4  | (D7 turnaround back to Phrase 1)
      // Each entry = 1 quarter-note beat in 3/4 waltz (~154 BPM = 390ms/beat)
      const WALTZ_BEATS = [
        // Intro vamp: 2 bars Gm oom-pah-pah
        { lh: ["G3"], rh: [] }, { lh: ["Bb3", "D4"], rh: [] }, { lh: ["Bb3", "D4"], rh: [] },
        { lh: ["G3"], rh: [] }, { lh: ["Bb3", "D4"], rh: [] }, { lh: ["Bb3", "D4"], rh: [] },

        // Bar 1 (Gm): D4 - G4 - Bb4
        { lh: ["G3"], rh: ["D4"] },
        { lh: ["Bb3", "D4"], rh: ["G4"] },
        { lh: ["Bb3", "D4"], rh: ["Bb4"] },

        // Bar 2 (Gm): D5 (2 beats) - D5
        { lh: ["G3"], rh: ["D5"], rhDur: 1.9 },
        { lh: ["Bb3", "D4"], rh: [] },
        { lh: ["Bb3", "D4"], rh: ["D5"] },

        // Bar 3 (Cm): C5 - Bb4 - A4
        { lh: ["C4"], rh: ["C5"] },
        { lh: ["Eb4", "G4"], rh: ["Bb4"] },
        { lh: ["Eb4", "G4"], rh: ["A4"] },

        // Bar 4 (Gm): Bb4 (dotted half)
        { lh: ["G3"], rh: ["Bb4"], rhDur: 2.8 },
        { lh: ["Bb3", "D4"], rh: [] },
        { lh: ["Bb3", "D4"], rh: [] },

        // Bar 5 (Gm): G4 - Bb4 - D5
        { lh: ["G3"], rh: ["G4"] },
        { lh: ["Bb3", "D4"], rh: ["Bb4"] },
        { lh: ["Bb3", "D4"], rh: ["D5"] },

        // Bar 6 (Cm): G5 (dotted half)
        { lh: ["C4"], rh: ["G5"], rhDur: 2.8 },
        { lh: ["Eb4", "G4"], rh: [] },
        { lh: ["Eb4", "G4"], rh: [] },

        // Bar 7 (Cm / F7): G5 - F5 - Eb5
        { lh: ["F3"], rh: ["G5"] },
        { lh: ["A3", "C4"], rh: ["F5"] },
        { lh: ["A3", "C4"], rh: ["Eb5"] },

        // Bar 8 (F7 / Bb): F5 (dotted half)
        { lh: ["F3"], rh: ["F5"], rhDur: 2.8 },
        { lh: ["A3", "C4"], rh: [] },
        { lh: ["A3", "C4"], rh: [] },

        // Bar 9 (Bb): Bb4 - D5 - F5
        { lh: ["Bb3"], rh: ["Bb4"] },
        { lh: ["D4", "F4"], rh: ["D5"] },
        { lh: ["D4", "F4"], rh: ["F5"] },

        // Bar 10 (Dm / A): A5 (2 beats) - G5
        { lh: ["D4"], rh: ["A5"], rhDur: 1.9 },
        { lh: ["F4", "A4"], rh: [] },
        { lh: ["F4", "A4"], rh: ["G5"] },

        // Bar 11 (A7): F5 - E5 - F5
        { lh: ["A3"], rh: ["F5"] },
        { lh: ["Db4", "E4"], rh: ["E5"] },
        { lh: ["Db4", "E4"], rh: ["F5"] },

        // Bar 12 (Dm / Gm): G5 (2 beats) - F5
        { lh: ["G3"], rh: ["G5"], rhDur: 1.9 },
        { lh: ["Bb3", "D4"], rh: [] },
        { lh: ["Bb3", "D4"], rh: ["F5"] },

        // Bar 13 (Cm): E5 - D5 - C5
        { lh: ["C4"], rh: ["E5"] },
        { lh: ["Eb4", "G4"], rh: ["D5"] },
        { lh: ["Eb4", "G4"], rh: ["C5"] },

        // Bar 14 (Cm / Eb): Bb4 - C5 - D5
        { lh: ["Eb3"], rh: ["Bb4"] },
        { lh: ["G3", "Bb3"], rh: ["C5"] },
        { lh: ["G3", "Bb3"], rh: ["D5"] },

        // Bar 15 (D7): C5 - G4 - A4
        { lh: ["D3"], rh: ["C5"] },
        { lh: ["Fs4", "A4"], rh: ["G4"] },
        { lh: ["Fs4", "A4"], rh: ["A4"] },

        // Bar 16 (D7 -> Gm turnaround): A4 held + gentle breath
        { lh: ["D3"], rh: ["A4"], rhDur: 2.2 },
        { lh: ["Fs4", "A4"], rh: [] },
        { lh: ["D4"], rh: [] }
      ];

      let audioCtx = null;
      let isPlaying = false;
      let beatIdx = 0;
      let timerId = null;
      let openBookIdx = -1;
      let keyDefs = [];
      const keyElMap = new Map();
      const keyReleaseTimers = new Map();

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playPianoNote(freq, velocity = 0.22, dur = 1.2) {
        const ac = ensureAudio();
        if (!ac || !freq) return;
        const now = ac.currentTime;
        const master = ac.createGain();
        const filter = ac.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(Math.min(3400, freq * 5.6), now);
        filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.45), now + dur * 0.78);

        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(velocity, now + 0.011);
        master.gain.exponentialRampToValueAtTime(velocity * 0.36, now + 0.24);
        master.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        const osc1 = ac.createOscillator();
        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(freq, now);

        const osc2 = ac.createOscillator();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(freq * 2, now);
        const g2 = ac.createGain();
        g2.gain.setValueAtTime(0.20, now);

        const osc3 = ac.createOscillator();
        osc3.type = "sine";
        osc3.frequency.setValueAtTime(freq * 3, now);
        const g3 = ac.createGain();
        g3.gain.setValueAtTime(0.05, now);

        osc1.connect(filter);
        osc2.connect(g2); g2.connect(filter);
        osc3.connect(g3); g3.connect(filter);
        filter.connect(master);
        master.connect(ac.destination);

        osc1.start(now); osc2.start(now); osc3.start(now);
        osc1.stop(now + dur + 0.05); osc2.stop(now + dur + 0.05); osc3.stop(now + dur + 0.05);
      }

      // Live Western Watercolor Resonance Blooms rising softly into the coastal sky on every note!
      const auraCanvas = document.getElementById("piano-aura-canvas");
      const auraCtx = auraCanvas ? auraCanvas.getContext("2d") : null;
      const wcRipples = [];
      let auraRaf = null;
      const WC_PALETTE = [
        [158, 66, 46],   // muted terracotta
        [75, 114, 146],  // coastal cerulean
        [98, 122, 92],   // sunlit sage
        [182, 138, 72],  // warm ochre
        [124, 92, 108]   // dusk plum
      ];

      function resizeAura() {
        if (!auraCanvas || !auraCtx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        auraCanvas.width = Math.floor(window.innerWidth * dpr);
        auraCanvas.height = Math.floor(window.innerHeight * dpr);
        auraCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function tickAura() {
        if (!auraCtx || wcRipples.length === 0) { auraRaf = null; return; }
        const w = window.innerWidth, h = window.innerHeight;
        auraCtx.clearRect(0, 0, w, h);
        for (let i = wcRipples.length - 1; i >= 0; i--) {
          const r = wcRipples[i];
          r.y += r.vy;
          r.x += Math.sin(r.age * 2.4 + r.seed) * 0.25;
          r.rad += r.grow;
          r.age += 0.016;
          const life = 1 - r.age / r.maxAge;
          if (life <= 0) { wcRipples.splice(i, 1); continue; }
          const alpha = Math.sin(life * Math.PI) * r.peakAlpha;
          const [cr, cg, cb] = r.col;
          const g = auraCtx.createRadialGradient(r.x, r.y, r.rad * 0.15, r.x, r.y, r.rad);
          g.addColorStop(0, `rgba(${cr},${cg},${cb},${(alpha * 0.45).toFixed(3)})`);
          g.addColorStop(0.68, `rgba(${cr},${cg},${cb},${(alpha * 0.85).toFixed(3)})`);
          g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
          auraCtx.fillStyle = g;
          auraCtx.beginPath();
          auraCtx.arc(r.x, r.y, r.rad, 0, Math.PI * 2);
          auraCtx.fill();
        }
        auraRaf = requestAnimationFrame(tickAura);
      }

      function spawnWatercolorRipple(el) {
        if (!auraCanvas || !auraCtx || state.currentPage !== "projects") return;
        if (auraCanvas.width < 10) resizeAura();
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top - 10;
        const col = WC_PALETTE[Math.floor((cx / Math.max(1, window.innerWidth)) * WC_PALETTE.length) % WC_PALETTE.length];
        wcRipples.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy,
          vy: -0.65 - Math.random() * 0.55,
          rad: 14 + Math.random() * 12,
          grow: 0.72 + Math.random() * 0.45,
          age: 0,
          maxAge: 1.55 + Math.random() * 0.65,
          peakAlpha: 0.22 + Math.random() * 0.08,
          col,
          seed: Math.random() * 6.28
        });
        if (!auraRaf) auraRaf = requestAnimationFrame(tickAura);
      }
      window.addEventListener("resize", resizeAura);

      function pressVisualKey(noteId, holdMs = 300) {
        const el = keyElMap.get(noteId);
        if (!el) return;
        el.classList.add("is-pressed");
        spawnWatercolorRipple(el);
        if (keyReleaseTimers.has(noteId)) clearTimeout(keyReleaseTimers.get(noteId));
        keyReleaseTimers.set(noteId, setTimeout(() => {
          el.classList.remove("is-pressed");
        }, holdMs));
      }

      function tickWaltz() {
        if (!isPlaying) return;
        const beat = WALTZ_BEATS[beatIdx % WALTZ_BEATS.length];
        const isDownbeat = beatIdx % 3 === 0;

        beat.lh.forEach((nId) => {
          playPianoNote(FREQ[nId], isDownbeat ? 0.15 : 0.09, isDownbeat ? 1.05 : 0.42);
          pressVisualKey(nId, isDownbeat ? 320 : 195);
        });

        const rhBeats = beat.rhDur || 1;
        beat.rh.forEach((nId) => {
          playPianoNote(FREQ[nId], 0.25, Math.max(0.72, rhBeats * 0.56));
          pressVisualKey(nId, Math.min(920, rhBeats * 310));
        });

        beatIdx = (beatIdx + 1) % WALTZ_BEATS.length;
      }

      function start() {
        if (isPlaying) return;
        isPlaying = true;
        ensureAudio();
        const btn = document.getElementById("piano-cat-btn");
        if (btn) btn.classList.add("is-playing");
        tickWaltz();
        timerId = setInterval(tickWaltz, 390);
      }

      function stop() {
        isPlaying = false;
        if (timerId) { clearInterval(timerId); timerId = null; }
        const btn = document.getElementById("piano-cat-btn");
        if (btn) btn.classList.remove("is-playing");
      }

      function togglePlay() {
        if (isPlaying) stop(); else start();
      }

      function renderBookSpread(idx) {
        const wrap = document.getElementById("book-stand-wrap");
        const spread = document.getElementById("book-spread");
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        const L = (en, zh) => (isZh ? zh : en);
        document.querySelectorAll(".p-white-key").forEach((el) => {
          el.classList.toggle("is-pulled", Number(el.getAttribute("data-book-idx")) === idx);
        });

        if (idx < 0) {
          openBookIdx = -1;
          wrap.classList.remove("is-open");
          return;
        }

        openBookIdx = idx;
        const pageL = String(idx * 2 + 1).padStart(2, "0");
        const pageR = String(idx * 2 + 2).padStart(2, "0");

        if (idx < CURATED_PROJECTS.length) {
          const p = CURATED_PROJECTS[idx];
          spread.innerHTML = `
            <div class="book-page-left">
              <div>
                <div class="book-running-head">
                  <span>${L(`CHAPTER ${p.num}`, `第 ${p.num} 章`)}</span>
                  <span>${L("SELECTED WORK", "精选作品")}</span>
                </div>
                <h2 class="book-title">${p.name}</h2>
                <p class="book-meta">${p.year}</p>
                <p class="book-summary">${L(p.summary, p.summaryZh)}</p>
                <p class="book-ornament" aria-hidden="true">· ❧ ·</p>
              </div>
              <div class="book-actions">
                <span class="book-folio">${L(`p. ${pageL}`, `页 ${pageL}`)}</span>
                <a class="book-link" href="${p.url}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
            <div class="book-page-right">
              <div>
                <div class="book-running-head">
                  <span>XINGHAN PAN</span>
                  <span>${L("NOTES", "手记")}</span>
                </div>
                <p class="book-detail">${L(p.detail, p.detailZh)}</p>
              </div>
              <div class="book-actions">
                <div class="book-ctrl-group">
                  <button type="button" class="book-ctrl-btn" data-book-step="-1">${L("← Prev", "← 上一章")}</button>
                  <button type="button" class="book-ctrl-btn" data-book-step="1">${L("Next →", "下一章 →")}</button>
                  <button type="button" class="book-ctrl-btn" data-book-close="1">${L("Close", "合上")}</button>
                </div>
                <span class="book-folio">${L(`p. ${pageR}`, `页 ${pageR}`)}</span>
              </div>
            </div>
          `;
        } else {
          spread.innerHTML = `
            <div class="book-page-left">
              <div>
                <div class="book-running-head">
                  <span>${L("CHAPTER 06", "第 06 章")}</span>
                  <span>${L("OPEN SOURCE", "开源贡献")}</span>
                </div>
                <h2 class="book-title">${L("Upstream Contributions", "上游开源贡献")}</h2>
                <p class="book-meta">${L("23 MERGED THIRD-PARTY PRs", "23 个第三方 PR 已合并")}</p>
                <p class="book-summary">${L("Merged pull requests across agent frameworks, RAG engines, inference tools, and open curricula.", "在智能体框架、RAG 引擎、推理工具与开放课程中合并的 PR。")}</p>
                <p class="book-ornament" aria-hidden="true">· ❧ ·</p>
              </div>
              <div class="book-actions">
                <span class="book-folio">${L(`p. ${pageL}`, `页 ${pageL}`)}</span>
                <a class="book-link" href="https://github.com/PStarH" target="_blank" rel="noopener noreferrer">PStarH ↗</a>
              </div>
            </div>
            <div class="book-page-right">
              <div>
                <div class="book-running-head">
                  <span>XINGHAN PAN</span>
                  <span>${L("REPOSITORIES", "仓库")}</span>
                </div>
                <div class="book-upstream-list">
                  ${UPSTREAM_PRS.map((u) => `
                    <a class="book-upstream-item" href="${u.url}" target="_blank" rel="noopener noreferrer">
                      <div class="book-upstream-head">
                        <span>${u.repo}</span>
                        <span class="book-upstream-meta">${L(u.meta, u.metaZh)}</span>
                      </div>
                      <p class="book-upstream-note">${L(u.note, u.noteZh)}</p>
                    </a>
                  `).join("")}
                </div>
              </div>
              <div class="book-actions">
                <div class="book-ctrl-group">
                  <button type="button" class="book-ctrl-btn" data-book-step="-1">${L("← Prev", "← 上一章")}</button>
                  <button type="button" class="book-ctrl-btn" data-book-step="1">${L("Next →", "下一章 →")}</button>
                  <button type="button" class="book-ctrl-btn" data-book-close="1">${L("Close", "合上")}</button>
                </div>
                <span class="book-folio">${L(`p. ${pageR}`, `页 ${pageR}`)}</span>
              </div>
            </div>
          `;
        }
        wrap.classList.add("is-open");
      }

      function init() {
        const kb = document.getElementById("piano-keyboard");
        if (!kb) return;
        kb.innerHTML = "";
        keyElMap.clear();

        // Exact IceyOrange/Piano 14 white keys (F2..E4 geometry mapped to playable F3..E5 pitches)
        // Coordinates verbatim from IceyOrange/Piano viewBox="0 559 1440 341"
        const IO_WHITE = [
          { id: "F3", x: 0.0,     w: 97.75,  top: 559.0, notchL: null,   notchR: 99.75,  bookIdx: -1, label: null },
          { id: "G3", x: 101.75,  w: 109.08, top: 562.0, notchL: 99.75,  notchR: 212.82, bookIdx: 0,  label: "Praetor", labelZh: "Praetor", hatch: true },
          { id: "A3", x: 214.82,  w: 107.00, top: 560.5, notchL: 212.82, notchR: 323.82, bookIdx: -1, label: null, paw: true, hatch: true },
          { id: "B3", x: 325.82,  w: 107.00, top: 561.5, notchL: 323.82, notchR: null,   bookIdx: 1,  label: "unprompted", labelZh: "unprompted" },
          { id: "C4", x: 436.82,  w: 108.95, top: 560.5, notchL: null,   notchR: 547.78, bookIdx: 2,  label: "modchip", labelZh: "modchip", hatch: true },
          { id: "D4", x: 549.78,  w: 103.78, top: 563.0, notchL: 547.78, notchR: 655.56, bookIdx: -1, label: null },
          { id: "E4", x: 657.56,  w: 102.00, top: 561.5, notchL: 655.56, notchR: null,   bookIdx: 3,  label: "trnrt", labelZh: "trnrt" },
          { id: "F4", x: 763.56,  w: 94.00,  top: 562.0, notchL: null,   notchR: 859.56, bookIdx: -1, label: null },
          { id: "G4", x: 861.56,  w: 121.00, top: 559.5, notchL: 859.56, notchR: 984.56, bookIdx: 4,  label: "MoodNotes", labelZh: "MoodNotes" },
          { id: "A4", x: 986.56,  w: 116.89, top: 561.5, notchL: 984.56, notchR: 1105.45,bookIdx: -1, label: null },
          { id: "B4", x: 1107.45, w: 86.00,  top: 561.5, notchL: 1105.45,notchR: null,   bookIdx: 5,  label: "Upstream", labelZh: "开源" },
          { id: "C5", x: 1197.45, w: 88.00,  top: 560.5, notchL: null,   notchR: 1287.45,bookIdx: -1, label: null },
          { id: "D5", x: 1289.45, w: 83.95,  top: 559.9, notchL: 1287.45,notchR: 1375.40,bookIdx: -1, label: null },
          { id: "E5", x: 1377.40, w: 62.60,  top: 563.5, notchL: 1375.40,notchR: null,   bookIdx: -1, label: null }
        ];

        // Exact IceyOrange/Piano 10 bottom negative-space black keys (width 55, y=680..900)
        const IO_BLACK = [
          { id: "Fs3", cx: 99.75 },
          { id: "Ab3", cx: 212.82 },
          { id: "Bb3", cx: 323.82 },
          { id: "Db4", cx: 547.78 },
          { id: "Eb4", cx: 655.56 },
          { id: "Fs4", cx: 859.56 },
          { id: "Ab4", cx: 984.56 },
          { id: "Bb4", cx: 1105.45 },
          { id: "Db5", cx: 1287.45 },
          { id: "Eb5", cx: 1375.40 }
        ];

        const HALF_BK = 28.5; // Half-width of bottom negative-space black key cutout (~57px including hand-drawn seam)
        keyDefs = IO_WHITE;
        const NOTCH_Y = 680;  // Exact y where inverted bottom black keys begin (height 220 down to y=900)
        const BOT_Y = 900;

        // Build organic hand-drawn inverted white key SVG path (wide at top y=559..680, notched inward at bottom y=680..900!)
        function buildInvertedKeyPath(k, idx) {
          const xL = k.x;
          const xR = k.x + k.w;
          const tY = k.top;
          const w1 = ((idx * 7) % 5) - 2;      // subtle ±2px hand-drawn ink wobble
          const w2 = (((idx * 11) % 5) - 2);
          const bL = k.notchL !== null ? Math.max(xL + 2, k.notchL + HALF_BK) : xL;
          const bR = k.notchR !== null ? Math.min(xR - 2, k.notchR - HALF_BK) : xR;
          const midTopX = (xL + xR) * 0.5;
          const midTopY = tY + (idx % 2 === 0 ? -1.8 : 1.6);

          let d = `M ${(xL + 3).toFixed(1)},${(tY + 4).toFixed(1)} `;
          // Slightly hand-drawn top edge
          d += `Q ${midTopX.toFixed(1)},${midTopY.toFixed(1)} ${(xR - 3).toFixed(1)},${(tY + 3 + w1 * 0.5).toFixed(1)} `;
          // Upper-right side down to notch or bottom
          if (k.notchR !== null) {
            d += `Q ${(xR + w2 * 0.4).toFixed(1)},${((tY + NOTCH_Y) * 0.5).toFixed(1)} ${(xR - 1).toFixed(1)},${(NOTCH_Y - 4).toFixed(1)} `;
            d += `Q ${(xR - 1).toFixed(1)},${(NOTCH_Y + 2).toFixed(1)} ${(bR + 4).toFixed(1)},${(NOTCH_Y + 2 + w1 * 0.4).toFixed(1)} `;
            d += `Q ${(bR - 1).toFixed(1)},${(NOTCH_Y + 3).toFixed(1)} ${(bR - 0.5).toFixed(1)},${(NOTCH_Y + 12).toFixed(1)} `;
            d += `Q ${(bR + w1 * 0.5).toFixed(1)},${((NOTCH_Y + BOT_Y) * 0.5).toFixed(1)} ${bR.toFixed(1)},${BOT_Y} `;
          } else {
            d += `Q ${(xR + w2 * 0.4).toFixed(1)},${((tY + BOT_Y) * 0.5).toFixed(1)} ${xR.toFixed(1)},${BOT_Y} `;
          }
          // Bottom edge
          d += `L ${bL.toFixed(1)},${BOT_Y} `;
          // Lower-left side up around left notch if present
          if (k.notchL !== null) {
            d += `Q ${(bL + w2 * 0.5).toFixed(1)},${((NOTCH_Y + BOT_Y) * 0.5).toFixed(1)} ${(bL + 0.5).toFixed(1)},${(NOTCH_Y + 12).toFixed(1)} `;
            d += `Q ${(bL + 1).toFixed(1)},${(NOTCH_Y + 2).toFixed(1)} ${(xL + 4).toFixed(1)},${(NOTCH_Y + 2 - w2 * 0.4).toFixed(1)} `;
            d += `Q ${(xL + 1).toFixed(1)},${(NOTCH_Y + 1).toFixed(1)} ${(xL + 1).toFixed(1)},${(NOTCH_Y - 5).toFixed(1)} `;
            d += `Q ${(xL + w1 * 0.4).toFixed(1)},${((tY + NOTCH_Y) * 0.5).toFixed(1)} ${(xL + 3).toFixed(1)},${(tY + 4).toFixed(1)} Z`;
          } else {
            d += `Q ${(xL + w1 * 0.4).toFixed(1)},${((tY + BOT_Y) * 0.5).toFixed(1)} ${(xL + 3).toFixed(1)},${(tY + 4).toFixed(1)} Z`;
          }
          return d;
        }

        const NS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(NS, "svg");
        svg.setAttribute("class", "io-piano-svg");
        svg.setAttribute("viewBox", "0 556 1440 344");
        svg.setAttribute("preserveAspectRatio", "xMidYMax meet");

        // Solid #001A48 deep-navy base forming the exact key gaps and bottom black-key cutouts
        const bgRect = document.createElementNS(NS, "rect");
        bgRect.setAttribute("x", "0");
        bgRect.setAttribute("y", "556");
        bgRect.setAttribute("width", "1440");
        bgRect.setAttribute("height", "344");
        bgRect.setAttribute("fill", "#001A48");
        svg.appendChild(bgRect);

        function syncPulledKeys() {
          svg.querySelectorAll(".io-key-group[data-book-idx]").forEach((el) => {
            el.classList.toggle("is-pulled", Number(el.getAttribute("data-book-idx")) === openBookIdx);
          });
        }

        // Render all 14 organic warm-ivory (#FEF6E4) hand-drawn white keys
        IO_WHITE.forEach((k, idx) => {
          const g = document.createElementNS(NS, "g");
          g.setAttribute("class", "io-key-group");
          g.setAttribute("data-note", k.id);
          g.setAttribute("role", "button");
          g.setAttribute("tabindex", "0");
          g.setAttribute("aria-label", k.label ? `${k.label} (${k.id})` : k.id);
          if (k.bookIdx >= 0) g.setAttribute("data-book-idx", String(k.bookIdx));

          const vis = document.createElementNS(NS, "g");
          vis.setAttribute("class", "io-key-visual");

          const path = document.createElementNS(NS, "path");
          path.setAttribute("d", buildInvertedKeyPath(k, idx));
          path.setAttribute("fill", "#FEF6E4");
          vis.appendChild(path);

          // Authentic IceyOrange fine vertical hand-drawn sketch hatch strokes (#1B2341) on G2, A2, C3
          if (k.hatch) {
            const hx = k.x + k.w * 0.5;
            const hatch = document.createElementNS(NS, "path");
            hatch.setAttribute("d", `M ${(hx - 14).toFixed(1)},858 L ${(hx - 13).toFixed(1)},886 M ${(hx - 7).toFixed(1)},864 L ${(hx - 6.5).toFixed(1)},889 M ${(hx + 4).toFixed(1)},860 L ${(hx + 3.5).toFixed(1)},887`);
            hatch.setAttribute("stroke", "#1B2341");
            hatch.setAttribute("stroke-width", "1.4");
            hatch.setAttribute("stroke-linecap", "round");
            hatch.setAttribute("opacity", "0.35");
            vis.appendChild(hatch);
          }

          // Authentic IceyOrange warm paw-print eighth-note accent on A2 (#784F2A, #AC6833, #BA9C67)
          if (k.paw) {
            const px = k.x + k.w * 0.5;
            const pawG = document.createElementNS(NS, "g");
            pawG.innerHTML = `
              <ellipse cx="${px}" cy="642" rx="11" ry="8.5" fill="#AC6833" opacity="0.88" transform="rotate(-14 ${px} 642)"/>
              <circle cx="${px - 10}" cy="628" r="3.6" fill="#784F2A" opacity="0.85"/>
              <circle cx="${px - 1}" cy="624" r="3.8" fill="#784F2A" opacity="0.85"/>
              <circle cx="${px + 8}" cy="627" r="3.5" fill="#784F2A" opacity="0.85"/>
              <path d="M ${px + 9},639 L ${px + 9},596 Q ${px + 22},602 ${px + 20},614" fill="none" stroke="#784F2A" stroke-width="2.4" stroke-linecap="round"/>
            `;
            vis.appendChild(pawG);
          }

          // Clean handwritten-style project label right near the top of the key (matching IceyOrange C3/G3/B3 labels!)
          if (k.label) {
            const txt = document.createElementNS(NS, "text");
            txt.setAttribute("class", "io-key-label");
            txt.setAttribute("x", (k.x + k.w * 0.5).toFixed(1));
            txt.setAttribute("y", (k.top + 48).toFixed(1));
            txt.setAttribute("text-anchor", "middle");
            txt.textContent = k.label;
            vis.appendChild(txt);

            const dot = document.createElementNS(NS, "circle");
            dot.setAttribute("cx", (k.x + k.w * 0.5).toFixed(1));
            dot.setAttribute("cy", (k.top + 66).toFixed(1));
            dot.setAttribute("r", "2.6");
            dot.setAttribute("fill", "#A6432B");
            dot.setAttribute("opacity", "0.72");
            vis.appendChild(dot);
          }

          g.appendChild(vis);
          g.addEventListener("click", () => {
            playPianoNote(FREQ[k.id], 0.25, 1.25);
            pressVisualKey(k.id, 240);
            if (k.bookIdx >= 0) {
              const nextOpen = (openBookIdx === k.bookIdx) ? -1 : k.bookIdx;
              renderBookSpread(nextOpen);
              syncPulledKeys();
            }
          });
          svg.appendChild(g);
          keyElMap.set(k.id, g);
        });

        // Render all 10 bottom negative-space black-key interactive hit areas (y=680..900, width=55)
        IO_BLACK.forEach((bk) => {
          const hit = document.createElementNS(NS, "rect");
          hit.setAttribute("class", "io-black-hit");
          hit.setAttribute("x", (bk.cx - 27.5).toFixed(1));
          hit.setAttribute("y", String(NOTCH_Y));
          hit.setAttribute("width", "55");
          hit.setAttribute("height", String(BOT_Y - NOTCH_Y));
          hit.setAttribute("rx", "4");
          hit.setAttribute("role", "button");
          hit.setAttribute("aria-label", bk.id);
          hit.addEventListener("click", (e) => {
            e.stopPropagation();
            playPianoNote(FREQ[bk.id], 0.22, 1.0);
            pressVisualKey(bk.id, 220);
          });
          svg.appendChild(hit);
          keyElMap.set(bk.id, hit);
        });

        kb.appendChild(svg);

        const catBtn = document.getElementById("piano-cat-btn");
        if (catBtn) catBtn.addEventListener("click", togglePlay);

        const spread = document.getElementById("book-spread");
        if (spread) {
          spread.addEventListener("click", (e) => {
            const closeBtn = e.target.closest("[data-book-close]");
            if (closeBtn) {
              renderBookSpread(-1);
              syncPulledKeys();
              return;
            }
            const stepBtn = e.target.closest("[data-book-step]");
            if (stepBtn) {
              const delta = Number(stepBtn.getAttribute("data-book-step"));
              const next = (openBookIdx + delta + 6) % 6;
              const matchKey = IO_WHITE.find((k) => k.bookIdx === next);
              if (matchKey) { playPianoNote(FREQ[matchKey.id], 0.22, 1.1); pressVisualKey(matchKey.id, 250); }
              renderBookSpread(next);
              syncPulledKeys();
            }
          });
        }
      }

      function refreshLang() {
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        keyDefs.forEach((k) => {
          if (!k.label) return;
          const g = keyElMap.get(k.id);
          if (!g) return;
          const lbl = g.querySelector(".io-key-label");
          const text = isZh ? (k.labelZh || k.label) : k.label;
          if (lbl) lbl.textContent = text;
          g.setAttribute("aria-label", `${text} (${k.id})`);
        });
        if (openBookIdx >= 0) renderBookSpread(openBookIdx);
      }

      return { init, start, stop, togglePlay, renderBookSpread, refreshLang };
    })();

    function renderProjectsPage() {
      PianoBookStage.init();
    }

    const RIBBON_SHORT_TITLES = [
      "去掉前端的 AI 味",
      "NVIDIA Nemotron",
      "DeepSeek Engram",
      "DeepSeek mHC",
      "LangChain 漏洞深思",
      "Google Titans"
    ];

    function setBlogBookOpen(open) {
      const m = document.getElementById("blog-book-modal");
      if (!m) return;
      m.classList.toggle("is-open", !!open);
    }

    const BOARD_ARCHIVE_ITEMS = [
      { tag: "arXiv · 2025", title: "RWKV-7 & Expressive State Evolution", desc: "Linear-time sequence modeling research co-authored in the RWKV ecosystem.", url: "https://arxiv.org/abs/2502.15485", tilt: "-2.1deg" },
      { tag: "arXiv · 2025", title: "Scaling Linear-Attention Architectures", desc: "Empirical findings on long-context state tracking without quadratic KV bottlenecks.", url: "https://arxiv.org/abs/2502.14620", tilt: "1.9deg" },
      { tag: "In-Site Essay", title: "去掉前端的“AI 味”：实战原则", desc: "按功能型 UI、官网文档、艺术叙事与排版四维度拆解“删除权”。", articleId: "removing-ai-slop", tilt: "-1.4deg" },
      { tag: "GitHub · PStarH", title: "35 Repos · 141 Merged PRs", desc: "23 upstream PRs across 9 open-source projects, plus local-first agent tools.", url: "https://github.com/PStarH", tilt: "2.3deg" },
      { tag: "Medium · Archive", title: "All Essays on @sampan090611", desc: "Long-form architectural breakdowns of DeepSeek, Titans, Nemotron, Vue Vapor & Claude Code.", url: "https://medium.com/@sampan090611", tilt: "-1.8deg" },
      { tag: "ORCID Record", title: "0009-0006-7115-4981", desc: "Verified academic publication & open-research identifier.", url: "https://orcid.org/0009-0006-7115-4981", tilt: "1.5deg" }
    ];

    const BLOG_FULL_CATALOG = [
      { id: "ai-slop", tab: "craft", kind: "Blog · 01", short: "去掉前端AI味", articleId: "removing-ai-slop", title: "去掉前端的“AI 味”：高频用 AI 写界面的实战原则", desc: "功能型 UI、文档站、艺术叙事站与底层排版的“删除权”。" },
      { id: "nemotron", tab: "arch", kind: "Medium", short: "Nemotron Hybrid", title: "NVIDIA’s Nemotron and the Hybrid Transformer–Mamba Moment", desc: "Interleaving Transformer attention with Mamba state-space blocks.", url: "https://medium.com/@sampan090611/nvidias-nemotron-and-the-hybrid-transformer-mamba-moment-bca35bb096c2" },
      { id: "engram", tab: "arch", kind: "Medium", short: "DeepSeek Engram", title: "DeepSeek Engram Explained: Conditional Memory & O(1) Lookups", desc: "Conditional Memory, U-shaped sparsity scaling, and PCIe prefetching.", url: "https://medium.com/@sampan090611/deepseek-engram-explained-how-conditional-memory-and-o-1-lookups-fix-llm-amnesia-50fce3937bb8" },
      { id: "mhc", tab: "arch", kind: "Medium", short: "DeepSeek mHC", title: "DeepSeek mHC Explained: Manifold-Constrained Hyper-Connections", desc: "Manifold constraints + TileLang kernel fusion for stable 27B training.", url: "https://medium.com/@sampan090611/deepseek-mhc-explained-how-manifold-constrained-hyper-connections-redefine-residual-connections-in-2902b6cdaea3" },
      { id: "titans", tab: "arch", kind: "Medium", short: "Google Titans", title: "Google Created the Transformer. Now, With ‘Titans,’ They Might Finally Kill It", desc: "Test-time memorization, the surprise metric, vs. RWKV & Mamba.", url: "https://medium.com/@sampan090611/google-created-the-transformer-now-with-titans-they-might-finally-kill-it-a136caad9751" },
      { id: "langchain", tab: "agents", kind: "Medium", short: "LangChain Sec", title: "A Critical Vulnerability, and a Deeper Problem: LangChain & LLM Frameworks", desc: "Why LLM output is untrusted input and minimal abstractions win.", url: "https://medium.com/@sampan090611/a-critical-vulnerability-and-a-deeper-problem-what-the-langchain-incident-reveals-about-llm-5ede3fa96086" },
      { id: "claudecode", tab: "agents", kind: "Medium", short: "Claude Subagent", title: "Experiences on Claude Code’s Subagent and Little Tips", desc: "Field notes on delegating tasks, context boundaries, and avoiding drift.", url: "https://medium.com/@sampan090611/experiences-on-claude-codes-subagent-and-little-tips-for-using-claude-code-c4759cd375a7" },
      { id: "vue-vapor", tab: "craft", kind: "Medium", short: "Vue 3.6 Vapor", title: "Vue 3.6 Vapor Mode: Opening the Virtual-DOM-Free Era", desc: "Compiling templates directly to fine-grained DOM operations.", url: "https://medium.com/@sampan090611/vue-3-6-vapor-mode-opening-virtual-dom-era-dfd10023cd05" },
      { id: "rwkv7", tab: "papers", kind: "arXiv", short: "RWKV-7 Paper", title: "RWKV-7 & Expressive State Evolution (arXiv:2502.15485)", desc: "Linear-time sequence modeling research in the RWKV ecosystem.", url: "https://arxiv.org/abs/2502.15485" },
      { id: "rwkv-scale", tab: "papers", kind: "arXiv", short: "Linear Attn", title: "Scaling Linear-Attention Architectures (arXiv:2502.14620)", desc: "Empirical findings on long-context state tracking without quadratic KV.", url: "https://arxiv.org/abs/2502.14620" }
    ];

    const SCRAPBOOK_ITEMS = [
      {
        theme: 2, kindEn: "Blog · 21", kindZh: "站内长文 · 21",
        titleEn: "An AI Agent Shouldn't Spend the Same Effort on Everything",
        titleZh: "AI Agent 不应该为每件事花同样的力气",
        descEn: "Separate permission from effort, scale verification to the cost of being wrong, and count human attention as a real expense.",
        descZh: "权限与努力分开，验证按代价分配，人的注意力也要计入成本。",
        url: "/blog/proportional-effort-for-agents/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 20", kindZh: "站内长文 · 20",
        titleEn: "A Few Judgments on Where AI Technology Stands",
        titleZh: "我对现阶段 AI 技术发展的几个判断",
        descEn: "Foundation models, understanding intelligence, programming education, and what matters once implementation turns cheap.",
        descZh: "基础模型、理解智能、编程教育，以及实现变便宜之后什么才更重要。",
        url: "/blog/judgments-on-ai-progress/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 19", kindZh: "站内长文 · 19",
        titleEn: "How AI Changed My Life",
        titleZh: "AI 是怎么改变我的生活的",
        descEn: "From desktop pets and a shouting penguin to how I learn — and why not every minute needs to be efficient.",
        descZh: "从远程桌宠、喊 SIU 的企鹅，到学习方式的变化；以及为什么不必把每一分钟都变得高效。",
        url: "/blog/how-ai-changed-my-life/index.html"
      },
      {
        theme: 2, kindEn: "Blog · 18", kindZh: "站内长文 · 18",
        titleEn: "If Technology Could Truly Liberate Us",
        titleZh: "如果技术真的能够解放人",
        descEn: "Productivity, the unknown, and why some things between people I still want to face myself.",
        descZh: "生产力、未知性，以及有些人与人之间的事，我仍希望亲自面对。",
        url: "/blog/if-technology-liberates/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 17", kindZh: "站内长文 · 17",
        titleEn: "When Code Gets Easier to Write, What Is Worth Writing?",
        titleZh: "当代码越来越容易写，什么才值得写？",
        descEn: "When execution grows cheap, noticing that three clicks were never necessary becomes the scarce skill.",
        descZh: "当实现成本不断下降，能意识到「原来那三次点击并不必要」反而成了稀缺的判断力。",
        url: "/blog/what-is-worth-writing/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 16", kindZh: "站内长文 · 16",
        titleEn: "Repairing a Network With an AI: 142 Outages, Five Controls, One PPPoE Boundary",
        titleZh: "让 AI 陪我修一次网：每 3 分 44 秒断 15 秒，最后定位到 PPPoE 会话",
        descEn: "137 monitored WAN outages plus 5 low-frequency controls, independent system tools, Clash-off and 2.4G/5G comparisons, and ONT read-only pages that narrowed the fault to the PPPoE session layer.",
        descZh: "137 段主监测 + 5 段低频对照，独立系统工具、退出 Clash 与 2.4G/5G 对照，加上光猫只读页面与预测窗口 Ping，把故障收窄到 PPPoE 会话层。",
        url: "/blog/ai-network-pppoe/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 15", kindZh: "站内长文 · 15",
        titleEn: "HTTP 200, 1/30: Same-Budget Replay Is Not Answer Reproduction",
        titleZh: "HTTP 200，1/30：同预算 replay 不是回答复现",
        descEn: "Transport success, trace completeness, semantic equivalence, and exact answer reproduction are different layers; 1/30 is not 24/30.",
        descZh: "transport success、trace completeness、semantic equivalence、exact answer reproduction 不是一层；1/30 也不是 24/30。",
        url: "/blog/answer-reproduction/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 14", kindZh: "站内长文 · 14",
        titleEn: "Precision n/a: 40.4% Fewer Frozen Chars, Zero True Positives",
        titleZh: "精确率 n/a：省下 40.4% 的分数卡，一个真阳性都没有",
        descEn: "An archive replay where aggregation hid the denominator: 244/646 failed checkpoints came from eventually resolved runs, and precision was undefined.",
        descZh: "archive replay 里聚合掩盖了分母：244/646 failed checkpoints 来自最终 resolved runs，precision 实际是 n/a。",
        url: "/blog/precision-na/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 13", kindZh: "站内长文 · 13",
        titleEn: "A Recovered Repository Is Not the Current HEAD",
        titleZh: "仓库恢复出来了，不等于它就是当前 HEAD",
        descEn: "Recovered baselines can pass local tests while lacking VCS attestation; byte integrity, authenticity, provenance, trusted time, transparency and custody are different claims.",
        descZh: "恢复基线可以通过本地测试，却没有 VCS attestation；字节完整性、真实性、来源、可信时间、透明性和托管是不同的主张。",
        url: "/blog/recovered-tree-not-head/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 12", kindZh: "站内长文 · 12",
        titleEn: "A Receipt Does Not Prove It Tested the Final Code",
        titleZh: "有 receipt，不等于它验证了最终代码",
        descEn: "A paired trajectory audit found exact exits and checkpoints, but most binary receipts were stale at the final digest and 95 final patches sat outside the recorded step sequence.",
        descZh: "paired trajectory 审计有 exact exit/checkpoint，但大多数 binary receipt 在 final digest 过期，95 个 final patch 不在 recorded step sequence 内。",
        url: "/blog/receipt-not-at-terminal/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 11", kindZh: "站内长文 · 11",
        titleEn: "The PR Can Be Right and the Bot Can Still Close It",
        titleZh: "PR 是对的，机器人还是关了它",
        descEn: "Assignment gates, action_required checks and real code failures are different delivery states; the evidence has to keep them separate.",
        descZh: "assignment gate、action_required 和真实代码失败是三种不同的交付状态，证据必须把它们分开。",
        url: "/blog/process-gate-pr/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 08", kindZh: "站内长文 · 08",
        titleEn: "HTTP 200, stop, and Still Wrong: Budget as Censor",
        titleZh: "停止符不是正确性：HTTP 200、finish_reason=stop、答案仍然错",
        descEn: "A 492-call probe where low reasoning budgets produced silent-wrong answers with successful transport semantics; saturation is a censor, not a cost knob.",
        descZh: "492 次调用里，低 reasoning budget 在 HTTP 200 与 stop 下产出静默错误；饱和是 censor，不是 cost knob。",
        url: "/blog/budget-as-censor/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 09", kindZh: "站内长文 · 09",
        titleEn: "Simulate the Stability Rule Before the Experiment",
        titleZh: "先模拟你的稳定性规则：100% UNSTABLE 不是数据，是设计",
        descEn: "A 2,000-panel simulation showed the legacy 20pp/3-run rule calling every null panel UNSTABLE; the χ² replacement was often NOT_ASSESSABLE.",
        descZh: "2,000 个模拟 panel 显示，20pp/3-run 规则把 null 全部判为 UNSTABLE；χ² 替代又大量 NOT_ASSESSABLE。",
        url: "/blog/stability-rule-simulation/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 10", kindZh: "站内长文 · 10",
        titleEn: "Alpha Can Ship Locally; Public Release Still NO-GO",
        titleZh: "Alpha 可以发，公开发布仍然 NO-GO",
        descEn: "158 tests, Apache-2.0, reproducible tarball, and a 50/50 manifest — yet trusted time, transparency and revocation keep the public gate closed.",
        descZh: "158 tests、Apache-2.0、reproducible tarball 与 50/50 manifest，但 trusted time、transparency 与 revocation 让 public gate 仍 NO-GO。",
        url: "/blog/alpha-vs-public-gate/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 02", kindZh: "站内长文 · 02",
        titleEn: "After the Green: Five Verification Surfaces a First Fix Misses",
        titleZh: "测试全绿之后：第一版修复最容易漏掉的五个验证面",
        descEn: "Schema topology, input scale, transport semantics, business semantics and rendering constraints: five cases where a green signal was not verification.",
        descZh: "schema 拓扑、输入规模、传输语义、业务语义和渲染约束：五个“测试全绿但验证没完成”的案例。",
        url: "/blog/hidden-regressions/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 03", kindZh: "站内长文 · 03",
        titleEn: "When a Benchmark Cannot Prove Speedup, Do Not Announce It",
        titleZh: "基准测试跑不出结论时，先别宣布加速",
        descEn: "Time-boxed workers, unaggregated passes, excluded scheduler RSS and a refused pressure run: the evidence was plumbing, not speedup.",
        descZh: "time-boxed workers、未汇总的 passes、被排除的 scheduler RSS，以及一次拒绝启动的压力实验：证据只到测量管线，不到加速。",
        url: "/blog/benchmark-inconclusive/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 04", kindZh: "站内长文 · 04",
        titleEn: "A Signature Proves Bytes, Not Identity or Time",
        titleZh: "签名证明字节没变，不证明是谁、也不证明何时",
        descEn: "HMAC verifiers can forge; Ed25519 adds public verification, but identity, trusted time, revocation, transparency and same-UID isolation remain outside the proof.",
        descZh: "HMAC 验证者可以伪造；Ed25519 增加公钥验证，但身份、可信时间、撤销、透明日志和 same-UID 隔离仍不在证明内。",
        url: "/blog/signature-not-identity/index.html"
      },
      {
        theme: 1, kindEn: "Blog · 05", kindZh: "站内长文 · 05",
        titleEn: "Repeated Owners Are Not Duplicate Unique Keys",
        titleZh: "重复 owner 组不等于唯一键冲突",
        descEn: "QBank's 20,430 / 25,859 repeated-owner groups looked like 20k unique-key conflicts. The full scan found zero; the real blocker was review-gate key semantics.",
        descZh: "QBank 的 20,430 / 25,859 个 repeated-owner groups 曾被看成 20k 个唯一键冲突；全量扫描后真冲突是 0，真正挡住索引的是 review-gate 的键语义。",
        url: "/blog/unique-index-20k-duplicates/index.html"
      },
      {
        theme: 0, kindEn: "Blog · 06", kindZh: "站内长文 · 06",
        titleEn: "Does a Mechanism Survive a Change of Model?",
        titleZh: "一个模型上的机制，换个模型还成立吗？",
        descEn: "PI-RSI CRP-5 replication: the completed-arm result held, the mid-expression boundary fell from 4/6 to 0/6 and 1/6, and the exact-arm guard failed. Unstable, not universal.",
        descZh: "PI-RSI CRP-5 复跑：completed 结果稳定，mid-expression 边界从 4/6 掉到 0/6、1/6，exact-arm guard 也失败。结论是不稳定，不是普遍机制。",
        url: "/blog/one-model-is-not-a-mechanism/index.html"
      },
      {
        theme: 2, kindEn: "Blog · 07", kindZh: "站内长文 · 07",
        titleEn: "Removing AI Taste Means Reattaching Judgment to Evidence",
        titleZh: "去 AI 味，不是把话说得像人：是把判断重新绑回证据",
        descEn: "A polished bilingual research PDF had zero canonical evidence and an UNKNOWN result, yet was delivered as a report. The problem was not prose style.",
        descZh: "一份排版完整的双语研究 PDF，source inventory 为 0、研究结果为 UNKNOWN，却被当成报告交付。问题不是文风，而是产出与事实断开了。",
        url: "/blog/de-ai-taste/index.html"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "NVIDIA’s Nemotron and the Hybrid Transformer–Mamba Moment",
        titleZh: "NVIDIA Nemotron 与 Transformer–Mamba 混合架构时刻",
        descEn: "Architectural breakdown of interleaving Transformer attention with Mamba state-space blocks and the real stability cost of going hybrid.",
        descZh: "深入拆解注意力机制与 Mamba 状态空间模块交错排布的设计取舍，以及混合架构背后的真实训练稳定性代价。",
        url: "https://medium.com/@sampan090611/nvidias-nemotron-and-the-hybrid-transformer-mamba-moment-bca35bb096c2"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "DeepSeek Engram Explained: How Conditional Memory and O(1) Lookups Fix LLM Amnesia",
        titleZh: "DeepSeek Engram 详解：条件记忆与 O(1) 查表如何治好模型失忆",
        descEn: "Deep dive into Conditional Memory, U-shaped sparsity scaling, multi-head hashing, and PCIe host-memory prefetching.",
        descZh: "从条件记忆、U 型稀疏缩放规律到多头哈希与 PCIe 主存预取，拆解把记忆与计算解耦的新效率轴。",
        url: "https://medium.com/@sampan090611/deepseek-engram-explained-how-conditional-memory-and-o-1-lookups-fix-llm-amnesia-50fce3937bb8"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "DeepSeek mHC Explained: How Manifold-Constrained Hyper-Connections Redefine Residual Connections in LLMs",
        titleZh: "DeepSeek mHC 详解：流形约束超连接如何重构残差流",
        descEn: "Why widening residual streams breaks standard scaling, and how manifold constraints + TileLang kernel fusion keep 27B training stable.",
        descZh: "为什么拓宽残差流会击穿标准缩放，以及流形约束配合 TileLang 算子融合如何稳住 27B 规模训练。",
        url: "https://medium.com/@sampan090611/deepseek-mhc-explained-how-manifold-constrained-hyper-connections-redefine-residual-connections-in-2902b6cdaea3"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Google Created the Transformer. Now, With ‘Titans,’ They Might Finally Kill It",
        titleZh: "Google 发明了 Transformer，如今正用 Titans 亲手打破它",
        descEn: "Technical dive into test-time memorization, the surprise metric, and how Titans compares against RWKV, Mamba, and Transformers.",
        descZh: "解析测试时记忆更新与“惊奇度”指标，横向对比 Titans 与 RWKV、Mamba 及经典 Transformer 的边界。",
        url: "https://medium.com/@sampan090611/google-created-the-transformer-now-with-titans-they-might-finally-kill-it-a136caad9751"
      },
      {
        theme: 1, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "A Critical Vulnerability, and a Deeper Problem: What the LangChain Incident Reveals About LLM Frameworks",
        titleZh: "一场严重漏洞与更深的问题：LangChain 事件揭示了什么",
        descEn: "Why LLM output is always untrusted input, and why explicit data flow and minimal abstractions beat over-abstracted agent frameworks.",
        descZh: "为什么大模型输出永远是不可信输入，以及显式数据流与克制抽象为何胜过过度封装的智能体框架。",
        url: "https://medium.com/@sampan090611/a-critical-vulnerability-and-a-deeper-problem-what-the-langchain-incident-reveals-about-llm-5ede3fa96086"
      },
      {
        theme: 1, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Experiences on Claude Code’s Subagent and Little Tips for Using Claude Code",
        titleZh: "Claude Code 子智能体实战手记与避坑指南",
        descEn: "Practical field notes on delegating tasks to Claude Code subagents, managing context boundaries, and avoiding drift.",
        descZh: "记录用 Claude Code 子智能体拆分复杂任务、隔离上下文边界与防止多轮漂移的一线经验。",
        url: "https://medium.com/@sampan090611/experiences-on-claude-codes-subagent-and-little-tips-for-using-claude-code-c4759cd375a7"
      },
      {
        theme: 2, kindEn: "Blog · 01", kindZh: "站内长文 · 01", articleId: "removing-ai-slop",
        titleEn: "Removing the “AI Slop” from Frontend: Practical UI Principles",
        titleZh: "去掉前端的“AI 味”：高频用 AI 写界面的实战原则",
        descEn: "Four dimensions—functional UI, docs, narrative sites, and typography—for exercising editorial deletion when iterating interfaces with AI.",
        descZh: "按功能型 UI、官网文档站、艺术叙事站与底层排版四个维度，拆解高频用 AI 迭代前端时真正能落地的实战原则与“删除权”。"
      },
      {
        theme: 2, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Vue 3.6 Vapor Mode: Opening the Virtual-DOM-Free Era",
        titleZh: "Vue 3.6 Vapor 模式：迈向无虚拟 DOM 的细粒度时代",
        descEn: "How Vue 3.6 Vapor Mode compiles templates directly to fine-grained DOM operations without Virtual DOM overhead.",
        descZh: "解析 Vue 3.6 Vapor 模式如何跳过虚拟 DOM 对比，将模板直接编译为细粒度原生 DOM 更新指令。",
        url: "https://medium.com/@sampan090611/vue-3-6-vapor-mode-opening-virtual-dom-era-dfd10023cd05"
      },
      {
        theme: 1, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Why Retrying an AI Agent’s External Action Is Unsafe",
        titleZh: "为什么重试智能体的外部动作是不安全的",
        descEn: "A timeout is not a failure state for agent side effects. The safe control plane needs durable action identity, fenced leases, outcome queries and signed evidence.",
        descZh: "对智能体的外部副作用来说，超时并不等于失败；安全控制面需要持久化动作标识、带栅栏的租约、结果查询与签名凭证。",
        url: "https://medium.com/@sampan090611/why-retrying-an-ai-agents-external-action-is-unsafe-d3eaed4e3d70"
      },
      {
        theme: 1, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Inside Codex CLI: The Performance Tricks OpenAI’s Technical Staff Actually Use",
        titleZh: "深入 Codex CLI：OpenAI 技术团队真正在用的性能技巧",
        descEn: "Why append-only, prefix-stable prompts preserve cache hits — plus typed tools, compaction and stateless requests that keep long agent runs fast.",
        descZh: "解释只追加、前缀稳定的提示结构如何命中缓存，以及类型化工具、上下文压缩与无状态请求如何避免长任务越跑越慢。",
        url: "https://medium.com/@sampan090611/inside-codex-cli-the-performance-tricks-openais-technical-staff-actually-use-to-make-coding-44df483aca8c"
      },
      {
        theme: 2, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Product Taste Is About Protecting Attention",
        titleZh: "产品品味，本质是保护注意力",
        descEn: "Attention as the shared constraint for LLMs and people — and why product taste is the discipline of deciding what deserves focus.",
        descZh: "把注意力同时视为大模型与人的稀缺资源，以此论证产品品味就是决定什么值得被关注的取舍能力。",
        url: "https://medium.com/@sampan090611/product-taste-is-about-protecting-attention-3be78517d24b"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Huawei’s AI Gambit: The Ambition of Ascend and Pangu",
        titleZh: "华为的 AI 赌局：Ascend 与 Pangu 的野心",
        descEn: "NPU interconnects, 718B MoE training at 30% MFU, edge reasoning and DeepDiver — and why the closed ecosystem limits the claim.",
        descZh: "梳理 NPU 互联、718B MoE 以 30% MFU 训练、端侧推理与 DeepDiver，并指出封闭生态如何削弱其 AI 领导力主张。",
        url: "https://medium.com/@sampan090611/huaweis-ai-gambit-the-staggering-ambition-of-ascend-and-pangu-and-the-questions-that-remain-f7ddb3ea1848"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "Kimi K1.5 Unveiled: Theory, Features and Differences from DeepSeek-R1",
        titleZh: "Kimi K1.5 解析：原理、特性与 DeepSeek-R1 的关键差异",
        descEn: "Long-context activation, value-network-free RL, length penalties and Long2short distillation — compared directly with R1.",
        descZh: "详述长上下文激活、无价值网络强化学习、长度惩罚与 Long2short 蒸馏，并与 DeepSeek-R1 直接对比。",
        url: "https://medium.com/@sampan090611/chinese-cot-llm-kimi-k1-5-unveiled-the-theory-features-and-key-differences-from-deepseek-r1-8ae964161573"
      },
      {
        theme: 0, kindEn: "Medium", kindZh: "Medium 专栏",
        titleEn: "MiniMax-M1: The Understated Powerhouse",
        titleZh: "MiniMax-M1：被低估的注意力重构者",
        descEn: "Hybrid Lightning Attention/MoE and the CISPO RL algorithm, including the FP32 head and repetition-truncation fixes that made long-context RL trainable.",
        descZh: "拆解 Lightning Attention/MoE 混合架构与 CISPO 强化学习，以及让长上下文 RL 可训练的 FP32 输出头与重复截断修复。",
        url: "https://medium.com/@sampan090611/minimax-m1-the-understated-powerhouse-redefining-attention-in-ai-yet-craving-yours-48a319506f0f"
      },
      {
        theme: 0, kindEn: "Lab Note · 11", kindZh: "实验记录 · 11",
        titleEn: "Transport Passed, Saturation Failed: CRP-6 δ=20",
        titleZh: "传输过了，饱和门没过：CRP-6 δ=20",
        descEn: "Config A is a clean channel result, but the route ignores the frozen reasoning budget. B-60 is PROVISIONAL_N60 descriptive only: 7,200 calls, 10/16 endpoints INCONCLUSIVE{SATURATED}, no B-80.",
        descZh: "Config A 是干净的通道结果，但路由没有绑定冻结的 reasoning budget。B-60 只是 PROVISIONAL_N60 描述性结果：7,200 次调用、10/16 endpoints INCONCLUSIVE{SATURATED}、没有 B-80。",
        url: "/work/pi-rsi-crp6/index.html"
      }
    ];

    function renderBlog() {
      const colL = document.getElementById("jz-col-left");
      const colR = document.getElementById("jz-col-right");
      if (!colL || !colR) return;

      const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
      const tints = ["#FBF6E9", "#FCF9F1", "#F2F0E8", "#F6F3EB", "#FAF5EC", "#ECF2EC", "#FCF6E8", "#EEF4F7"];
      const tilts = ["-1.8deg", "2.1deg", "-1.2deg", "2.4deg", "-2.0deg", "1.5deg", "-1.4deg", "2.2deg"];
      const variants = ["v-torn", "v-stamp", "v-dogear", "v-polaroid", "v-folder", "v-skew", "v-arch", "v-ticket"];

      const cardHTML = (item, idx) => {
        const bg = tints[idx % tints.length];
        const tilt = tilts[idx % tilts.length];
        const variantPool = isZh ? ["v-torn", "v-stamp", "v-dogear", "v-polaroid", "v-arch", "v-skew", "v-ticket"] : variants;
        const vCls = variantPool[idx % variantPool.length];
        const th = DOING_THEMES[item.theme] || DOING_THEMES[0];
        const tagLabel = isZh ? th.tagZh : th.tagEn;
        const kindLabel = isZh ? item.kindZh : item.kindEn;
        const cardTitle = isZh ? item.titleZh : item.titleEn;
        const cardDesc = isZh ? item.descZh : item.descEn;
        const cta = item.articleId ? (isZh ? "站内全文 →" : "Read inside →") : (isZh ? "阅读全文 ↗" : "Read essay ↗");
        const attrs = item.articleId
          ? `href="#article-${item.articleId}" data-open-article="${item.articleId}"`
          : `href="${item.url}" target="_blank" rel="noopener noreferrer"`;

        let ornament = "";
        if (idx === 0) {
          ornament = `<span class="jz-washi" aria-hidden="true"></span><img class="jz-card-sticker jz-sticker-flower" src="./assets/sticker_flower.png" alt="" />`;
        } else if (idx === 1) {
          ornament = `<span class="jz-postmark" aria-hidden="true">O(1)<br>${isZh ? "记忆" : "MEMORY"}</span>`;
        } else if (idx === 2) {
          ornament = `<img class="jz-card-sticker jz-sticker-rod" src="./assets/sticker_rod.png" alt="${isZh ? "铱金鱼竿贴纸" : "Iridium Rod sticker"}" />`;
        } else if (idx === 3) {
          ornament = `<span class="jz-kuma-bubble" id="jz-kuma-bubble">Upupupu~</span><img class="jz-card-sticker jz-sticker-kuma" data-kuma-poke="1" src="./assets/sticker_monokuma.png" alt="${isZh ? "黑白熊贴纸" : "Monokuma sticker"}" />`;
        } else if (idx === 5) {
          ornament = `<span class="jz-washi is-sage" aria-hidden="true"></span><img class="jz-card-sticker jz-sticker-bow" src="./assets/sticker_bow.png" alt="${isZh ? "蝴蝶结贴纸" : "Bow sticker"}" />`;
        } else if (idx === 6) {
          ornament = `<img class="jz-card-sticker jz-sticker-cat" src="./assets/sticker_orangecat.png" alt="${isZh ? "橘猫贴纸" : "Orange cat sticker"}" />`;
        } else if (idx === 7) {
          ornament = `<img class="jz-card-sticker jz-sticker-dog" src="./assets/sticker_linedog.png" alt="${isZh ? "线条小狗贴纸" : "Line dog sticker"}" />`;
        }

        return `<a class="jz-art-card ${vCls}" ${attrs} data-theme="${item.theme}" style="--tilt:${tilt};--card-bg:${bg};">
          ${ornament}
          <div class="jz-art-inner">
            <div class="jz-art-meta">
              <span class="jz-art-tag" data-theme="${item.theme}">${tagLabel}</span>
              <span>${kindLabel}</span>
            </div>
            <h3 class="jz-art-title">${cardTitle}</h3>
            <p class="jz-art-desc">${cardDesc}</p>
            <span class="jz-art-go">${cta}</span>
          </div>
        </a>`;
      };

      const orderedBlog = [...SCRAPBOOK_ITEMS].sort((a, b) => (a.theme - b.theme));
      colL.innerHTML = orderedBlog.filter((_, i) => i % 2 === 0).map((it, k) => cardHTML(it, k * 2)).join("");
      colR.innerHTML = orderedBlog.filter((_, i) => i % 2 === 1).map((it, k) => cardHTML(it, k * 2 + 1)).join("");

      const setT = (id, en, zh) => { const el = document.getElementById(id); if (el) el.textContent = isZh ? zh : en; };
      setT("jz-role", "Student · Builder · Writer", "学生 · 创造者 · 写作者");
      setT("jz-hl-prefix", "Ideas should feel", "文字与系统，应当");
      setT("jz-three-heading", "3 things I keep doing", "三件我一直在做的事情");
      setT("jz-stack-txt-0", "Dissecting model architectures.", "拆解模型底层架构。");
      setT("jz-stack-txt-1", "Building trustworthy AI agents.", "打磨可信赖的智能体。");
      setT("jz-stack-txt-2", "Crafting tactile web & UI.", "琢磨前端与交互质感。");
      setT("jz-stack-sub-0", "Nemotron · Engram · mHC · Titans", "Nemotron · Engram · mHC · Titans");
      setT("jz-stack-sub-1", "LangChain · Claude Code Subagents", "LangChain 安全 · Claude Code 子智能体");
      setT("jz-stack-sub-2", "No AI Slop · Vue 3.6 Vapor Mode", "去 AI 味前端原则 · Vue 3.6 Vapor");
      setT("jz-three-legend", "01 Model Architecture · 02 Trustworthy Agents · 03 Frontend Craft", "01 拆解模型架构 · 02 打磨智能体 · 03 琢磨前端质感");
      setT("jz-check-kicker", "Saw my blog and want to talk?", "看了我的 Blog，想聊聊？");
      setT("jz-check-lead", "Always happy to trade notes on model architectures, trustworthy agents, or tactile interfaces — drop by anytime.", "无论是模型底层架构、智能体工程，还是有手感的前端界面，都欢迎随时来聊聊。");
      setT("jz-check-quiz-title", "A quick check", "先问三个问题");
      setT("jz-check-q1", "Is it useful to people's everyday lives?", "你的点子对人们的日常生活实用吗？");
      setT("jz-check-q2", "Does it bring a genuinely new angle?", "它有没有带来新的角度或创新？");
      setT("jz-check-q3", "Do you need help building it?", "你需要帮助把它做出来吗？");
      setT("jz-check-q4", "All of it is welcome — let's talk.", "都可以来聊。");
      setT("jz-chat-btn", "let's chat!", "来聊聊天！");
      setT("jz-sketch-file", "UNTITLED.MD", "未命名.MD");
      setT("jz-check-cap", "OPEN NOTEBOOK · HKG ↔ SZX", "摊开的手账 · 香港 ↔ 深圳");
      const linearPaper = document.querySelector('.jz-check-footnote a[href*="2502.14620"]');
      if (linearPaper) linearPaper.textContent = isZh ? "线性注意力 (arXiv) ↗" : "Linear Attention (arXiv) ↗";
      const sketchImg = document.querySelector(".jz-sketch-art img");
      if (sketchImg) sketchImg.alt = isZh ? "北京窗畔书桌水彩" : "Sunlit Beijing window desk watercolor";
      const checkArt = document.querySelector(".jz-check-art-img");
      if (checkArt) checkArt.alt = isZh ? "阳光海岸窗边的水彩速写本" : "Open watercolor sketchbook beside a sunlit coastal window";

      const words = Array.from(document.querySelectorAll("#jz-cycle-wrap .jz-cycle-word"));
      const zhW = ["澄明。", "鲜活。", "笃实。", "自由。"];
      const enW = ["clear.", "alive.", "honest.", "free."];
      words.forEach((w, i) => { w.textContent = isZh ? zhW[i] : enW[i]; });

      if (window._jzSyncThemeHighlight) window._jzSyncThemeHighlight();
    }

    let blogRoomInited = false;
    let jzBlogInited = false;
    function initBlogWindowInteractions() {
      if (jzBlogInited) {
        if (window._jzUpdateFlyingNotes) window._jzUpdateFlyingNotes();
        return;
      }
      jzBlogInited = true;


      const words = Array.from(document.querySelectorAll("#jz-cycle-wrap .jz-cycle-word"));
      let wIdx = 0;
      if (words.length > 1) {
        setInterval(() => {
          const prev = words[wIdx];
          wIdx = (wIdx + 1) % words.length;
          const next = words[wIdx];
          prev.classList.remove("is-active");
          prev.classList.add("is-exit");
          next.classList.remove("is-exit");
          next.classList.add("is-active");
          setTimeout(() => prev.classList.remove("is-exit"), 600);
        }, 2300);
      }

      const flyLayer = document.getElementById("jz-flying-notes-layer");
      const flyNotes = [0, 1, 2].map((i) => document.getElementById("jz-fly-note-" + i));
      const homeSlots = [0, 1, 2].map((i) => document.getElementById("jz-home-slot-" + i));
      const stackAnchor = document.getElementById("jz-stack-anchor");
      const galZone = document.getElementById("jz-gallery-zone");
      const blogView = document.getElementById("view-blog");
      let activeStack = 0;
      let lastGatherT = 0;

      function syncThemeHighlight() {
        document.querySelectorAll("#jz-gallery-zone .jz-art-card").forEach((card) => {
          const t = Number(card.getAttribute("data-theme"));
          card.classList.toggle("is-theme-match", t === activeStack && lastGatherT > 0.45);
          card.classList.toggle("is-theme-dim", t !== activeStack && lastGatherT > 0.65);
        });
      }
      window._jzSyncThemeHighlight = syncThemeHighlight;

      function burstNoteSparks(idx) {
        const n = flyNotes[idx];
        if (!n) return;
        const sp = n.querySelector(".jz-fly-sparks");
        if (!sp) return;
        sp.classList.remove("is-burst");
        void sp.offsetWidth;
        sp.classList.add("is-burst");
        setTimeout(() => sp.classList.remove("is-burst"), 440);
      }

      const HOME_ROTS = [-3.6, 4.2, -1.8];
      const STACK_OFFSETS = [
        { dx: 0,   dy: 0,  rot: -2.0, sc: 1.02, z: 6, op: 1.00 },
        { dx: 12,  dy: 13, rot:  6.4, sc: 0.93, z: 4, op: 0.90 },
        { dx: -12, dy: 22, rot: -7.2, sc: 0.86, z: 2, op: 0.78 }
      ];

      function setActiveStack(nextIdx, animatePeel) {
        const target = ((nextIdx % 3) + 3) % 3;
        if (target === activeStack) return;
        const prev = activeStack;
        activeStack = target;
        if (animatePeel && lastGatherT > 0.55) {
          if (flyNotes[prev]) {
            flyNotes[prev].classList.add("is-peeling");
            setTimeout(() => {
              if (flyNotes[prev]) flyNotes[prev].classList.remove("is-peeling");
              updateFlyingNotes();
            }, 340);
          }
          if (flyNotes[target]) {
            flyNotes[target].classList.remove("is-popping");
            void flyNotes[target].offsetWidth;
            flyNotes[target].classList.add("is-popping");
            setTimeout(() => { if (flyNotes[target]) flyNotes[target].classList.remove("is-popping"); }, 480);
          }
          burstNoteSparks(target);
        }
        syncThemeHighlight();
        updateFlyingNotes();
      }

      function detectActiveThemeFromCards() {
        const cards = document.querySelectorAll("#jz-gallery-zone .jz-art-card");
        if (!cards.length) return activeStack;
        const vh = window.innerHeight || 800;
        const focusY = vh * 0.44;
        let bestTheme = activeStack;
        let bestDist = Infinity;
        cards.forEach((card) => {
          const r = card.getBoundingClientRect();
          const cy = r.top + r.height * 0.5;
          const dist = Math.abs(cy - focusY);
          if (dist < bestDist) {
            bestDist = dist;
            bestTheme = Number(card.getAttribute("data-theme"));
          }
        });
        return Number.isNaN(bestTheme) ? activeStack : bestTheme;
      }

      function updateFlyingNotes() {
        if (!flyLayer || !blogView || !galZone || !stackAnchor) return;
        const isBlogActive = state.currentPage === "blog";
        flyLayer.classList.toggle("is-active", isBlogActive);
        if (!isBlogActive) return;

        const vh = window.innerHeight || 800;
        const gRect = galZone.getBoundingClientRect();
        const aRect = stackAnchor.getBoundingClientRect();

        // Smooth gather progress: 0 while notebook is at top -> 1 as gallery enters viewport
        const rawT = Math.max(0, Math.min(1, (vh * 0.72 - gRect.top) / Math.max(160, vh * 0.42)));
        const easeT = rawT * rawT * (3 - 2 * rawT);
        lastGatherT = easeT;

        const laneCx = gRect.left + gRect.width * 0.5;
        const fixedStackCy = Math.min(vh * 0.44, gRect.bottom - 140);
        const pastBottom = gRect.bottom < 40 || (easeT > 0.9 && fixedStackCy < -120);

        for (let i = 0; i < 3; i++) {
          const note = flyNotes[i];
          const slot = homeSlots[i];
          if (!note || !slot) continue;

          const sRect = slot.getBoundingClientRect();
          const rel = (i - activeStack + 3) % 3;
          const st = STACK_OFFSETS[rel];

          const homeCx = sRect.left + sRect.width * 0.5;
          const homeCy = sRect.top + sRect.height * 0.5;
          const stackCx = laneCx + st.dx;
          const stackCy = fixedStackCy + st.dy;

          const noteW = Math.min(220, Math.max(178, aRect.width || 206));
          if (note.style.width !== Math.round(noteW) + "px") note.style.width = Math.round(noteW) + "px";
          const nw = note.offsetWidth || noteW;
          const nh = note.offsetHeight || 148;

          const curCx = homeCx + (stackCx - homeCx) * easeT;
          const curCy = homeCy + (stackCy - homeCy) * easeT;
          const curRot = HOME_ROTS[i] + (st.rot - HOME_ROTS[i]) * easeT;
          const curSc = 1.0 + (st.sc - 1.0) * easeT;
          const curOp = pastBottom ? 0 : (1.0 + (st.op - 1.0) * easeT);

          note.style.zIndex = String(easeT > 0.45 ? st.z : (3 - i));
          note.style.opacity = curOp.toFixed(3);
          note.style.transform = `translate3d(${Math.round(curCx - nw * 0.5)}px, ${Math.round(curCy - nh * 0.5)}px, 0) rotate(${curRot.toFixed(2)}deg) scale(${curSc.toFixed(3)})`;
        }
        syncThemeHighlight();
      }
      window._jzUpdateFlyingNotes = updateFlyingNotes;

      flyNotes.forEach((note, i) => {
        if (!note) return;
        note.addEventListener("click", () => {
          burstNoteSparks(i);
          if (lastGatherT < 0.55) {
            setActiveStack(i, false);
            const firstMatch = document.querySelector(`#jz-gallery-zone .jz-art-card[data-theme="${i}"]`);
            if (firstMatch) firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
          } else {
            setActiveStack(activeStack + 1, true);
          }
        });
      });

      if (galZone) {
        galZone.addEventListener("mouseover", (e) => {
          if (lastGatherT < 0.55) return;
          const card = e.target.closest(".jz-art-card");
          if (!card) return;
          const t = Number(card.getAttribute("data-theme"));
          if (!Number.isNaN(t) && t !== activeStack) setActiveStack(t, true);
        });
      }

      if (blogView && galZone) {
        blogView.addEventListener("scroll", () => {
          updateFlyingNotes();
          if (lastGatherT > 0.55) {
            const detected = detectActiveThemeFromCards();
            if (detected !== activeStack) setActiveStack(detected, true);
          }
        }, { passive: true });
      }
      window.addEventListener("resize", updateFlyingNotes);
      requestAnimationFrame(updateFlyingNotes);

      document.querySelectorAll("#jz-check-list .jz-check-row").forEach((row) => {
        row.addEventListener("click", () => row.classList.toggle("is-checked"));
      });
      const chatBtn = document.getElementById("jz-chat-btn");
      if (chatBtn) chatBtn.addEventListener("click", () => switchPage("about"));

      if (blogView) {
        blogView.addEventListener("click", (e) => {
          const kuma = e.target.closest("[data-kuma-poke]");
          if (kuma) {
            e.preventDefault();
            e.stopPropagation();
            const b = document.getElementById("jz-kuma-bubble");
            if (b) {
              b.classList.add("is-show");
              clearTimeout(window._kumaTimer);
              window._kumaTimer = setTimeout(() => b.classList.remove("is-show"), 1600);
            }
            return;
          }
        });
      }
    }
    const LivingSpace = (() => {
      const canvas = document.getElementById("ambient-canvas");
      const ctx = canvas.getContext("2d");
      const vigs = [0, 1, 2, 3].map((i) => document.getElementById("vig-" + i));
      const oakBaseImg = document.getElementById("oak-base");
      const oakFrames = {
        coder_in: document.getElementById("oak-coder-in"),
        coder_sit: document.getElementById("oak-coder-sit"),
        coder_bonk: document.getElementById("oak-coder-bonk"),
        coder_out: document.getElementById("oak-coder-out"),
        fox_in: document.getElementById("oak-fox-in"),
        fox_act: document.getElementById("oak-fox-act"),
        fox_out: document.getElementById("oak-fox-out"),
        collie_in: document.getElementById("oak-collie-in"),
        collie_act: document.getElementById("oak-collie-act"),
        collie_out: document.getElementById("oak-collie-out"),
        rp_in: document.getElementById("oak-rp-in"),
        rp_act: document.getElementById("oak-rp-act"),
        rp_out: document.getElementById("oak-rp-out"),
        cat_in: document.getElementById("oak-cat-in"),
        cat_act: document.getElementById("oak-cat-act"),
        fox_cat: document.getElementById("oak-fox-cat"),
        collie_cat: document.getElementById("oak-collie-cat"),
        rp_cat: document.getElementById("oak-rp-cat"),
        cat_cat: document.getElementById("oak-cat-cat")
      };

      // Calm, unhurried picture-book cadence; apple bonk uses the painted frame directly (no fake falling overlay)
      const CODER_STORY = [
        { frame: "coder_in", dur: 2.25, actor: "coder" },
        { frame: "coder_sit", dur: 4.80, actor: "coder" },
        { frame: "coder_bonk", dur: 3.90, actor: "coder" },
        { frame: "coder_out", dur: 2.25, actor: "coder" },
        { frame: null, dur: 2.30, actor: "empty" }
      ];
      const ANIMAL_STORIES = {
        fox: [
          { frame: "fox_in", dur: 2.20, actor: "fox" },
          { frame: "fox_act", dur: 5.60, actor: "fox" },
          { frame: "fox_out", dur: 2.20, actor: "fox" },
          { frame: null, dur: 2.30, actor: "empty" }
        ],
        collie: [
          { frame: "collie_in", dur: 2.20, actor: "collie" },
          { frame: "collie_act", dur: 5.60, actor: "collie" },
          { frame: "collie_out", dur: 2.20, actor: "collie" },
          { frame: null, dur: 2.30, actor: "empty" }
        ],
        redpanda: [
          { frame: "rp_in", dur: 2.20, actor: "redpanda" },
          { frame: "rp_act", dur: 5.60, actor: "redpanda" },
          { frame: "rp_out", dur: 2.20, actor: "redpanda" },
          { frame: null, dur: 2.30, actor: "empty" }
        ],
        cat: [
          { frame: "cat_in", dur: 2.20, actor: "cat" },
          { frame: "cat_act", dur: 5.60, actor: "cat" },
          { frame: null, dur: 2.30, actor: "empty" }
        ]
      };
      const MEET_FRAME_MAP = { fox: "fox_cat", collie: "collie_cat", redpanda: "rp_cat", cat: "cat_cat" };
      const ACT_FRAME_MAP  = { fox: "fox_act", collie: "collie_act", redpanda: "rp_act", cat: "cat_act" };
      const OAK_ANIMALS = ["fox", "collie", "redpanda", "cat"];
      let oakQueue = [...CODER_STORY];
      let oakStepIdx = -1;
      let oakTimer = 1.6;
      let oakLastAnimal = "";
      let oakCurrentActor = "empty";
      let catMeetActor = null;
      let catHideAlpha = 0;
      const butterflies = [];
      const oakSparks = [];

      const beachImgs = [0, 1, 2, 3, 4, 5].map((i) => document.getElementById("beach-" + i));
      let s1Dwell = 0;

      const lhDayImg = document.getElementById("lh-day");
      const lhDuskImg = document.getElementById("lh-dusk");
      const lhNightImg = document.getElementById("lh-night");
      let s2Dwell = 0, s2Night = 0, beamAng = -2.75;
      const fogPuffs = Array.from({ length: 28 }, () => ({
        u: Math.random(),
        v: 0.08 + Math.random() * 0.62,
        r: 28 + Math.random() * 54,
        vx: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2
      }));

      function setOakFrame(name) {
        Object.keys(oakFrames).forEach((k) => {
          if (oakFrames[k]) oakFrames[k].classList.toggle("is-shown", k === name);
        });
      }

      function getContainBox(imgEl) {
        if (!imgEl) return null;
        const rect = imgEl.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return null;
        const natRatio = (imgEl.naturalWidth || 1376) / (imgEl.naturalHeight || 768);
        const boxRatio = rect.width / rect.height;
        let drawW = rect.width, drawH = rect.height, offX = 0, offY = 0;
        if (boxRatio > natRatio) {
          drawW = rect.height * natRatio;
          offX = (rect.width - drawW) * 0.5;
        } else {
          drawH = rect.width / natRatio;
          offY = (rect.height - drawH) * 0.5;
        }
        return { left: rect.left + offX, top: rect.top + offY, width: drawW, height: drawH };
      }
      const stanzas = Array.from(document.querySelectorAll(".stanza"));
      const artifacts = Array.from(document.querySelectorAll(".scene-hotspot"));
      const catSitImg = document.getElementById("cat-sit-img");
      const catWalkFrames = [0, 1, 2, 3].map((i) => document.getElementById("cat-walk-" + i));

      let w = 0, h = 0, lastTs = 0;
      let mx = 0.5, my = 0.5, smx = 0.5, smy = 0.5;

      const birds = Array.from({ length: 4 }, (_, i) => ({
        x: 0.48 + i * 0.14, y: 0.18 + (i % 3) * 0.07,
        speed: 0.014 + i * 0.003, phase: i * 1.6, scale: 0.65 + (i % 2) * 0.25
      }));

      const leaves = Array.from({ length: 16 }, () => ({
        x: Math.random(), y: Math.random(),
        vx: -0.012 - Math.random() * 0.014, vy: 0.014 + Math.random() * 0.018,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 1.4,
        size: 2.5 + Math.random() * 3.5, alpha: 0.12 + Math.random() * 0.18
      }));

      const cat = { x: 0.5, z: 0.14, vx: 0, vz: 0, facing: 1, walkBlend: 0, gait: 0 };
      const smokes = [], pawprints = [];
      let lastStep = 0, pawSide = 1;

      const burstLeaves = [];
      const dustMotes = Array.from({ length: 34 }, () => ({
        x: 0.36 + Math.random() * 0.56,
        y: 0.16 + Math.random() * 0.68,
        vx: (Math.random() - 0.5) * 0.008,
        vy: -0.004 - Math.random() * 0.008,
        r: 1.2 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2
      }));
      const floatingNotes = [];
      const ripples = [];
      const stars = Array.from({ length: 30 }, () => ({
        x: 0.30 + Math.random() * 0.62,
        y: 0.14 + Math.random() * 0.32,
        r: 0.9 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      }));
      const STUDIO_ARPEGGIO = [293.66, 392.00, 466.16, 587.33, 523.25, 466.16, 440.00, 466.16];
      let studioNoteIdx = 0;
      let studioAudioCtx = null;

      function playStudioNote() {
        try {
          if (!studioAudioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) studioAudioCtx = new AC();
          }
          if (!studioAudioCtx) return;
          if (studioAudioCtx.state === "suspended") studioAudioCtx.resume().catch(() => {});
          const freq = STUDIO_ARPEGGIO[studioNoteIdx++ % STUDIO_ARPEGGIO.length];
          const now = studioAudioCtx.currentTime;
          const g = studioAudioCtx.createGain();
          const f = studioAudioCtx.createBiquadFilter();
          f.type = "lowpass";
          f.frequency.setValueAtTime(freq * 4.5, now);
          f.frequency.exponentialRampToValueAtTime(freq * 1.3, now + 0.9);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.14, now + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
          const o1 = studioAudioCtx.createOscillator();
          o1.type = "triangle"; o1.frequency.setValueAtTime(freq, now);
          const o2 = studioAudioCtx.createOscillator();
          o2.type = "sine"; o2.frequency.setValueAtTime(freq * 2, now);
          const g2 = studioAudioCtx.createGain(); g2.gain.setValueAtTime(0.16, now);
          o1.connect(f); o2.connect(g2); g2.connect(f);
          f.connect(g); g.connect(studioAudioCtx.destination);
          o1.start(now); o2.start(now);
          o1.stop(now + 1.2); o2.stop(now + 1.2);
        } catch (err) {}
      }

      function interact(clientX, clientY) {
        const s = Math.round(state.scenePos);
        if (s === 0) {
          // Clicking gently advances empty idle wait if no animal is interacting
          if (!catMeetActor && oakCurrentActor === "empty" && oakTimer > 0.6) {
            oakTimer = 0.25;
          }
        }
      }

      function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
      function lerp(a, b, t) { return a + (b - a) * t; }

      function project3D(wx, wz) {
        const z = clamp(wz, 0, 1);
        return {
          sx: lerp(wx * w, w * 0.52, z * 0.30),
          sy: lerp(h * 0.93, h * 0.57, Math.pow(z, 0.85)),
          scale: lerp(1.18, 0.34, z),
          mistAlpha: lerp(1.0, 0.58, z)
        };
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function loop(ts) {
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) * 0.001) : 0.016;
        lastTs = ts;
        if (state.currentPage !== "experience") {
          requestAnimationFrame(loop);
          return;
        }
        const t = ts * 0.001;
        const prevPos = state.scenePos;
        if (state.transT < 1) {
          state.transT = Math.min(1, state.transT + dt / state.transDur);
          const u = state.transT;
          const ease = u < 0.5 ? 16 * u * u * u * u * u : 1 - Math.pow(-2 * u + 2, 5) / 2;
          state.scenePos = state.transFrom + (state.transTo - state.transFrom) * ease;
        }
        const scenePos = state.scenePos;
        const p = scenePos / 3.0;
        const scrollVel = (scenePos - prevPos) / Math.max(0.001, dt) * 0.33;

        smx += (mx - smx) * 0.06;
        smy += (my - smy) * 0.06;

        for (let i = 0; i < 4; i++) {
          const d = scenePos - i;
          const ad = Math.abs(d);
          const op = clamp(1 - ad * 1.02, 0, 1);
          const easeOp = op * op * (3 - 2 * op);
          const scale = 1.0 + d * 0.055 + Math.sin(t * 0.55 + i) * 0.007;
          const blurPx = ad > 0.14 ? Math.min(5, (ad - 0.14) * 6.5) : 0;
          const tx = (smx - 0.5) * -20 + Math.sin(t * 0.4 + i) * 4;
          const ty = (smy - 0.5) * -12 - d * 24;
          vigs[i].style.opacity = easeOp.toFixed(3);
          vigs[i].style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          vigs[i].style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(1)}px)` : "none";
        }

        stanzas.forEach((el, i) => {
          const d = scenePos - i;
          const absD = Math.abs(d);
          const yOff = -d * 48;
          const op = absD < 0.52 ? Math.pow(clamp(1 - absD * 1.92, 0, 1), 1.35) : 0;
          el.style.opacity = op.toFixed(3);
          el.style.visibility = op > 0.005 ? "visible" : "hidden";
          el.style.transform = `translate3d(0, ${yOff.toFixed(1)}px, 0)`;
          el.style.filter = "none";
          el.classList.toggle("is-active", absD < 0.42);
        });

        artifacts.forEach((el) => {
          const sIdx = Number(el.getAttribute("data-scene"));
          const bx = Number(el.getAttribute("data-bx"));
          const by = Number(el.getAttribute("data-by"));
          const d = scenePos - sIdx;
          const op = clamp(1 - Math.abs(d) * 1.6, 0, 1);
          const active = op > 0.35;
          if (el.style.left !== bx + "%") el.style.left = bx + "%";
          if (el.style.top !== by + "%") el.style.top = by + "%";
          el.style.opacity = (op * op).toFixed(3);
          el.style.visibility = op > 0.01 ? "visible" : "hidden";
          el.style.pointerEvents = active ? "auto" : "none";
        });



        let tx = 0.48 + Math.sin(p * Math.PI * 2.5) * 0.12;
        let tz = 0.18 + Math.sin(p * Math.PI * 3.0) * 0.24 + clamp(Math.abs(scrollVel) * 0.65, 0, 0.35);
        if (state.catTargetX !== null && state.catTargetZ !== null) {
          tx = state.catTargetX; tz = state.catTargetZ;
        }

        const dx = tx - cat.x, dz = tz - cat.z;
        if (Math.hypot(dx, dz) > 0.008) {
          cat.vx += (dx * 2.6 - cat.vx) * Math.min(1, dt * 6.5);
          cat.vz += (dz * 2.4 - cat.vz) * Math.min(1, dt * 6.5);
        } else {
          cat.vx *= Math.pow(0.02, dt); cat.vz *= Math.pow(0.02, dt);
        }

        cat.x = clamp(cat.x + cat.vx * dt, 0.14, 0.86);
        cat.z = clamp(cat.z + cat.vz * dt, 0.06, 0.92);

        const speed3D = Math.hypot(cat.vx, cat.vz);
        const isRunning = speed3D > 0.045;
        if (Math.abs(cat.vx) > 0.015) cat.facing = cat.vx > 0 ? 1 : -1;
        cat.walkBlend += ((isRunning ? 1 : 0) - cat.walkBlend) * Math.min(1, dt * 7.5);
        const proj = project3D(cat.x, cat.z);

        if (isRunning) {
          cat.gait += (7.5 + speed3D * 28) * dt;
          const stepBeat = Math.floor(cat.gait / Math.PI);
          if (stepBeat !== lastStep) {
            lastStep = stepBeat;
            if (pawprints.length > 44) pawprints.shift();
            pawSide *= -1;
            const moveAng = Math.atan2(cat.vz * -0.45, cat.vx);
            pawprints.push({
              x: proj.sx + (Math.random() - 0.5) * 4 * proj.scale,
              y: proj.sy + 3 + pawSide * 4.5 * proj.scale,
              angle: moveAng,
              scale: proj.scale,
              life: 1
            });
          }
        }

        if (catHideAlpha < 0.5 && Math.random() < (isRunning ? 0.42 : 0.10) && smokes.length < 70) {
          smokes.push({
            x: proj.sx - cat.facing * (24 + cat.walkBlend * 16) * proj.scale,
            y: proj.sy - (28 + cat.walkBlend * 24) * proj.scale,
            vx: (Math.random() - 0.5) * 14 - cat.facing * 10,
            vy: -14 - Math.random() * 14,
            r: 8 * proj.scale, life: 1, decay: 0.55 + Math.random() * 0.35
          });
        }

        ctx.clearRect(0, 0, w, h);

        const s0Vis = clamp(1 - Math.abs(scenePos - 0) * 1.5, 0, 1);
        const s1Vis = clamp(1 - Math.abs(scenePos - 1) * 1.5, 0, 1);
        const s2Vis = clamp(1 - Math.abs(scenePos - 2) * 1.5, 0, 1);
        const s3Vis = clamp(1 - Math.abs(scenePos - 3) * 1.5, 0, 1);
        const curX = mx * w, curY = my * h;

        // --- SCENE 0 (Living Oak Tree + Cursor-Cat Friendly Animal Meet-ups, Zero Awkward Particles) ---
        if (s0Vis > 0.85 && !state.paperActive && state.currentPage === "experience") {
          const ob = getContainBox(oakBaseImg);
          const animalX = ob ? ob.left + ob.width * 0.60 : w * 0.64;
          const animalY = ob ? ob.top + ob.height * 0.72 : h * 0.68;
          const dCatAnimal = Math.hypot(proj.sx - animalX, proj.sy - animalY);
          const isAnimalPresent = ["fox", "collie", "redpanda", "cat"].includes(oakCurrentActor);

          if (!catMeetActor && isAnimalPresent && dCatAnimal < 138) {
            catMeetActor = oakCurrentActor;
            setOakFrame(MEET_FRAME_MAP[catMeetActor]);
          } else if (catMeetActor) {
            let targetFar = false;
            if (state.catTargetX !== null && state.catTargetZ !== null) {
              const tProj = project3D(state.catTargetX, state.catTargetZ);
              if (Math.hypot(tProj.sx - animalX, tProj.sy - animalY) > 165) targetFar = true;
            }
            if (targetFar || dCatAnimal > 170) {
              setOakFrame(ACT_FRAME_MAP[catMeetActor] || null);
              oakTimer = Math.max(oakTimer, 2.0);
              catMeetActor = null;
            }
          }

          if (!catMeetActor) {
            oakTimer -= dt;
            if (oakTimer <= 0) {
              oakStepIdx++;
              if (oakStepIdx >= oakQueue.length) {
                const pool = OAK_ANIMALS.filter((a) => a !== oakLastAnimal);
                const pick = pool[Math.floor(Math.random() * pool.length)];
                oakLastAnimal = pick;
                oakQueue = ANIMAL_STORIES[pick];
                oakStepIdx = 0;
              }
              const step = oakQueue[oakStepIdx];
              oakCurrentActor = step.actor || "empty";
              setOakFrame(step.frame);
              oakTimer = step.dur;
            }
          }
        } else if (s0Vis < 0.35 && (oakStepIdx !== -1 || catMeetActor)) {
          oakStepIdx = -1;
          oakQueue = [...CODER_STORY];
          oakTimer = 1.6;
          oakCurrentActor = "empty";
          catMeetActor = null;
          setOakFrame(null);
        }

        // Smoothly hide cursor-controlled black cat while interacting inside the painted frame
        const targetHide = catMeetActor ? 1 : 0;
        catHideAlpha += (targetHide - catHideAlpha) * Math.min(1, dt * 8.5);

        if (s0Vis > 0.02) {
          for (let i = 0; i < leaves.length; i++) {
            const l = leaves[i];
            l.x = (l.x + l.vx * dt + 1) % 1;
            l.y = (l.y + l.vy * dt + 1) % 1;
            l.rot += l.vrot * dt;
            ctx.save();
            ctx.translate(l.x * w, l.y * h);
            ctx.rotate(l.rot);
            ctx.fillStyle = `rgba(88, 102, 68, ${(l.alpha * 1.1 * s0Vis).toFixed(3)})`;
            ctx.beginPath(); ctx.ellipse(0, 0, l.size * 1.15, l.size * 0.48, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }

        // --- SCENE 1 (Beach Runner: 6-Frame Silky Hand-Painted Watercolor Sunrise + Painted Ocean Tide, Unhurried Pace) ---
        if (s1Vis > 0.85 && !state.paperActive && state.currentPage === "experience") {
          s1Dwell += dt;
        } else if (s1Vis < 0.35) {
          s1Dwell = 0;
        }
        let bProg = 0;
        if (s1Dwell > 1.2) {
          const rise = (s1Dwell - 1.2) / 3.4; // ~17s calm sunrise to reach frame 5
          if (rise <= 5.0) {
            bProg = rise;
          } else {
            bProg = 4.35 + Math.cos((rise - 5.0) * 0.65) * 0.65;
          }
        }
        for (let k = 1; k <= 5; k++) {
          if (beachImgs[k]) {
            const op = clamp(bProg - (k - 1), 0, 1);
            beachImgs[k].style.opacity = op.toFixed(3);
          }
        }

        // --- SCENE 2 (Coastal Lighthouse: Real Repainted Day -> Sunset Dusk -> Starry Night + Volumetric Fresnel Beam, Unhurried Pace) ---
        if (s2Vis > 0.85 && !state.paperActive && state.currentPage === "experience") {
          s2Dwell += dt;
        } else if (s2Vis < 0.40) {
          s2Dwell = 0;
        }
        const duskP = s2Dwell > 0.9 ? clamp((s2Dwell - 0.9) / 2.0, 0, 1) : 0;
        const nightP = s2Dwell > 2.9 ? clamp((s2Dwell - 2.9) / 2.2, 0, 1) : 0;
        if (lhDuskImg) lhDuskImg.style.opacity = duskP.toFixed(3);
        if (lhNightImg) lhNightImg.style.opacity = nightP.toFixed(3);

        s2Night += (nightP - s2Night) * Math.min(1, dt * 3.8);

        if (s2Vis > 0.02 && lhDayImg) {
          const lb = getContainBox(lhDayImg);
          if (lb) {
            // Exact lantern glass coordinates of watermarked_img_10874872047361862403.jpg (u=0.712, v=0.252)
            const lx = lb.left + lb.width * 0.712;
            const ly = lb.top + lb.height * 0.252;

            // Lamp starts warming up softly at late dusk and reaches full volumetric Fresnel power at starry night
            const lampPower = clamp(duskP * 0.28 + s2Night * 0.85, 0, 1) * s2Vis;
            if (lampPower <= 0.04) {
              // Daylight: the lantern is off, but the glass should read as cool reflective glass, not black.
              const glassR = Math.max(6, lb.width * 0.012);
              const sheen = ctx.createRadialGradient(lx - glassR * 0.22, ly - glassR * 0.32, 0, lx, ly, glassR);
              sheen.addColorStop(0, "rgba(235, 246, 252, 0.56)");
              sheen.addColorStop(0.55, "rgba(214, 232, 244, 0.24)");
              sheen.addColorStop(1, "rgba(214, 232, 244, 0)");
              ctx.save();
              ctx.globalCompositeOperation = "screen";
              ctx.fillStyle = sheen;
              ctx.beginPath();
              ctx.arc(lx, ly, glassR, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            if (lampPower > 0.04) {
              const targetAngle = Math.atan2(curY - ly, curX - lx);
              let diff = targetAngle - beamAng;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              beamAng += diff * Math.min(1, dt * 5.8);

              const usedGLBeam = (typeof WebGLFX !== "undefined" && WebGLFX.renderLighthouse(t, lx, ly, beamAng, lampPower));
              const beamLen = usedGLBeam ? 0 : Math.min(lb.width * 0.78, 660);

              ctx.save();
              ctx.globalCompositeOperation = "screen";

              // 1. Physically soft volumetric Fresnel beam (18 Gaussian-weighted overlapping angular slices -> ZERO hard triangle edges!)
              const SLICES = 18;
              const halfCone = 0.23; // ~13 deg half-angle
              for (let s = 0; s < SLICES; s++) {
                const frac = (s / (SLICES - 1)) * 2 - 1; // -1 .. +1
                const gauss = Math.exp(-frac * frac * 2.8);
                const sliceAng = beamAng + frac * halfCone;
                const sliceSpread = (halfCone * 2) / SLICES * 1.65;
                const sliceLen = beamLen * (0.68 + 0.34 * gauss);
                const alpha = gauss * 0.095 * lampPower;

                ctx.save();
                ctx.translate(lx, ly);
                ctx.rotate(sliceAng);
                const g = ctx.createLinearGradient(0, 0, sliceLen, 0);
                g.addColorStop(0, `rgba(255, 250, 224, ${(alpha * 1.9).toFixed(4)})`);
                g.addColorStop(0.18, `rgba(255, 236, 174, ${(alpha * 1.35).toFixed(4)})`);
                g.addColorStop(0.55, `rgba(255, 224, 148, ${(alpha * 0.45).toFixed(4)})`);
                g.addColorStop(1, "rgba(255, 220, 140, 0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.moveTo(0, -1.5);
                ctx.lineTo(sliceLen, -Math.tan(sliceSpread) * sliceLen);
                ctx.lineTo(sliceLen, Math.tan(sliceSpread) * sliceLen);
                ctx.lineTo(0, 1.5);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
              }

              // 3. Drifting sea-mist puffs illuminated ONLY where the volumetric beam sweeps through them!
              for (let i = 0; i < fogPuffs.length; i++) {
                const fp = fogPuffs[i];
                fp.u = (fp.u + fp.vx * dt) % 1;
                const fx = lb.left + fp.u * lb.width;
                const fy = lb.top + fp.v * lb.height;
                const dx = fx - lx, dy = fy - ly;
                const dist = Math.hypot(dx, dy);
                if (dist > 14 && dist < beamLen * 0.92) {
                  let angDiff = Math.atan2(dy, dx) - beamAng;
                  while (angDiff > Math.PI) angDiff -= Math.PI * 2;
                  while (angDiff < -Math.PI) angDiff += Math.PI * 2;
                  if (Math.abs(angDiff) < halfCone * 1.15) {
                    const angW = Math.exp(-Math.pow(angDiff / (halfCone * 0.62), 2));
                    const distW = Math.pow(1 - dist / (beamLen * 0.92), 1.5);
                    const mistA = angW * distW * 0.24 * lampPower;
                    const mg = ctx.createRadialGradient(fx, fy, 1, fx, fy, fp.r);
                    mg.addColorStop(0, `rgba(255, 242, 196, ${mistA.toFixed(4)})`);
                    mg.addColorStop(1, "rgba(255, 230, 164, 0)");
                    ctx.fillStyle = mg;
                    ctx.beginPath();
                    ctx.arc(fx, fy, fp.r, 0, Math.PI * 2);
                    ctx.fill();
                  }
                }
              }

              // 4. Warm incandescent lantern core + delicate 4-point optical diffraction star-flare
              const bulb = ctx.createRadialGradient(lx, ly, 1, lx, ly, 34);
              bulb.addColorStop(0, `rgba(255, 254, 240, ${(0.98 * lampPower).toFixed(3)})`);
              bulb.addColorStop(0.24, `rgba(255, 232, 152, ${(0.68 * lampPower).toFixed(3)})`);
              bulb.addColorStop(0.60, `rgba(255, 198, 102, ${(0.22 * lampPower).toFixed(3)})`);
              bulb.addColorStop(1, "rgba(255, 190, 90, 0)");
              ctx.fillStyle = bulb;
              ctx.beginPath();
              ctx.arc(lx, ly, 34, 0, Math.PI * 2);
              ctx.fill();

              // Crisp horizontal & vertical lens flare glint
              ctx.strokeStyle = `rgba(255, 250, 224, ${(0.42 * lampPower).toFixed(3)})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(lx - 22, ly); ctx.lineTo(lx + 22, ly);
              ctx.moveTo(lx, ly - 15); ctx.lineTo(lx, ly + 15);
              ctx.stroke();

              ctx.restore();
            } else if (typeof WebGLFX !== "undefined") {
              WebGLFX.renderLighthouse(t, 0, 0, 0, 0);
            }
          }
        } else if (typeof WebGLFX !== "undefined") {
          WebGLFX.renderLighthouse(t, 0, 0, 0, 0);
        }

        const birdVis = Math.max(s0Vis * 0.75, s2Vis);
        if (birdVis > 0.02) {
          ctx.strokeStyle = `rgba(38, 37, 34, ${(0.42 * birdVis).toFixed(3)})`;
          ctx.lineWidth = 1.15;
          for (let i = 0; i < birds.length; i++) {
            const b = birds[i];
            const bx = ((b.x + t * b.speed + p * 0.25) % 1.2 - 0.1) * w;
            let by = (b.y + Math.sin(t * 0.9 + b.phase) * 0.015) * h;
            const dCur = Math.hypot(bx - curX, by - curY);
            if (dCur < 130) by -= (1 - dCur / 130) * 28;
            const flap = Math.sin(t * (dCur < 130 ? 7.2 : 3.8) + b.phase) * 3.2 * b.scale;
            const span = 6.5 * b.scale;
            ctx.beginPath();
            ctx.moveTo(bx - span, by + flap);
            ctx.quadraticCurveTo(bx - span * 0.4, by - 3 * b.scale, bx, by);
            ctx.quadraticCurveTo(bx + span * 0.4, by - 3 * b.scale, bx + span, by + flap);
            ctx.stroke();
          }
        }

        // --- SCENE 3 (Qianhai Night Sea): Interactive star constellations near cursor ---
        if (s3Vis > 0.02) {
          for (let i = 0; i < stars.length; i++) {
            const st = stars[i];
            const sx = st.x * w, sy = st.y * h;
            const dCur = Math.hypot(sx - curX, sy - curY);
            const boost = dCur < 150 ? (1 - dCur / 150) : 0;
            const tw = 0.45 + 0.55 * Math.sin(t * 2.2 + st.phase);
            const alpha = (0.28 * tw + 0.65 * boost) * s3Vis;
            ctx.fillStyle = `rgba(255, 246, 214, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, st.r + boost * 1.4, 0, Math.PI * 2);
            ctx.fill();

            if (boost > 0.15) {
              for (let j = i + 1; j < stars.length; j++) {
                const st2 = stars[j];
                const sx2 = st2.x * w, sy2 = st2.y * h;
                const dPair = Math.hypot(sx - sx2, sy - sy2);
                const dCur2 = Math.hypot(sx2 - curX, sy2 - curY);
                if (dPair < 135 && dCur2 < 165) {
                  const la = Math.min(boost, 1 - dPair / 135) * 0.36 * s3Vis;
                  ctx.strokeStyle = `rgba(255, 242, 200, ${la.toFixed(3)})`;
                  ctx.lineWidth = 0.8;
                  ctx.beginPath();
                  ctx.moveTo(sx, sy);
                  ctx.lineTo(sx2, sy2);
                  ctx.stroke();
                }
              }
            }
          }
        }

        // Click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.life -= dt * 0.85;
          if (rp.life <= 0) { ripples.splice(i, 1); continue; }
          const curR = lerp(rp.r, rp.maxR, 1 - rp.life);
          ctx.save();
          ctx.translate(rp.x, rp.y);
          if (rp.flat) ctx.scale(1.6, 0.48);
          ctx.strokeStyle = rp.warm
            ? `rgba(255, 224, 152, ${(rp.life * 0.58).toFixed(3)})`
            : `rgba(82, 112, 138, ${(rp.life * 0.48).toFixed(3)})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(0, 0, curR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Clearly visible anatomical cat pawprints (main pad + 4 tiny toes), fading over ~5.5s
        for (let i = pawprints.length - 1; i >= 0; i--) {
          const pw = pawprints[i];
          pw.life -= dt * 0.18;
          if (pw.life <= 0) { pawprints.splice(i, 1); continue; }
          const a = pw.life * pw.life * 0.42 * Math.max(0.45, pw.scale);
          ctx.save();
          ctx.translate(pw.x, pw.y);
          ctx.rotate(pw.angle);
          ctx.scale(pw.scale, pw.scale * 0.65);
          ctx.fillStyle = `rgba(38, 35, 31, ${a.toFixed(3)})`;
          // Main pad
          ctx.beginPath();
          ctx.ellipse(0, 0, 4.4, 3.6, 0, 0, Math.PI * 2);
          ctx.fill();
          // 4 delicate toe beans ahead of pad
          const toes = [[5.2, -3.4], [6.6, -1.1], [6.6, 1.3], [5.1, 3.5]];
          for (let k = 0; k < 4; k++) {
            ctx.beginPath();
            ctx.ellipse(toes[k][0], toes[k][1], 1.7, 1.35, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        for (let i = smokes.length - 1; i >= 0; i--) {
          const s = smokes[i];
          s.x += s.vx * dt; s.y += s.vy * dt; s.r += 10 * dt; s.life -= s.decay * dt;
          if (s.life <= 0) { smokes.splice(i, 1); continue; }
          const sg = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r);
          sg.addColorStop(0, `rgba(36, 35, 32, ${(s.life * 0.11).toFixed(3)})`);
          sg.addColorStop(1, "rgba(36, 35, 32, 0)");
          ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        }

        const wb = cat.walkBlend;
        const breath = Math.sin(t * 2.0) * 0.015;
        const runBound = Math.abs(Math.sin(cat.gait)) * (4.5 + speed3D * 14) * wb * proj.scale;
        const squash = Math.cos(cat.gait * 2) * 0.03 * wb;
        const depthTilt = clamp(cat.vz * -0.18 * cat.facing, -0.12, 0.12);

        const catVis = clamp(1 - catHideAlpha, 0, 1);
        if (catVis > 0.01 && window.innerWidth > 820) {
          const shR = (34 + wb * 20) * proj.scale;
          const shg = ctx.createRadialGradient(proj.sx, proj.sy + 2, 2, proj.sx, proj.sy + 2, shR);
          shg.addColorStop(0, `rgba(36, 35, 32, ${(0.18 * proj.mistAlpha * catVis).toFixed(3)})`);
          shg.addColorStop(1, "rgba(36, 35, 32, 0)");
          ctx.fillStyle = shg; ctx.beginPath(); ctx.ellipse(proj.sx, proj.sy + 2, shR, 6.5 * proj.scale, 0, 0, Math.PI * 2); ctx.fill();

          ctx.save();
          ctx.translate(proj.sx, proj.sy - runBound);
          ctx.rotate(depthTilt);
          ctx.scale(cat.facing * proj.scale * (1 + squash), proj.scale * (1 + breath - squash));

          const baseH = clamp(h * 0.145, 92, 128);
          if (1 - wb > 0.02 && catSitImg && catSitImg.complete && catSitImg.naturalWidth > 0) {
            const sw = baseH * (catSitImg.naturalWidth / catSitImg.naturalHeight);
            ctx.save(); ctx.globalAlpha = clamp((1 - wb) * proj.mistAlpha * catVis, 0, 1);
            ctx.drawImage(catSitImg, -sw * 0.48, -baseH + 4, sw, baseH); ctx.restore();
          }
          if (wb > 0.02) {
            const cycle = ((cat.gait / (Math.PI * 2)) % 1 + 1) % 1;
            const fPos = cycle * 4;
            const idxA = Math.floor(fPos) % 4;
            const idxB = (idxA + 1) % 4;
            const blendB = fPos - Math.floor(fPos);
            const smoothB = blendB * blendB * (3 - 2 * blendB);
            const imgA = catWalkFrames[idxA];
            const imgB = catWalkFrames[idxB];
            const wh = baseH * 1.12;
            if (imgA && imgA.complete && imgA.naturalWidth > 0) {
              const ww = wh * (imgA.naturalWidth / imgA.naturalHeight);
              ctx.save(); ctx.globalAlpha = clamp(wb * (1 - smoothB * 0.85) * proj.mistAlpha * catVis, 0, 1);
              ctx.drawImage(imgA, -ww * 0.50, -wh + 6, ww, wh); ctx.restore();
            }
            if (imgB && imgB.complete && imgB.naturalWidth > 0 && smoothB > 0.02) {
              const ww = wh * (imgB.naturalWidth / imgB.naturalHeight);
              ctx.save(); ctx.globalAlpha = clamp(wb * smoothB * proj.mistAlpha * catVis, 0, 1);
              ctx.drawImage(imgB, -ww * 0.50, -wh + 6, ww, wh); ctx.restore();
            }
          }
          ctx.restore();
        }

        requestAnimationFrame(loop);
      }

      function init() {
        resize();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", (e) => {
          mx = e.clientX / Math.max(1, w);
          my = e.clientY / Math.max(1, h);
        }, { passive: true });
        requestAnimationFrame(loop);
      }

      return { init, interact };
    })();

    /* ============================================================
       2. 100% PURE 2D CANVAS PHOTOREALISTIC PAPER-BURN ENGINE
          (Zero WebGL dependency — guaranteed visible everywhere!
           ACES Filmic Gold->Deep-Red Ember, 7Hz Bidirectional Heat Pulses,
           Porous Fibrous Black Char, Uneven Thermal Gusts, Rising Cinders)
       ============================================================ */
    const PaperBurn = (() => {
      const stage = document.getElementById("paper-stage");
      const canvas = document.getElementById("burn-canvas");
      const ctx = canvas.getContext("2d");
      const glCanvas = document.getElementById("burn-gl");
      let bgl = null, bglProg = null, uResL = null, uOrigL = null, uRadL = null, uTimeL = null, uSeedL = null;

      function initBurnGL() {
        if (!glCanvas) return;
        try {
          bgl = glCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false, powerPreference: "high-performance" });
        } catch (e) { bgl = null; }
        if (!bgl) return;

        // 1:1 Full-Retina WebGL Port of the Original Porous-Char Smoky ACES Paper Burn
        // Preserves exact lacy black ash pinholes, residual cooling char embers,
        // bidirectional ACES ember front, and wide toasted-sepia smoky halo — with ZERO pixelation!
        const vs = `
          attribute vec2 aP;
          varying vec2 vUv;
          void main() {
            vUv = aP * 0.5 + 0.5;
            gl_Position = vec4(aP, 0.0, 1.0);
          }
        `;
        const fs = `
          precision highp float;
          uniform vec2 uRes;
          uniform vec2 uOrig;
          uniform float uRad;
          uniform float uTime;
          uniform float uSeed;
          varying vec2 vUv;

          // Precision-safe smooth value noise (no sin() banding, C2 quintic interpolation)
          float hash12(vec2 p, float sd) {
            vec3 p3 = fract(vec3(p.xyx + sd) * 0.1031);
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.x + p3.y) * p3.z);
          }

          float vnoise(vec2 p, float sd) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
            float a = hash12(i, sd);
            float b = hash12(i + vec2(1.0, 0.0), sd);
            float c = hash12(i + vec2(0.0, 1.0), sd);
            float d = hash12(i + vec2(1.0, 1.0), sd);
            return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
          }

          float fbm3(vec2 p, float sd) {
            float v = 0.0, a = 0.52, f = 1.0;
            for (int i = 0; i < 3; i++) {
              v += vnoise(p * f, sd + float(i) * 19.3) * a;
              f *= 2.06;
              a *= 0.48;
            }
            return v;
          }

          float fbm2(vec2 p, float sd) {
            return vnoise(p, sd) * 0.52 + vnoise(p * 2.06, sd + 17.1) * 0.25;
          }

          vec3 acesFilmic(vec3 x) {
            vec3 v = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
            return pow(clamp(v, 0.0, 1.0), vec3(1.0 / 2.2));
          }

          vec3 emberColor(float h) {
            vec3 hdr;
            if (h < 0.52) {
              float t = h / 0.52;
              hdr = vec3(
                0.28 + (1.10 - 0.28) * t,
                0.018 + (0.40 - 0.018) * t * t,
                0.002 + (0.055 - 0.002) * t * t
              );
            } else {
              float t = (h - 0.52) / 0.48;
              hdr = vec3(
                1.10 + (1.85 - 1.10) * t,
                0.40 + (1.02 - 0.40) * t,
                0.055 + (0.30 - 0.055) * t
              );
            }
            return acesFilmic(hdr);
          }

          void main() {
            vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
            float aspect = uRes.x / max(1.0, uRes.y);
            vec2 pos = vec2(uv.x * aspect, uv.y);
            vec2 orig = vec2(uOrig.x * aspect, uOrig.y);
            vec2 d = pos - orig;

            // Rising heat burns faster upward (dy < 0) than downward
            float tdy = (d.y < 0.0) ? d.y * 0.74 : d.y * 1.15;
            float dist = sqrt(d.x * d.x + tdy * tdy);

            // Exact original domain-warped uneven paper-fiber noise
            float wx = fbm2(pos * 2.2, uSeed + 3.0) - 0.5;
            float wy = fbm2(pos * 2.2 + vec2(5.1, 2.7), uSeed + 17.0) - 0.5;
            float nMacro = fbm3(pos * 2.9 + vec2(wx, wy) * 1.1, uSeed + 41.0);
            float nFine = fbm2(pos * 14.0, uSeed + 83.0);
            float nPore = fbm2(pos * 34.0, uSeed + 131.0);

            float uneven = (nMacro - 0.5) * 0.42 + (nFine - 0.5) * 0.085;
            float delta = (dist - uneven) - uRad;

            float charTrail = 0.046;
            float scorchMax = 0.078;

            // Subtle warm cotton paper grain (ultra-fine, never pixelated)
            float paperGrain = (vnoise(pos * 120.0, uSeed + 199.0) - 0.5) * 0.018;
            vec3 paperCol = vec3(0.980, 0.973, 0.953) + paperGrain;

            // Untouched paper fast path
            if (delta > scorchMax) {
              gl_FragColor = vec4(paperCol, 1.0);
              return;
            }

            // Fully burned transparent opening (with faint trailing smoke wisp)
            if (delta < -charTrail - 0.025) {
              gl_FragColor = vec4(0.0);
              return;
            }

            float pore = clamp(nFine * 0.62 + nPore * 0.48, 0.0, 1.0);

            // 1. POROUS LACY BLACK CHAR & SMOKY ASH BEHIND THE FLAME (delta < 0)
            if (delta < 0.0) {
              float age = clamp(-delta / charTrail, 0.0, 1.0);
              // Smooth anti-aliased porous pinholes opening cleanly to the watercolor scene beneath
              float holeMask = smoothstep(age * 0.96 + 0.02, age * 0.96 + 0.14, pore);
              float coolFade = 1.0 - age;
              float residual = coolFade * coolFade * coolFade * smoothstep(0.50, 0.72, pore);
              vec3 ashCol = vec3(
                (18.0 + residual * 125.0) / 255.0,
                (13.0 + residual * 26.0) / 255.0,
                (10.0 + residual * 7.0) / 255.0
              );
              float ashAlpha = holeMask * clamp((1.0 - age) * 3.0, 0.0, 1.0);
              // Subtle smoky veil hugging the charred paper rim
              float smokeAlpha = smoothstep(1.0, 0.0, (-delta) / (charTrail + 0.025)) * 0.16 * (1.0 - ashAlpha);
              float finalA = clamp(ashAlpha + smokeAlpha, 0.0, 1.0);
              vec3 finalC = mix(vec3(0.11, 0.085, 0.07), ashCol, ashAlpha / max(finalA, 0.001));
              gl_FragColor = vec4(finalC, finalA);
              return;
            }

            // 2. ACTIVE EMBER & SMOKY TOASTED SEPIA SCORCH ZONE (delta >= 0)
            float ang = atan(d.y, d.x);
            float run1 = sin(ang * 5.0 - uTime * 5.5 + pore * 5.0) * 0.5 + 0.5;
            float run2 = sin(ang * 7.0 + uTime * 3.8 + pore * 4.0) * 0.5 + 0.5;
            float flk = 0.74 + 0.26 * sin(uTime * 36.0 + pore * 16.0);
            float heat = clamp((0.26 + 0.56 * run1 * run2 + 0.34 * pore) * flk, 0.0, 1.0);

            float emberW = 0.006 + 0.009 * heat;
            float charFront = emberW + 0.013;

            if (delta < emberW) {
              float u = delta / emberW;
              float core = clamp((1.0 - abs(u - 0.35) * 1.42) * heat, 0.0, 1.0);
              gl_FragColor = vec4(emberColor(core), 1.0);
            } else if (delta < charFront) {
              float t = (delta - emberW) / (charFront - emberW);
              vec3 cChar = vec3(
                (20.0 + t * 52.0) / 255.0,
                (14.0 + t * 28.0) / 255.0,
                (11.0 + t * 15.0) / 255.0
              );
              gl_FragColor = vec4(cChar, 1.0);
            } else {
              // Authentic smoky toasted-sepia scorch halo fading organically into warm cotton paper
              float t = (delta - charFront) / (scorchMax - charFront);
              float fw = clamp(t + (pore - 0.5) * 0.24, 0.0, 1.0);
              float ease = fw * fw * (3.0 - 2.0 * fw);
              vec3 scorchCol = vec3(88.0 / 255.0, 54.0 / 255.0, 30.0 / 255.0);
              vec3 col = mix(scorchCol, paperCol, ease);
              gl_FragColor = vec4(col, 1.0);
            }
          }
        `;

        const c = (t, s) => {
          const sh = bgl.createShader(t);
          bgl.shaderSource(sh, s);
          bgl.compileShader(sh);
          if (!bgl.getShaderParameter(sh, bgl.COMPILE_STATUS)) {
            console.warn("BurnGL error:", bgl.getShaderInfoLog(sh));
            return null;
          }
          return sh;
        };
        const vsh = c(bgl.VERTEX_SHADER, vs);
        const fsh = c(bgl.FRAGMENT_SHADER, fs);
        if (!vsh || !fsh) { bgl = null; return; }
        bglProg = bgl.createProgram();
        bgl.attachShader(bglProg, vsh);
        bgl.attachShader(bglProg, fsh);
        bgl.linkProgram(bglProg);
        if (!bgl.getProgramParameter(bglProg, bgl.LINK_STATUS)) { bgl = null; return; }

        const buf = bgl.createBuffer();
        bgl.bindBuffer(bgl.ARRAY_BUFFER, buf);
        bgl.bufferData(bgl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), bgl.STATIC_DRAW);
        const loc = bgl.getAttribLocation(bglProg, "aP");
        bgl.enableVertexAttribArray(loc);
        bgl.vertexAttribPointer(loc, 2, bgl.FLOAT, false, 0, 0);
        uResL = bgl.getUniformLocation(bglProg, "uRes");
        uOrigL = bgl.getUniformLocation(bglProg, "uOrig");
        uRadL = bgl.getUniformLocation(bglProg, "uRad");
        uTimeL = bgl.getUniformLocation(bglProg, "uTime");
        uSeedL = bgl.getUniformLocation(bglProg, "uSeed");
      }

      function renderBurnGL(rad, clk) {
        if (!bgl || !bglProg) return false;
        bgl.clearColor(0, 0, 0, 0);
        bgl.clear(bgl.COLOR_BUFFER_BIT);
        bgl.useProgram(bglProg);
        bgl.uniform2f(uResL, glCanvas.width, glCanvas.height);
        bgl.uniform2f(uOrigL, originX, originY);
        bgl.uniform1f(uRadL, rad);
        bgl.uniform1f(uTimeL, clk);
        bgl.uniform1f(uSeedL, seed * 0.13);
        bgl.drawArrays(bgl.TRIANGLE_STRIP, 0, 4);
        return true;
      }

      const termWrap = document.getElementById("paper-terminal-wrap");
      const termEl = document.getElementById("paper-terminal");

      const TERMINAL_LINES = [
        { text: "Xinghan Pan", muted: false },
        { text: "Student, Builder, Humanist", muted: true }
      ];

      let typeTimer = null;
      function renderTerminal(instant) {
        if (typeTimer) clearTimeout(typeTimer);
        termEl.innerHTML = "";
        if (instant) {
          TERMINAL_LINES.forEach((l, i) => {
            const p = document.createElement("p");
            p.className = "term-line" + (l.muted ? " is-muted" : "");
            p.textContent = l.text;
            if (i === TERMINAL_LINES.length - 1) { const c = document.createElement("span"); c.className = "term-cursor"; p.appendChild(c); }
            termEl.appendChild(p);
          });
          return;
        }
        let li = 0, ci = 0;
        const cursor = document.createElement("span"); cursor.className = "term-cursor";
        function mk(def) { const p = document.createElement("p"); p.className = "term-line" + (def.muted ? " is-muted" : ""); termEl.appendChild(p); return p; }
        let curP = mk(TERMINAL_LINES[0]); curP.appendChild(cursor);
        function tick() {
          if (li >= TERMINAL_LINES.length) return;
          const def = TERMINAL_LINES[li];
          if (ci < def.text.length) {
            cursor.remove(); curP.textContent = def.text.slice(0, ci + 1); curP.appendChild(cursor); ci++;
            typeTimer = setTimeout(tick, 18);
          } else {
            li++; ci = 0;
            if (li < TERMINAL_LINES.length) { curP = mk(TERMINAL_LINES[li]); curP.appendChild(cursor); typeTimer = setTimeout(tick, 75); }
          }
        }
        typeTimer = setTimeout(tick, 60);
      }

      // 2D Fallback (ONLY initialized & executed if WebGL is unavailable)
      const GW = 480, GH = 300;
      let off = null, offCtx = null, imgData = null, px = null;
      let edgeField = null, angleField = null, poreField = null, fiberGrain = null;

      function acesByte(x) {
        const v = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
        const c = v < 0 ? 0 : (v > 1 ? 1 : v);
        return Math.round(Math.pow(c, 1 / 2.2) * 255);
      }
      const emberR = new Uint8Array(256), emberG = new Uint8Array(256), emberB = new Uint8Array(256);
      for (let i = 0; i < 256; i++) {
        const h = i / 255;
        let r, g, b;
        if (h < 0.52) {
          const t = h / 0.52;
          r = 0.28 + 0.82 * t; g = 0.018 + 0.382 * t * t; b = 0.002 + 0.053 * t * t;
        } else {
          const t = (h - 0.52) / 0.48;
          r = 1.10 + 0.75 * t; g = 0.40 + 0.62 * t; b = 0.055 + 0.245 * t;
        }
        emberR[i] = acesByte(r); emberG[i] = acesByte(g); emberB[i] = acesByte(b);
      }

      function hash2(x, y, sd) {
        let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(sd, 1442695041);
        n = (n ^ (n >>> 13)) >>> 0;
        n = Math.imul(n, 1274126177) >>> 0;
        return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
      }
      function vnoise2(x, y, sd) {
        const xi = Math.floor(x), yi = Math.floor(y);
        const xf = x - xi, yf = y - yi;
        const ux = xf * xf * (3 - 2 * xf), uy = yf * yf * (3 - 2 * yf);
        const aa = hash2(xi, yi, sd), ba = hash2(xi + 1, yi, sd);
        const ab = hash2(xi, yi + 1, sd), bb = hash2(xi + 1, yi + 1, sd);
        return (aa + (ba - aa) * ux) + ((ab + (bb - ab) * ux) - (aa + (ba - aa) * ux)) * uy;
      }
      function fbmCPU(x, y, sd, octs) {
        let v = 0, a = 0.52, f = 1;
        for (let o = 0; o < octs; o++) { v += vnoise2(x * f, y * f, sd + o * 29) * a; f *= 2.06; a *= 0.48; }
        return v;
      }

      function prepareCPUFallback() {
        if (!off) {
          off = document.createElement("canvas"); off.width = GW; off.height = GH;
          offCtx = off.getContext("2d"); imgData = offCtx.createImageData(GW, GH); px = imgData.data;
          edgeField = new Float32Array(GW * GH); angleField = new Float32Array(GW * GH);
          poreField = new Float32Array(GW * GH); fiberGrain = new Int8Array(GW * GH);
        }
        const aspect = w / Math.max(1, h);
        const ox = originX * aspect, oy = originY;
        let farthest = 0;
        for (let y = 0; y < GH; y++) {
          const ny = y / GH, dy = ny - oy;
          for (let x = 0; x < GW; x++) {
            const nx = (x / GW) * aspect, dx = nx - ox, idx = y * GW + x;
            const tdy = dy < 0 ? dy * 0.74 : dy * 1.15;
            const dist = Math.sqrt(dx * dx + tdy * tdy);
            const wx = fbmCPU(nx * 2.2, ny * 2.2, seed + 3, 2) - 0.5;
            const wy = fbmCPU(nx * 2.2 + 5.1, ny * 2.2 + 2.7, seed + 17, 2) - 0.5;
            const nMacro = fbmCPU(nx * 2.9 + wx * 1.1, ny * 2.9 + wy * 1.1, seed + 41, 3);
            const nFine = fbmCPU(nx * 14.0, ny * 14.0, seed + 83, 2);
            const ef = dist - ((nMacro - 0.5) * 0.42 + (nFine - 0.5) * 0.085);
            edgeField[idx] = ef;
            if (ef > farthest) farthest = ef;
            angleField[idx] = Math.atan2(dy, dx);
            poreField[idx] = nFine * 0.65 + hash2(x, y, seed + 131) * 0.35;
            fiberGrain[idx] = Math.round((hash2(x, y, seed + 199) - 0.5) * 8);
            const p = idx * 4, g = fiberGrain[idx];
            px[p] = Math.min(255, Math.max(0, 250 + g));
            px[p + 1] = Math.min(255, Math.max(0, 248 + g));
            px[p + 2] = Math.min(255, Math.max(0, 243 + g));
            px[p + 3] = 255;
          }
        }
        maxBurnRadius = farthest + 0.095;
      }

      function renderCPUFallback(tSec) {
        const charTrail = 0.044, scorchMax = 0.075;
        for (let y = 0; y < GH; y++) {
          for (let x = 0; x < GW; x++) {
            const idx = y * GW + x, delta = edgeField[idx] - radius, p = idx * 4;
            if (delta > scorchMax) continue;
            if (delta < -charTrail) { if (px[p + 3] !== 0) px[p + 3] = 0; continue; }
            if (delta < 0) {
              const age = -delta / charTrail;
              const hole = (poreField[idx] - (age * 0.96 + 0.02)) / 0.12;
              if (hole <= 0) { px[p + 3] = 0; }
              else {
                const cool = 1 - age, res = cool * cool * cool * (poreField[idx] > 0.56 ? 1 : 0);
                px[p] = Math.round(18 + res * 120); px[p + 1] = Math.round(13 + res * 24); px[p + 2] = Math.round(10 + res * 6);
                px[p + 3] = Math.round(255 * Math.min(1, hole) * Math.min(1, (1 - age) * 3.0));
              }
              continue;
            }
            const ang = angleField[idx];
            const run1 = Math.sin(ang * 5.0 - tSec * 5.5 + poreField[idx] * 5.0) * 0.5 + 0.5;
            const run2 = Math.sin(ang * 7.0 + tSec * 3.8 + poreField[idx] * 4.0) * 0.5 + 0.5;
            const flk = 0.74 + 0.26 * Math.sin(tSec * 36.0 + poreField[idx] * 16.0);
            const heat = Math.min(1.0, (0.26 + 0.56 * run1 * run2 + 0.34 * poreField[idx]) * flk);
            const emberW = 0.006 + 0.009 * heat, charFront = emberW + 0.012;
            if (delta < emberW) {
              const u = delta / emberW, core = Math.max(0, Math.min(1, (1.0 - Math.abs(u - 0.35) * 1.42) * heat));
              const lut = Math.min(255, Math.max(0, Math.round(core * 255)));
              px[p] = emberR[lut]; px[p + 1] = emberG[lut]; px[p + 2] = emberB[lut]; px[p + 3] = 255;
            } else if (delta < charFront) {
              const t = (delta - emberW) / (charFront - emberW);
              px[p] = Math.round(20 + t * 50); px[p + 1] = Math.round(14 + t * 28); px[p + 2] = Math.round(11 + t * 14); px[p + 3] = 255;
            } else {
              const t = (delta - charFront) / (scorchMax - charFront);
              const fw = Math.min(1, Math.max(0, t + (poreField[idx] - 0.5) * 0.22));
              const ease = fw * fw * (3 - 2 * fw), g = fiberGrain[idx];
              px[p] = Math.min(255, Math.max(0, Math.round(88 + (250 - 88) * ease + g)));
              px[p + 1] = Math.min(255, Math.max(0, Math.round(54 + (248 - 54) * ease + g)));
              px[p + 2] = Math.min(255, Math.max(0, Math.round(30 + (243 - 30) * ease + g)));
              px[p + 3] = 255;
            }
          }
        }
        offCtx.putImageData(imgData, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(off, 0, 0, w, h);
      }

      let w = 0, h = 0, originX = 0.5, originY = 0.5;
      let radius = 0, maxBurnRadius = 1.9, burnClock = 0, lastTs = 0, rafId = null, touchY = null;
      let seed = 2026;
      let cinders = [];

      function drawStaticPaper() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#FAF8F3";
        ctx.fillRect(0, 0, w, h);
      }

      function computeMaxRadius() {
        const asp = w / Math.max(1, h);
        const ox = originX * asp, oy = originY;
        const corners = [[0, 0], [asp, 0], [0, 1], [asp, 1]];
        let farthest = 0;
        for (const [cx, cy] of corners) {
          const dx = cx - ox, dy = (cy - oy) * (cy < oy ? 0.74 : 1.15);
          const d = Math.hypot(dx, dy);
          if (d > farthest) farthest = d;
        }
        return farthest + 0.30;
      }

      function renderBurnFrame(dt, ts) {
        burnClock += dt;

        // Faster than original (~2.0s total) while preserving the natural gusting organic burn cadence
        const ramp = Math.min(1.0, burnClock * 2.2);
        const g1 = Math.sin(burnClock * 4.2 + seed * 0.1) * 0.5 + 0.5;
        const g2 = Math.sin(burnClock * 8.5 + seed * 0.3) * 0.5 + 0.5;
        const gust = 0.62 + 0.68 * g1 * g1 + 0.22 * g2;
        const tail = 1.0 + Math.max(0, (radius / maxBurnRadius) - 0.38) * 1.9;
        radius += (0.28 + 0.64 * ramp) * gust * tail * dt;

        ctx.clearRect(0, 0, w, h);
        if (!renderBurnGL(radius, burnClock)) {
          renderCPUFallback(ts * 0.001);
        }

        // Warm orange -> deep-red cinders rising off the upper burning arc
        if (radius < maxBurnRadius * 0.90 && cinders.length < 55) {
          for (let k = 0; k < 2; k++) {
            if (Math.random() < 0.65) {
              const ang = -Math.PI * (0.08 + Math.random() * 0.84);
              const cx = originX * w + Math.cos(ang) * radius * h;
              const cy = originY * h + Math.sin(ang) * radius * h * 1.12;
              if (cx > 0 && cx < w && cy > 0 && cy < h) {
                cinders.push({
                  x: cx, y: cy,
                  vx: (Math.random() - 0.5) * 30,
                  vy: -32 - Math.random() * 68,
                  life: 1,
                  decay: 1.5 + Math.random() * 1.2,
                  size: 1.0 + Math.random() * 1.6
                });
              }
            }
          }
        }

        for (let i = cinders.length - 1; i >= 0; i--) {
          const c = cinders[i];
          c.x += c.vx * dt; c.y += c.vy * dt;
          c.vx += (Math.random() - 0.5) * 32 * dt;
          c.life -= c.decay * dt;
          if (c.life <= 0) { cinders.splice(i, 1); continue; }
          const lut = Math.min(210, Math.max(0, Math.round(c.life * 210)));
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.size * (0.4 + c.life * 0.6), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${emberR[lut]}, ${emberG[lut]}, ${emberB[lut]}, ${c.life.toFixed(2)})`;
          ctx.fill();
        }

        termWrap.style.opacity = Math.max(0, 1 - Math.max(0, radius - 0.02) * 12).toFixed(3);

        if (radius >= maxBurnRadius) {
          finish();
          return;
        }
        rafId = requestAnimationFrame(loop);
      }

      function loop(ts) {
        if (!state.paperActive || !state.isBurning) return;
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) * 0.001) : 0.016;
        lastTs = ts;
        renderBurnFrame(dt, ts);
      }

      function finish() {
        state.paperActive = false;
        state.isBurning = false;
        if (rafId) cancelAnimationFrame(rafId);
        stage.classList.add("is-gone");
      }

      function ignite(cx, cy) {
        if (!state.paperActive || state.isBurning) return;
        originX = typeof cx === "number" ? Math.max(0.12, Math.min(0.88, cx / w)) : 0.5;
        originY = typeof cy === "number" ? Math.max(0.12, Math.min(0.88, cy / h)) : 0.5;
        seed = Math.floor(Math.random() * 900) + 10;
        if (bgl && bglProg) {
          maxBurnRadius = computeMaxRadius();
        } else {
          prepareCPUFallback();
        }
        radius = 0.018;
        burnClock = 0;
        lastTs = 0;
        cinders = [];
        state.isBurning = true;
        rafId = requestAnimationFrame(loop);
      }

      function replay() {
        switchPage("experience");
        goToAnchor(0); state.scenePos = 0; state.transT = 1;
        if (rafId) cancelAnimationFrame(rafId);
        radius = 0; burnClock = 0; lastTs = 0; cinders = [];
        state.isBurning = false;
        state.paperActive = true;
        stage.classList.remove("is-gone");
        termWrap.style.opacity = "1";
        renderTerminal(true);
        resize();
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (glCanvas && bgl) {
          glCanvas.width = Math.floor(w * dpr);
          glCanvas.height = Math.floor(h * dpr);
          bgl.viewport(0, 0, glCanvas.width, glCanvas.height);
        }
        if (state.paperActive && !state.isBurning) {
          if (!renderBurnGL(-0.2, 0)) drawStaticPaper();
          else ctx.clearRect(0, 0, w, h);
        }
      }

      function init() {
        initBurnGL();
        renderTerminal(false);
        resize();
        window.addEventListener("resize", resize);
        stage.addEventListener("click", (e) => ignite(e.clientX, e.clientY));
        stage.addEventListener("wheel", (e) => {
          if (!state.paperActive) return;
          e.preventDefault();
          if (!state.isBurning) ignite(w * 0.5, h * 0.5);
        }, { passive: false });
        stage.addEventListener("touchstart", (e) => { if (e.touches.length === 1) touchY = e.touches[0].clientY; }, { passive: true });
        stage.addEventListener("touchmove", (e) => {
          if (!state.paperActive || touchY === null) return;
          if (Math.abs(touchY - e.touches[0].clientY) > 10 && !state.isBurning) ignite(w * 0.5, h * 0.5);
        }, { passive: true });
      }

      function refreshLang() {
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        TERMINAL_LINES[0].text = isZh ? "潘星翰" : "Xinghan Pan";
        TERMINAL_LINES[1].text = isZh ? "学生、创造者与人文主义者" : "Student, Builder, Humanist";
        if (termEl && termEl.childElementCount) renderTerminal(true);
      }

      return { init, ignite, replay, refreshLang };
    })();


    /* ============================================================
       DEDICATED EXPERIENCE PAGE: HD 2D-CANVAS 3D WATERCOLOR GLOBE
       (1024x512 texture -> 520x520 HD sphere with bilinear filtering,
        calibrated lat/lon alignment, 5 Anchors + 14 Global Journeys +
        29 Visited China Provinces + Live Origami Paper Airplane)
       ============================================================ */
    const ExperienceMap3D = (() => {
      const glCanvas = document.getElementById("exp-globe-gl");
      const ovCanvas = document.getElementById("exp-globe-overlay");
      const texImg = document.getElementById("globe-tex-img");
      if (!ovCanvas) return { init() {}, resize() {} };

      // ============================================================
      // TRUE 3D PERSPECTIVE WEBGL ENGINE:
      // 1) Matte Unembossed Unvisited Earth + Atmospheric Limb Glow
      // 2) Gossamer 3D Lat/Lon Wireframe Sphere (Specimen Mode Morph)
      // 3) Laser-Cut Stacked 3D Terraced Contour Relief Meshes
      //    (Vintage Letterpress Color Fills + Hairline Contour Rims)
      // 4) Orbital View <-> Low-Altitude Grazing Horizon Fly-In Camera
      // ============================================================
      let gl = null, glTex = null, glTexReady = false, uploadGlobeTex = null;
      let earthProg = null, earthVbo = null, earthUvbo = null, earthIbo = null, earthIdxCount = 0;
      let wireProg = null, wireVbo = null, wireVertCount = 0;
      let reliefProg = null, reliefVbo = null, reliefNbo = null, reliefCbo = null, reliefEdgebo = null, reliefVertCount = 0;

      // Minimal 4x4 Column-Major Matrix Math for True 3D Perspective Camera
      function mat4Perspective(fovy, aspect, near, far) {
        const f = 1.0 / Math.tan(fovy * 0.5), nf = 1.0 / (near - far);
        return new Float32Array([
          f / aspect, 0, 0, 0,
          0, f, 0, 0,
          0, 0, (far + near) * nf, -1,
          0, 0, (2 * far * near) * nf, 0
        ]);
      }
      function mat4LookAt(eye, center, up) {
        let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
        let zl = Math.hypot(zx, zy, zz) || 1; zx /= zl; zy /= zl; zz /= zl;
        let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
        let xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xy /= xl; xz /= xl;
        let yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
        return new Float32Array([
          xx, yx, zx, 0,
          xy, yy, zy, 0,
          xz, yz, zz, 0,
          -(xx*eye[0] + xy*eye[1] + xz*eye[2]),
          -(yx*eye[0] + yy*eye[1] + yz*eye[2]),
          -(zx*eye[0] + zy*eye[1] + zz*eye[2]),
          1
        ]);
      }
      function mat4Mul(a, b) {
        const o = new Float32Array(16);
        for (let c = 0; c < 4; c++) {
          for (let r = 0; r < 4; r++) {
            o[c*4 + r] = a[0*4+r]*b[c*4+0] + a[1*4+r]*b[c*4+1] + a[2*4+r]*b[c*4+2] + a[3*4+r]*b[c*4+3];
          }
        }
        return o;
      }

      // Deterministic pseudo-random for crisp reproducible topographic contours per city
      function seedHash(n) {
        const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
        return s - Math.floor(s);
      }

      // Build True 3D Extruded Laser-Cut Terraced Contour Relief Meshes for ALL Visited Regions!
      function buildTerracedReliefGeometry(places) {
        const pos = [], norm = [], col = [], edgeFlag = [];
        const DEG2RAD = Math.PI / 180;

        // Vintage Letterpress / Risograph Elevation Palette (lowland -> foothill -> ridge -> peak -> summit)
        const PAL_ANCHOR = [
          [0.44, 0.56, 0.50], // vintage celadon-sage coastal base
          [0.74, 0.65, 0.45], // warm antique ochre
          [0.80, 0.52, 0.35], // letterpress terracotta
          [0.73, 0.34, 0.25], // vermilion clay ridge
          [0.88, 0.72, 0.48], // sunlit paper-gold crest
          [0.96, 0.93, 0.86]  // warm alabaster summit cap
        ];
        const PAL_TRAVEL = [
          [0.34, 0.48, 0.55], // Prussian slate-teal base
          [0.49, 0.61, 0.58], // weathered eucalyptus
          [0.75, 0.66, 0.48], // warm parchment ochre
          [0.84, 0.58, 0.39], // risograph sienna
          [0.95, 0.91, 0.83]  // ivory peak
        ];
        const PAL_PROV = [
          [0.52, 0.60, 0.52], // soft sage lowland
          [0.77, 0.68, 0.49], // ochre terrace
          [0.82, 0.56, 0.38], // warm terracotta
          [0.93, 0.87, 0.76]  // cream paper crest
        ];
        const PAPER_WALL_LIGHT = [0.94, 0.90, 0.82]; // laser-cut cotton paper vertical riser!

        function pushTri(a, b, c, n, rgb, efA, efB, efC) {
          pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
          norm.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
          col.push(rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2]);
          edgeFlag.push(efA, efB, efC);
        }

        places.forEach((p, pIdx) => {
          const isAnchor = p.tier === "anchor";
          const isTravel = p.tier === "travel";
          const layers = isAnchor ? 6 : (isTravel ? 5 : 4);
          const baseAngR = isAnchor ? 0.054 : (isTravel ? 0.046 : 0.036);
          const maxH = isAnchor ? 0.054 : (isTravel ? 0.035 : 0.020);
          const pal = isAnchor ? PAL_ANCHOR : (isTravel ? PAL_TRAVEL : PAL_PROV);

          const la = p.lat * DEG2RAD, lo = p.lon * DEG2RAD;
          const cla = Math.cos(la), sla = Math.sin(la);
          const N = [cla * Math.sin(lo), sla, cla * Math.cos(lo)];
          // Local tangent basis (East E, North U)
          let Ex = Math.cos(lo), Ey = 0, Ez = -Math.sin(lo);
          let Ux = -sla * Math.sin(lo), Uy = cla, Uz = -sla * Math.cos(lo);

          // Unique organic ridge/coastline harmonics per location
          const sd = pIdx * 13.7 + p.lat * 0.9 + p.lon * 0.4;
          const h2 = 0.16 + seedHash(sd + 1) * 0.14;
          const p2 = seedHash(sd + 2) * Math.PI * 2;
          const h3 = 0.12 + seedHash(sd + 3) * 0.12;
          const p3 = seedHash(sd + 4) * Math.PI * 2;
          const h5 = 0.06 + seedHash(sd + 5) * 0.07;
          const p5 = seedHash(sd + 6) * Math.PI * 2;
          const aspectE = isAnchor && p.id === "hongkong" ? 1.32 : (p.city === "Taiwan" ? 0.65 : (0.85 + seedHash(sd + 7) * 0.35));
          const aspectU = p.city === "Taiwan" ? 1.45 : (0.85 + seedHash(sd + 8) * 0.35);

          const segs = isAnchor ? 24 : 18;
          let prevTopR = 1.001;

          for (let lv = 0; lv < layers; lv++) {
            const frac = lv / layers;
            const nextFrac = (lv + 1) / layers;
            const shrink = Math.pow(1.0 - frac * 0.80, 0.92);
            const rBot = prevTopR - 0.0012;
            const rTop = 1.002 + nextFrac * maxH;
            prevTopR = rTop;

            // Slight eccentric ridge shift as elevation climbs (like real mountain ridges!)
            const shiftE = (seedHash(sd + 11) - 0.5) * baseAngR * 0.45 * frac;
            const shiftU = (seedHash(sd + 12) - 0.5) * baseAngR * 0.45 * frac;

            const topPts = [];
            const botPts = [];
            for (let s = 0; s < segs; s++) {
              const ang = (s / segs) * Math.PI * 2;
              const mod = 1.0 + h2 * Math.cos(ang * 2 + p2 + lv * 0.22)
                              + h3 * Math.cos(ang * 3 + p3 - lv * 0.18)
                              + h5 * Math.cos(ang * 5 + p5 + lv * 0.35);
              const rad = baseAngR * shrink * mod;
              const de = Math.cos(ang) * rad * aspectE + shiftE;
              const du = Math.sin(ang) * rad * aspectU + shiftU;
              let vx = N[0] + Ex * de + Ux * du;
              let vy = N[1] + Ey * de + Uy * du;
              let vz = N[2] + Ez * de + Uz * du;
              const vl = Math.hypot(vx, vy, vz) || 1;
              vx /= vl; vy /= vl; vz /= vl;
              botPts.push([vx * rBot, vy * rBot, vz * rBot]);
              topPts.push([vx * rTop, vy * rTop, vz * rTop]);
            }

            // Center vertex of this terrace cap
            let cx = N[0] + Ex * shiftE + Ux * shiftU;
            let cy = N[1] + Ey * shiftE + Uy * shiftU;
            let cz = N[2] + Ez * shiftE + Uz * shiftU;
            const cl = Math.hypot(cx, cy, cz) || 1;
            const cTop = [(cx/cl)*rTop, (cy/cl)*rTop, (cz/cl)*rTop];
            const tierRgb = pal[Math.min(pal.length - 1, lv)];

            // Top flat vintage-printed terrace face (edgeFlag=1 on perimeter for crisp contour ink line!)
            for (let s = 0; s < segs; s++) {
              const s2 = (s + 1) % segs;
              pushTri(cTop, topPts[s], topPts[s2], N, tierRgb, 0.0, 1.0, 1.0);
            }

            // Vertical laser-cut paper riser side-walls
            for (let s = 0; s < segs; s++) {
              const s2 = (s + 1) % segs;
              const b1 = botPts[s], b2 = botPts[s2], t1 = topPts[s], t2 = topPts[s2];
              // Outward side normal
              const ex = b2[0] - b1[0], ey = b2[1] - b1[1], ez = b2[2] - b1[2];
              const ux = t1[0] - b1[0], uy = t1[1] - b1[1], uz = t1[2] - b1[2];
              let nx = ey*uz - ez*uy, ny = ez*ux - ex*uz, nz = ex*uy - ey*ux;
              const nl = Math.hypot(nx, ny, nz) || 1;
              nx /= nl; ny /= nl; nz /= nl;
              const wallN = [nx, ny, nz];
              // Blend warm cotton paper edge slightly with tier pigment
              const wallCol = [
                PAPER_WALL_LIGHT[0] * 0.78 + tierRgb[0] * 0.22,
                PAPER_WALL_LIGHT[1] * 0.78 + tierRgb[1] * 0.22,
                PAPER_WALL_LIGHT[2] * 0.78 + tierRgb[2] * 0.22
              ];
              pushTri(b1, b2, t2, wallN, wallCol, 0.2, 0.2, 0.85);
              pushTri(b1, t2, t1, wallN, wallCol, 0.2, 0.85, 0.85);
            }
          }
        });


        // ============================================================
        // MINIATURE 3D CITY ARCHITECTURE MODELS (UNIQUE PER CITY!)
        // Built radially along each city's true surface normal N(lat,lon)
        // ============================================================
        function addMiniArchitecture(p, N, E, U, baseR, pIdx) {
          const sXY = p.tier === "anchor" ? 2.9 : (p.tier === "travel" ? 2.4 : 1.8);
          const sH  = p.tier === "anchor" ? 3.1 : (p.tier === "travel" ? 2.5 : 1.9);
          function pt(e, u, h) {
            const se = e * sXY, su = u * sXY;
            const x = N[0] + E[0] * se + U[0] * su;
            const y = N[1] + E[1] * se + U[1] * su;
            const z = N[2] + E[2] * se + U[2] * su;
            const l = Math.hypot(x, y, z) || 1;
            const r = baseR + h * sH;
            return [(x / l) * r, (y / l) * r, (z / l) * r];
          }
          function triN(a, b, c) {
            const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2];
            const vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
            let nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx;
            const l = Math.hypot(nx, ny, nz) || 1;
            return [nx/l, ny/l, nz/l];
          }
          function addBox(e0, u0, h0, wE, wU, hT, sideRgb, topRgb) {
            const hwE = wE * 0.5, hwU = wU * 0.5;
            const b0 = pt(e0-hwE, u0-hwU, h0), b1 = pt(e0+hwE, u0-hwU, h0);
            const b2 = pt(e0+hwE, u0+hwU, h0), b3 = pt(e0-hwE, u0+hwU, h0);
            const t0 = pt(e0-hwE, u0-hwU, h0+hT), t1 = pt(e0+hwE, u0-hwU, h0+hT);
            const t2 = pt(e0+hwE, u0+hwU, h0+hT), t3 = pt(e0-hwE, u0+hwU, h0+hT);
            const sides = [[b0,b1,t1,t0],[b1,b2,t2,t1],[b2,b3,t3,t2],[b3,b0,t0,t3]];
            for (const [p0,p1,p2,p3] of sides) {
              const fn = triN(p0, p1, p2);
              pushTri(p0, p1, p2, fn, sideRgb, 0.25, 0.25, 0.92);
              pushTri(p0, p2, p3, fn, sideRgb, 0.25, 0.92, 0.92);
            }
            const tCol = topRgb || sideRgb;
            pushTri(t0, t1, t2, N, tCol, 0.95, 0.95, 0.95);
            pushTri(t0, t2, t3, N, tCol, 0.95, 0.95, 0.95);
          }
          function addPrism(e0, u0, h0, rBot, rTop, hT, segs, sideRgb, topRgb, rotOff) {
            const ro = rotOff || 0;
            const bPts = [], tPts = [];
            for (let s = 0; s < segs; s++) {
              const a = (s / segs) * Math.PI * 2 + ro;
              const ca = Math.cos(a), sa = Math.sin(a);
              bPts.push(pt(e0 + ca * rBot, u0 + sa * rBot, h0));
              tPts.push(pt(e0 + ca * rTop, u0 + sa * rTop, h0 + hT));
            }
            const topC = pt(e0, u0, h0 + hT);
            for (let s = 0; s < segs; s++) {
              const s2 = (s + 1) % segs;
              const fn = triN(bPts[s], bPts[s2], tPts[s2]);
              pushTri(bPts[s], bPts[s2], tPts[s2], fn, sideRgb, 0.2, 0.2, 0.85);
              if (rTop > 0.0005) {
                pushTri(bPts[s], tPts[s2], tPts[s], fn, sideRgb, 0.2, 0.85, 0.85);
                pushTri(topC, tPts[s], tPts[s2], N, topRgb || sideRgb, 0.0, 0.92, 0.92);
              }
            }
          }

          const IVORY = [0.95, 0.92, 0.85];
          const STONE = [0.87, 0.82, 0.72];
          const GLASS = [0.68, 0.80, 0.85];
          const BLUE_ROOF = [0.24, 0.39, 0.56];
          const TERRA = [0.80, 0.44, 0.30];
          const GOLD = [0.91, 0.75, 0.40];
          const IRON = [0.46, 0.42, 0.38];
          const PINE = [0.34, 0.50, 0.38];
          const SLATE = [0.36, 0.40, 0.44];

          const id = p.id || "";
          if (id === "hongkong") {
            // Bank of China Tower (stepped crystal prism + twin spire needles) + IFC + harbor towers
            addBox(-0.004, 0.002, 0, 0.011, 0.011, 0.030, GLASS, IVORY);
            addBox(-0.002, 0.003, 0.030, 0.008, 0.008, 0.022, [0.76, 0.86, 0.90], IVORY);
            addPrism(-0.001, 0.003, 0.052, 0.0055, 0.0006, 0.024, 4, IVORY, GOLD, Math.PI * 0.25);
            addPrism(0.011, -0.002, 0, 0.0055, 0.0045, 0.048, 6, [0.84, 0.87, 0.89], IVORY, 0); // IFC
            addBox(-0.014, -0.005, 0, 0.007, 0.007, 0.024, STONE, IVORY);
          } else if (id === "beijing") {
            // Temple of Heaven (3-tiered indigo circular roofs + golden finial) + China Zun
            addPrism(-0.006, 0.001, 0, 0.014, 0.013, 0.007, 10, IVORY, STONE, 0); // Marble terrace
            addPrism(-0.006, 0.001, 0.007, 0.011, 0.008, 0.012, 10, TERRA, BLUE_ROOF, 0);
            addPrism(-0.006, 0.001, 0.019, 0.012, 0.0065, 0.009, 10, BLUE_ROOF, BLUE_ROOF, 0);
            addPrism(-0.006, 0.001, 0.028, 0.009, 0.0045, 0.008, 10, BLUE_ROOF, BLUE_ROOF, 0);
            addPrism(-0.006, 0.001, 0.036, 0.006, 0.0005, 0.013, 10, BLUE_ROOF, GOLD, 0);
            addPrism(0.013, -0.003, 0, 0.005, 0.0038, 0.046, 8, GLASS, IVORY, 0); // China Zun
          } else if (id === "shenzhen") {
            // Ping An Finance Centre (tall tapered spire) + Spring Bamboo (春笋)
            addPrism(-0.005, 0.002, 0, 0.0085, 0.0045, 0.056, 4, GLASS, IVORY, Math.PI * 0.25);
            addPrism(-0.005, 0.002, 0.056, 0.0042, 0.0005, 0.020, 4, IVORY, GOLD, Math.PI * 0.25);
            addPrism(0.010, -0.002, 0, 0.0065, 0.0020, 0.044, 10, [0.80, 0.85, 0.82], IVORY, 0); // Spring Bamboo
            addBox(-0.014, -0.006, 0, 0.006, 0.006, 0.022, STONE, IVORY);
          } else if (id === "xiamen") {
            // Shimao Twin Sail Towers (双子塔) + Gulangyu terracotta villa
            addPrism(-0.007, 0.002, 0, 0.0055, 0.0024, 0.046, 6, GLASS, IVORY, 0.2);
            addPrism(0.004, 0.003, 0, 0.0055, 0.0024, 0.044, 6, GLASS, IVORY, 0.2);
            addBox(-0.002, -0.010, 0, 0.009, 0.007, 0.011, IVORY, TERRA);
            addPrism(-0.002, -0.010, 0.011, 0.007, 0.001, 0.009, 4, TERRA, TERRA, Math.PI * 0.25);
          } else if (id === "taizhou") {
            // Jiangnan coastal white-wall grey-tile gables + eastern ridge pagoda
            addBox(-0.007, -0.002, 0, 0.012, 0.008, 0.012, IVORY, SLATE);
            addPrism(-0.007, -0.002, 0.012, 0.0085, 0.0012, 0.009, 4, SLATE, SLATE, Math.PI * 0.25);
            addPrism(0.009, 0.004, 0, 0.0065, 0.0048, 0.014, 6, STONE, SLATE, 0);
            addPrism(0.009, 0.004, 0.014, 0.0058, 0.0032, 0.012, 6, IVORY, SLATE, 0);
            addPrism(0.009, 0.004, 0.026, 0.0042, 0.0005, 0.012, 6, SLATE, GOLD, 0);
          } else if (id === "france") {
            // Miniature Eiffel Tower
            addPrism(0, 0, 0, 0.012, 0.0055, 0.018, 4, IRON, IRON, Math.PI * 0.25);
            addPrism(0, 0, 0.018, 0.0055, 0.0022, 0.022, 4, IRON, IRON, Math.PI * 0.25);
            addPrism(0, 0, 0.040, 0.0022, 0.0004, 0.020, 4, [0.62, 0.54, 0.44], GOLD, Math.PI * 0.25);
          } else if (id === "newyork") {
            // Empire State Building + Manhattan cluster
            addBox(0, 0, 0, 0.012, 0.010, 0.016, STONE, IVORY);
            addBox(0, 0, 0.016, 0.008, 0.007, 0.024, IVORY, IVORY);
            addPrism(0, 0, 0.040, 0.0035, 0.0004, 0.022, 4, IVORY, GOLD, Math.PI * 0.25);
            addBox(-0.011, -0.003, 0, 0.006, 0.006, 0.026, GLASS, IVORY);
            addBox(0.010, 0.004, 0, 0.006, 0.006, 0.020, STONE, IVORY);
          } else if (id === "singapore") {
            // Marina Bay Sands (3 towers + cantilevered SkyPark boat!)
            addBox(-0.009, 0, 0, 0.0042, 0.0055, 0.036, GLASS, IVORY);
            addBox(0, 0, 0, 0.0042, 0.0055, 0.036, GLASS, IVORY);
            addBox(0.009, 0, 0, 0.0042, 0.0055, 0.036, GLASS, IVORY);
            addBox(0.001, 0, 0.036, 0.028, 0.0065, 0.0055, IVORY, [0.58, 0.72, 0.60]);
          } else if (id === "berlin") {
            // Fernsehturm TV Tower (shaft + metallic sphere + needle)
            addPrism(0, 0, 0, 0.0032, 0.0022, 0.034, 8, IVORY, IVORY, 0);
            addPrism(0, 0, 0.030, 0.0075, 0.0075, 0.007, 10, [0.80, 0.83, 0.86], IVORY, 0);
            addPrism(0, 0, 0.037, 0.0072, 0.0018, 0.006, 10, [0.80, 0.83, 0.86], IVORY, 0);
            addPrism(0, 0, 0.043, 0.0015, 0.0003, 0.018, 6, TERRA, GOLD, 0);
          } else if (id === "prague") {
            // Týn Church twin Gothic spires
            addBox(0, 0, 0, 0.015, 0.009, 0.016, STONE, TERRA);
            addPrism(-0.005, 0, 0.016, 0.0036, 0.0004, 0.026, 4, SLATE, GOLD, 0);
            addPrism(0.005, 0, 0.016, 0.0036, 0.0004, 0.026, 4, SLATE, GOLD, 0);
          } else if (id === "brussels") {
            // Atomium crystal spheres
            addPrism(0, 0, 0, 0.002, 0.002, 0.038, 6, IRON, IRON, 0);
            addPrism(0, 0, 0.016, 0.0052, 0.0052, 0.006, 8, [0.84, 0.87, 0.90], IVORY, 0);
            addPrism(-0.007, 0, 0.025, 0.0046, 0.0046, 0.005, 8, [0.84, 0.87, 0.90], IVORY, 0);
            addPrism(0.007, 0, 0.025, 0.0046, 0.0046, 0.005, 8, [0.84, 0.87, 0.90], IVORY, 0);
            addPrism(0, 0, 0.036, 0.0052, 0.0052, 0.006, 8, IVORY, GOLD, 0);
          } else if (id === "italy") {
            // Colosseum amphitheater + slender campanile
            addPrism(-0.004, 0, 0, 0.012, 0.0115, 0.016, 12, STONE, [0.93, 0.88, 0.78], 0);
            addPrism(0.010, 0.003, 0, 0.0036, 0.0032, 0.030, 8, IVORY, TERRA, 0);
          } else if (id === "spain") {
            // Sagrada Família cluster of 4 organic spires
            addBox(0, 0, 0, 0.015, 0.011, 0.014, STONE, STONE);
            addPrism(-0.006, -0.002, 0.014, 0.0032, 0.0006, 0.026, 6, [0.85, 0.73, 0.58], GOLD, 0);
            addPrism(-0.002, 0.002, 0.014, 0.0035, 0.0006, 0.032, 6, [0.85, 0.73, 0.58], GOLD, 0);
            addPrism(0.002, -0.002, 0.014, 0.0035, 0.0006, 0.030, 6, [0.85, 0.73, 0.58], GOLD, 0);
            addPrism(0.006, 0.002, 0.014, 0.0032, 0.0006, 0.025, 6, [0.85, 0.73, 0.58], GOLD, 0);
          } else if (id === "portugal") {
            // Belém Tower limestone keep
            addBox(0, 0, 0, 0.013, 0.011, 0.012, STONE, IVORY);
            addBox(0, 0.002, 0.012, 0.008, 0.008, 0.020, IVORY, TERRA);
            addPrism(-0.004, -0.003, 0.012, 0.0022, 0.0005, 0.009, 6, STONE, IVORY, 0);
            addPrism(0.004, -0.003, 0.012, 0.0022, 0.0005, 0.009, 6, STONE, IVORY, 0);
          } else if (id === "helsinki") {
            // Helsinki Cathedral white neoclassical dome
            addBox(0, 0, 0, 0.014, 0.014, 0.015, IVORY, IVORY);
            addPrism(0, 0, 0.015, 0.0065, 0.0055, 0.010, 10, IVORY, [0.36, 0.62, 0.56], 0);
            addPrism(0, 0, 0.025, 0.0058, 0.0008, 0.011, 10, [0.36, 0.62, 0.56], GOLD, 0);
          } else if (id === "lapland") {
            // Arctic timber cabin + snow-dusted Nordic spruce spires
            addBox(-0.005, 0, 0, 0.009, 0.007, 0.009, [0.62, 0.42, 0.28], IVORY);
            addPrism(-0.005, 0, 0.009, 0.0065, 0.0008, 0.008, 4, IVORY, IVORY, Math.PI * 0.25);
            addPrism(0.007, 0.003, 0, 0.0052, 0.0005, 0.022, 6, PINE, IVORY, 0);
            addPrism(0.009, -0.005, 0, 0.0042, 0.0005, 0.017, 6, PINE, IVORY, 0);
          } else if (id === "borneo") {
            // Mount Kinabalu jagged granite peaks + emerald rainforest trees
            addPrism(-0.002, 0.002, 0, 0.010, 0.0012, 0.032, 5, [0.56, 0.54, 0.52], IVORY, 0.4);
            addPrism(0.006, -0.002, 0, 0.0075, 0.0010, 0.024, 5, [0.60, 0.58, 0.55], STONE, 1.1);
            addPrism(-0.009, -0.004, 0, 0.0048, 0.0008, 0.013, 6, PINE, [0.46, 0.64, 0.42], 0);
          } else if (id === "bangkok" || id === "chiangmai") {
            // Golden Thai Wat / Chedi stepped bell spire
            addPrism(0, 0, 0, 0.010, 0.008, 0.010, 8, IVORY, GOLD, 0);
            addPrism(0, 0, 0.010, 0.0075, 0.0035, 0.014, 8, GOLD, GOLD, 0);
            addPrism(0, 0, 0.024, 0.0035, 0.0004, 0.018, 8, GOLD, IVORY, 0);
          } else if (p.tier === "china") {
            // Subtle unique miniature architectural cairn / pavilion on each visited Chinese province
            const style = pIdx % 3;
            if (style === 0) {
              addPrism(0, 0, 0, 0.0055, 0.0038, 0.009, 6, IVORY, TERRA, 0);
              addPrism(0, 0, 0.009, 0.0048, 0.0006, 0.008, 6, TERRA, GOLD, 0);
            } else if (style === 1) {
              addBox(0, 0, 0, 0.0075, 0.0065, 0.008, STONE, SLATE);
              addPrism(0, 0, 0.008, 0.0055, 0.0008, 0.007, 4, SLATE, SLATE, Math.PI * 0.25);
            } else {
              addPrism(0, 0, 0, 0.0062, 0.0010, 0.014, 5, [0.76, 0.68, 0.54], IVORY, 0.3);
            }
          }
        }

        // Miniature 3D city architecture removed per user preference for a cleaner globe.

        return {
          pos: new Float32Array(pos),
          norm: new Float32Array(norm),
          col: new Float32Array(col),
          edge: new Float32Array(edgeFlag),
          count: pos.length / 3
        };
      }

      // Build Ultra-Fine 3D Lat/Lon Wireframe Sphere for Specimen Mode
      function buildWireframeSphere() {
        const verts = [];
        const R = 1.0015;
        const DEG2RAD = Math.PI / 180;
        // Parallels every 15 deg (-75..75)
        for (let lat = -75; lat <= 75; lat += 15) {
          const la = lat * DEG2RAD, cla = Math.cos(la), sla = Math.sin(la);
          const steps = 96;
          for (let i = 0; i < steps; i++) {
            const lo1 = (i / steps) * Math.PI * 2;
            const lo2 = ((i + 1) / steps) * Math.PI * 2;
            verts.push(R*cla*Math.sin(lo1), R*sla, R*cla*Math.cos(lo1));
            verts.push(R*cla*Math.sin(lo2), R*sla, R*cla*Math.cos(lo2));
          }
        }
        // Meridians every 15 deg
        for (let lon = 0; lon < 360; lon += 15) {
          const lo = lon * DEG2RAD, clo = Math.cos(lo), slo = Math.sin(lo);
          const steps = 64;
          for (let i = 0; i < steps; i++) {
            const la1 = (-82 + (i / steps) * 164) * DEG2RAD;
            const la2 = (-82 + ((i + 1) / steps) * 164) * DEG2RAD;
            verts.push(R*Math.cos(la1)*slo, R*Math.sin(la1), R*Math.cos(la1)*clo);
            verts.push(R*Math.cos(la2)*slo, R*Math.sin(la2), R*Math.cos(la2)*clo);
          }
        }
        return new Float32Array(verts);
      }

      function compileProgram(glCtx, vsSrc, fsSrc) {
        const comp = (t, s) => {
          const sh = glCtx.createShader(t);
          glCtx.shaderSource(sh, s);
          glCtx.compileShader(sh);
          if (!glCtx.getShaderParameter(sh, glCtx.COMPILE_STATUS)) {
            console.warn("GlobeGL shader err:", glCtx.getShaderInfoLog(sh));
            return null;
          }
          return sh;
        };
        const vs = comp(glCtx.VERTEX_SHADER, vsSrc);
        const fs = comp(glCtx.FRAGMENT_SHADER, fsSrc);
        if (!vs || !fs) return null;
        const p = glCtx.createProgram();
        glCtx.attachShader(p, vs);
        glCtx.attachShader(p, fs);
        glCtx.linkProgram(p);
        if (!glCtx.getProgramParameter(p, glCtx.LINK_STATUS)) return null;
        return p;
      }

      function initGlobeWebGL(places) {
        if (!glCanvas) return;
        try {
          gl = glCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: false });
        } catch (e) { gl = null; }
        if (!gl) return;

        // 1. Tactile 3D Topographic Relief Watercolor Earth (Sobel Mountain Hillshading + Engraved Coastlines + Bathymetry)
        const earthVS = `
          attribute vec3 aPos;
          attribute vec2 aUv;
          uniform mat4 uMVP;
          varying vec2 vUv;
          varying vec3 vWorldPos;
          void main() {
            vUv = aUv;
            vWorldPos = aPos;
            gl_Position = uMVP * vec4(aPos, 1.0);
          }
        `;
        const earthFS = `
          precision highp float;
          uniform sampler2D uTex;
          uniform vec3 uCamPos;
          uniform float uSpecimen;
          uniform float uFlyT;
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vWorldPos;

          float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

          // Terrain height estimator from watercolor land pigments (plateaus/mountains/coasts)
          float terrainH(vec2 uv) {
            vec3 c = texture2D(uTex, uv).rgb;
            float isWater = smoothstep(0.010, 0.060, c.b - c.r);
            float landMask = 1.0 - isWater;
            // Warm ochre/sienna/shadowed mountain pigments = higher elevation
            float warmth = clamp((c.r - c.b) * 2.2 + (1.0 - lum(c)) * 1.15, 0.0, 1.0);
            return landMask * (0.28 + 0.72 * warmth);
          }

          void main() {
            vec3 N = normalize(vWorldPos);
            vec3 V = normalize(uCamPos - vWorldPos);
            vec3 texCol = texture2D(uTex, vUv).rgb;

            float isWater = smoothstep(0.010, 0.062, texCol.b - texCol.r);
            float landMask = 1.0 - isWater;

            // Rich, vivid watercolor fidelity (keep real terrain colors crisp, never washed out!)
            vec3 seaCol  = mix(vec3(0.76, 0.85, 0.89), texCol, 0.84);
            vec3 landCol = mix(vec3(0.93, 0.89, 0.80), texCol, 0.90);
            vec3 baseCol = mix(landCol, seaCol, isWater);

            // Multi-tap Sobel topographic normal perturbation for crisp 3D mountain ridges & coastlines!
            vec2 du = vec2(1.4 / 1024.0, 0.0);
            vec2 dv = vec2(0.0, 1.4 / 512.0);
            float hL = terrainH(vUv - du);
            float hR = terrainH(vUv + du);
            float hD = terrainH(vUv - dv);
            float hU = terrainH(vUv + dv);
            float hC = terrainH(vUv);

            // Build tangent-space East (T) and North (B) vectors on the sphere
            vec3 upRef = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
            vec3 T = normalize(cross(upRef, N));
            vec3 B = normalize(cross(N, T));

            float reliefStrength = 0.85;
            vec3 Nb = normalize(N + T * ((hL - hR) * reliefStrength) + B * ((hD - hU) * reliefStrength));

            // Crisp engraved sepia coastline & ridge contour ink
            float slope = length(vec2(hR - hL, hU - hD));
            float coastInk = smoothstep(0.08, 0.34, slope);
            baseCol = mix(baseCol, vec3(0.32, 0.25, 0.19), coastInk * 0.42);

            // Subtle hypsometric warmth on high plateaus/mountain crests (Tibet, Alps, Andes, Rockies)
            float crest = smoothstep(0.62, 0.95, hC) * landMask;
            baseCol = mix(baseCol, vec3(0.84, 0.72, 0.56), crest * 0.24);

            // Raking studio directional sunlight + cool ambient fill -> real sculptural 3D terrain!
            vec3 L = normalize(vec3(-0.58, 0.46, 0.67));
            float ndl = dot(Nb, L);
            float hillShade = clamp((ndl + 0.52) / 1.52, 0.0, 1.0);
            vec3 litCol = baseCol * mix(vec3(0.72, 0.74, 0.79), vec3(1.10, 1.07, 1.01), hillShade);

            // Soft specular sheen on open ocean water
            vec3 H = normalize(L + V);
            float spec = pow(max(dot(N, H), 0.0), 32.0) * 0.18 * isWater;
            litCol += vec3(1.0, 0.98, 0.93) * spec;

            // Sunlit breathing Rayleigh atmospheric limb shimmer (warm gold -> powder cerulean)
            float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
            float sunArc = clamp(dot(N, L) * 0.65 + 0.45, 0.0, 1.0);
            float breathe = 0.90 + 0.10 * sin(uTime * 1.15 + N.y * 3.0);
            vec3 atmoTint = mix(vec3(0.74, 0.86, 0.95), vec3(0.99, 0.94, 0.82), sunArc);
            litCol = mix(litCol, atmoTint, fresnel * 0.56 * breathe);
            litCol += atmoTint * pow(fresnel, 3.6) * 0.32 * sunArc * breathe;

            float alpha = 1.0 - smoothstep(0.05, 0.88, uSpecimen);
            if (alpha < 0.01) discard;
            gl_FragColor = vec4(clamp(litCol, 0.0, 1.0), alpha);
          }
        `;
        earthProg = compileProgram(gl, earthVS, earthFS);

        // Sphere mesh
        const latSegs = 64, lonSegs = 96;
        const verts = [], uvs = [], indices = [];
        for (let y = 0; y <= latSegs; y++) {
          const v = y / latSegs;
          const lat = (0.5 - v) * Math.PI;
          const cla = Math.cos(lat), sla = Math.sin(lat);
          for (let x = 0; x <= lonSegs; x++) {
            const u = x / lonSegs;
            const lon = (u - 0.5) * Math.PI * 2;
            verts.push(cla * Math.sin(lon), sla, cla * Math.cos(lon));
            uvs.push(u, v);
          }
        }
        for (let y = 0; y < latSegs; y++) {
          for (let x = 0; x < lonSegs; x++) {
            const a = y * (lonSegs + 1) + x, b = a + lonSegs + 1;
            indices.push(a, a + 1, b, b, a + 1, b + 1);
          }
        }
        earthIdxCount = indices.length;
        earthVbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, earthVbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
        earthUvbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, earthUvbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);
        earthIbo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, earthIbo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

        // 2. Gossamer 3D Lat/Lon Wireframe Sphere Shader
        const wireVS = `
          attribute vec3 aPos;
          uniform mat4 uMVP;
          varying vec3 vPos;
          void main() {
            vPos = aPos;
            gl_Position = uMVP * vec4(aPos, 1.0);
          }
        `;
        const wireFS = `
          precision highp float;
          uniform vec3 uCamPos;
          uniform float uAlpha;
          varying vec3 vPos;
          void main() {
            vec3 N = normalize(vPos);
            vec3 V = normalize(uCamPos - vPos);
            float facing = smoothstep(-0.35, 0.35, dot(N, V));
            float a = uAlpha * mix(0.24, 1.0, facing);
            gl_FragColor = vec4(0.42, 0.36, 0.28, a);
          }
        `;
        wireProg = compileProgram(gl, wireVS, wireFS);
        const wVerts = buildWireframeSphere();
        wireVertCount = wVerts.length / 3;
        wireVbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, wireVbo); gl.bufferData(gl.ARRAY_BUFFER, wVerts, gl.STATIC_DRAW);

        // 3. Laser-Cut 3D Terraced Contour Relief Shader (Vintage Letterpress + Crisp Paper Layer Shadows)
        const reliefVS = `
          attribute vec3 aPos;
          attribute vec3 aNorm;
          attribute vec3 aCol;
          attribute float aEdge;
          uniform mat4 uMVP;
          varying vec3 vNorm;
          varying vec3 vCol;
          varying vec3 vWorldPos;
          varying float vEdge;
          void main() {
            vNorm = aNorm;
            vCol = aCol;
            vWorldPos = aPos;
            vEdge = aEdge;
            gl_Position = uMVP * vec4(aPos, 1.0);
          }
        `;
        const reliefFS = `
          precision highp float;
          uniform vec3 uCamPos;
          varying vec3 vNorm;
          varying vec3 vCol;
          varying vec3 vWorldPos;
          varying float vEdge;
          void main() {
            vec3 N = normalize(vNorm);
            vec3 L = normalize(vec3(-0.48, 0.62, 0.68));
            float diff = max(dot(N, L), 0.0);
            float hemi = 0.5 + 0.5 * dot(N, normalize(vWorldPos));
            // Crisp architectural paper-model shading: bright top faces, subtle warm shadowed risers
            float shade = 0.68 + 0.36 * diff + 0.08 * hemi;
            vec3 col = vCol * shade;
            // Fine engraved topographic contour hairline along the outer lip of every paper layer
            float contourInk = smoothstep(0.84, 0.99, vEdge);
            col = mix(col, vec3(0.22, 0.16, 0.12), contourInk * 0.42);
            gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
          }
        `;
        reliefProg = compileProgram(gl, reliefVS, reliefFS);
        const rel = buildTerracedReliefGeometry(places);
        reliefVertCount = rel.count;
        reliefVbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, reliefVbo); gl.bufferData(gl.ARRAY_BUFFER, rel.pos, gl.STATIC_DRAW);
        reliefNbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, reliefNbo); gl.bufferData(gl.ARRAY_BUFFER, rel.norm, gl.STATIC_DRAW);
        reliefCbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, reliefCbo); gl.bufferData(gl.ARRAY_BUFFER, rel.col, gl.STATIC_DRAW);
        reliefEdgebo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, reliefEdgebo); gl.bufferData(gl.ARRAY_BUFFER, rel.edge, gl.STATIC_DRAW);

        // Upload globe texture (safe NPOT-compatible params + lazy retry in render loop)
        glTex = gl.createTexture();
        uploadGlobeTex = () => {
          if (!gl || glTexReady || !texImg || !texImg.naturalWidth) return;
          gl.bindTexture(gl.TEXTURE_2D, glTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texImg);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          glTexReady = true;
        };
        if (texImg && texImg.complete && texImg.naturalWidth) uploadGlobeTex();
        else if (texImg) texImg.addEventListener("load", uploadGlobeTex);

        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.disable(gl.CULL_FACE);
      }

      const ctx = ovCanvas.getContext("2d");
            const postcardEl = document.getElementById("freedom-postcard");
      const postcardClose = document.getElementById("postcard-close");
      const postcardBadge = document.getElementById("postcard-badge");
      const detailTitle = document.getElementById("atlas-detail-title");
      const detailCoords = document.getElementById("atlas-detail-coords");
      const detailBody = document.getElementById("atlas-detail-body");
      const stampWrap = document.getElementById("postcard-stamp-wrap");
      const stampImgEl = document.getElementById("postcard-travel-stamp");
      const stampLightbox = document.getElementById("stamp-lightbox");
      const stampLightboxImg = document.getElementById("stamp-lightbox-img");
      if (stampImgEl && stampLightbox && stampLightboxImg) {
        stampImgEl.addEventListener("click", () => {
          if (!stampImgEl.src) return;
          stampLightboxImg.src = stampImgEl.src;
          stampLightbox.classList.add("is-open");
          stampLightbox.setAttribute("aria-hidden", "false");
        });
        stampLightbox.addEventListener("click", () => {
          stampLightbox.classList.remove("is-open");
          stampLightbox.setAttribute("aria-hidden", "true");
        });
        window.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && stampLightbox.classList.contains("is-open")) {
            stampLightbox.classList.remove("is-open");
            stampLightbox.setAttribute("aria-hidden", "true");
          }
        });
      }

      // Tier 1: Five Special Anchor Cities (Editorial Monograph Ledger — Years First)
      const ANCHORS = [
        {
          id: "beijing", tier: "anchor", city: "Beijing", zh: "北京",
          lat: 39.90, lon: 116.41,
          art: "./assets/card_beijing.jpg",
          yearHeroEn: "2009 — 2022", yearHeroZh: "2009 — 2022",
          roleBadge: "GROWING UP", roleBadgeZh: "我长大的地方",
          ledgerEn: [
            { year: "2015–2020", text: "Keystone Academy, Beijing" },
            { year: "2020–2022", text: "Beijing Mingcheng Academy" }
          ],
          ledgerZh: [
            { year: "2015–2020", text: "北京市鼎石学校" },
            { year: "2020–2022", text: "北京明诚外国语学校" }
          ],
          note: "Beijing is where I grew up, and it is also the city that has influenced me most so far in my life. Its importance to me is hard to capture with any type definition. Here I met some wonderful friends and teachers, had the most carefree years of my life, and for the first time seriously came to understand what sincerity and kindness mean, and how a person should treat others.\n\nWhen people ask where I am from, I usually say I grew up in Beijing. But when I went back later and rode alone through the city, I occasionally felt a kind of hollowness. It was in those moments that I realized I love Beijing not simply because it is Beijing, but because of the memories I left here with a group of people; the breezes and falling leaves are only reminding me of the past.\n\nI also miss Beijing's cool wind, its quiet snow, and what will always be my Top 1 autumn. Whenever these memories come back, I feel envious of the person I used to be. Beijing is where I began to understand youth, friendship, and belonging. I still regard it as my hometown, and I hope that one day I can go back and walk around it again.",
          noteZh: "北京是我长大的地方，也是到目前为止对我影响最深的一座城市。它对我的重要性很难被任何类型定义。我在这里遇见了一些很好的朋友和老师，有了一段最无忧无虑的时光，也在这里第一次认真理解什么是真诚、善良，以及一个人应该怎样对待别人。\n\n所以当别人问起我是哪里人的时候，我通常会说，我是在北京长大的。但后来回去一个人骑车穿过这座城市时，我偶尔会有一种空落感。这时我才会意识到，我喜欢北京不只是因为它是北京，是因为我在这里留下了和一群人的回忆，而那些微风和落叶只是在提醒我过去的回忆而已。\n\n我也想念北京凉爽的风、安静的雪，以及我心中永远 Top 1 的秋天。每当回忆起的时候就无比羡慕以前的自己的日子。北京是我理解青春、友谊和归属的起点。我仍然把它当作自己的故乡，也希望有一天还能再回去走走。",
          colophonEn: "",
          colophonZh: ""
        },
        {
          id: "shenzhen", tier: "anchor", city: "Shenzhen", zh: "深圳",
          lat: 22.54, lon: 114.06,
          art: "./assets/card_shenzhen.jpg",
          yearHeroEn: "2022 — 2026", yearHeroZh: "2022 — 2026",
          roleBadge: "COMING OF AGE", roleBadgeZh: "我成长的地方",
          ledgerEn: [
            { year: "2022–2026", text: "Shenzhen College of International Education (SCIE)" }
          ],
          ledgerZh: [
            { year: "2022–2026", text: "深圳国际交流书院 (SCIE)" }
          ],
          note: "Shenzhen is the city where I truly grew up. It is where I experienced partings and academic pressure. I may not have become the dashing young man my teacher described in their parting words when I first arrived; over four years of high school I took plenty of detours and learned some lessons the hard way. But I met a group of talented and passionate classmates here, gained a great deal, and saw many new things. At first it was mostly the pressure of college admissions, but later I genuinely fell in love with computer science, and I did a lot of hands-on work in the classrooms at SCIE. Before I came, my impression of Shenzhen was that it was fast and busy, but later it was its parks, coastline, and year-round greenery that made life there feel pretty good. In short, even though I complained about it while I was there, the city is actually pretty great.",
          noteZh: "深圳是我真正长大的一座城市。我在这里经历了分别，也经历了学业上的压力。刚来时老师寄语里那个鲜衣怒马少年郎，我或许没能成为；高中四年也走了不少弯路、吃了不少亏。但我在这里遇到了一群有天赋也有热情的同学，收获很多，也见识了很多新东西。起初更多是出于升学压力，后来我确实喜欢上了计算机这门学科，也在深国交的教室里做了很多具体的工作。来之前深圳给我的印象是快和忙，可后来是它的公园、海岸线和一年到头绿意盎然的绿化似乎让生活质量也不差。总之虽然在的时候总吐槽，但这座城市还是真挺不错的。",
          colophonEn: "",
          colophonZh: ""
        },
        {
          id: "xiamen", tier: "anchor", city: "Xiamen", zh: "厦门",
          lat: 24.48, lon: 118.09,
          art: "./assets/card_xiamen.jpg",
          yearHeroEn: "2 Summers · 3 Mos", yearHeroZh: "两夏 · 三个月",
          roleBadge: "INTERNSHIP", roleBadgeZh: "工程实习",
          ledgerEn: [
            { year: "2025, 2026", text: "Magnet LLC · Software Engineering Intern (3 Months)" }
          ],
          ledgerZh: [
            { year: "2025、2026 夏天", text: "Magnet LLC · 计算机工程实习" }
          ],
          note: "Xiamen is where I first experienced a real software development workflow. During my internship there, I learned what it takes to be a real engineer and picked up a lot of product-design thinking. Xiamen was also the first city where I lived on my own for an extended period. I really like the city — it feels like a great place to visit, with beautiful coastal scenery and great routes for cycling. I even got up before dawn one day to watch the sunrise.",
          noteZh: "厦门是我第一次体验到真正的计算机开发流程的地方，在实习中学会了成为一名真正的工程师，也学到了很多产品设计的思维方式。厦门同时也是我第一次一个人生活一段时间的城市，很喜欢这座城市，感觉很适合旅游，海边的景色都很美，也很适合骑行，还凌晨起来去看了日出。",
          colophonEn: "",
          colophonZh: ""
        },
        {
          id: "taizhou", tier: "anchor", city: "Taizhou", zh: "台州",
          lat: 28.66, lon: 121.42,
          art: "./assets/card_taizhou.jpg",
          yearHeroEn: "New Year", yearHeroZh: "春节归乡",
          roleBadge: "ANCESTRAL HOME", roleBadgeZh: "祖籍老家",
          ledgerEn: [
            { year: "Chinese New Year", text: "Homecomings" }
          ],
          ledgerZh: [
            { year: "春节", text: "回家过年" }
          ],
          note: "I never lived here year-round, but going back every year and hearing my parents speak it still lets me understand the Taizhou dialect. Each visit, that familiar yet mysterious language feels new again. There is also the unbeatable yougu, wontons and spring rolls. Most of all, every New Year I get to set off fireworks; the customs and the rhythm of life there still feel fresh and interesting to me. I have never stayed long, but I go back almost every year and always find something new.",
          noteZh: "虽然我从未在老家长期生活过，但每年回去，加上父母偶尔的教导，还是让我能听懂老家话。每次回老家，听着这种熟悉又陌生的语言，总觉得很新奇。老家还有超级无敌好吃的油鼓、馄饨和春卷。最重要的是，每年回去都能体验放烟花；那些习俗和生活方式，也总让我觉得新鲜有趣。我其实没在老家常住过，但几乎每年都会回去，每次过去还是能发现一些新鲜的东西。",
          colophonEn: "",
          colophonZh: ""
        },
        {
          id: "hongkong", tier: "anchor", city: "Hong Kong", zh: "香港",
          lat: 22.32, lon: 114.17,
          art: "./assets/card_hongkong.jpg",
          yearHeroEn: "Origin · Present", yearHeroZh: "原点 · 此刻",
          roleBadge: "BIRTHPLACE", roleBadgeZh: "出生与求学",
          ledgerEn: [
            { year: "Origin", text: "Born in Hong Kong" },
            { year: "Present", text: "Studying, AI Systems Research & Open Source" }
          ],
          ledgerZh: [
            { year: "原点", text: "出生于香港" },
            { year: "此刻", text: "重返海畔求学 · AI 系统研究与开源创造" }
          ],
          note: "Where the story first began — my birthplace, and the coastal horizon I have returned to for university, systems research, and open-source building.",
          noteZh: "人生最初的坐标，也是绕了一圈后如今重新回到海边求学、做研究与自由创造的起点。",
          colophonEn: "",
          colophonZh: ""
        }
      ];

      // Tier 2: International Travels (青蓝墨点足迹 + 14 张手绘复古航空邮票)
      const TRAVELS = [
        { id: "france",    tier: "travel", city: "France",     zh: "法国",            roleBadge: "FRANCE",     lat: 48.86, lon: 2.35,   stamp: "./assets/watermarked_img_14503349619353048817.jpg", note: "" },
        { id: "brussels",  tier: "travel", city: "Brussels",   zh: "比利时·布鲁塞尔", roleBadge: "BELGIUM",    lat: 50.85, lon: 4.35,   stamp: "./assets/watermarked_img_15856287869645495379.jpg", note: "" },
        { id: "berlin",    tier: "travel", city: "Berlin",     zh: "德国·柏林",       roleBadge: "GERMANY",    lat: 52.52, lon: 13.40,  stamp: "./assets/watermarked_img_11075528375364188154.jpg",  note: "" },
        { id: "prague",    tier: "travel", city: "Prague",     zh: "捷克·布拉格",     roleBadge: "CZECHIA",    lat: 50.08, lon: 14.44,  stamp: "./assets/watermarked_img_18209293470373918267.jpg", note: "" },
        { id: "italy",     tier: "travel", city: "Italy",      zh: "意大利",          roleBadge: "ITALY",      lat: 43.77, lon: 11.25,  stamp: "./assets/watermarked_img_17207263495391187803.jpg",  note: "" },
        { id: "spain",     tier: "travel", city: "Spain",      zh: "西班牙",          roleBadge: "SPAIN",      lat: 40.42, lon: -3.70,  stamp: "./assets/watermarked_img_8157328982583446847.jpg",  note: "" },
        { id: "portugal",  tier: "travel", city: "Portugal",   zh: "葡萄牙",          roleBadge: "PORTUGAL",   lat: 38.72, lon: -9.14,  stamp: "./assets/watermarked_img_12951377161428532527.jpg", note: "" },
        { id: "lapland",   tier: "travel", city: "Lapland",    zh: "芬兰·拉普兰",     roleBadge: "FINLAND",    lat: 66.50, lon: 25.73,  stamp: "./assets/watermarked_img_575336026526834812.jpg",   note: "" },
        { id: "helsinki",  tier: "travel", city: "Helsinki",   zh: "芬兰·赫尔辛基",   roleBadge: "FINLAND",    lat: 60.17, lon: 24.94,  stamp: "./assets/watermarked_img_1522563199002551680.jpg", note: "" },
        { id: "borneo",    tier: "travel", city: "Borneo",     zh: "马来西亚·婆罗洲", roleBadge: "MALAYSIA",   lat: 3.50,  lon: 115.00, stamp: "./assets/watermarked_img_17117555540888279646.jpg", note: "" },
        { id: "singapore", tier: "travel", city: "Singapore",  zh: "新加坡",          roleBadge: "SINGAPORE",  lat: 1.35,  lon: 103.82, stamp: "./assets/watermarked_img_3284892001072940405.jpg", note: "" },
        { id: "chiangmai", tier: "travel", city: "Chiang Mai", zh: "泰国·清迈",       roleBadge: "THAILAND",   lat: 18.79, lon: 98.98,  stamp: "./assets/watermarked_img_5099915088201695520.jpg",  note: "" },
        { id: "bangkok",   tier: "travel", city: "Bangkok",    zh: "泰国·曼谷",       roleBadge: "THAILAND",   lat: 13.76, lon: 100.50, stamp: "./assets/watermarked_img_4973377418349740155.jpg",   note: "" },
        { id: "newyork",   tier: "travel", city: "New York",   zh: "美国·纽约",       roleBadge: "USA",        lat: 40.71, lon: -74.01, stamp: "./assets/watermarked_img_8503102403372770178.jpg",  note: "" }
      ];

      // Tier 3: Other Visited Chinese Provinces (24 hand-painted vintage collector postage stamps matching foreign collection!)
      const CHINA_PROVINCES = [
        ["Shanghai", "上海", 31.23, 121.47, "coastal"],
        ["Tianjin", "天津", 39.12, 117.20, "coastal"],
        ["Chongqing", "重庆", 29.56, 106.55, "ridge"],
        ["Hebei", "河北", 38.04, 114.51, "ridge"],
        ["Shanxi", "山西", 37.87, 112.55, "plateau"],
        ["Inner Mongolia", "内蒙古", 40.84, 111.75, "steppe"],
        ["Liaoning", "辽宁", 41.80, 123.43, "coastal"],
        ["Jilin", "吉林", 43.82, 125.32, "peak"],
        ["Heilongjiang", "黑龙江", 45.80, 126.53, "peak"],
        ["Jiangsu", "江苏", 32.06, 118.80, "coastal"],
        ["Shandong", "山东", 36.65, 117.12, "peak"],
        ["Henan", "河南", 34.75, 113.62, "plateau"],
        ["Hubei", "湖北", 30.59, 114.30, "ridge"],
        ["Hunan", "湖南", 28.23, 112.94, "karst"],
        ["Guangxi", "广西", 22.82, 108.37, "karst"],
        ["Hainan", "海南", 20.04, 110.20, "island"],
        ["Sichuan", "四川", 30.57, 104.07, "peak"],
        ["Guizhou", "贵州", 26.65, 106.63, "karst"],
        ["Yunnan", "云南", 25.04, 102.71, "peak"],
        ["Shaanxi", "陕西", 34.34, 108.94, "plateau"],
        ["Gansu", "甘肃", 36.06, 103.83, "plateau"],
        ["Ningxia", "宁夏", 38.49, 106.23, "steppe"],
        ["Macao", "澳门", 22.02, 113.18, "island"],
        ["Taiwan", "台湾", 25.03, 121.57, "island"]
      ].map(([en, zh, lat, lon, topo], i) => ({
        id: "cn_" + i,
        tier: "province",
        city: en,
        zh,
        topo,
        roleBadge: "CHINA · 29 / 34",
        lat,
        lon,
        stamp: "./assets/stamp_cn_" + i + ".jpg",
        note: ""
      }));

      const PLACES = [...ANCHORS, ...TRAVELS, ...CHINA_PROVINCES];

      // Full-resolution 1024x512 decoded watercolor equirectangular texture + 520x520 HD sphere buffer!
      const TEX_W = 1024, TEX_H = 512;
      let texData = null;
      const SPH_SIZE = 520;
      const sphCanvas = document.createElement("canvas");
      sphCanvas.width = SPH_SIZE;
      sphCanvas.height = SPH_SIZE;
      const sphCtx = sphCanvas.getContext("2d");
      const sphImg = sphCtx.createImageData(SPH_SIZE, SPH_SIZE);
      const sphPixels = sphImg.data;

      // Precompute HD sphere pixel lookup tables once
      const discIdx = [], discNx = [], discNy = [], discNz = [], discShade = [], discFres = [], discAlpha = [];
      const halfS = SPH_SIZE * 0.5;
      const invR = 1 / (halfS - 2.0);
      const lx = -0.36, ly = 0.48, lz = 0.80;
      for (let py = 0; py < SPH_SIZE; py++) {
        const ny = -(py + 0.5 - halfS) * invR;
        for (let px = 0; px < SPH_SIZE; px++) {
          const nx = (px + 0.5 - halfS) * invR;
          const r2 = nx * nx + ny * ny;
          if (r2 <= 1.0) {
            const nz = Math.sqrt(Math.max(0, 1.0 - r2));
            const ndl = nx * lx + ny * ly + nz * lz;
            const wrap = Math.max(0, Math.min(1, (ndl + 0.62) / 1.62));
            const shade = 0.80 + wrap * 0.26;
            const fres = Math.pow(1.0 - nz, 2.6) * 0.36;
            const edgeDist = (1.0 - Math.sqrt(r2)) * halfS;
            const alpha = Math.max(0, Math.min(1, edgeDist / 1.8));
            discIdx.push((py * SPH_SIZE + px) * 4);
            discNx.push(nx); discNy.push(ny); discNz.push(nz);
            discShade.push(shade); discFres.push(fres);
            discAlpha.push(Math.round(alpha * 255));
          }
        }
      }
      const DISC_LEN = discIdx.length;
      const fIdx = new Int32Array(discIdx);
      const fNx = new Float32Array(discNx);
      const fNy = new Float32Array(discNy);
      const fNz = new Float32Array(discNz);
      const fShade = new Float32Array(discShade);
      const fFres = new Float32Array(discFres);
      const fAlpha = new Uint8Array(discAlpha);

      let lastRenderedLon = 999, lastRenderedLat = 999;

      function loadTextureData() {
        if (!texImg || !texImg.naturalWidth) return;
        const tc = document.createElement("canvas");
        tc.width = TEX_W; tc.height = TEX_H;
        const tctx = tc.getContext("2d");
        tctx.imageSmoothingEnabled = true;
        tctx.imageSmoothingQuality = "high";
        tctx.drawImage(texImg, 0, 0, TEX_W, TEX_H);
        texData = tctx.getImageData(0, 0, TEX_W, TEX_H).data;
        lastRenderedLon = 999;
      }
      if (texImg) {
        if (texImg.complete && texImg.naturalWidth) loadTextureData();
        else texImg.addEventListener("load", loadTextureData);
      }

      // Calibrated spherical texture sampling with crisp bilinear interpolation!
      function renderSphereTexture(cLon, cLat, forceBilinear) {
        if (!texData) return false;
        if (!forceBilinear && Math.abs(cLon - lastRenderedLon) < 0.00025 && Math.abs(cLat - lastRenderedLat) < 0.00025) {
          return true;
        }
        lastRenderedLon = cLon;
        lastRenderedLat = cLat;

        const cp = Math.cos(-cLat), sp = Math.sin(-cLat);
        const cl = Math.cos(cLon), sl = Math.sin(cLon);
        const inv2Pi = 1 / (Math.PI * 2);
        const invPi = 1 / Math.PI;
        const rimR = 224, rimG = 236, rimB = 242;
        // Exact geographic calibration offsets for globe_watercolor_tex.jpg
        const uOffset = 0.500;
        const vOffset = 0.500;

        for (let i = 0; i < DISC_LEN; i++) {
          const nx = fNx[i], ny = fNy[i], nz = fNz[i];
          const y1 = ny * cp - nz * sp;
          const z1 = ny * sp + nz * cp;
          const x0 = nx * cl + z1 * sl;
          const z0 = -nx * sl + z1 * cl;

          const lat = Math.asin(y1 < -1 ? -1 : (y1 > 1 ? 1 : y1));
          const lon = Math.atan2(x0, z0);

          let uf = (lon * inv2Pi + uOffset) * TEX_W;
          if (uf < 0) uf += TEX_W;
          else if (uf >= TEX_W) uf -= TEX_W;
          let vf = (vOffset - lat * invPi) * TEX_H;
          if (vf < 0) vf = 0;
          else if (vf > TEX_H - 1.001) vf = TEX_H - 1.001;

          const xA = uf | 0;
          const yA = vf | 0;
          const xB = (xA + 1) >= TEX_W ? 0 : (xA + 1);
          const yB = (yA + 1) >= TEX_H ? (TEX_H - 1) : (yA + 1);
          const fx = uf - xA, fy = vf - yA;
          const omx = 1 - fx, omy = 1 - fy;

          let tr, tg, tb;
          const i00 = (yA * TEX_W + xA) * 4;
          if (dragging) {
            tr = texData[i00]; tg = texData[i00+1]; tb = texData[i00+2];
          } else {
            const i10 = (yA * TEX_W + xB) * 4, i01 = (yB * TEX_W + xA) * 4, i11 = (yB * TEX_W + xB) * 4;
            const w00 = omx * omy, w10 = fx * omy, w01 = omx * fy, w11 = fx * fy;
            tr = texData[i00]*w00 + texData[i10]*w10 + texData[i01]*w01 + texData[i11]*w11;
            tg = texData[i00+1]*w00 + texData[i10+1]*w10 + texData[i01+1]*w01 + texData[i11+1]*w11;
            tb = texData[i00+2]*w00 + texData[i10+2]*w10 + texData[i01+2]*w01 + texData[i11+2]*w11;
          }

          // Tactile 2D hillshade gradient so real coastlines & mountain relief pop even in 2D fallback
          const iR = (yA * TEX_W + xB) * 4;
          const iD = (yB * TEX_W + xA) * 4;
          const lC = tr * 0.3 + tg * 0.59 + tb * 0.11;
          const lR = texData[iR] * 0.3 + texData[iR+1] * 0.59 + texData[iR+2] * 0.11;
          const lD = texData[iD] * 0.3 + texData[iD+1] * 0.59 + texData[iD+2] * 0.11;
          const bump = Math.max(-0.18, Math.min(0.18, ((lC - lR) + (lC - lD)) * 0.0065));
          const sh = fShade[i] + bump;
          const fr = fFres[i];
          const invFr = 1.0 - fr;

          const r = tr * sh * invFr + rimR * fr;
          const g = tg * sh * invFr + rimG * fr;
          const b = tb * sh * invFr + rimB * fr;

          const di = fIdx[i];
          sphPixels[di]     = r > 255 ? 255 : r;
          sphPixels[di + 1] = g > 255 ? 255 : g;
          sphPixels[di + 2] = b > 255 ? 255 : b;
          sphPixels[di + 3] = fAlpha[i];
        }
        sphCtx.putImageData(sphImg, 0, 0);
        return true;
      }

      const DEG = Math.PI / 180;
      let w = 0, h = 0;
      let rotLon = 107.5 * DEG, rotLat = 32.0 * DEG;
      let targetLon = rotLon, targetLat = rotLat;
      let zoom = 1.0, targetZoom = 1.0, globeShiftX = 0;
      let cursorX = -999, cursorY = -999, cursorOnGlobe = false;
      const inkBlooms = [];
      const drawnRoutes = [];
      let velLon = 0, velLat = 0;
      let dragging = false, lastX = 0, lastY = 0, dragMoved = 0;
      let activeId = null;
      let projectedPins = [];
      let hoveredPinId = null;
      let lastInteractionTs = 0;

      const plane = {
        fromLat: 22.32, fromLon: 114.17,
        toLat: 22.54, toLon: 114.06,
        lat: 22.54, lon: 114.06,
        progress: 1, flying: false, trail: []
      };
      function launchPaperPlane(toLat, toLon, isAnchor = false) {
        drawnRoutes.push({ from: { lat: plane.lat, lon: plane.lon }, to: { lat: toLat, lon: toLon }, life: 1.0 });
        if (drawnRoutes.length > 10) drawnRoutes.shift();
        inkBlooms.push({ lat: toLat, lon: toLon, maxR: isAnchor ? 42 : 30, rgb: isAnchor ? "184, 75, 50" : "44, 86, 114", life: 1.0 });
        plane.fromLat = plane.lat; plane.fromLon = plane.lon;
        plane.toLat = toLat; plane.toLon = toLon;
        plane.progress = 0; plane.flying = true;
      }

      function latLonToVec(latDeg, lonDeg) {
        const la = latDeg * DEG, lo = lonDeg * DEG;
        const cla = Math.cos(la);
        return [cla * Math.sin(lo), Math.sin(la), cla * Math.cos(lo)];
      }
      function rotateVec(v, cLon, cLat) {
        const cl = Math.cos(-cLon), sl = Math.sin(-cLon);
        const x1 = v[0] * cl + v[2] * sl;
        const z1 = -v[0] * sl + v[2] * cl;
        const y1 = v[1];
        const cp = Math.cos(cLat), sp = Math.sin(cLat);
        return [x1, y1 * cp - z1 * sp, y1 * sp + z1 * cp];
      }
      function screenToLatLon(sx, sy, cx, cy, R) {
        const nx = (sx - cx) / R, ny = -(sy - cy) / R;
        const r2 = nx * nx + ny * ny;
        if (r2 > 0.985) return null;
        const nz = Math.sqrt(1 - r2);
        const cp = Math.cos(-rotLat), sp = Math.sin(-rotLat);
        const y1 = ny * cp - nz * sp, z1 = ny * sp + nz * cp;
        const cl = Math.cos(rotLon), sl = Math.sin(rotLon);
        return {
          lat: Math.asin(Math.max(-1, Math.min(1, y1))) / DEG,
          lon: Math.atan2(nx * cl + z1 * sl, -nx * sl + z1 * cl) / DEG
        };
      }

      const artWrapEl = document.getElementById("postcard-art-wrap");
      const artImgEl = document.getElementById("postcard-art-img");
      const yearHeroEl = document.getElementById("postcard-year-hero");
      const ledgerEl = document.getElementById("postcard-ledger");
      const colophonEl = document.getElementById("postcard-colophon");
      const anchorStripBtns = document.querySelectorAll(".anchor-story-link");

      if (artWrapEl && artImgEl && stampLightbox && stampLightboxImg) {
        artWrapEl.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!artImgEl.src) return;
          stampLightboxImg.src = artImgEl.src;
          stampLightboxImg.alt = artImgEl.alt;
          stampLightbox.classList.add("is-open");
          stampLightbox.setAttribute("aria-hidden", "false");
        });
      }

      anchorStripBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.getAttribute("data-anchor-city");
          if (cid) selectCity(cid);
        });
      });

      function updateAnchorStripLang() {
        const isZhLang = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        anchorStripBtns.forEach((btn) => {
          const cid = btn.getAttribute("data-anchor-city");
          const p = ANCHORS.find(a => a.id === cid);
          const lbl = btn.querySelector("span:last-child");
          if (p && lbl) lbl.textContent = isZhLang ? p.zh : p.city;
          if (p) btn.setAttribute("aria-label", isZhLang ? `${p.zh} · 人生章节` : `${p.city} · life chapter`);
          btn.classList.toggle("is-active", activeId === cid);
        });
      }

      function showPostcard(p) {
        anchorStripBtns.forEach((btn) => btn.classList.toggle("is-active", !!(p && btn.getAttribute("data-anchor-city") === p.id)));
        if (!p) {
          postcardEl.classList.remove("is-open");
          postcardEl.classList.remove("is-anchor-card");
          return;
        }
        const isAnchor = p.tier === "anchor";
        const isZhLang = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        postcardEl.classList.toggle("is-anchor-card", isAnchor);
        postcardBadge.className = "postcard-badge " + (isAnchor ? "is-anchor" : "is-travel");

        if (isAnchor) {
          postcardBadge.textContent = isZhLang ? (p.roleBadgeZh || p.roleBadge) : (p.roleBadge || "ANCHOR");
          detailTitle.textContent = isZhLang ? p.zh : p.city;
          if (yearHeroEl) yearHeroEl.textContent = isZhLang ? (p.yearHeroZh || "") : (p.yearHeroEn || "");
          detailBody.textContent = isZhLang ? (p.noteZh || p.note) : (p.note || "");
          detailBody.style.display = "block";
        } else {
          const loc = typeof SiteI18n !== "undefined" ? SiteI18n.localizePlace(p) : { badge: p.roleBadge, note: p.note };
          postcardBadge.textContent = loc.badge || "FOOTPRINT";
          detailTitle.textContent = isZhLang ? (p.zh || p.city) : p.city;
          if (yearHeroEl) yearHeroEl.textContent = "";
          detailBody.textContent = loc.note || "";
          detailBody.style.display = (loc.note && loc.note.trim()) ? "block" : "none";
        }

        detailCoords.textContent = isZhLang
          ? `${p.lat >= 0 ? "北纬" : "南纬"} ${Math.abs(p.lat).toFixed(2)}° · ${p.lon >= 0 ? "东经" : "西经"} ${Math.abs(p.lon).toFixed(2)}°`
          : `${Math.abs(p.lat).toFixed(2)}° ${p.lat >= 0 ? "N" : "S"} · ${Math.abs(p.lon).toFixed(2)}° ${p.lon >= 0 ? "E" : "W"}`;

        if (artWrapEl && artImgEl) {
          if (isAnchor && p.art) {
            artImgEl.src = p.art;
            artImgEl.alt = isZhLang ? (p.zh || p.city) : p.city;
            artWrapEl.classList.add("has-art");
          } else {
            artWrapEl.classList.remove("has-art");
            artImgEl.removeAttribute("src");
          }
        }

        // Chronological Year Ledger (pure editorial typography)
        if (ledgerEl) {
          const rows = isAnchor ? (isZhLang ? p.ledgerZh : p.ledgerEn) : null;
          if (rows && rows.length) {
            ledgerEl.innerHTML = rows.map(r => `<div class="ledger-row"><span class="ledger-year">${r.year}</span><span class="ledger-entry">${r.text}</span></div>`).join("");
            ledgerEl.classList.add("has-ledger");
          } else {
            ledgerEl.innerHTML = "";
            ledgerEl.classList.remove("has-ledger");
          }
        }

        // Quiet typographic colophon
        if (colophonEl) {
          const colo = isAnchor ? (isZhLang ? p.colophonZh : p.colophonEn) : "";
          if (colo) {
            colophonEl.textContent = colo;
            colophonEl.classList.add("has-colophon");
          } else {
            colophonEl.textContent = "";
            colophonEl.classList.remove("has-colophon");
          }
        }

        // Collector postage stamp for Overseas Journeys (14) AND Chinese Provinces (24)
        if (stampWrap && stampImgEl) {
          if (!isAnchor && p.stamp) {
            stampImgEl.src = p.stamp;
            stampImgEl.alt = isZhLang
              ? `${p.zh || p.city} 收藏邮票`
              : `${p.city || "Travel"} collector postage stamp`;
            stampWrap.classList.add("has-stamp");
          } else {
            stampWrap.classList.remove("has-stamp");
            stampImgEl.removeAttribute("src");
          }
        }
        postcardEl.classList.add("is-open");
      }

      // Specimen Mode & Grazing Horizon Fly-In State
      let specimenMode = false;
      let specimenT = 0.0;
      let flyT = 0.0;
      let flyTargetPlace = null;
      let curMVP = null;
      let curCamPos = [0, 0, 3];
      const specimenBtn = document.getElementById("specimen-toggle");
      const specimenLbl = document.getElementById("specimen-toggle-label");

      // Low-altitude gliding micro-birds circling over terraced ridges during horizon fly-in
      const GLIDING_BIRDS = Array.from({ length: 7 }, (_, i) => ({
        phase: i * 1.13 + 0.4,
        speed: 0.48 + (i % 3) * 0.14,
        rad: 0.022 + (i % 4) * 0.014,
        alt: 0.052 + (i % 3) * 0.018,
        flapSpeed: 5.5 + (i % 4) * 1.3,
        size: 3.4 + (i % 3) * 0.9
      }));

      // Specimen Mode Calibration Connections (real Haversine great-circle km + compass bearing)
      const SPECIMEN_PAIRS = [
        ["hongkong", "beijing"],
        ["hongkong", "shenzhen"],
        ["shenzhen", "xiamen"],
        ["xiamen", "taizhou"],
        ["beijing", "taizhou"],
        ["hongkong", "borneo"],
        ["hongkong", "singapore"],
        ["hongkong", "bangkok"],
        ["beijing", "lapland"],
        ["beijing", "berlin"],
        ["france", "newyork"],
        ["france", "italy"],
        ["france", "spain"]
      ];

      function haversineKmAndBearing(pA, pB) {
        const R_KM = 6371;
        const la1 = pA.lat * DEG, la2 = pB.lat * DEG;
        const dLa = (pB.lat - pA.lat) * DEG, dLo = (pB.lon - pA.lon) * DEG;
        const a = Math.sin(dLa/2)**2 + Math.cos(la1)*Math.cos(la2)*Math.sin(dLo/2)**2;
        const km = Math.round(2 * R_KM * Math.asin(Math.min(1, Math.sqrt(a))));
        const y = Math.sin(dLo) * Math.cos(la2);
        const x = Math.cos(la1) * Math.sin(la2) - Math.sin(la1) * Math.cos(la2) * Math.cos(dLo);
        let brg = (Math.atan2(y, x) / DEG + 360) % 360;
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        const dirs = isZh
          ? ["北", "东北", "东", "东南", "南", "西南", "西", "西北"]
          : ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
        const card = dirs[Math.round(brg / 45) % 8];
        return `${km.toLocaleString()} ${isZh ? "公里" : "km"} · ${Math.round(brg)}° ${card}`;
      }

      let lastDrewGL = false;
      let fbCx = 0, fbCy = 0, fbR = 200;

      // Unified 3D -> 2D projection locked 1:1 to whichever renderer (WebGL Perspective OR 2D Ortho) is active!
      function project3D(v) {
        if (!lastDrewGL) {
          // Exact orthographic projection matching renderSphereTexture(rotLon, rotLat)
          const rv = rotateVec(v, rotLon, rotLat);
          if (rv[2] < -0.05) return null;
          return {
            x: fbCx + rv[0] * fbR,
            y: fbCy - rv[1] * fbR,
            z: rv[2],
            w: 1
          };
        }
        if (!curMVP) return null;
        const m = curMVP;
        const x = m[0]*v[0] + m[4]*v[1] + m[8]*v[2]  + m[12];
        const y = m[1]*v[0] + m[5]*v[1] + m[9]*v[2]  + m[13];
        const z = m[2]*v[0] + m[6]*v[1] + m[10]*v[2] + m[14];
        const ww = m[3]*v[0] + m[7]*v[1] + m[11]*v[2] + m[15];
        if (ww <= 0.02) return null;
        const ndcX = x / ww, ndcY = y / ww, ndcZ = z / ww;
        return {
          x: (ndcX * 0.5 + 0.5) * w,
          y: (0.5 - ndcY * 0.5) * h,
          z: ndcZ,
          w: ww
        };
      }

      function updateSpecimenLabel() {
        if (!specimenLbl) return;
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        specimenLbl.textContent = specimenMode
          ? (isZh ? "标本模式 · 开" : "Specimen · On")
          : (isZh ? "标本拆解" : "Specimen");
        if (specimenBtn) {
          specimenBtn.classList.toggle("is-active", specimenMode);
          specimenBtn.setAttribute("aria-pressed", specimenMode ? "true" : "false");
        }
      }

      function selectCity(id) {
        const p = PLACES.find((item) => item.id === id);
        if (!p) return;
        activeId = p.id;
        flyTargetPlace = p;
        lastInteractionTs = performance.now();
        launchPaperPlane(p.lat, p.lon, p.tier === 'anchor');
        targetLon = p.lon * DEG;
        targetLat = Math.max(-64 * DEG, Math.min(72 * DEG, p.lat * DEG));
        velLon = 0; velLat = 0;
        showPostcard(p);
      }

      function exitFocus() {
        activeId = null;
        flyTargetPlace = null;
        showPostcard(null);
      }

      function resize() {
        const rect = ovCanvas.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = rect.width; h = rect.height;
        ovCanvas.width = Math.floor(w * dpr);
        ovCanvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (glCanvas) {
          glCanvas.width = Math.floor(w * dpr);
          glCanvas.height = Math.floor(h * dpr);
          if (gl) gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        }
      }

      function drawGreatCircleArc3D(pA, pB, color, lineW, dashed, showLabel) {
        const vA = latLonToVec(pA.lat, pA.lon);
        const vB = latLonToVec(pB.lat, pB.lon);
        const steps = 40;
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = lineW;
        if (dashed) ctx.setLineDash([3, 4]);
        let drawing = false;
        let midPt = null;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const vx = vA[0]*(1-u) + vB[0]*u, vy = vA[1]*(1-u) + vB[1]*u, vz = vA[2]*(1-u) + vB[2]*u;
          const len = Math.hypot(vx, vy, vz) || 1;
          const lift = 1.032 + Math.sin(u * Math.PI) * 0.13;
          const wp = [vx/len*lift, vy/len*lift, vz/len*lift];
          // Check facing camera (in specimen mode allow full 3D visibility!)
          const dotCam = wp[0]*curCamPos[0] + wp[1]*curCamPos[1] + wp[2]*curCamPos[2];
          const sp = project3D(wp);
          if (sp && (specimenT > 0.45 || dotCam > 0.25)) {
            if (!drawing) { ctx.moveTo(sp.x, sp.y); drawing = true; }
            else ctx.lineTo(sp.x, sp.y);
            if (i === Math.floor(steps / 2) && dotCam > 0.45) midPt = sp;
          } else { drawing = false; }
        }
        ctx.stroke();
        ctx.setLineDash([]);
        if (showLabel && midPt && specimenT > 0.35) {
          const lbl = haversineKmAndBearing(pA, pB);
          ctx.font = "500 9.5px 'JetBrains Mono', monospace";
          const tw = ctx.measureText(lbl).width;
          ctx.globalAlpha = Math.min(1, (specimenT - 0.35) * 1.7);
          ctx.fillStyle = "rgba(250, 247, 240, 0.88)";
          ctx.beginPath(); ctx.roundRect(midPt.x - tw*0.5 - 5, midPt.y - 8, tw + 10, 15, 3); ctx.fill();
          ctx.strokeStyle = "rgba(120, 96, 68, 0.28)"; ctx.lineWidth = 0.6; ctx.stroke();
          ctx.fillStyle = "#4A3C2C";
          ctx.fillText(lbl, midPt.x - tw*0.5, midPt.y + 3);
        }
        ctx.restore();
      }

      function drawCompassStar(x, y, r, fill, stroke) {
        ctx.save(); ctx.translate(x, y);
        ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r : r * 0.36;
          const a = (i * Math.PI) / 4 - Math.PI / 2;
          if (i === 0) ctx.moveTo(Math.cos(a)*rad, Math.sin(a)*rad);
          else ctx.lineTo(Math.cos(a)*rad, Math.sin(a)*rad);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      }

      // ============================================================
      // MINIATURE 3D CITY WAYPOINT MODELS
      // Handcrafted paper dioramas standing on the atlas like little
      // 3D signposts: each reflects the real architecture of its city.
      // ============================================================
      const WP_C = {
        ink: "rgba(54, 43, 30, 0.62)",
        inkSoft: "rgba(54, 43, 30, 0.30)",
        wall: "#F7F2E4",
        wallShade: "#E2D9C5",
        white: "#FCF8EC",
        glass: "#ABC3CD",
        glassSide: "#86A3B0",
        glassTop: "#CBDAE0",
        blue: "#41628D",
        blueSide: "#2F4A6E",
        tile: "#8D949B",
        tileSide: "#71787F",
        terra: "#C4714C",
        terraSide: "#A55A39",
        gold: "#D8AC5D",
        stone: "#EFE7D5",
        stoneShade: "#DDD3BE"
      };

      function wpPoly(pts, fill, lw) {
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
        }
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = WP_C.ink;
        ctx.lineWidth = lw || 0.65;
        ctx.stroke();
      }

      function wpLine(x1, y1, x2, y2, col, lw) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.strokeStyle = col || WP_C.ink; ctx.lineWidth = lw || 0.6; ctx.stroke();
      }

      function wpBox(x, y, w, h, dx, dy, front, side, top) {
        wpPoly([[x - w/2, y], [x + w/2, y], [x + w/2, y - h], [x - w/2, y - h]], front);
        wpPoly([[x + w/2, y], [x + w/2 + dx, y - dy], [x + w/2 + dx, y - dy - h], [x + w/2, y - h]], side);
        wpPoly([[x - w/2, y - h], [x + w/2, y - h], [x + w/2 + dx, y - h - dy], [x - w/2 + dx, y - h - dy]], top);
      }

      function wpTaper(x, y, wb, wt, h, dx, dy, front, side, top) {
        wpPoly([[x - wb/2, y], [x + wb/2, y], [x + wt/2, y - h], [x - wt/2, y - h]], front);
        wpPoly([[x + wb/2, y], [x + wb/2 + dx, y - dy], [x + wt/2 + dx, y - dy - h], [x + wt/2, y - h]], side);
        wpPoly([[x - wt/2, y - h], [x + wt/2, y - h], [x + wt/2 + dx, y - h - dy], [x - wt/2 + dx, y - h - dy]], top);
      }

      function wpCone(x, y, w, h, front, side) {
        ctx.beginPath();
        ctx.moveTo(x - w/2, y);
        ctx.quadraticCurveTo(x, y + w * 0.14, x + w/2, y);
        ctx.lineTo(x, y - h);
        ctx.closePath();
        ctx.fillStyle = front; ctx.fill();
        ctx.strokeStyle = WP_C.ink; ctx.lineWidth = 0.65; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - w/2, y);
        ctx.quadraticCurveTo(x, y + w * 0.14, x + w/2, y);
        ctx.strokeStyle = side; ctx.lineWidth = 1.2; ctx.stroke();
      }

      // Beijing: Temple of Heaven's triple indigo roofs + China Zun
      function wpBeijing() {
        wpBox(0, 2.5, 27, 2.6, 7, 2.6, WP_C.stone, WP_C.stoneShade, "#FAF6E9");
        wpBox(0, 2.5, 15, 5.5, 4, 1.6, "#F3EBD9", "#E3D9C2", "#FBF6E8");
        wpCone(0, -3, 23, 6.4, WP_C.blue, WP_C.blueSide);
        wpCone(0, -9.4, 18, 6, WP_C.blue, WP_C.blueSide);
        wpCone(0, -15.4, 12.5, 5.2, WP_C.blue, WP_C.blueSide);
        wpLine(0, -20.6, 0, -25.6, WP_C.gold, 1.3);
        ctx.beginPath(); ctx.arc(0, -26, 1.1, 0, Math.PI * 2); ctx.fillStyle = WP_C.gold; ctx.fill();
        wpTaper(16.5, 2.5, 6.2, 3.2, 25, 2, 1.3, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
      }

      // Hong Kong: Bank of China's braced crystal tower + IFC
      function wpHongKong() {
        wpBox(-12, 0, 6.4, 26, 2.6, 1.6, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
        wpTaper(4, 0, 11, 6.4, 23, 3.4, 2.1, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
        wpTaper(4, -23, 6.4, 4, 10, 2.2, 1.4, WP_C.wall, WP_C.wallShade, WP_C.white);
        wpLine(-1, -1.5, 9.4, -22, WP_C.inkSoft, 0.55);
        wpLine(9.4, -1.5, -1, -22, WP_C.inkSoft, 0.55);
        wpLine(2.3, -33, 1.4, -39.5, WP_C.ink, 0.6);
        wpLine(5.7, -33, 6.8, -39.5, WP_C.ink, 0.6);
      }

      // Shenzhen: Ping An's tapered spire + Spring Bamboo
      function wpShenzhen() {
        wpBox(-1, 0, 24, 3.6, 5.5, 2.2, "#EFE8D7", "#DED4C0", "#F8F3E6");
        wpTaper(-6, 0, 7.4, 3.2, 33, 2.4, 1.5, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
        wpLine(-6, -33, -6, -39, WP_C.gold, 1);
        wpTaper(6.5, 0, 5.8, 1.8, 26, 2, 1.2, "#D2DED6", "#B6C8BD", "#E7EFE9");
      }

      // Xiamen: Shimao Twin Sails + a Gulangyu terracotta villa
      function wpXiamen() {
        wpTaper(-7.5, 0, 5.4, 2.2, 29, 1.8, 1.2, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
        wpTaper(0.5, 0, 5.4, 2.2, 27, 1.8, 1.2, WP_C.glass, WP_C.glassSide, WP_C.glassTop);
        wpBox(-16, 0, 9, 6.4, 2.6, 1.5, WP_C.wall, WP_C.wallShade, WP_C.white);
        wpPoly([[-20.5, -6.4], [-11.5, -6.4], [-9.4, -10.4], [-18.4, -10.4]], WP_C.terra);
        wpPoly([[-11.5, -6.4], [-8.8, -4.8], [-6.8, -8.9], [-9.4, -10.4]], WP_C.terraSide);
      }

      // Taizhou: Jiangnan white-wall grey-tile house + ridge pagoda
      function wpTaizhou() {
        wpBox(-7, 0, 16, 8.5, 4, 2.2, WP_C.wall, WP_C.wallShade, WP_C.white);
        wpPoly([[-15.6, 0], [-15.6, -11.2], [-13.4, -11.2], [-13.4, -9.4], [-11.6, -9.4], [-11.6, -7.8], [-9.8, -7.8], [-9.8, 0]], WP_C.white);
        wpPoly([[-16, -8.6], [1, -8.6], [5, -14.4], [-12, -14.4]], WP_C.tile);
        wpPoly([[-12, -14.4], [5, -14.4], [7, -12.2], [-10, -12.2]], WP_C.tileSide);
        wpBox(13, 0, 7.5, 4, 2, 1.2, WP_C.white, WP_C.wallShade, WP_C.white);
        wpCone(13, -4, 10, 4, WP_C.tile, WP_C.tileSide);
        wpBox(13, -8, 5, 4, 1.3, 0.8, WP_C.white, WP_C.wallShade, WP_C.white);
        wpCone(13, -12, 8, 4, WP_C.tile, WP_C.tileSide);
        wpBox(13, -16, 3.8, 3.4, 1, 0.6, WP_C.white, WP_C.wallShade, WP_C.white);
        wpCone(13, -19.4, 6.4, 4.2, WP_C.tile, WP_C.tileSide);
        wpLine(13, -23.6, 13, -27, WP_C.gold, 1);
      }

      const WP_OFFSETS = {
        beijing: [0, -4],
        taizhou: [24, 0],
        xiamen: [-8, 18],
        shenzhen: [-30, 26],
        hongkong: [40, 36]
      };

      function drawCityWaypoint(id, hx, hy, k) {
        const off = WP_OFFSETS[id];
        if (!off) return null;
        const mx = hx + off[0] * k;
        const my = hy + off[1] * k;

        ctx.save();
        // leader thread from the true city point to its little model
        const leadLen = Math.hypot(mx - hx, my - hy);
        if (leadLen > 7) {
          ctx.setLineDash([2.5, 3]);
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(mx, my - 1.5);
          ctx.strokeStyle = "rgba(122, 94, 60, 0.55)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.beginPath(); ctx.arc(hx, hy, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#B84B32"; ctx.fill();
        ctx.strokeStyle = "rgba(252, 248, 238, 0.9)"; ctx.lineWidth = 0.8; ctx.stroke();

        // soft paper shadow
        ctx.beginPath(); ctx.ellipse(mx, my + 1.2 * k, 19 * k, 4.4 * k, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(66, 52, 36, 0.13)"; ctx.fill();

        ctx.translate(mx, my);
        ctx.scale(k, k);
        if (id === "beijing") wpBeijing();
        else if (id === "hongkong") wpHongKong();
        else if (id === "shenzhen") wpShenzhen();
        else if (id === "xiamen") wpXiamen();
        else if (id === "taizhou") wpTaizhou();
        ctx.restore();
        return { mx, my };
      }

      function drawGlidingBird(x, y, ang, wingY, sz, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#2C241D";
        ctx.lineWidth = 1.25;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-sz * 1.4, wingY);
        ctx.quadraticCurveTo(-sz * 0.5, -sz * 0.45, 0, 0);
        ctx.quadraticCurveTo(sz * 0.5, -sz * 0.45, sz * 1.4, wingY);
        ctx.stroke();
        ctx.restore();
      }

      function drawPaperAirplane(x, y, ang, scale) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(scale, scale);
        ctx.fillStyle = "rgba(32, 24, 16, 0.20)";
        ctx.beginPath(); ctx.moveTo(14, 3); ctx.lineTo(-9, -6); ctx.lineTo(-5, 3); ctx.lineTo(-9, 10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#FFFDF6"; ctx.strokeStyle = "#3E3226"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-10, -8); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#E8DEC8";
        ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-5, 0); ctx.lineTo(-10, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#C9B99B";
        ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-5, 0); ctx.lineTo(-7, 3.2); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      let lastFrameTs = 0;
      function render(ts) {
        requestAnimationFrame(render);
        if (state.currentPage !== "experience-map") return;
        if (w < 10) resize();
        if (!texData && texImg && texImg.complete && texImg.naturalWidth) loadTextureData();
        const dt = lastFrameTs ? Math.min(0.05, (ts - lastFrameTs) * 0.001) : 0.016;
        lastFrameTs = ts;
        const t = ts * 0.001;

        if (!dragging) {
          if (Math.abs(velLon) > 0.0001 || Math.abs(velLat) > 0.0001) {
            targetLon += velLon;
            targetLat = Math.max(-74 * DEG, Math.min(74 * DEG, targetLat + velLat));
            velLon *= 0.92; velLat *= 0.92;
          }
        }

        let dLon = targetLon - rotLon;
        while (dLon > Math.PI) dLon -= Math.PI * 2;
        while (dLon < -Math.PI) dLon += Math.PI * 2;
        rotLon += dLon * 0.085;
        rotLat += (targetLat - rotLat) * 0.085;
        zoom += (targetZoom - zoom) * 0.095;

        // Smooth morph for Specimen Mode (0 -> 1) and Low-Altitude Grazing Horizon Fly-In (0 -> 1)
        const wantSpec = specimenMode ? 1.0 : 0.0;
        specimenT += (wantSpec - specimenT) * Math.min(1, dt * 4.2);
        flyT = 0.0;
        const easeFly = 0.0;

        // Compute Orbital Camera Position
        // Aspect-aware fit so the atlas globe never dominates the page height
        const fitAspect = Math.min(1, (w / Math.max(1, h)) * 1.12);
        const orbDist = 4.30 / Math.max(0.46, fitAspect) / Math.max(0.65, zoom);
        const cLat = Math.cos(rotLat), sLat = Math.sin(rotLat);
        const orbEye = [
          orbDist * cLat * Math.sin(rotLon),
          orbDist * sLat,
          orbDist * cLat * Math.cos(rotLon)
        ];
        const orbCenter = [0, 0, 0];
        const orbUp = [0, 1, 0];

        // Compute Low-Altitude Grazing Horizon Camera Position when inspecting a city!
        let camEye = orbEye, camCenter = orbCenter, camUp = orbUp;
        if (flyTargetPlace && easeFly > 0.002) {
          const N = latLonToVec(flyTargetPlace.lat, flyTargetPlace.lon);
          const lo = flyTargetPlace.lon * DEG, la = flyTargetPlace.lat * DEG;
          const E = [Math.cos(lo), 0, -Math.sin(lo)];
          const U = [-Math.sin(la)*Math.sin(lo), Math.cos(la), -Math.sin(la)*Math.cos(lo)];
          // Swoop low just south-southwest of the terraced mountain ridge, looking obliquely across the peaks to Earth's curved horizon!
          const gEyeRaw = [
            N[0] * 1.19 - U[0] * 0.26 - E[0] * 0.08,
            N[1] * 1.19 - U[1] * 0.26 - E[1] * 0.08,
            N[2] * 1.19 - U[2] * 0.26 - E[2] * 0.08
          ];
          const gTarget = [
            N[0] * 1.025 + U[0] * 0.14 + E[0] * 0.05,
            N[1] * 1.025 + U[1] * 0.14 + E[1] * 0.05,
            N[2] * 1.025 + U[2] * 0.14 + E[2] * 0.05
          ];
          // Blend smoothly from Orbit -> Low-Altitude Grazing Horizon
          camEye = [
            orbEye[0]*(1-easeFly) + gEyeRaw[0]*easeFly,
            orbEye[1]*(1-easeFly) + gEyeRaw[1]*easeFly,
            orbEye[2]*(1-easeFly) + gEyeRaw[2]*easeFly
          ];
          camCenter = [
            orbCenter[0]*(1-easeFly) + gTarget[0]*easeFly,
            orbCenter[1]*(1-easeFly) + gTarget[1]*easeFly,
            orbCenter[2]*(1-easeFly) + gTarget[2]*easeFly
          ];
          const upBlend = [
            orbUp[0]*(1-easeFly) + N[0]*easeFly,
            orbUp[1]*(1-easeFly) + N[1]*easeFly,
            orbUp[2]*(1-easeFly) + N[2]*easeFly
          ];
          const uLen = Math.hypot(upBlend[0], upBlend[1], upBlend[2]) || 1;
          camUp = [upBlend[0]/uLen, upBlend[1]/uLen, upBlend[2]/uLen];
        }
        curCamPos = camEye;

        const aspect = w / Math.max(1, h);
        const fovy = (40 + easeFly * 10) * DEG;
        const projM = mat4Perspective(fovy, aspect, 0.04, 15.0);
        // Subtle horizontal framing shift when postcard is open on desktop
        const wantShift = (activeId && w >= 860) ? -0.18 : 0.0;
        globeShiftX += (wantShift - globeShiftX) * 0.09;
        projM[8] -= globeShiftX;
        const viewM = mat4LookAt(camEye, camCenter, camUp);
        curMVP = mat4Mul(projM, viewM);

        ctx.clearRect(0, 0, w, h);

        // Multi-layer sunlit atmospheric shimmer halo around the 3D globe horizon
        if (specimenT < 0.95) {
          const centerScreen = project3D([0, 0, 0]);
          const limbPt = project3D([Math.cos(rotLon), 0, -Math.sin(rotLon)]);
          if (centerScreen) {
            const spherePxR = limbPt ? Math.hypot(limbPt.x - centerScreen.x, limbPt.y - centerScreen.y) : Math.min(w, h) * 0.36;
            const pulse = 0.88 + 0.12 * Math.sin(t * 1.05);
            const fade = (1 - specimenT) * pulse;
            const ag = ctx.createRadialGradient(
              centerScreen.x - spherePxR * 0.16, centerScreen.y - spherePxR * 0.14, spherePxR * 0.86,
              centerScreen.x, centerScreen.y, spherePxR * 1.24
            );
            ag.addColorStop(0, "rgba(255, 248, 232, 0)");
            ag.addColorStop(0.36, `rgba(255, 240, 206, ${(0.28 * fade).toFixed(3)})`);
            ag.addColorStop(0.62, `rgba(176, 212, 236, ${(0.24 * fade).toFixed(3)})`);
            ag.addColorStop(1, "rgba(176, 212, 236, 0)");
            ctx.fillStyle = ag;
            ctx.beginPath(); ctx.arc(centerScreen.x, centerScreen.y, spherePxR * 1.24, 0, Math.PI * 2); ctx.fill();
          }
        }

        // ===== TRUE 3D WEBGL RENDER PASSES =====
        if (gl && !glTexReady && uploadGlobeTex && texImg && texImg.complete && texImg.naturalWidth) {
          uploadGlobeTex();
        }
        let drewGL = false;
        if (gl && earthProg && reliefProg && wireProg && glTexReady) {
          const dprNow = Math.min(window.devicePixelRatio || 1, 2);
          const wantW = Math.floor(w * dprNow), wantH = Math.floor(h * dprNow);
          if (glCanvas.width !== wantW || glCanvas.height !== wantH) {
            glCanvas.width = wantW; glCanvas.height = wantH;
          }
          gl.viewport(0, 0, glCanvas.width, glCanvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

          // PASS 1: Matte Unvisited Earth Sphere (fades cleanly in Specimen Mode)
          if (specimenT < 0.96) {
            gl.useProgram(earthProg);
            gl.uniformMatrix4fv(gl.getUniformLocation(earthProg, "uMVP"), false, curMVP);
            gl.uniform3f(gl.getUniformLocation(earthProg, "uCamPos"), camEye[0], camEye[1], camEye[2]);
            gl.uniform1f(gl.getUniformLocation(earthProg, "uSpecimen"), specimenT);
            gl.uniform1f(gl.getUniformLocation(earthProg, "uFlyT"), easeFly);
            gl.uniform1f(gl.getUniformLocation(earthProg, "uTime"), t);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, glTex);
            const pLoc = gl.getAttribLocation(earthProg, "aPos");
            gl.bindBuffer(gl.ARRAY_BUFFER, earthVbo); gl.enableVertexAttribArray(pLoc); gl.vertexAttribPointer(pLoc, 3, gl.FLOAT, false, 0, 0);
            const uLoc = gl.getAttribLocation(earthProg, "aUv");
            gl.bindBuffer(gl.ARRAY_BUFFER, earthUvbo); gl.enableVertexAttribArray(uLoc); gl.vertexAttribPointer(uLoc, 2, gl.FLOAT, false, 0, 0);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, earthIbo);
            gl.drawElements(gl.TRIANGLES, earthIdxCount, gl.UNSIGNED_SHORT, 0);
            gl.disableVertexAttribArray(pLoc);
            gl.disableVertexAttribArray(uLoc);
          }

          // PASS 2: Ultra-Fine Gossamer 3D Lat/Lon Wireframe Sphere (subtle in Globe, crisp cage in Specimen Mode!)
          gl.useProgram(wireProg);
          gl.depthMask(false);
          gl.uniformMatrix4fv(gl.getUniformLocation(wireProg, "uMVP"), false, curMVP);
          gl.uniform3f(gl.getUniformLocation(wireProg, "uCamPos"), camEye[0], camEye[1], camEye[2]);
          gl.uniform1f(gl.getUniformLocation(wireProg, "uAlpha"), 0.08 + specimenT * 0.36);
          const wpLoc = gl.getAttribLocation(wireProg, "aPos");
          gl.bindBuffer(gl.ARRAY_BUFFER, wireVbo); gl.enableVertexAttribArray(wpLoc); gl.vertexAttribPointer(wpLoc, 3, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.LINES, 0, wireVertCount);
          gl.disableVertexAttribArray(wpLoc);
          gl.depthMask(true);

          drewGL = true;
        }
        lastDrewGL = drewGL;
        if (!drewGL && renderSphereTexture(rotLon, rotLat, false)) {
          fbR = Math.min(w * 0.33, h * 0.325) * zoom;
          fbCx = w * (0.5 + globeShiftX * 0.45);
          fbCy = h * 0.50;
          ctx.drawImage(sphCanvas, fbCx - fbR, fbCy - fbR, fbR * 2, fbR * 2);

        }

        // ===== 2D CANVAS OVERLAY (LOCKED TO EXACT 3D PERSPECTIVE MATRIX!) =====
        // 1. Specimen Mode Gossamer Calibration Threads with Real km & Bearing!
        if (specimenT > 0.08) {
          for (const [idA, idB] of SPECIMEN_PAIRS) {
            const pA = PLACES.find(x => x.id === idA);
            const pB = PLACES.find(x => x.id === idB);
            if (pA && pB) {
              const isCore = (pA.tier === "anchor" && pB.tier === "anchor");
              drawGreatCircleArc3D(
                pA, pB,
                isCore ? `rgba(176, 74, 46, ${(specimenT * 0.56).toFixed(3)})` : `rgba(54, 88, 110, ${(specimenT * 0.42).toFixed(3)})`,
                isCore ? 1.15 : 0.85,
                !isCore,
                isCore || (idA === "hongkong" && idB === "borneo") || (idA === "beijing" && idB === "berlin")
              );
            }
          }
        }

        // 2. Drying Watercolor Ink-Brush Routes painted by the paper airplane
        for (let rIdx = drawnRoutes.length - 1; rIdx >= 0; rIdx--) {
          const rt = drawnRoutes[rIdx];
          rt.life = Math.max(0.28, rt.life - dt * 0.045);
          drawGreatCircleArc3D(rt.from, rt.to, `rgba(164, 76, 48, ${(rt.life * 0.62).toFixed(3)})`, 1.4, true, false);
        }

        // 3. Always-Active Low-Altitude Gliding Micro-Birds Soaring Above Visited Regions!
        {
          const camDirLen = Math.hypot(camEye[0], camEye[1], camEye[2]) || 1;
          const cdx = camEye[0]/camDirLen, cdy = camEye[1]/camDirLen, cdz = camEye[2]/camDirLen;
          const BIRD_ORBITS = [
            { lat0: 23.0, lon0: 114.5, rLat: 7.5,  rLon: 11.0, alt: 0.072, speed: 0.24, phase: 0.2, size: 4.6, flap: 4.8 },
            { lat0: 25.5, lon0: 117.5, rLat: 6.0,  rLon: 9.0,  alt: 0.068, speed: 0.27, phase: 1.5, size: 3.9, flap: 5.3 },
            { lat0: 36.0, lon0: 115.0, rLat: 8.5,  rLon: 12.0, alt: 0.078, speed: 0.21, phase: 2.8, size: 4.8, flap: 4.5 },
            { lat0: 31.0, lon0: 108.0, rLat: 9.0,  rLon: 14.0, alt: 0.065, speed: 0.19, phase: 4.1, size: 4.1, flap: 5.1 },
            { lat0: 14.0, lon0: 111.0, rLat: 8.0,  rLon: 10.5, alt: 0.062, speed: 0.25, phase: 5.2, size: 3.8, flap: 5.5 },
            { lat0: 48.0, lon0: 10.0,  rLat: 8.0,  rLon: 13.0, alt: 0.074, speed: 0.22, phase: 0.9, size: 4.5, flap: 4.7 },
            { lat0: 50.5, lon0: 6.0,   rLat: 6.5,  rLon: 10.0, alt: 0.066, speed: 0.26, phase: 3.4, size: 3.7, flap: 5.2 }
          ];
          for (const b of BIRD_ORBITS) {
            const ang = t * b.speed + b.phase;
            const lat1 = b.lat0 + Math.sin(ang) * b.rLat;
            const lon1 = b.lon0 + Math.cos(ang) * b.rLon;
            const lat2 = b.lat0 + Math.sin(ang + 0.09) * b.rLat;
            const lon2 = b.lon0 + Math.cos(ang + 0.09) * b.rLon;
            const n1 = latLonToVec(lat1, lon1);
            const n2 = latLonToVec(lat2, lon2);
            const facing = n1[0]*cdx + n1[1]*cdy + n1[2]*cdz;
            if (facing < 0.06) continue; // Properly occluded behind Earth's horizon
            const rAlt = 1.0 + b.alt + Math.sin(t * 1.2 + b.phase) * 0.008;
            const wp1 = [n1[0]*rAlt, n1[1]*rAlt, n1[2]*rAlt];
            const wp2 = [n2[0]*rAlt, n2[1]*rAlt, n2[2]*rAlt];
            const sp1 = project3D(wp1), sp2 = project3D(wp2);
            const shP = project3D([n1[0]*1.004, n1[1]*1.004, n1[2]*1.004]);
            if (sp1 && sp2 && sp1.x > 0 && sp1.x < w && sp1.y > 0 && sp1.y < h) {
              const alpha = Math.min(0.76, (facing - 0.06) * 2.2);
              // Whisper-faint ground shadow directly below the gliding bird for instant 3D height cue!
              if (shP && specimenT < 0.6) {
                ctx.save();
                ctx.fillStyle = `rgba(42, 34, 26, ${(alpha * 0.18 * (1 - specimenT)).toFixed(3)})`;
                ctx.beginPath();
                ctx.ellipse(shP.x, shP.y, b.size * 0.55, b.size * 0.25, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
              const heading = Math.atan2(sp2.y - sp1.y, sp2.x - sp1.x) * 0.35;
              // Natural glide-then-flap rhythm
              const glideEnv = Math.max(0.22, Math.sin(t * 0.75 + b.phase * 2.0) * 0.5 + 0.5);
              const wingY = Math.sin(t * b.flap + b.phase) * b.size * 0.62 * glideEnv;
              drawGlidingBird(sp1.x, sp1.y, heading, wingY, b.size, alpha);
            }
          }
        }

        // 4. Project All 3-Tier Footprints on Top of Their 3D Terraced Peaks!
        projectedPins = [];
        PLACES.forEach((p) => {
          const N = latLonToVec(p.lat, p.lon);
          const camDirDot = (N[0]*camEye[0] + N[1]*camEye[1] + N[2]*camEye[2]) / (Math.hypot(camEye[0], camEye[1], camEye[2]) || 1);
          if (specimenT < 0.5 && camDirDot < 0.04) return;
          const peakH = 1.0;
          const headH = 1.0;
          const bp = project3D([N[0]*peakH, N[1]*peakH, N[2]*peakH]);
          const hp = project3D([N[0]*headH, N[1]*headH, N[2]*headH]);
          if (!bp || !hp) return;
          if (bp.x < -40 || bp.x > w + 40 || bp.y < -40 || bp.y > h + 40) return;
          projectedPins.push({ place: p, bx: bp.x, by: bp.y, hx: hp.x, hy: hp.y, depth: camDirDot });
        });

        const tierOrder = { province: 0, travel: 1, anchor: 2 };
        projectedPins.sort((a, b) => (tierOrder[a.place.tier] - tierOrder[b.place.tier]) || (a.depth - b.depth));

        // Magnetic Cursor Calligraphic Ink-Threads (in Orbital view)
        if (cursorOnGlobe && !dragging && easeFly < 0.25) {
          const near = projectedPins
            .map((p) => ({ p, d: Math.hypot(p.bx - cursorX, p.by - cursorY) }))
            .filter((item) => item.d < 155)
            .sort((a, b) => a.d - b.d)
            .slice(0, 6);
          for (let i = 0; i < near.length; i++) {
            const a = near[i];
            const wA = Math.pow(1 - a.d / 155, 1.35);
            for (let j = i + 1; j < near.length; j++) {
              const b = near[j];
              const dAB = Math.hypot(a.p.bx - b.p.bx, a.p.by - b.p.by);
              if (dAB < 140) {
                const wAB = Math.min(wA, 1 - b.d / 155) * (1 - dAB / 140);
                const cmx = (a.p.bx + b.p.bx) * 0.5 + (a.p.by - b.p.by) * 0.14;
                const cmy = (a.p.by + b.p.by) * 0.5 - (a.p.bx - b.p.bx) * 0.14;
                ctx.save();
                ctx.strokeStyle = (a.p.place.tier === "anchor" || b.p.place.tier === "anchor")
                  ? `rgba(184, 75, 50, ${(wAB * 0.55).toFixed(3)})`
                  : `rgba(44, 86, 114, ${(wAB * 0.45).toFixed(3)})`;
                ctx.lineWidth = 0.6 + wAB * 1.25;
                ctx.beginPath(); ctx.moveTo(a.p.bx, a.p.by); ctx.quadraticCurveTo(cmx, cmy, b.p.bx, b.p.by); ctx.stroke();
                ctx.restore();
              }
            }
          }
        }

        const globePxR = (h * 0.5) / Math.tan(fovy * 0.5) / Math.max(0.01, orbDist);
        const wpK = Math.max(0.62, Math.min(1.35, globePxR / 292));

        projectedPins.forEach(({ place, bx, by, hx, hy, depth }) => {
          const isAct = place.id === activeId;
          const isHov = place.id === hoveredPinId;
          const fade = specimenT > 0.5 ? (depth > 0 ? 1.0 : 0.42) : Math.min(1, Math.max(0.15, (depth - 0.04) / 0.18));
          const pulse = isAct ? 1 + Math.sin(t * 3.2) * 0.18 : 1;

          ctx.save();
          ctx.globalAlpha = fade;
          let wpPos = null;

          if (place.tier === "province") {
            ctx.fillStyle = isAct || isHov ? "#B84B32" : "rgba(184, 114, 52, 0.82)";
            ctx.beginPath();
            ctx.arc(bx, by, isAct || isHov ? 4.4 : 2.6, 0, Math.PI * 2);
            ctx.fill();
          } else if (place.tier === "travel") {
            ctx.strokeStyle = "rgba(44, 74, 94, 0.70)"; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(hx, hy); ctx.stroke();
            ctx.fillStyle = isAct ? "#2C4A5E" : "#FAF8F2";
            ctx.strokeStyle = "#2C4A5E"; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(hx, hy, (isAct ? 5.2 : (isHov ? 4.6 : 3.6)) * pulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          } else {
            ctx.fillStyle = isAct ? "#B84B32" : "#E8C678";
            ctx.strokeStyle = "rgba(250, 248, 242, 0.92)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(bx, by, (isAct ? 5.4 : (isHov ? 4.8 : 4.0)) * pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          if (isAct || isHov) {
            ctx.font = "600 13px 'Cormorant Garamond', Georgia, serif";
            const isZhLbl = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
            const label = isZhLbl ? (place.zh || place.city) : place.city;
            const tw = ctx.measureText(label).width;
            const lx = wpPos ? wpPos.mx - tw * 0.5 : hx + 11;
            const ly = wpPos ? wpPos.my + 13 : hy + 4;
            ctx.fillStyle = "rgba(250, 248, 242, 0.96)";
            ctx.beginPath(); ctx.roundRect(lx - 6, ly - 12, tw + 12, 18, 5); ctx.fill();
            ctx.strokeStyle = place.tier === "anchor" ? "rgba(184, 75, 50, 0.34)" : "rgba(44, 74, 94, 0.30)";
            ctx.lineWidth = 0.8; ctx.stroke();
            ctx.fillStyle = "#23201C"; ctx.fillText(label, lx, ly);
          }
          ctx.restore();
        });

        // 5. Live 3D Origami Paper Airplane & Ink-Gold Contrail (projected in true 3D perspective!)
        if (plane.flying) {
          plane.progress = Math.min(1, plane.progress + dt * 0.72);
          const u = plane.progress;
          const easeU = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          const vA = latLonToVec(plane.fromLat, plane.fromLon);
          const vB = latLonToVec(plane.toLat, plane.toLon);
          const vx = vA[0]*(1-easeU) + vB[0]*easeU, vy = vA[1]*(1-easeU) + vB[1]*easeU, vz = vA[2]*(1-easeU) + vB[2]*easeU;
          const len = Math.hypot(vx, vy, vz) || 1;
          const lift = 1.07 + Math.sin(easeU * Math.PI) * 0.14;
          const curVec = [vx/len*lift, vy/len*lift, vz/len*lift];
          plane.lat = Math.asin(Math.max(-1, Math.min(1, vy/len))) / DEG;
          plane.lon = Math.atan2(vx/len, vz/len) / DEG;
          plane.trail.push({ vec: curVec, life: 1.0 });
          if (plane.trail.length > 48) plane.trail.shift();
          if (plane.progress >= 1) plane.flying = false;
        }
        for (let i = plane.trail.length - 1; i >= 0; i--) {
          plane.trail[i].life -= dt * 0.45;
          if (plane.trail[i].life <= 0) plane.trail.splice(i, 1);
        }
        if (plane.trail.length > 1) {
          for (let i = 1; i < plane.trail.length; i++) {
            const p0 = project3D(plane.trail[i-1].vec);
            const p1 = project3D(plane.trail[i].vec);
            if (p0 && p1) {
              ctx.strokeStyle = `rgba(184, 75, 50, ${(plane.trail[i].life * 0.68).toFixed(3)})`;
              ctx.lineWidth = 1.8 * plane.trail[i].life;
              ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
            }
          }
        }
        if (plane.flying && plane.trail.length >= 2) {
          const prevP = project3D(plane.trail[plane.trail.length - 2].vec);
          const currP = project3D(plane.trail[plane.trail.length - 1].vec);
          if (prevP && currP) {
            drawPaperAirplane(currP.x, currP.y, Math.atan2(currP.y - prevP.y, currP.x - prevP.x), 1.0);
          }
        }
      }

      function init() {
        initGlobeWebGL(PLACES);
        resize();
        updateSpecimenLabel();
        window.addEventListener("resize", resize);
        if (specimenBtn) {
          specimenBtn.addEventListener("click", () => {
            specimenMode = !specimenMode;
            updateSpecimenLabel();
          });
        }
        if (postcardClose) {
          postcardClose.addEventListener("click", exitFocus);
        }
        window.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && state.currentPage === "experience-map" && activeId) {
            if (!stampLightbox || !stampLightbox.classList.contains("is-open")) exitFocus();
          }
        });

        ovCanvas.addEventListener("pointerdown", (e) => {
          dragging = true; dragMoved = 0;
          lastInteractionTs = performance.now();
          velLon = 0; velLat = 0;
          lastX = e.clientX; lastY = e.clientY;
          ovCanvas.setPointerCapture(e.pointerId);
        });
        ovCanvas.addEventListener("pointerleave", () => { cursorOnGlobe = false; hoveredPinId = null; });
        ovCanvas.addEventListener("pointermove", (e) => {
          const rect = ovCanvas.getBoundingClientRect();
          const px = e.clientX - rect.left, py = e.clientY - rect.top;
          cursorX = px; cursorY = py;
          cursorOnGlobe = true;
          if (dragging) {
            const dx = e.clientX - lastX, dy = e.clientY - lastY;
            dragMoved += Math.hypot(dx, dy);
            if (dragMoved > 10 && flyTargetPlace) {
              // Dragging smoothly lifts back out of low-altitude fly-in to orbital view
              flyTargetPlace = null;
            }
            lastX = e.clientX; lastY = e.clientY;
            const sens = 0.0062 / zoom;
            velLon = -dx * sens; velLat = dy * sens;
            targetLon += velLon;
            targetLat = Math.max(-74 * DEG, Math.min(74 * DEG, targetLat + velLat));
          } else {
            let hit = null;
            for (let i = projectedPins.length - 1; i >= 0; i--) {
              const pin = projectedPins[i];
              const rad = pin.place.tier === "province" ? 12 : 20;
              if (Math.hypot(px - pin.hx, py - pin.hy) < rad || Math.hypot(px - pin.bx, py - pin.by) < rad) {
                hit = pin.place.id; break;
              }
            }
            hoveredPinId = hit;
            ovCanvas.style.cursor = hit ? "pointer" : "grab";
          }
        });
        ovCanvas.addEventListener("pointerup", (e) => {
          if (!dragging) return;
          dragging = false;
          lastRenderedLon = 999;
          lastInteractionTs = performance.now();
          if (dragMoved < 8) {
            const rect = ovCanvas.getBoundingClientRect();
            const px = e.clientX - rect.left, py = e.clientY - rect.top;
            let clickedPin = null;
            for (let i = projectedPins.length - 1; i >= 0; i--) {
              const pin = projectedPins[i];
              const rad = pin.place.tier === "province" ? 13 : 22;
              if (Math.hypot(px - pin.hx, py - pin.hy) < rad || Math.hypot(px - pin.bx, py - pin.by) < rad) {
                clickedPin = pin.place.id; break;
              }
            }
            if (clickedPin) {
              selectCity(clickedPin);
            } else if (activeId) {
              exitFocus();
            }
          }
        });
        ovCanvas.addEventListener("pointercancel", () => { dragging = false; });
        ovCanvas.addEventListener("wheel", (e) => {
          if (state.currentPage !== "experience-map") return;
          e.preventDefault();
          if (flyTargetPlace && e.deltaY > 15) {
            flyTargetPlace = null;
          }
          targetZoom = Math.max(0.75, Math.min(2.3, targetZoom - e.deltaY * 0.0009));
        }, { passive: false });

        requestAnimationFrame(render);
      }

      return { init, selectCity, resize, refreshSpecimen: updateSpecimenLabel, refreshLang() { updateAnchorStripLang(); if (activeId) { const p = PLACES.find(x => x.id === activeId); if (p) showPostcard(p); } else if (detailTitle && detailCoords) { const isZhLang = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh"; detailTitle.textContent = isZhLang ? "深圳" : "Shenzhen"; detailCoords.textContent = isZhLang ? "北纬 22.54° · 东经 114.06°" : "22.54° N · 114.06° E"; } } };
    })();


    /* ============================================================
       GPU WEBGL SHADER ENHANCERS (LIGHTHOUSE VOLUMETRICS + BLOG TWILIGHT)
       ============================================================ */
    const WebGLFX = (() => {
      function makeQuadProg(gl, fsSrc) {
        const vsSrc = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
        const comp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        const p = gl.createProgram();
        gl.attachShader(p, comp(gl.VERTEX_SHADER, vsSrc));
        gl.attachShader(p, comp(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(p, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        return p;
      }

      const blogCanvas = document.getElementById("blog-gl");
      let bGl = null, bProg = null, bTimeLoc = null, bResLoc = null;
      function initBlogGL() {
        if (!blogCanvas) return;
        try { bGl = blogCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }); } catch (e) { bGl = null; }
        if (!bGl) return;
        const fs = `
          precision highp float;
          uniform float uTime;
          uniform vec2 uRes;
          varying vec2 vUv;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
          void main() {
            vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
            float inWin = smoothstep(0.24, 0.28, uv.x) * smoothstep(0.76, 0.72, uv.x)
                        * smoothstep(0.08, 0.13, uv.y) * smoothstep(0.68, 0.56, uv.y);
            vec3 col = vec3(0.0);
            float alpha = 0.0;

            if (inWin > 0.01 && uv.y < 0.48) {
              vec2 g = floor(uv * vec2(85.0, 52.0));
              vec2 f = fract(uv * vec2(85.0, 52.0)) - 0.5;
              float r = hash(g);
              if (r > 0.945) {
                float tw = 0.45 + 0.55 * sin(uTime * (1.8 + r * 3.0) + r * 62.0);
                float d = length(f);
                float star = exp(-d * d * 48.0) * tw * inWin * smoothstep(0.48, 0.30, uv.y);
                col += vec3(1.0, 0.96, 0.84) * star;
                alpha += star * 0.72;
              }
            }

            for (int i = 0; i < 14; i++) {
              float fi = float(i);
              float sx = fract(hash(vec2(fi, 1.3)) + uTime * (0.004 + 0.002 * hash(vec2(fi, 4.1))));
              float sy = fract(hash(vec2(fi, 2.7)) - uTime * (0.006 + 0.003 * hash(vec2(fi, 5.2))) + sin(uTime * 0.6 + fi) * 0.015);
              vec2 d = (uv - vec2(sx, sy)) * vec2(uRes.x / max(1.0, uRes.y), 1.0);
              float mote = exp(-dot(d, d) * 32000.0) * (0.35 + 0.35 * sin(uTime * 1.4 + fi * 2.1));
              col += vec3(1.0, 0.91, 0.72) * mote;
              alpha += mote * 0.45;
            }
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
          }
        `;
        bProg = makeQuadProg(bGl, fs);
        if (!bProg) { bGl = null; return; }
        bTimeLoc = bGl.getUniformLocation(bProg, "uTime");
        bResLoc = bGl.getUniformLocation(bProg, "uRes");
      }

      const lhCanvas = document.getElementById("lh-gl");
      let lGl = null, lProg = null, lTimeLoc = null, lResLoc = null, lOriginLoc = null, lAngLoc = null, lPowLoc = null;
      function initLighthouseGL() {
        if (!lhCanvas) return;
        try { lGl = lhCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }); } catch (e) { lGl = null; }
        if (!lGl) return;
        const fs = `
          precision highp float;
          uniform float uTime;
          uniform vec2 uRes;
          uniform vec2 uOrigin;
          uniform float uAngle;
          uniform float uPower;
          varying vec2 vUv;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float noise(vec2 p){
            vec2 i = floor(p), f = fract(p);
            f = f*f*(3.0 - 2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
          }
          float fbm(vec2 p){
            float v = 0.0, a = 0.5;
            for(int i=0;i<3;i++){ v += a * noise(p); p *= 2.04; a *= 0.5; }
            return v;
          }
          void main() {
            if (uPower <= 0.01) { gl_FragColor = vec4(0.0); return; }
            vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
            vec2 d = px - uOrigin;
            float dist = length(d);
            float ang = atan(d.y, d.x);
            float diff = atan(sin(ang - uAngle), cos(ang - uAngle));

            float cone = exp(-pow(diff / 0.19, 2.0)) * smoothstep(1.1, 0.0, dist / min(uRes.x * 0.62, 680.0));
            float fog = 0.72 + 0.55 * fbm(px * 0.0065 + vec2(uTime * 0.14, -uTime * 0.04));
            float beam = cone * fog * smoothstep(2.0, 22.0, dist) * 0.42;

            float bulb = exp(-dist * dist / 520.0) * 0.92;
            float flareH = exp(-abs(d.y) * 0.45) * exp(-abs(d.x) * 0.055) * 0.45;
            float flareV = exp(-abs(d.x) * 0.45) * exp(-abs(d.y) * 0.075) * 0.35;

            float intensity = (beam + bulb + flareH + flareV) * uPower;
            vec3 col = mix(vec3(1.0, 0.86, 0.52), vec3(1.0, 0.99, 0.92), clamp(bulb + flareH, 0.0, 1.0));
            // Straight (non-premultiplied) alpha: keep the warm colour, let alpha carry the intensity.
            gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.96));
          }
        `;
        lProg = makeQuadProg(lGl, fs);
        if (!lProg) { lGl = null; return; }
        lTimeLoc = lGl.getUniformLocation(lProg, "uTime");
        lResLoc = lGl.getUniformLocation(lProg, "uRes");
        lOriginLoc = lGl.getUniformLocation(lProg, "uOrigin");
        lAngLoc = lGl.getUniformLocation(lProg, "uAngle");
        lPowLoc = lGl.getUniformLocation(lProg, "uPower");
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (blogCanvas && bGl) {
          const r = blogCanvas.getBoundingClientRect();
          if (r.width > 10 && r.height > 10) {
            blogCanvas.width = Math.floor(r.width * dpr);
            blogCanvas.height = Math.floor(r.height * dpr);
            bGl.viewport(0, 0, blogCanvas.width, blogCanvas.height);
          }
        }
        if (lhCanvas && lGl) {
          lhCanvas.width = Math.floor(window.innerWidth * dpr);
          lhCanvas.height = Math.floor(window.innerHeight * dpr);
          lGl.viewport(0, 0, lhCanvas.width, lhCanvas.height);
        }
      }

      function renderLighthouse(t, lx, ly, ang, power) {
        if (!lGl || !lProg) return false;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        lGl.clearColor(0, 0, 0, 0);
        lGl.clear(lGl.COLOR_BUFFER_BIT);
        if (power <= 0.01) return true;
        lGl.useProgram(lProg);
        lGl.uniform1f(lTimeLoc, t);
        lGl.uniform2f(lResLoc, lhCanvas.width / dpr, lhCanvas.height / dpr);
        lGl.uniform2f(lOriginLoc, lx, ly);
        lGl.uniform1f(lAngLoc, ang);
        lGl.uniform1f(lPowLoc, power);
        lGl.drawArrays(lGl.TRIANGLE_STRIP, 0, 4);
        return true;
      }

      function loopBlog(ts) {
        requestAnimationFrame(loopBlog);
        if (state.currentPage !== "blog" || !bGl || !bProg) return;
        if (blogCanvas.width < 10) resize();
        bGl.clearColor(0, 0, 0, 0);
        bGl.clear(bGl.COLOR_BUFFER_BIT);
        bGl.useProgram(bProg);
        bGl.uniform1f(bTimeLoc, ts * 0.001);
        bGl.uniform2f(bResLoc, blogCanvas.width, blogCanvas.height);
        bGl.drawArrays(bGl.TRIANGLE_STRIP, 0, 4);
      }

      function init() {
        initBlogGL();
        initLighthouseGL();
        resize();
        window.addEventListener("resize", resize);
        requestAnimationFrame(loopBlog);
      }

      return { init, resize, renderLighthouse };
    })();


    /* ============================================================
       FULL-SITE BILINGUAL ENGINE (EN / CN · 信达雅文学级双语切换)
       ============================================================ */
    /* ============================================================
       ABOUT PAGE: 2D HAND-DRAWN LOCKER ENGINE (PURE DOM + SVG + GSAP)
       ============================================================ */
    const LockerAbout = (() => {
      // Resilient GSAP getter: uses real GSAP when loaded, or tiny built-in back/sine/power2 tween shim offline!
      function getG() {
        if (window.gsap) return window.gsap;
        const eases = {
          "back.out(1.7)": (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
          "back.out(2)": (t) => { const c1 = 2.0, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
          "power2.inOut": (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
          "power2.out": (t) => 1 - (1 - t) * (1 - t),
          "sine.inOut": (t) => -(Math.cos(Math.PI * t) - 1) / 2
        };
        function applyT(el, s) {
          const parts = [];
          if (s.x || s.y) parts.push(`translate3d(${s.x || 0}px, ${s.y || 0}px, 0)`);
          if (s.rotateY) parts.push(`rotateY(${s.rotateY}deg)`);
          if (s.rotation) parts.push(`rotate(${s.rotation}deg)`);
          if (s.scale !== undefined && s.scale !== 1) parts.push(`scale(${s.scale})`);
          el.style.transform = parts.join(" ");
          if (s.opacity !== undefined) el.style.opacity = String(s.opacity);
          if (s.strokeDashoffset !== undefined) el.style.strokeDashoffset = String(s.strokeDashoffset);
        }
        function anim(targets, vars, fromVars) {
          const list = Array.isArray(targets) ? targets : (targets instanceof NodeList ? Array.from(targets) : [targets]);
          const dur = (vars.duration || 0.4) * 1000;
          const easeFn = eases[vars.ease] || eases["power2.out"];
          const stag = (vars.stagger || 0) * 1000;
          const delay = (vars.delay || 0) * 1000;
          list.forEach((el, idx) => {
            if (!el) return;
            el._gState = el._gState || { x: 0, y: 0, rotateY: 0, rotation: 0, scale: 1, opacity: 1 };
            if (el._gState.strokeDashoffset === undefined && vars.strokeDashoffset !== undefined) {
              const current = parseFloat(el.style.strokeDashoffset);
              el._gState.strokeDashoffset = Number.isFinite(current) ? current : 0;
            }
            if (el._gState.opacity === undefined) {
              const current = parseFloat(el.style.opacity);
              el._gState.opacity = Number.isFinite(current) ? current : 1;
            }
            const startS = { ...el._gState, ...(fromVars || {}) };
            if (fromVars) { el._gState = { ...startS }; applyT(el, el._gState); }
            const endS = { ...el._gState };
            ["x", "y", "rotateY", "rotation", "scale", "opacity", "strokeDashoffset"].forEach((k) => {
              if (vars[k] !== undefined) endS[k] = vars[k];
            });
            let t0 = performance.now() + delay + idx * stag;
            let dir = 1;
            function step(now) {
              if (now < t0) { requestAnimationFrame(step); return; }
              let p = Math.min(1, (now - t0) / Math.max(1, dur));
              const ep = easeFn(dir === 1 ? p : 1 - p);
              const cur = { ...el._gState };
              ["x", "y", "rotateY", "rotation", "scale", "opacity", "strokeDashoffset"].forEach((k) => {
                if (vars[k] !== undefined) cur[k] = startS[k] + (endS[k] - startS[k]) * ep;
              });
              el._gState = cur;
              applyT(el, cur);
              if (p < 1) requestAnimationFrame(step);
              else if (vars.repeat === -1 && vars.yoyo) {
                dir *= -1;
                t0 = now + (Number(vars.repeatDelay) || 0) * 1000;
                requestAnimationFrame(step);
              }
              else if (idx === list.length - 1 && vars.onComplete) vars.onComplete();
            }
            requestAnimationFrame(step);
          });
        }
        return {
          to: (t, v) => anim(t, v, null),
          fromTo: (t, f, v) => anim(t, v, f),
          set: (t, v) => anim(t, { ...v, duration: 0.001 }, null),
          ticker: { add: (fn) => { function lp() { fn(); requestAnimationFrame(lp); } requestAnimationFrame(lp); } }
        };
      }

      let inited = false;
      let hasDrawn = false;
      let boilSeed = 1;
      let lastBoil = 0;
      const openState = [false, false, false, false];
      let currentNoteKey = null;
      let currentNoteBay = 0;

      const NOTE_DATA = {
        about: {
          kickerEn: "LOCKER 01 · ABOUT", kickerZh: "一号柜 · 关于我",
          titleEn: "Xinghan Pan", titleZh: "潘星翰 · Xinghan Pan",
          bodyEn: `<p>An INTP by personality, curious by default. I'm naturally curious and always have random questions floating around in my head. I like questioning things that people tend to take for granted and figuring out the reasoning behind them.</p>
            <p>My interests are all over the place, so I might seem a little easily distracted. But when something genuinely catches my attention, I can go down a rabbit hole for hours, sometimes spending far too much time on questions nobody even asked.</p>
            <p>Beyond understanding how things work, I also enjoy getting hands-on and turning ideas into something real.</p>`,
          bodyZh: `<p>从粗浅的 MBTI 来讲我是个 INTP。我比较好奇，脑子里总有各种奇奇怪怪的问题，喜欢对理所当然的事情反复思考，思考它成立的原理。兴趣很杂，看上去有点三分钟热度，但也经常因为一个小问题一路钻研下去，最后在一些根本没人问的问题上花掉好几个小时。</p>
            <p>比起单纯弄明白一件事，我也很喜欢亲自动手，把想法变成现实。</p>`
        },
        craft: {
          kickerEn: "LOCKER 01 · TASTES & ROOTS", kickerZh: "一号柜 · 审美与日常",
          titleEn: "What I consider as a good product?", titleZh: "我眼中好的产品是什么样？",
          bodyEn: `<p>Good products work around people, not the other way around — tight in scope, steady in reality, and unmistakably human.</p>
            <ul class="lk-note-list">
              <li><strong>Earned Complexity:</strong> Real problems over bloated platforms; tight scope, local-first pragmatism, and zero complexity built just for a demo.</li>
              <li><strong>Quiet Agency:</strong> Software that respects attention — silent when unneeded, helpful on cue, and proactive without taking control away from the user.</li>
              <li><strong>Past the Happy Path:</strong> Speed, clear boundaries, and graceful recovery when things break; work judged by everyday use, not shiny benchmarks or screenshots.</li>
              <li><strong>Human Trace:</strong> Honest voice, intentional feel, and zero generic templates — every layer, from system design to surface detail, with a clear reason to exist.</li>
            </ul>`,
          bodyZh: `<p>好的产品应该去适应人，而不是让人迁就系统——边界清晰、经得起用，并且有人的痕迹。</p>
            <ul class="lk-note-list">
              <li><strong>克制的复杂度：</strong>从真实问题出发，把有限的范围做透，砍掉一切只为了显得高级或给 Demo 撑场面的设计。</li>
              <li><strong>安静的边界：</strong>敬畏用户的注意力与控制权——不需要时彻底隐身，该介入时自然承接，不拿自动化换走人的决定权。</li>
              <li><strong>经得起真实运行：</strong>看重速度、可观测性和异常恢复，而不只是顺风路径下的漂亮截图或纸面指标。</li>
              <li><strong>有理由的细节：</strong>拒绝模板化套路和空洞的营销腔；从底层架构到上手体验，每一层都诚实、自洽、有自己的性格。</li>
            </ul>`
        },
        skills: {
          kickerEn: "LOCKER 02 · SKILLS", kickerZh: "二号柜 · 技能栈",
          titleEn: "Systems, Models & Craft", titleZh: "系统、模型与交互手艺",
          bodyEn: `<ul class="lk-note-list">
              <li><strong>Agent Infrastructure:</strong> TypeScript / Node, SQLite / Postgres, approval &amp; recovery planes, compensation sagas, MCP, evaluation harnesses.</li>
              <li><strong>Sequence Modeling:</strong> PyTorch, RWKV v6 / v7, Mamba &amp; hybrid architectures, layer-wise probing, long-sequence evaluation.</li>
              <li><strong>Systems &amp; Inference:</strong> C++17, AVX-512 / NEON, Metal / macOS memory accounting, KV &amp; radix cache, quantization, Trainium NKI.</li>
              <li><strong>Frontend &amp; Graphics:</strong> TypeScript, React, Vue, Electron, WebGL / Three.js, SVG &amp; GSAP motion.</li>
            </ul>`,
          bodyZh: `<ul class="lk-note-list">
              <li><strong>智能体基础设施：</strong>TypeScript / Node、SQLite / Postgres、审批与恢复平面、补偿 saga、MCP、评测 harness。</li>
              <li><strong>序列建模：</strong>PyTorch、RWKV v6 / v7、Mamba 与混合架构、逐层表征分析、长序列评测。</li>
              <li><strong>系统与推理：</strong>C++17、AVX-512 / NEON、Metal / macOS 内存核算、KV 与 radix cache、量化、Trainium NKI。</li>
              <li><strong>前端与图形：</strong>TypeScript、React、Vue、Electron、WebGL / Three.js、SVG 与 GSAP 动效。</li>
            </ul>`
        },
        work: {
          kickerEn: "LOCKER 02 · SELECTED WORK", kickerZh: "二号柜 · 代表作品",
          titleEn: "Independent Builds & Research", titleZh: "独立项目与开源研究",
          bodyEn: `<ul class="lk-note-list">
              <li><a href="https://github.com/PStarH/Praetor" target="_blank" rel="noopener">Praetor ↗</a> — Approval &amp; recovery plane for agent actions that mutate external systems (2,004 commits, 649 tests, alpha).</li>
              <li><a href="https://github.com/PStarH/unprompted" target="_blank" rel="noopener">unprompted ↗</a> — Local-first proactive agent; 12 connectors, digest-bound authority, 234 tests.</li>
              <li><a href="https://github.com/synchopate/llama-modchip" target="_blank" rel="noopener">llama-modchip ↗</a> — 13 merged PRs; contributor #2 on the CPU/Metal frontier-MoE inference engine.</li>
              <li><a href="https://github.com/RunanywhereAI/trnrt" target="_blank" rel="noopener">trnrt ↗</a> — 3 merged PRs; contributor #4 on the Trainium million-token serving engine.</li>
              <li><a href="https://github.com/PStarH/MoodNotes" target="_blank" rel="noopener">MoodNotes ↗</a> — A local-first Electron diary built for myself; hardened IPC, backup migration.</li>
              <li><a href="https://github.com/PStarH" target="_blank" rel="noopener">Research ↗</a> — Two solo-authored RWKV arXiv preprints.</li>
            </ul>`,
          bodyZh: `<ul class="lk-note-list">
              <li><a href="https://github.com/PStarH/Praetor" target="_blank" rel="noopener">Praetor ↗</a> — 面向外部系统写入的智能体审批与恢复平面（2,004 次提交、649 个测试，alpha）。</li>
              <li><a href="https://github.com/PStarH/unprompted" target="_blank" rel="noopener">unprompted ↗</a> — 本地优先的主动式智能体；12 个连接器、摘要绑定的授权、234 个测试。</li>
              <li><a href="https://github.com/synchopate/llama-modchip" target="_blank" rel="noopener">llama-modchip ↗</a> — 13 个已合并 PR；CPU/Metal 前沿 MoE 推理引擎贡献者第 2。</li>
              <li><a href="https://github.com/RunanywhereAI/trnrt" target="_blank" rel="noopener">trnrt ↗</a> — 3 个已合并 PR；Trainium 百万上下文推理引擎贡献者第 4。</li>
              <li><a href="https://github.com/PStarH/MoodNotes" target="_blank" rel="noopener">MoodNotes ↗</a> — 给自己做的本地优先 Electron 日记；加固 IPC、备份迁移。</li>
              <li><a href="https://github.com/PStarH" target="_blank" rel="noopener">研究 ↗</a> — 两篇独立作者的 RWKV arXiv 预印本。</li>
            </ul>`
        },
        ff1: {
          kickerEn: "FUN FACT · 01", kickerZh: "趣事便利贴 · 01",
          titleEn: "My First Dream Job: Parking Lot Attendant", titleZh: "小时候的第一个梦想职业：停车场管理员",
          bodyEn: `<p>When I was a kid, my dream job was running a parking lot. It had <strong>air conditioning</strong>, no sun, and I could play on my phone all day — what more could you want? Not long after, the job was replaced by an automatic barrier.</p>`,
          bodyZh: `<p>小时候我的第一个梦想职业是<strong>停车场管理员</strong>：有空调、不用晒太阳，还能玩手机，简直完美。结果没过多久，这个岗位就被自动抬杆机替代了。</p>`
        },
        ff2: {
          kickerEn: "FUN FACT · 02", kickerZh: "趣事便利贴 · 02",
          titleEn: "Winter, Especially Snowy Days", titleZh: "最喜欢冬天，尤其是下雪天",
          bodyEn: `<p>Winter is my favorite season, especially when it snows. I love the quiet: no noisy rain, just flakes falling one by one, everyone wrapped in thick coats and hats, recognizable only to people who know them. It is cool, there are no mosquitoes, and going out never leaves you sweaty. Winter is simply the best season to be outside.</p>`,
          bodyZh: `<p>我最喜欢冬天，尤其是下雪天。喜欢那种安静的氛围：没有雨天的喧闹，雪花一片片落下来，街上的人都穿着厚厚的衣服、戴着帽子，裹得严严实实，只有熟悉的人才能一眼认出彼此。冬天凉爽、没有蚊虫，出门逛街或游玩也不用担心满头大汗。对我来说，冬天简直是最适合出门的季节。</p>`
        },
        ff3: {
          kickerEn: "FUN FACT · 03", kickerZh: "趣事便利贴 · 03",
          titleEn: "Cats, Turtles and Rabbits", titleZh: "最喜欢猫，但只养过乌龟和兔子",
          bodyEn: `<p>My favorite animal is the cat. I have always wanted to have one, but as a kid I only ever kept turtles and rabbits.</p>`,
          bodyZh: `<p>最喜欢的动物是猫，一直想养一只，但小时候只养过乌龟和兔子。</p>`
        },
        ff4: {
          kickerEn: "FUN FACT · 04", kickerZh: "趣事便利贴 · 04",
          titleEn: "Sky Watcher", titleZh: "爱看云",
          bodyEn: `<p>I love watching clouds. My phone is full of sky photos; whenever I see a strange-shaped cloud I have to take a picture, and sometimes I just stand there staring at it for ages.</p>`,
          bodyZh: `<p>我挺喜欢看云的，手机里存了好多天空的照片。每次看到形状特别的云，都会忍不住拍下来，有时候还会盯着云看半天。</p>`
        },
        ff5: {
          kickerEn: "FUN FACT · 05", kickerZh: "趣事便利贴 · 05",
          titleEn: "Noodle Lover", titleZh: "面食爱好者",
          bodyEn: `<p>I really love noodles — knife-cut noodles, Lanzhou beef noodles, thin wheat noodles, all of them. Given the choice I will always pick noodles over rice; I could probably eat them every day for a month.</p>`,
          bodyZh: `<p>我真的很喜欢吃面，刀削面、牛肉拉面、线面都爱吃。比起米饭，我感觉自己还是更偏爱各种面食，连续吃一个月估计也没问题。</p>`
        },
        sports: {
          kickerEn: "BEYOND WORK · ON COURT & PITCH",
          kickerZh: "工作之外 · 球场记忆",
          titleEn: "Sport",
          titleZh: "运动",
          bodyEn: `<ul class="lk-note-list">
            <li><strong>Squash — 10 Years:</strong> Played competitively for a decade, winning multiple Youth Champion titles across U9, U11, and U15 age groups.</li>
            <li><strong>Football — Played for Fun:</strong> Pure joy on the grass, and once won a U9 group champion title with the squad.</li>
          </ul>`,
          bodyZh: `<ul class="lk-note-list">
            <li><strong>壁球 · 十年球龄：</strong>打了十年壁球，在 U9、U11、U15 不同年龄组拿过多次青少年冠军。</li>
            <li><strong>足球 · 纯粹热爱：</strong>一直为开心而踢，也曾拿过一次 U9 小组冠军。</li>
          </ul>`
        },
        books: {
          kickerEn: "BEYOND WORK · STACK OF BOOKS",
          kickerZh: "工作之外 · 柜底书堆",
          titleEn: "Recommended Books & Reading List",
          titleZh: "私藏推荐书与完整书单",
          bodyEn: `<div id="lk-books-widget" data-lang="en"></div>`,
          bodyZh: `<div id="lk-books-widget" data-lang="zh"></div>`
        },
        wandering: {
          kickerEn: "LOCKER 03 · BEYOND WORK", kickerZh: "三号柜 · 工作之外",
          titleEn: "Open Horizons & Wandering", titleZh: "山海行迹与出走",
          bodyEn: `<p>Away from the keyboard, I love wandering without a strict itinerary — collecting cities, coastlines, and quiet moments across the map.</p>
            <ul class="lk-note-list">
              <li><strong>Across China:</strong> Footprints across 29 provinces — from northern skies to southern islands.</li>
              <li><strong>Further Afield:</strong> 14 international journeys spanning Europe, Finland's Lapland, Malaysian Borneo, Thailand, Singapore, and New York.</li>
            </ul>`,
          bodyZh: `<p>离开键盘的时候，最喜欢没有严密攻略的出走——把走过的海岸、北方天空和异国傍晚收进自己的地图。</p>
            <ul class="lk-note-list">
              <li><strong>国内行迹：</strong>走过 29 个省级行政区，喜欢在不同城市的风物里换一换呼吸。</li>
              <li><strong>海外远行：</strong>从芬兰拉普兰、欧洲诸城、纽约到马来西亚婆罗洲与清迈，累计 14 处远行坐标。</li>
            </ul>`
        },
        joys: {
          kickerEn: "LOCKER 03 · BEYOND WORK", kickerZh: "三号柜 · 日常偏爱",
          titleEn: "Small Things Off Duty", titleZh: "不写代码时的小偏爱",
          bodyEn: `<p>The small, unhurried things that keep life textured:</p>
            <ul class="lk-note-list">
              <li><strong>Music &amp; Cinema:</strong> Joe Hisaishi waltzes, late-night playlists, and indie films with quiet pacing.</li>
              <li><strong>Cozy Worlds:</strong> Stardew Valley fishing by the pier, Minecraft archery, and quirky game characters.</li>
              <li><strong>Everyday Companions:</strong> Curious cats, cyan-purple chrysanthemums, blue-hour walks, and slow sketching.</li>
            </ul>`,
          bodyZh: `<p>让生活保持质地的一些不紧不慢的小事：</p>
            <ul class="lk-note-list">
              <li><strong>音乐与影像：</strong>久石让的圆舞曲、深夜循环的歌单，以及节奏克制的独立电影。</li>
              <li><strong>游戏世界：</strong>在星露谷拿紫柄鱼竿钓鱼、Minecraft 拉弓，还有各种性格鲜明的游戏角色。</li>
              <li><strong>日常陪伴：</strong>偶遇的猫、青紫雏菊、蓝调时刻的散步，以及随手记下的灵感碎片。</li>
            </ul>`
        },
        contact: {
          kickerEn: "LOCKER 04 · CONTACT", kickerZh: "四号柜 · 联系我",
          titleEn: "Drop a Handwritten Note", titleZh: "留一张手写便签",
          bodyEn: `<p>Always happy to talk about AI agents, model architectures, indie web craft, or unusual ideas.</p>
            <form id="lk-mail-form">
              <input class="lk-note-input" id="lk-c-name" type="text" placeholder="Your name" required />
              <input class="lk-note-input" id="lk-c-email" type="email" placeholder="Your email or handle" required />
              <textarea class="lk-note-textarea" id="lk-c-msg" rows="3" placeholder="Write a short note..." required></textarea>
              <button type="submit" class="lk-note-btn">Send via Mail ✉</button>
              <button type="button" class="lk-note-btn" id="lk-copy-btn">Copy Email</button>
            </form>`,
          bodyZh: `<p>很乐意交流 AI 智能体、底层模型架构、独立网页设计，或任何有意思的想法。</p>
            <form id="lk-mail-form">
              <input class="lk-note-input" id="lk-c-name" type="text" placeholder="你的称呼" required />
              <input class="lk-note-input" id="lk-c-email" type="email" placeholder="邮箱或联系方式" required />
              <textarea class="lk-note-textarea" id="lk-c-msg" rows="3" placeholder="写几句话…" required></textarea>
              <button type="submit" class="lk-note-btn">发送邮件 ✉</button>
              <button type="button" class="lk-note-btn" id="lk-copy-btn">复制邮箱</button>
            </form>`
        },
        links: {
          kickerEn: "LOCKER 04 · LINKS", kickerZh: "四号柜 · 主页与归档",
          titleEn: "Find Me Around the Web", titleZh: "在其他地方找到我",
          bodyEn: `<ul class="lk-note-list">
              <li><strong>Email:</strong> <a href="mailto:xpanax@connect.ust.hk">xpanax@connect.ust.hk</a></li>
              <li><strong>GitHub:</strong> <a href="https://github.com/PStarH" target="_blank" rel="noopener">github.com/PStarH ↗</a></li>
              <li><strong>Medium:</strong> <a href="https://medium.com/@sampan090611" target="_blank" rel="noopener">medium.com/@sampan090611 ↗</a></li>
              <li><strong>ORCID:</strong> <a href="https://orcid.org/0009-0006-7115-4981" target="_blank" rel="noopener">0009-0006-7115-4981 ↗</a></li>
            </ul>`,
          bodyZh: `<ul class="lk-note-list">
              <li><strong>邮箱：</strong><a href="mailto:xpanax@connect.ust.hk">xpanax@connect.ust.hk</a></li>
              <li><strong>GitHub：</strong><a href="https://github.com/PStarH" target="_blank" rel="noopener">github.com/PStarH ↗</a></li>
              <li><strong>Medium：</strong><a href="https://medium.com/@sampan090611" target="_blank" rel="noopener">medium.com/@sampan090611 ↗</a></li>
              <li><strong>ORCID：</strong><a href="https://orcid.org/0009-0006-7115-4981" target="_blank" rel="noopener">0009-0006-7115-4981 ↗</a></li>
            </ul>`
        }
      };

      function syncI18n() {
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        const set = (id, en, zh) => { const el = document.getElementById(id); if (el) el.textContent = isZh ? zh : en; };
        set("lk-title", "Xinghan's Studio Locker", "星翰的手绘储物柜");
        const map = {
          "door-0": ["ABOUT", "关于我"],
          "door-1": ["SKILLS & WORK", "技能与作品"],
          "door-2": ["BEYOND WORK", "工作之外"],
          "door-3": ["CONTACT", "联系与链接"],
          "tag-about": ["About Me", "关于我"],
          "tag-craft": ["Tastes & Roots", "审美与日常"],
          "tag-skills": ["Skills", "技能栈"],
          "tag-work": ["Selected Work", "代表作品"],
          "tag-wandering": ["Wandering", "山海行迹"],
          "tag-sports": ["Sport", "运动"], "tag-books": ["Books", "书架"], "tag-phone": ["Phone", "小手机"], "tag-joys": ["Little Joys", "日常偏爱"],
          "ff-board-head": ["FUN FACTS", "趣事便利贴"],
          "ff1-k": ["29 / 34", "29 / 34"], "ff1-t": ["29 Chinese provinces visited — 5 left!", "走过 29 个省，只剩 5 块拼图！"],
          "ff2-k": ["4 CITIES", "四城记"], "ff2-t": ["HK born · TZ roots · BJ raised · SZ home", "香港生 · 台州根 · 北京长 · 深圳住"],
          "ff3-k": ["2 SUMMERS", "两夏三月"], "ff3-t": ["3 months living & interning in Xiamen", "在厦门吹海风实习了两个暑假"],
          "ff4-k": ["141 PRs", "141 PR"], "ff4-t": ["Squash, football & 141 merged PRs", "壁球足球，顺手合了 141 个 PR"],
          "tag-contact": ["Contact", "写一封信"],
          "tag-links": ["Links & Mail", "链接与邮箱"]
        };
        document.querySelectorAll("[data-i18n-lk]").forEach((el) => {
          const k = el.getAttribute("data-i18n-lk");
          if (map[k]) el.textContent = isZh ? map[k][1] : map[k][0];
        });

        const itemAria = {
          about: ["Open About note", "打开关于便签"],
          craft: ["Open Interests and Craft note", "打开审美与日常便签"],
          skills: ["Open Skills note", "打开技能栈便签"],
          work: ["Open Selected Work note", "打开代表作品便签"],
          sports: ["Sport note", "运动便签"],
          books: ["Open Book Stack", "打开书堆"],
          contact: ["Open Contact note", "打开联系便签"],
          links: ["Open Links postcard", "打开链接明信片"]
        };
        document.querySelectorAll("#view-about .lk-item[data-note]").forEach((el) => {
          const m = itemAria[el.getAttribute("data-note")];
          if (m) el.setAttribute("aria-label", isZh ? m[1] : m[0]);
        });
        const phoneItem = document.querySelector("#view-about .lk-item[data-phone]");
        if (phoneItem) phoneItem.setAttribute("aria-label", isZh ? "拿起互动小手机" : "Pick up interactive phone");
        document.querySelectorAll("#view-about .lk-door").forEach((el) => {
          const n = Number(el.getAttribute("data-door")) + 1;
          el.setAttribute("aria-label", isZh ? `打开或关闭 0${n} 号柜` : `Toggle Locker 0${n}`);
        });
        const pinboard = document.querySelector("#view-about .lk-pinboard");
        if (pinboard) pinboard.setAttribute("aria-label", isZh ? "趣事便利贴板" : "Fun facts pinboard");
        document.querySelectorAll("#view-about .lk-ff-note").forEach((el) => {
          const n = el.getAttribute("data-note") || "";
          const num = n.replace("ff", "");
          el.setAttribute("aria-label", isZh ? `打开趣事 ${num}` : `Open fun fact ${num}`);
        });
        const phoneDev = document.querySelector(".lk-phone-device");
        if (phoneDev) phoneDev.setAttribute("aria-label", isZh ? "星翰的随身小手机" : "Xinghan's Pocket Phone");
        const phoneCloseBtn = document.getElementById("lk-phone-close");
        if (phoneCloseBtn) phoneCloseBtn.setAttribute("aria-label", isZh ? "放下手机" : "Put phone down");
        const noteCloseBtn = document.getElementById("lk-note-close");
        if (noteCloseBtn) noteCloseBtn.setAttribute("aria-label", isZh ? "关闭便签" : "Close note");
        const viewAbout = document.getElementById("view-about");
        if (viewAbout) viewAbout.setAttribute("aria-label", isZh ? "关于与联系" : "About and Contact");

        const stickerMap = { "BUILD FREE": "自由创造", "OFF DUTY": "下班时间", "SAY HI :)": "来打个招呼 :)" };
        document.querySelectorAll("#view-about .lk-sticker text").forEach((t) => {
          const en = t.getAttribute("data-en") || t.textContent;
          t.setAttribute("data-en", en);
          t.textContent = isZh ? (stickerMap[en] || en) : en;
          t.setAttribute("font-family", isZh ? "Ma Shan Zheng, Caveat, cursive" : "Caveat, cursive");
        });

        const noteBd = document.getElementById("lk-note-backdrop");
        if (noteBd && noteBd.classList.contains("is-open") && currentNoteKey) paintNote(currentNoteKey);
        const phoneStatus = document.querySelector(".lk-phone-status > span:first-child");
        if (phoneStatus) phoneStatus.textContent = isZh ? "香港 · 5G" : "HKG · 5G";
        renderPhoneScreen();
      }

      function toggleDoor(idx) {
        const G = getG();
        const bay = document.querySelector(`.lk-bay[data-bay="${idx}"]`);
        const door = bay && bay.querySelector(".lk-door");
        if (!bay || !door) return;
        const items = bay.querySelectorAll(".lk-item");
        openState[idx] = !openState[idx];
        bay.classList.toggle("is-open", openState[idx]);

        if (openState[idx]) {
          G.to(door, { rotateY: -112, rotation: 0, duration: 0.8, ease: "back.out(1.7)" });
          G.fromTo(items, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1, delay: 0.18, ease: "back.out(1.7)" });
        } else {
          G.to(items, { opacity: 0, y: 10, duration: 0.25, ease: "power2.out" });
          G.to(door, { rotateY: 0, rotation: 0, duration: 0.5, ease: "power2.inOut" });
        }
      }

      const FEATURED_BOOKS = [
        {
          id: "sci-fi", isList: true,
          tabEn: "Sci-Fi & Fantasy", tabZh: "科幻与幻想",
          titleEn: "Sci-Fi & Speculative", titleZh: "科幻与幻想",
          listEn: [
            "The Three-Body Problem",
            "The Giver",
            "Scythe",
            "With Her Eyes — Liu Cixin short fiction I",
            "- Full-Spectrum Barrage Jamming",
            "- 朝闻道",
            "- The Poetry Cloud",
            "The Sea of Dreams — Liu Cixin short fiction II",
            "- The Wandering Earth",
            "- Taking Care of God",
            "- Supernova Era",
            "Project Hail Mary",
            "Stories of Your Life and Others",
            "Exhalation",
            "Asimov: The Complete Stories, Vol. 1",
            "- The Last Question",
            "- Nightfall",
            "- The Feeling of Power",
            "- Evidence",
            "Asimov: The Complete Stories, Vol. 2",
            "- The Bicentennial Man",
            "- The Billiard Ball"
          ],
          listZh: [
            "三体",
            "The Giver（记忆传授人）",
            "Scythe",
            "带上她的眼睛（刘慈欣短篇集Ⅰ）",
            "- 全频带阻塞干扰",
            "- 朝闻道",
            "- 诗云",
            "梦之海（刘慈欣短篇集Ⅱ）",
            "- 流浪地球",
            "- 赡养上帝",
            "- 超新星纪元",
            "挽救计划",
            "你一生的故事",
            "呼吸",
            "阿西莫夫科幻短篇全集1",
            "- 最后的问题",
            "- 日暮",
            "- 能力的感受",
            "- 证据",
            "阿西莫夫科幻短篇全集2",
            "- 双百人",
            "- 台球"
          ]
        },
        {
          id: "fiction", isList: true,
          tabEn: "Fiction & Mystery", tabZh: "文学与推理",
          titleEn: "Fiction & Mystery", titleZh: "文学与推理",
          listEn: [
            "The Shadow of the Wind",
            "Flowers for Algernon",
            "The Complete Sherlock Holmes",
            "And Then There Were None",
            "The Devotion of Suspect X",
            "Fathers and Sons",
            "Child of Time"
          ],
          listZh: [
            "风之影",
            "献给阿尔吉侬的花",
            "福尔摩斯探案集",
            "无人生还",
            "嫌疑人X的献身",
            "父与子",
            "时间之子"
          ]
        },
        {
          id: "ya", isList: true,
          tabEn: "YA & Comics", tabZh: "成长与漫画",
          titleEn: "Growing Up & Comics", titleZh: "成长与漫画",
          listEn: ["Warriors", "The Hobbit", "Charlie IX"],
          listZh: ["猫武士", "霍比特人", "查理九世"]
        },
        {
          id: "nonfiction", isList: true,
          tabEn: "Non-fiction & Illustrated", tabZh: "非虚构与图解",
          titleEn: "Non-fiction & Illustrated", titleZh: "非虚构与图解",
          listEn: ["What If? / What If? 2 / How To", "The Way Things Work", "Thing Explainer"],
          listZh: ["What If？/ What If？2 / How To", "The Way Things Work", "万物解释者"]
        }
      ];

      function mountBooksWidget(isZh) {
        const host = document.getElementById("lk-books-widget");
        if (!host) return;
        let cur = 0;
        function draw() {
          const item = FEATURED_BOOKS[cur];
          const tabsHtml = FEATURED_BOOKS.map((b, idx) =>
            `<button type="button" class="lk-book-tab${b.isList ? " is-list" : ""}${idx === cur ? " is-active" : ""}" data-bidx="${idx}">${isZh ? b.tabZh : b.tabEn}</button>`
          ).join("");
          const bodyHtml = item.isList
            ? `<h4>${isZh ? item.titleZh : item.titleEn}</h4><ul class="lk-note-list">${(isZh ? item.listZh : item.listEn).map(x => {
                const sub = typeof x === "string" && x.startsWith("- ");
                return `<li${sub ? ' class="lk-book-sub"' : ""}>${sub ? x.slice(2) : x}</li>`;
              }).join("")}</ul>`
            : `<h4>${isZh ? item.titleZh : item.titleEn}</h4><p>${isZh ? item.noteZh : item.noteEn}</p>`;
          host.innerHTML = `<div class="lk-book-tabs">${tabsHtml}</div><div class="lk-book-panel">${bodyHtml}</div>`;
          host.querySelectorAll("[data-bidx]").forEach((btn) => {
            btn.addEventListener("click", () => { cur = Number(btn.getAttribute("data-bidx")); draw(); });
          });
        }
        draw();
      }

      const PHONE_MEDIA = {
        games: [
          { titleEn: "This War of Mine", titleZh: "这是我的战争" },
          { titleEn: "Valiant Hearts: The Great War", titleZh: "勇敢的心：世界大战" },
          { titleEn: "The First Tree", titleZh: "第一棵树" },
          { titleEn: "Citizen Sleeper", titleZh: "公民沉睡者" },
          { titleEn: "Papers, Please", titleZh: "请出示文件" },
          { titleEn: "Minecraft", titleZh: "我的世界" },
          { titleEn: "Stardew Valley", titleZh: "星露谷物语" },
          { titleEn: "Ultimate Chicken Horse", titleZh: "超级鸡马" },
          { titleEn: "Human: Fall Flat", titleZh: "人类一败涂地" },
          { titleEn: "Identity V", titleZh: "第五人格" }
        ],
        anime: [
          { titleEn: "Cells at Work!", titleZh: "工作细胞" },
          { titleEn: "Frieren: Beyond Journey's End", titleZh: "葬送的芙莉莲" },
          { titleEn: "Natsume's Book of Friends", titleZh: "夏目友人帐" },
          { titleEn: "The Legend of Hei", titleZh: "罗小黑战记" }
        ],
        movies: [
          { titleEn: "Inception", titleZh: "盗梦空间" },
          { titleEn: "The Truman Show", titleZh: "楚门的世界" },
          { titleEn: "WALL·E", titleZh: "机器人总动员" },
          { titleEn: "Castle in the Sky", titleZh: "天空之城" },
          { titleEn: "Howl's Moving Castle", titleZh: "哈尔的移动城堡" },
          { titleEn: "Dead Poets Society", titleZh: "死亡诗社" },
          { titleEn: "Soul", titleZh: "心灵奇旅" },
          { titleEn: "Coco", titleZh: "寻梦环游记" },
          { titleEn: "Spider-Man: Into the Spider-Verse", titleZh: "蜘蛛侠：平行宇宙" },
          { titleEn: "Interstellar", titleZh: "星际穿越" }
        ]
      };
      let phoneTab = "games";

      function renderPhoneScreen() {
        const host = document.getElementById("lk-phone-content");
        if (!host) return;
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        document.querySelectorAll("#lk-phone-tabs .lk-phone-tab").forEach((t) => {
          const k = t.getAttribute("data-ptab");
          t.classList.toggle("is-active", k === phoneTab);
          if (k === "games") t.textContent = isZh ? "🎮 游戏" : "🎮 Games";
          if (k === "anime") t.textContent = isZh ? "📺 番剧" : "📺 Anime";
          if (k === "movies") t.textContent = isZh ? "🎬 电影" : "🎬 Films";
        });
        const list = PHONE_MEDIA[phoneTab] || [];
        host.innerHTML = list.map((it, idx) => `
          <div class="lk-phone-card${idx === 0 ? " is-picked" : ""}">
            <div class="lk-phone-card-head">
              <h4 class="lk-phone-card-title">${isZh ? it.titleZh : it.titleEn}</h4>
            </div>
          </div>
        `).join("");
        host.querySelectorAll(".lk-phone-card").forEach((c) => {
          c.addEventListener("click", () => {
            host.querySelectorAll(".lk-phone-card").forEach(x => x.classList.remove("is-picked"));
            c.classList.add("is-picked");
          });
        });
      }

      function openPhone() {
        const bd = document.getElementById("lk-phone-backdrop");
        if (!bd) return;
        renderPhoneScreen();
        bd.classList.add("is-open");
        bd.setAttribute("aria-hidden", "false");
      }

      function closePhone() {
        const bd = document.getElementById("lk-phone-backdrop");
        if (!bd) return;
        bd.classList.remove("is-open");
        bd.setAttribute("aria-hidden", "true");
      }

      function wireNoteActions() {
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        const copyBtn = document.getElementById("lk-copy-btn");
        if (copyBtn) copyBtn.addEventListener("click", () => copyText("xpanax@connect.ust.hk", isZh ? "已复制 xpanax@connect.ust.hk" : "Copied xpanax@connect.ust.hk"));
        const mForm = document.getElementById("lk-mail-form");
        if (mForm) {
          mForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const n = document.getElementById("lk-c-name").value.trim();
            const em = document.getElementById("lk-c-email").value.trim();
            const msg = document.getElementById("lk-c-msg").value.trim();
            if (!n || !em || !msg) { showToast(isZh ? "请先填写完整内容" : "Please complete all fields"); return; }
            const subj = encodeURIComponent((isZh ? "来自 " : "Hello from ") + n);
            const body = encodeURIComponent(msg + "\n\n— " + n + " (" + em + ")");
            showToast(isZh ? "已生成发往 xpanax@connect.ust.hk 的邮件草稿" : "Prepared mail draft to xpanax@connect.ust.hk");
            try { window.location.href = `mailto:xpanax@connect.ust.hk?subject=${subj}&body=${body}`; } catch (err) {}
            mForm.reset();
          });
        }
      }

      function paintNote(key) {
        const data = NOTE_DATA[key];
        if (!data) return;
        const isZh = typeof SiteI18n !== "undefined" && SiteI18n.getLang() === "zh";
        document.getElementById("lk-note-kicker").textContent = isZh ? data.kickerZh : data.kickerEn;
        document.getElementById("lk-note-title").textContent = isZh ? data.titleZh : data.titleEn;
        document.getElementById("lk-note-body").innerHTML = isZh ? data.bodyZh : data.bodyEn;
        if (key === "books") mountBooksWidget(isZh);
        wireNoteActions();
      }

      function openNote(key, bayIdx) {
        const G = getG();
        const data = NOTE_DATA[key];
        const phoneBd = document.getElementById("lk-phone-backdrop");
        const phoneClose = document.getElementById("lk-phone-close");
        if (phoneClose) phoneClose.addEventListener("click", closePhone);
        if (phoneBd) phoneBd.addEventListener("click", (e) => { if (e.target === phoneBd) closePhone(); });
        document.querySelectorAll("#lk-phone-tabs .lk-phone-tab").forEach((btn) => {
          btn.addEventListener("click", () => {
            phoneTab = btn.getAttribute("data-ptab");
            renderPhoneScreen();
          });
        });
        const backdrop = document.getElementById("lk-note-backdrop");
        const paper = document.getElementById("lk-note-paper");
        const unit = document.getElementById("lk-unit-wrap");
        if (!data || !backdrop || !paper) return;
        currentNoteKey = key;
        currentNoteBay = bayIdx;
        paintNote(key);

        if (unit) {
          unit.classList.add("is-dimmed");
          document.querySelectorAll(".lk-bay").forEach((b) => b.classList.toggle("is-focused", Number(b.getAttribute("data-bay")) === bayIdx));
        }
        backdrop.classList.add("is-open");
        backdrop.setAttribute("aria-hidden", "false");
        const randRot = (Math.random() * 6 - 3).toFixed(2);
        G.fromTo(paper, { scale: 0, rotation: Number(randRot) * 2, opacity: 0 }, { scale: 1, rotation: Number(randRot), opacity: 1, duration: 0.5, ease: "back.out(2)" });
      }

      function closeNote() {
        currentNoteKey = null;
        const G = getG();
        const backdrop = document.getElementById("lk-note-backdrop");
        const paper = document.getElementById("lk-note-paper");
        const unit = document.getElementById("lk-unit-wrap");
        if (!backdrop || !backdrop.classList.contains("is-open")) return;
        if (unit) {
          unit.classList.remove("is-dimmed");
          document.querySelectorAll(".lk-bay").forEach((b) => b.classList.remove("is-focused"));
        }
        G.to(paper, {
          scale: 0, opacity: 0, duration: 0.3, ease: "power2.inOut",
          onComplete: () => {
            backdrop.classList.remove("is-open");
            backdrop.setAttribute("aria-hidden", "true");
          }
        });
      }

      function playEntryDraw() {
        const G = getG();
        const paths = document.querySelectorAll("#view-about .lk-draw");
        paths.forEach((p) => {
          let len = 520;
          try { len = p.getTotalLength(); } catch (e) {}
          p.style.strokeDasharray = len;
          p.style.strokeDashoffset = len;
        });
        G.to(paths, { strokeDashoffset: 0, duration: 1.45, ease: "power2.inOut" });
        const stickers = document.querySelectorAll("#view-about .lk-sticker");
        G.fromTo(stickers, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, stagger: 0.12, delay: 0.95, ease: "back.out(2)" });
      }

      function init() {
        if (inited) return;
        inited = true;
        const G = getG();
        syncI18n();

        // 1. Subtle breathing motion on entire locker unit (±1.5px, 3.6s sine.inOut)
        const unit = document.getElementById("lk-unit-wrap");
        if (unit) G.to(unit, { y: -1.8, duration: 3.6, ease: "sine.inOut", repeat: -1, yoyo: true });

        // 2. Boiling-line stop-motion SVG filter seed tick every 170ms (only while on About page!)
        const turb = document.getElementById("lk-boil-turb");
        if (turb) {
          G.ticker.add(() => {
            if (state.currentPage !== "about") return;
            const now = performance.now();
            if (now - lastBoil >= 170) {
              lastBoil = now;
              boilSeed = (boilSeed % 9) + 1;
              turb.setAttribute("seed", String(boilSeed));
            }
          });
        }

        // 3. Door click + desktop hover tilt (±1deg)
        document.querySelectorAll("#view-about .lk-door").forEach((door) => {
          const idx = Number(door.getAttribute("data-door"));
          door.addEventListener("click", (e) => {
            if (e.target.closest(".lk-sticker")) return;
            toggleDoor(idx);
          });
          door.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleDoor(idx); }
          });
          door.addEventListener("mouseenter", () => {
            if (openState[idx] || window.matchMedia("(hover: none)").matches) return;
            door.classList.add("is-hovered");
            G.to(door, { rotation: idx % 2 === 0 ? -1 : 1, duration: 0.25, ease: "power2.out" });
          });
          door.addEventListener("mouseleave", () => {
            door.classList.remove("is-hovered");
            if (!openState[idx]) G.to(door, { rotation: 0, duration: 0.25, ease: "power2.out" });
          });
        });

        // 4. Interior items hover (scale 1.08, ±3deg) + click to open hand-drawn note
        document.querySelectorAll("#view-about .lk-ff-note").forEach((fn) => {
          fn.addEventListener("click", (e) => {
            e.stopPropagation();
            const k = fn.getAttribute("data-note");
            if (k) openNote(k);
          });
        });
        document.querySelectorAll("#view-about .lk-item").forEach((item, i) => {
          const bay = item.closest(".lk-bay");
          const bayIdx = bay ? Number(bay.getAttribute("data-bay")) : 0;
          const noteKey = item.getAttribute("data-note");
          item.addEventListener("mouseenter", () => {
            if (window.matchMedia("(hover: none)").matches) return;
            G.to(item, { scale: 1.08, rotation: i % 2 === 0 ? -2.8 : 2.8, duration: 0.24, ease: "power2.out" });
          });
          item.addEventListener("mouseleave", () => {
            G.to(item, { scale: 1, rotation: 0, duration: 0.24, ease: "power2.out" });
          });
          item.addEventListener("click", (e) => {
            e.stopPropagation();
            if (item.getAttribute("data-phone") === "1") {
              openPhone();
              return;
            }
            openNote(noteKey, bayIdx);
          });
        });

        // 5. Draggable Stickers (Pointer Events -> Mouse + Touch, clamped strictly inside door bounds!)
        document.querySelectorAll("#view-about .lk-sticker").forEach((st, idx) => {
          const baseRot = Number(st.getAttribute("data-init-rot") || 0);
          G.set(st, { rotation: baseRot });
          // Gentle idle wind sway (±1deg over 4-5s)
          let dragging = false;
          let swayDir = 1;
          setInterval(() => {
            if (dragging || state.currentPage !== "about") return;
            swayDir *= -1;
            G.to(st, { rotation: baseRot + swayDir * 1.1, duration: 4.2 + (idx % 3) * 0.4, ease: "sine.inOut" });
          }, 4400 + idx * 240);

          st.addEventListener("mouseenter", () => {
            if (dragging || window.matchMedia("(hover: none)").matches) return;
            st.style.filter = "drop-shadow(3px 6px 0 rgba(33, 58, 134, 0.28))";
            G.to(st, { y: -3, duration: 0.22, ease: "power2.out" });
          });
          st.addEventListener("mouseleave", () => {
            if (dragging) return;
            st.style.filter = "drop-shadow(1px 2px 0 rgba(33, 58, 134, 0.22))";
            G.to(st, { y: 0, duration: 0.22, ease: "power2.out" });
          });

          st.addEventListener("pointerdown", (e) => {
            e.stopPropagation();
            dragging = true;
            st.setPointerCapture(e.pointerId);
            const doorFront = st.parentElement;
            const dRect = doorFront.getBoundingClientRect();
            const sRect = st.getBoundingClientRect();
            const startX = e.clientX, startY = e.clientY;
            const origLeft = st.offsetLeft, origTop = st.offsetTop;
            const dragTilt = baseRot + (Math.random() > 0.5 ? 5 : -5);
            st.style.zIndex = "12";
            st.style.filter = "drop-shadow(5px 9px 0 rgba(33, 58, 134, 0.30))";
            G.to(st, { scale: 1.06, rotation: dragTilt, duration: 0.2, ease: "power2.out" });

            function onMove(ev) {
              if (!dragging) return;
              const dx = ev.clientX - startX;
              const dy = ev.clientY - startY;
              const maxL = Math.max(0, dRect.width - sRect.width - 8);
              const maxT = Math.max(0, dRect.height - sRect.height - 8);
              const nextL = Math.max(8, Math.min(maxL, origLeft + dx));
              const nextT = Math.max(8, Math.min(maxT, origTop + dy));
              st.style.left = nextL + "px";
              st.style.top = nextT + "px";
            }
            function onUp(ev) {
              dragging = false;
              try { st.releasePointerCapture(ev.pointerId); } catch (err) {}
              window.removeEventListener("pointermove", onMove);
              window.removeEventListener("pointerup", onUp);
              st.style.zIndex = "6";
              st.style.filter = "drop-shadow(1px 2px 0 rgba(33, 58, 134, 0.22))";
              G.to(st, { scale: 1, y: 0, rotation: baseRot, duration: 0.45, ease: "back.out(2)" });
            }
            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", onUp);
          });
        });

        // 6. Close note button & backdrop click
        const closeBtn = document.getElementById("lk-note-close");
        if (closeBtn) closeBtn.addEventListener("click", closeNote);
        const backdrop = document.getElementById("lk-note-backdrop");
        if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeNote(); });
      }

      function onEnter() {
        init();
        syncI18n();
        if (!hasDrawn) {
          hasDrawn = true;
          playEntryDraw();
        }
      }

      return { init, onEnter, syncI18n, closeNote };
    })();

    const SiteI18n = (() => {
      let lang = "en";
      const MAP_NOTES_ZH = {
        hongkong: { badge: "出生地", note: "出生的地方。" },
        taizhou:  { badge: "老家", note: "老家。" },
        beijing:  { badge: "成长 · 2009–2022", note: "2009–2022 居住于此 · Keystone Academy（2015–2020）· Beijing Mingcheng Academy（2020–2022）。" },
        xiamen:   { badge: "实习 · 两夏三月", note: "Magnet LLC —— 在此实习生活过两个暑假，一共三个月。" },
        shenzhen: { badge: "高中 · 2022–2026", note: "Shenzhen College of International Education（2022–2026）。" },
        france:   { badge: "法国", note: "" },
        brussels: { badge: "比利时", note: "" },
        berlin:   { badge: "德国", note: "" },
        prague:   { badge: "捷克", note: "" },
        italy:    { badge: "意大利", note: "" },
        spain:    { badge: "西班牙", note: "" },
        portugal: { badge: "葡萄牙", note: "" },
        lapland:  { badge: "芬兰", note: "" },
        helsinki: { badge: "芬兰", note: "" },
        borneo:   { badge: "马来西亚", note: "" },
        singapore:{ badge: "新加坡", note: "" },
        chiangmai:{ badge: "泰国", note: "" },
        bangkok:  { badge: "泰国", note: "" },
        newyork:  { badge: "美国", note: "" }
      };

      const STANZAS = {
        en: [
          ["Hi, I'm Xinghan Pan.<br/>I've been to a few places,<br/>for study, work, and a bit of exploring :)", "01 · Home"],
          ["I care about how technology works,<br/>and who it works for <span class='stanza-emoji'>0.o?</span><br/>I build to help anyone and explore what's possible.", "02 · Projects"],
          ["Things I've been trying to understand,<br/>ideas worth writing down,<br/>and questions that lead to more questions. Σ(⊙▽⊙\"a", "03 · Blog"],
          ["Beyond what I build:<br/>freedom, curiosity, exploration,<br/>and the everyday that makes me me.<br/><br/>Happy to talk, build together, or help out.", "04 · About & Contact"]
        ],
        zh: [
          ["我去过挺多地方，<br/>不论是去玩，去学习，或是去工作，<br/>探索新事物还挺有意思的 ^_^", "01 · 首页"],
          ["我对科技如何工作感到好奇，<br/>也在乎它为谁工作 <span class='stanza-emoji'>0.o?</span><br/>我的项目旨在帮助任何人以及探索无限可能", "02 · 作品"],
          ["记录一些值得琢磨的事。<br/>关于技术，关于设计，<br/>也关于那些还没有答案的问题 Σ(⊙▽⊙\"a", "03 · 随笔"],
          ["做过的事之外，<br/>是兴趣、想法和日常。<br/>自由、好奇、探索。<br/>它们都是我的一部分。<br/><br/>欢迎来和我聊聊你的点子！", "04 · 关于与联系"]
        ]
      };
      const HOTSPOTS = { en: ["Experience", "Projects", "Blog", "About & Contact"], zh: ["行迹", "作品", "随笔", "关于与联系"] };
      const ANCHORS_LBL = { en: ["Home", "Projects", "Blog", "About"], zh: ["首页", "作品", "随笔", "关于"] };
      const NAV_MAP = {
        en: { experience: "Gallery", "experience-map": "Experience", projects: "Projects", blog: "Blog", about: "About" },
        zh: { experience: "画廊", "experience-map": "行迹", projects: "作品", blog: "随笔", about: "关于" }
      };
      const BLOG_TABS = {
        en: { all: "All Writings", blog: "In-Site Blog", medium: "Medium Essays", audits: "Empirical Audits", papers: "RWKV Papers" },
        zh: { all: "全部文字", blog: "站内长文", medium: "Medium 深度", audits: "实证审计", papers: "RWKV 论文" }
      };

      const articleTitleEl = document.querySelector(".article-h1");
      const articleMetaEl = document.querySelector(".article-meta");
      const articleBodyEl = document.getElementById("article-body");
      const articleTocLabelEl = document.querySelector(".toc-label");
      const articleTocBtns = Array.from(document.querySelectorAll("#toc-list .toc-btn"));
      const ARTICLE_ZH = {
        title: articleTitleEl ? articleTitleEl.textContent : "",
        meta: articleMetaEl ? articleMetaEl.textContent : "",
        body: articleBodyEl ? articleBodyEl.innerHTML : "",
        tocLabel: articleTocLabelEl ? articleTocLabelEl.textContent : "",
        toc: articleTocBtns.map((b) => b.innerHTML)
      };
      const ARTICLE_EN = {
        title: "Removing the “AI Slop” from Frontend: Practical UI Principles",
        meta: "BLOG · NO. 01 · 2026.11 · 6 MIN READ",
        tocLabel: "CONTENTS",
        toc: [
          "1. Functional Product UI",
          "2. Marketing & Documentation Sites",
          "3. Art & Narrative Sites",
          "4. Visual Alignment & Typographic Order",
          "5. Working Method & the Right to Delete"
        ],
        body: `<p>Today, AI can produce a runnable frontend page in minutes, but most results instantly betray a heavy “AI flavor”: rounded cards everywhere, gratuitous gradient glows, three identical feature columns, tiny captions nobody reads, and interactions that blink stiffly on click.</p>
          <p>Many people think swapping prompts will fix it, but they only end up with a different color scheme. The real problem is that AI is good at assembling correct code but has no felt sense of a person sitting in front of the product—it doesn't care whether the user's eyes tire, whether the cursor slips into a misclick, or how much filler is stuffed into the page.</p>
          <p>After iterating on many different frontend projects with AI at high frequency, I've found that the leverage point for removing the “AI flavor” differs by site type. One sentence each for three common scenarios:</p>
          <ul>
            <li><strong>Functional product UI: attention and convenience.</strong> Guard the user's attention and use frictionless interactions to push the cost of every step to its minimum.</li>
            <li><strong>Marketing and documentation sites: realness and low comprehension cost.</strong> Speak through the real product structure and operating logic; delete every inflated wrapper and cliché.</li>
            <li><strong>Art and narrative sites: immersion and spatial continuity.</strong> Hide the traces of web tooling and carry visitors through the experience with real materials and continuous visual flow.</li>
          </ul>
          <p>Below I break down the principles that actually land, by scenario and by underlying craft.</p>

          <h2 id="sec-1">I. Functional Product UI: Everything Serves Attention and Convenience</h2>
          <p>When AI writes tool interfaces, the biggest root cause is drawing a “work surface” with the mindset of a “promo page”—stuffing in large radii, thick borders, and decorative elements while squeezing the information people actually process into corners. A good tool UI must hold four principles.</p>

          <h3>Principle One: Treat attention as a scarce resource; the interface should stay quiet by default</h3>
          <p>AI is always afraid whitespace looks cheap, so it habitually fills every corner with subtitles, tiny icons, decorative badges, and repeated status labels. But for someone staring at a tool all day, every extra visual element drains energy. A good tool UI should be <strong>high information density, low visual noise</strong>: restrained and quiet most of the time, laying information out through clear type size, weight, and alignment, and giving a visual signal only at the moment a human truly needs to step in.</p>
          <ul>
            <li><strong>Cut explanatory filler:</strong> if hierarchy and button placement make a function clear, never append two lines of gray text nobody reads.</li>
            <li><strong>Consolidate frequent notifications:</strong> when background tasks change constantly, never fire toast after toast that interrupts the current flow; merge similar updates into a quiet activity timeline and speak up only when a human decision is needed.</li>
          </ul>

          <h3>Principle Two: Preserve physical continuity; eliminate visual cuts</h3>
          <p>The most hidden source of fatigue is teleportation without transition. AI interactions often hard-cut: click a button, the old module vanishes and a new one appears from nowhere. Every hard cut forces the brain to rescan the whole page to confirm where it is.</p>
          <p>Real smoothness isn't sprinkling fancy animation everywhere; it is <strong>letting elements on screen behave like objects in the physical world—with a place they come from, a place they go, and inertia</strong>, so the eye can follow the motion and stay oriented.</p>
          <ul>
            <li><strong>Continuous control-state transitions:</strong> when switching tabs, slide a spring-damped indicator across instead of hard-swapping a background; when a sidebar expands or a list reorders, let surrounding elements make room along the direction of force.</li>
            <li><strong>Edit in place instead of opening a modal:</strong> change a title or adjust a parameter right where it is; don't throw up a full-screen window that severs context. Modals are often a fig leaf for not designing a coherent flow.</li>
          </ul>

          <h3>Principle Three: Design for imprecise human input</h3>
          <p>AI assumes users are machines—the mouse always moves in straight lines, every click lands dead center, no slips. Real people are fast and rough. What makes software feel handy is fault tolerance hidden in edge cases.</p>
          <ul>
            <li><strong>Add a safe triangle to multi-level hover menus:</strong> when the pointer moves diagonally from a first-level item toward an expanded submenu, it inevitably grazes neighboring options. Without triangular safe-zone logic, the submenu flickers away and infuriates the user.</li>
            <li><strong>Enlarge the actual hit area:</strong> a delicate icon or close button can look small, but its clickable area in code must be a ring larger than the icon so users don't miss.</li>
            <li><strong>Respect opened state:</strong> a detail card or panel the user deliberately opened must never auto-collapse just because the pointer accidentally left its bounds.</li>
            <li><strong>Hold the fluency floor:</strong> even with tens of thousands of rows, do on-demand rendering and scroll optimization so dragging, filtering, and scrolling stay attached without dropped frames. Fluency itself is the strongest convenience.</li>
          </ul>

          <h3>Principle Four: System state must be transparent; leave control with the human</h3>
          <p>Many intelligent tools today lazy out to a single input box plus “processing.” But people inherently distrust black boxes—the less they can see, the more they recheck, which adds burden. A good tool UI lays out what context the system read, what action it plans, and which sensitive operations need confirmation in a clear activity record—every step visible, interruptible, and undoable.</p>

          <h2 id="sec-2">II. Marketing &amp; Documentation Sites: Realness and Low Comprehension Cost</h2>
          <p>If left alone, AI almost always produces a watered-down slide deck for a project site: a grand slogan and two buttons above the fold, three icon feature cards below, plus empty marketing copy. Readers see dozens of such pages daily and close them after a glance.</p>

          <h3>Principle One: Prove it with real operation instead of boilerplate promo cards</h3>
          <p>Don't expect three lines of copy to persuade. In the first five seconds readers want one thing: how does this work and what does it have to do with me? Instead of stacking “more efficient, smarter, safer” cards, put the product's core architecture flow, the real working interface, or a tiny interaction they can try right on the first screen. <strong>Letting readers watch the system run for three seconds beats three screens of sales copy.</strong></p>

          <h3>Principle Two: Motion serves interaction only; check geometry ruthlessly</h3>
          <p>AI makes two common mistakes on marketing sites. First, hyperactivity—static cards float, breathe, and glow, scrambling the reader's gaze while the one area that should be hands-on is a dead image. The correct principle is the opposite: <strong>static information stays put; give precise physical feedback only on pointer intervention or real data flow.</strong></p>
          <p>Second, geometric imbalance. Because AI never sits and inspects the rendered screen like a human, absurd proportion disasters appear: giant meaningless white margins on both sides, absurdly long indicator arrows, or interactive elements added for fun that lose all sense of scale and turn lively into horrifying. Prompts rarely prevent this; a human must go screen by screen and prune.</p>

          <h3>Principle Three: De-sloganize the copy; buy trust with restraint</h3>
          <p>No matter how clean the interface, if the copy still holds “empower,” “redefine,” “not only… but also,” high-density clichés, stiff translationese, or awkward competitor bashing, the AI flavor maxes out instantly. The most direct fix is to cut half the adjectives after writing: don't hand readers emotional conclusions like “stunning”; use short sentences to state the specific pain solved, how it works underneath, and where the limits are. The more restrained the expression, the stronger the professionalism.</p>

          <h2 id="sec-3">III. Art &amp; Narrative Sites: Protect Immersion and Spatial Continuity</h2>
          <p>For personal showcases, interactive letters, or story sites, AI's biggest limitation is its inability to let go of the “standard webpage” habit. The moment a visitor thinks “I'm browsing a site with a menu,” art and emotion break.</p>

          <h3>Principle One: Dissolve the web skeleton; let the image carry interaction</h3>
          <p>Conventional top navigation, “scroll down to explore” filler at the bottom, and generic line icons everywhere all break immersion. In narrative pages, hide these tool traces as much as possible.</p>
          <ul>
            <li><strong>Use spatial movement instead of menu jumps:</strong> linear stories can drop the top nav and let the eye follow the visual rhythm; when switching to blog, portfolio, or bio, carry people over with smooth anchored transitions, not a cold full-page refresh.</li>
            <li><strong>Use concrete scenery instead of generic icons:</strong> for past work or interaction entries, use natural objects already in the scene, typography, or real material rather than a row of identical standard icons.</li>
          </ul>

          <h3>Principle Two: Materials must be real; cut effects that don't qualify</h3>
          <p>AI loves ultra-smooth highlight gradients, frosted glass, and heavy shadows; piled together, this lazy decoration reads as cheap plastic. Real warmth usually comes from physical texture—rough paper grain, crisp type contrast, real material itself.</p>
          <p>What tests judgment more is <strong>knowing when to stop</strong>: for high-threshold visuals like complex fire burn or ink diffusion, if browser performance or render precision can't reach cinema quality, never keep a stuttering, plastic half-version to save face. Cut the unqualified effect and return to a clean, restrained visual style; the whole site's quality rises instantly.</p>

          <h3>Principle Three: Respect reading rhythm; hide cleverness off the main line</h3>
          <p>Don't hijack rhythm with forced scrolling, and don't interrupt emotion with modals. What makes people feel “a real person polished this site” are often restrained, unexpected details off the main path—a faint star glint when the cursor rests on a meaningful number, or a playful note in the corner that only appears when opened. Don't shove it in readers' faces; discovered by accident, it has the most warmth.</p>

          <h2 id="sec-4">IV. The Underlying Craft Across All Scenarios: Visual Alignment and Typographic Order</h2>
          <p>Even with smooth interaction and restrained copy, if typography and alignment are off by a few pixels, the page instantly reveals a cheap “assembled” feel. AI's biggest typographic blind spot is <strong>recognizing mathematical coordinates but not human perception</strong>. To move typography from “code doesn't error” to “comfortable and composed,” hold three principles.</p>

          <h3>Principle One: Trust visual alignment, not mathematical centering</h3>
          <p>Computers compute the center from a rectangular bounding box, but people judge alignment by visual weight and ink distribution. With asymmetric shapes or mixed type sizes, copying standard centering will always look off.</p>
          <ul>
            <li><strong>Offset the visual center of asymmetric icons:</strong> a right-pointing triangle play button mathematically centered in a circle looks left because the triangle's weight sits left; nudge it a pixel or two right.</li>
            <li><strong>Nested radii must be concentric:</strong> if an inner button and outer card get the same radius, the four corner gaps look uneven; make the inner radius equal the outer radius minus the gap.</li>
            <li><strong>Left visual line for display type vs body:</strong> large glyphs carry built-in left sidebearing and look indented relative to the body below; compensate slightly left so the vertical axis cuts clean.</li>
          </ul>

          <h3>Principle Two: Build hierarchy with spacing and weight, not boxes</h3>
          <p>AI loves wrapping every group in a card with background, border, and shadow, so the page becomes boxes inside boxes, borders louder than content. Advanced typography uses <strong>spacing density</strong> and <strong>clear type contrast</strong> so the eye naturally sorts priority.</p>
          <ul>
            <li><strong>Tight inside, loose outside:</strong> a heading and its body stay close; independent modules get obviously larger whitespace. Once density separates them, no dividers are needed for the brain to group in half a second.</li>
            <li><strong>Fewer heavy cards, more restrained hairlines and small radii:</strong> for tool and engineering interfaces, drop flashy shadows and large radii; return space to the content.</li>
            <li><strong>Keep rules for dynamic numbers and reading measure:</strong> dashboards, countdowns, and tables need tabular numerals, or the line jitters as values change; constrain body measure—full-width paragraphs are exhausting.</li>
          </ul>

          <h3>Principle Three: Reduce alignment axes; never let copy and container fight</h3>
          <p>A messy page is often not too many elements but too many alignment baselines—centered on top, left in the middle, a right-aligned row in the bottom corner—the eye bounces. AI also rarely tests extreme copy lengths; one longer Chinese sentence and the layout collapses.</p>
          <ul>
            <li><strong>Unify the alignment baseline per screen:</strong> collapse elements to one or two clear vertical axes and cut meaningless centering and staggering; the layout instantly composes itself.</li>
            <li><strong>Eliminate orphans, hard wraps, and edge collisions:</strong> a lone character on the title's last line, a short button word squeezed onto two lines, text nearly touching the border—these are the most obvious half-finished tells; constrain character counts, safe padding, and truncation rules while writing.</li>
          </ul>

          <h2 id="sec-5">V. To Make First-Class Frontend with AI, the Real Gap Is Working Method</h2>
          <p>Many teams' AI-written frontend looks more and more like a template, not because the model is weak but because they still command AI by “gacha luck.” In high-frequency practice, three engineering habits decide the ceiling:</p>
          <p><strong>First, translate vague aesthetics into hard engineering constraints.</strong> Telling AI “make it more premium, smoother, more designed” is nearly useless; it just adds more gradients and shadows. Break requirements into rules the model can execute: no decorative three-column cards; state switches must use damped transitions; multi-level menus must have safe triangles; edit in place instead of modals; keep nested radii concentric. The more specific the constraint, the higher the floor.</p>
          <p><strong>Second, always test feel in a real browser; build a generate-inspect visual loop.</strong> AI code is often syntactically perfect and immediately exposes itself in a real environment: cropped at the top when embedded, page won't scroll, decorative image covers the input, layout collapses at another width. Every version must launch an interactive prototype; fling the mouse, slam the wheel, resize the window until boundaries break. If using a coding agent to polish UI, pair it with the open-source Stageshow skill pack to wire design constraints and automated frame-by-frame visual self-checks into the workflow, forcing the model to open its eyes and inspect what it drew.</p>
          <p><strong>Third, let AI own generation speed; humans must hold the right to delete.</strong> AI naturally adds; give it ten minutes and it stuffs twenty components and ten animations into a page. The most valuable move in high-level AI coding is often not “add more detail” but, after sprinting out a prototype, standing in the real user's shoes and doing ruthless subtraction—cut redundant captions, remove unstable effects, merge scattered interactions, rewrite flashy copy.</p>
          <p>When a page has been cut and polished until every remaining element, every transition, every line can clearly answer “why must this stay here,” the so-called AI flavor disappears completely.</p>`
      };

      function applyArticleLang(isZh) {
        const a = isZh ? ARTICLE_ZH : ARTICLE_EN;
        if (articleTitleEl) articleTitleEl.textContent = a.title;
        if (articleMetaEl) articleMetaEl.textContent = isZh ? "随笔 · 第 01 篇 · 2026.11 · 6 分钟阅读" : a.meta;
        if (articleBodyEl) articleBodyEl.innerHTML = a.body;
        if (articleTocLabelEl) articleTocLabelEl.textContent = isZh ? "目录" : a.tocLabel;
        articleTocBtns.forEach((b, i) => { if (a.toc[i]) b.innerHTML = a.toc[i]; });
        document.querySelectorAll("#view-article .article-back, #view-article #article-back-bottom").forEach((b) => { b.textContent = isZh ? "← 返回随笔" : "← Back to Blog"; });
        const artView = document.getElementById("view-article");
        if (artView) artView.setAttribute("aria-label", isZh ? "随笔文章" : "Blog article");
        const tocAside = document.querySelector(".article-toc");
        if (tocAside) tocAside.setAttribute("aria-label", isZh ? "文章目录" : "Table of contents");
      }

      function apply() {
        const isZh = lang === "zh";
        document.documentElement.lang = isZh ? "zh-CN" : "en";
        const btn = document.getElementById("hud-replay-btn");
        if (btn) btn.textContent = isZh ? "EN" : "CN";
        const introBtn = document.getElementById("intro-lang-btn");
        if (introBtn) {
          introBtn.textContent = isZh ? "EN" : "中文";
          introBtn.setAttribute("aria-label", isZh ? "Switch to English" : "切换到中文");
        }
        const galleryBtn = document.getElementById("gallery-lang-btn");
        if (galleryBtn) {
          galleryBtn.textContent = isZh ? "EN" : "中文";
          galleryBtn.setAttribute("aria-label", isZh ? "Switch to English" : "切换到中文");
        }

        const brand = document.querySelector(".brand-btn");
        if (brand) brand.textContent = isZh ? "潘星翰" : "Xinghan Pan";
        document.querySelectorAll(".nav-link").forEach((el) => {
          const p = el.getAttribute("data-page");
          if (NAV_MAP[lang][p]) el.textContent = NAV_MAP[lang][p];
        });
        document.querySelectorAll(".stanza").forEach((el, i) => {
          const l = el.querySelector(".stanza-lines"), c = el.querySelector(".stanza-credit");
          if (l && STANZAS[lang][i]) l.innerHTML = STANZAS[lang][i][0];
          if (c && STANZAS[lang][i]) c.textContent = STANZAS[lang][i][1];
        });
        document.querySelectorAll(".scene-hotspot .hotspot-label").forEach((el, i) => {
          if (HOTSPOTS[lang][i]) el.textContent = HOTSPOTS[lang][i];
        });
        document.querySelectorAll(".anchor-btn .anchor-label").forEach((el, i) => {
          if (ANCHORS_LBL[lang][i]) el.textContent = ANCHORS_LBL[lang][i];
        });
        const ft = document.querySelector(".freedom-title");
        if (ft) ft.textContent = isZh ? "山海行迹" : "Open Horizons";
        const bPlateLbl = document.getElementById("blog-plate-label");
        if (bPlateLbl) bPlateLbl.textContent = isZh ? "插图一 · 窗畔书桌" : "PLATE I · DESK BY THE WINDOW";
        const bPlateHint = document.getElementById("blog-plate-hint");
        if (bPlateHint) bPlateHint.textContent = isZh ? "轻点窗台上的花束、黑白熊或橄榄绿书册" : "Click the bouquet, Monokuma, or olive book on the sill";
        const bFKicker = document.getElementById("blog-front-kicker");
        if (bFKicker) bFKicker.textContent = isZh ? "随笔 · 系统架构与界面工艺" : "WRITING · SYSTEMS & CRAFT";
        const bFTitle = document.getElementById("blog-front-title");
        const chMap = [
          ["blog-scroll-cue-text", "向下翻阅手账 · SCROLL", "SCROLL THE SKETCHBOOK"],
          ["ch-title-exp", "经验", "Experience"],
          ["ch-sub-exp", "实战笔记、前端手艺与工具心法", "Field craft, frontend principles & workflow notes"],
          ["ch-title-ram", "杂谈", "Ramblings"],
          ["ch-sub-ram", "关于系统边界、抽象代价与技术转向", "On system boundaries, abstraction cost & paradigm shifts"],
          ["ch-title-med", "Medium 文章", "Medium Essays"],
          ["ch-sub-med", "前沿模型架构与底层机制拆解", "Deep dives into model architectures & underlying mechanics"]
        ];
        chMap.forEach(([id, zh, en]) => { const el = document.getElementById(id); if (el) el.textContent = isZh ? zh : en; });
        if (bFTitle) bFTitle.textContent = isZh ? "窗畔手记" : "Field Notes & Essays";
        const bSearch = document.getElementById("blog-search-input");
        if (bSearch) bSearch.placeholder = isZh ? "搜索文章、论文或关键词…" : "Search essays, papers, or keywords…";
        document.querySelectorAll(".toc-chapter-btn").forEach((b) => {
          const k = b.getAttribute("data-btab"), sp = b.querySelector("span");
          if (sp && BLOG_TABS[lang][k]) sp.textContent = BLOG_TABS[lang][k];
        });
        const sendBtn = document.querySelector(".send-btn");
        if (sendBtn) sendBtn.textContent = isZh ? "寄出明信片" : "Send Postcard";
        const backExp = document.querySelector("#view-about .page-footer button");
        if (backExp) backExp.textContent = isZh ? "← 返回画廊" : "← Back to Experience";

        document.title = isZh
          ? "潘星翰 — 智能体系统、本地优先工具与实验"
          : "Xinghan Pan — Agent Systems, Local-first Tools & Experiments";
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", isZh
          ? "潘星翰的个人档案：智能体系统、本地优先工具、开源补丁、论文与互动实验。"
          : "Xinghan Pan's personal archive: agent systems, local-first tools, open-source patches, papers and interactive experiments.");
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute("content", isZh
          ? "潘星翰 — 智能体系统、本地优先工具与实验"
          : "Xinghan Pan — Agent Systems, Local-first Tools & Experiments");
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute("content", isZh
          ? "三十五个原创仓库、二十一处上游代码合并、两篇 RWKV 论文，以及智能体评测审计——配以水彩画廊、钢琴项目与手账随笔。"
          : "Thirty-five original repositories, 21 merged upstream PRs, two RWKV papers, and empirical agent-harness audits — with the watercolor gallery, piano projects and scrapbook blog.");

        const setPseudoContent = (selector, content) => {
          for (const sheet of document.styleSheets) {
            let rules;
            try { rules = sheet.cssRules; } catch (e) { continue; }
            for (const rule of rules || []) {
              if (rule.selectorText === selector) rule.style.content = content;
            }
          }
        };
        setPseudoContent("#view-blog .jz-page::after", isZh ? '"手记\\A 潘星翰"' : '"FIELD NOTES\\A XINGHAN PAN"');

        if (btn) btn.setAttribute("aria-label", isZh ? "切换语言" : "Switch Language");
        const primaryNav = document.querySelector(".nav-links");
        if (primaryNav) primaryNav.setAttribute("aria-label", isZh ? "主导航" : "Primary");
        const anchorNav = document.querySelector(".anchor-nav");
        if (anchorNav) anchorNav.setAttribute("aria-label", isZh ? "场景锚点" : "Scene anchors");
        const mapView = document.getElementById("view-experience-map");
        if (mapView) mapView.setAttribute("aria-label", isZh ? "山海行迹 3D 地球" : "Experience Open Horizons 3D Globe");
        const anchorStrip = document.getElementById("anchor-story-strip");
        if (anchorStrip) anchorStrip.setAttribute("aria-label", isZh ? "人生章节" : "Core life chapters");
        const postcardClose = document.getElementById("postcard-close");
        if (postcardClose) postcardClose.setAttribute("aria-label", isZh ? "关闭" : "Close");
        const projectsView = document.getElementById("view-projects");
        if (projectsView) projectsView.setAttribute("aria-label", isZh ? "作品 · 钢琴舞台" : "Projects Piano Stage");
        const catBtn = document.getElementById("piano-cat-btn");
        if (catBtn) catBtn.setAttribute("aria-label", isZh ? "播放《人生的旋转木马》" : "Play Merry-Go-Round of Life");
        const catImg = catBtn ? catBtn.querySelector("img") : null;
        if (catImg) catImg.alt = isZh ? "五线谱上的猫" : "Cat on musical staff";
        const pianoKb = document.getElementById("piano-keyboard");
        if (pianoKb) pianoKb.setAttribute("aria-label", isZh ? "互动钢琴键盘" : "Interactive Piano Keyboard");
        const blogView = document.getElementById("view-blog");
        if (blogView) blogView.setAttribute("aria-label", isZh ? "随笔与写作" : "Blog and Writing");
        const flyNotes = document.getElementById("jz-flying-notes-layer");
        if (flyNotes) flyNotes.setAttribute("aria-label", isZh ? "三件我一直在做的事情" : "3 things I keep doing");
        const paperStage = document.getElementById("paper-stage");
        if (paperStage) paperStage.setAttribute("aria-label", isZh ? "开场纸页" : "Opening paper");
        if (typeof PaperBurn !== "undefined" && PaperBurn.refreshLang) PaperBurn.refreshLang();

        renderBlog();
        if (window._jzUpdateFlyingNotes) window._jzUpdateFlyingNotes();
        applyArticleLang(isZh);
        if (typeof PianoBookStage !== "undefined" && PianoBookStage.refreshLang) PianoBookStage.refreshLang();
        LockerAbout.syncI18n();
        if (typeof ExperienceMap3D !== "undefined" && ExperienceMap3D.refreshLang) ExperienceMap3D.refreshLang();
        if (typeof ExperienceMap3D !== "undefined" && ExperienceMap3D.refreshSpecimen) ExperienceMap3D.refreshSpecimen();
      }

      function toggle() { lang = lang === "en" ? "zh" : "en"; apply(); }
      function getLang() { return lang; }
      function localizePlace(p) {
        if (lang !== "zh") return { badge: p.roleBadge || "FOOTPRINT", note: p.note || "" };
        if (MAP_NOTES_ZH[p.id]) return MAP_NOTES_ZH[p.id];
        if (p.tier === "province") return { badge: "神州足迹 · 29 / 34 省区市", note: "走过中国 29 个省区市（除江西、安徽、西藏、新疆、青海外皆已踏足）。" };
        return { badge: p.roleBadge || "旅途足迹", note: p.note || "" };
      }
      return { toggle, apply, getLang, localizePlace };
    })();

    /* ============================================================
       EVENT WIRING
       ============================================================ */
    function initEvents() {
      // Top nav & back-to-experience page routing
      document.querySelectorAll("[data-page]").forEach((btn) => {
        btn.addEventListener("click", () => switchPage(btn.getAttribute("data-page")));
      });

      // Objects & stanza CTAs open dedicated pages directly
      document.querySelectorAll("[data-open-page]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (state.paperActive) return;
          switchPage(btn.getAttribute("data-open-page"), btn.getAttribute("data-blog-tab"));
        });
      });

      // Click open ground on Experience page -> cat runs in 3D to that point
      document.getElementById("view-experience").addEventListener("click", (e) => {
        if (state.paperActive || state.currentPage !== "experience") return;
        if (e.target.closest("button, a, .anchor-nav")) return;
        const cx = e.clientX / Math.max(1, window.innerWidth);
        const ny = (window.innerHeight * 0.93 - e.clientY) / Math.max(1, window.innerHeight * 0.36);
        LivingSpace.interact(e.clientX, e.clientY);
        state.catTargetX = Math.max(0.15, Math.min(0.85, cx));
        state.catTargetZ = Math.max(0.08, Math.min(0.90, ny));
      });

      // Silky debounced wheel anchor switching on Experience page (5 scenes: 0..4)
      let wheelLockUntil = 0;
      window.addEventListener("wheel", (e) => {
        if (state.paperActive || state.currentPage !== "experience") return;
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLockUntil || Math.abs(e.deltaY) < 18) return;
        wheelLockUntil = now + 780;
        if (e.deltaY > 0 && state.activeAnchor < 3) goToAnchor(state.activeAnchor + 1);
        else if (e.deltaY < 0 && state.activeAnchor > 0) goToAnchor(state.activeAnchor - 1);
      }, { passive: false });

      let ty = null;
      window.addEventListener("touchstart", (e) => {
        if (state.paperActive || state.currentPage !== "experience") return;
        if (e.touches.length === 1) ty = e.touches[0].clientY;
      }, { passive: true });
      window.addEventListener("touchend", (e) => {
        if (state.paperActive || state.currentPage !== "experience" || ty === null) return;
        const dy = ty - e.changedTouches[0].clientY;
        ty = null;
        if (Math.abs(dy) < 42) return;
        if (dy > 0 && state.activeAnchor < 3) goToAnchor(state.activeAnchor + 1);
        else if (dy < 0 && state.activeAnchor > 0) goToAnchor(state.activeAnchor - 1);
      }, { passive: true });

      document.querySelectorAll(".anchor-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          goToAnchor(Number(btn.getAttribute("data-anchor")));
        });
      });



      const hudReplayBtn = document.getElementById("hud-replay-btn");
      if (hudReplayBtn) hudReplayBtn.addEventListener("click", () => SiteI18n.toggle());
      const introLangBtn = document.getElementById("intro-lang-btn");
      if (introLangBtn) introLangBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        SiteI18n.toggle();
      });
      const galleryLangBtn = document.getElementById("gallery-lang-btn");
      if (galleryLangBtn) galleryLangBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        SiteI18n.toggle();
      });

      // Blog tabs & in-site article reader
      const blogTabsEl = document.getElementById("blog-tabs");
      if (blogTabsEl) blogTabsEl.addEventListener("click", (e) => {
        const b = e.target.closest("[data-btab]");
        if (!b) return;
        state.blogFilter = b.getAttribute("data-btab");
        renderBlog();
      });

      document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-open-article]");
        if (!btn) return;
        e.preventDefault();
        setBlogBookOpen(false);
        switchPage("article");
      });

      const artBackTop = document.getElementById("article-back-top");
      if (artBackTop) artBackTop.addEventListener("click", () => switchPage("blog"));
      const artBackBot = document.getElementById("article-back-bottom");
      if (artBackBot) artBackBot.addEventListener("click", () => switchPage("blog"));

      const articleView = document.getElementById("view-article");
      const articleProg = document.getElementById("article-progress");
      const tocBtns = Array.from(document.querySelectorAll(".toc-btn"));

      if (articleView) articleView.addEventListener("scroll", () => {
        const max = articleView.scrollHeight - articleView.clientHeight;
        const pct = max > 0 ? (articleView.scrollTop / max) * 100 : 0;
        if (articleProg) articleProg.style.width = Math.min(100, Math.max(0, pct)).toFixed(2) + "%";

        let currentSec = "sec-1";
        ["sec-1", "sec-2", "sec-3", "sec-4", "sec-5"].forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 160) currentSec = id;
        });
        tocBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-sec") === currentSec));
      }, { passive: true });

      document.getElementById("toc-list").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sec]");
        if (!btn) return;
        const target = document.getElementById(btn.getAttribute("data-sec"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      window.addEventListener("keydown", (e) => {
        if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
        if (state.paperActive && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
          e.preventDefault();
          PaperBurn.ignite(window.innerWidth * 0.5, window.innerHeight * 0.5);
          return;
        }
        if (state.currentPage === "experience") {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") goToAnchor(state.activeAnchor + 1);
          else if (e.key === "ArrowUp" || e.key === "ArrowLeft") goToAnchor(state.activeAnchor - 1);
        } else if (e.key === "Escape") {
          const bookModal = document.getElementById("blog-book-modal");
          if (state.currentPage === "blog" && bookModal && bookModal.classList.contains("is-open")) {
            setBlogBookOpen(false);
            return;
          }
          switchPage(state.currentPage === "article" ? "blog" : "experience");
        }
      });
    }

    const ROUTABLE_PAGES = ["experience", "experience-map", "projects", "blog", "article", "about"];

    function routeFromHash() {
      const page = (window.location.hash || "").replace(/^#/, "") || "experience";
      if (!ROUTABLE_PAGES.includes(page)) return;
      if (page === state.currentPage) return;
      switchPage(page, null, true);
    }

    window.addEventListener("popstate", routeFromHash);
    window.addEventListener("hashchange", routeFromHash);
    renderProjectsPage();
    renderBlog();
    initEvents();
    LivingSpace.init();
      ExperienceMap3D.init();
      WebGLFX.init();
    PaperBurn.init();
    SiteI18n.apply();
    routeFromHash();
