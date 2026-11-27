<script setup>
import { inject, ref, onMounted, onUnmounted } from 'vue'
import { flagshipWork, methodNotes, readingContract, researchNotes } from '@/data/work.js'

const isDarkMode = inject('isDarkMode', ref(true))
const previousTitle = document.title

onMounted(() => {
  document.title = 'Selected Work — Xinghan Pan'
})

onUnmounted(() => {
  document.title = previousTitle
})
</script>

<template>
  <div class="work-index" :class="{ 'is-dark': isDarkMode }">
    <div class="work-shell">
      <header class="index-hero">
        <div class="eyebrow">Selected work · 2024–2026</div>
        <h1>Systems and evidence,<br />with the measurements attached.</h1>
        <p class="index-lead">
          I build local-first agent systems and audit the measurements behind them. The four
          flagship cases below cover external side effects, local runtime boundaries, evaluation
          contracts and replayable evidence. Each case states what was measured, what failed, and
          where the claim stops.
        </p>
        <div class="index-meta">
          <span>Four flagship cases</span>
          <span>One method note</span>
          <span>One research note</span>
          <span>Every number traceable to a retained artifact</span>
        </div>
      </header>

      <section class="contract" aria-labelledby="contract-title">
        <div class="section-kicker" id="contract-title">Reading contract</div>
        <div class="contract-grid">
          <div v-for="item in readingContract" :key="item.term" class="contract-item">
            <div class="contract-term">{{ item.term }}</div>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </section>

      <section class="work-list" aria-label="Flagship cases">
        <router-link
          v-for="item in flagshipWork"
          :key="item.slug"
          :to="`/work/${item.slug}`"
          class="work-card"
        >
          <div class="card-top">
            <span class="card-index">{{ item.order }}</span>
            <span class="card-axis">{{ item.axis }}</span>
          </div>

          <h2>{{ item.title }}</h2>
          <p class="card-subtitle">{{ item.subtitle }}</p>
          <p class="card-summary">{{ item.summary }}</p>

          <div class="card-metrics">
            <div v-for="metric in item.metrics.slice(0, 3)" :key="metric.label" class="card-metric">
              <div class="card-metric-value">{{ metric.value }}</div>
              <div class="card-metric-label">{{ metric.label }}</div>
            </div>
          </div>

          <div class="card-footer">
            <span>{{ item.status }}</span>
            <span class="read-more">Read case <span aria-hidden="true">→</span></span>
          </div>
        </router-link>
      </section>

      <section class="method-section" aria-labelledby="method-title">
        <div class="section-heading">
          <div class="section-kicker" id="method-title">Method note</div>
          <p>A release gate is only useful if it can reject its own output.</p>
        </div>

        <router-link
          v-for="item in methodNotes"
          :key="item.slug"
          :to="`/work/${item.slug}`"
          class="work-card is-method"
        >
          <div class="card-top">
            <span class="card-index">{{ item.order }}</span>
            <span class="card-axis">{{ item.axis }}</span>
          </div>

          <h2>{{ item.title }}</h2>
          <p class="card-subtitle">{{ item.subtitle }}</p>
          <p class="card-summary">{{ item.summary }}</p>

          <div class="card-metrics">
            <div v-for="metric in item.metrics" :key="metric.label" class="card-metric">
              <div class="card-metric-value">{{ metric.value }}</div>
              <div class="card-metric-label">{{ metric.label }}</div>
            </div>
          </div>

          <div class="card-footer">
            <span>{{ item.status }}</span>
            <span class="read-more">Read case <span aria-hidden="true">→</span></span>
          </div>
        </router-link>
      </section>

      <section class="research-section" aria-labelledby="research-title">
        <div class="section-heading">
          <div class="section-kicker" id="research-title">Research note</div>
          <p>A measurement autopsy of the harness that produced the score.</p>
        </div>

        <router-link
          v-for="item in researchNotes"
          :key="item.slug"
          :to="`/work/${item.slug}`"
          class="work-card is-method"
        >
          <div class="card-top">
            <span class="card-index">{{ item.order }}</span>
            <span class="card-axis">{{ item.axis }}</span>
          </div>

          <h2>{{ item.title }}</h2>
          <p class="card-subtitle">{{ item.subtitle }}</p>
          <p class="card-summary">{{ item.summary }}</p>

          <div class="card-metrics">
            <div v-for="metric in item.metrics" :key="metric.label" class="card-metric">
              <div class="card-metric-value">{{ metric.value }}</div>
              <div class="card-metric-label">{{ metric.label }}</div>
            </div>
          </div>

          <div class="card-footer">
            <span>{{ item.status }}</span>
            <span class="read-more">Read note <span aria-hidden="true">→</span></span>
          </div>
        </router-link>
      </section>

      <section class="contrib-section" aria-labelledby="contrib-title">
        <div class="section-heading">
          <div class="section-kicker" id="contrib-title">Public contributions</div>
          <p>Public repositories with a narrow, checkable claim.</p>
        </div>

        <div class="contrib-grid">
          <a
            href="https://github.com/synchopate/llama-modchip"
            target="_blank"
            rel="noopener noreferrer"
            class="contrib-card"
          >
            <div class="contrib-top">
              <span class="contrib-name">llama-modchip</span>
              <span class="contrib-role">Contributor</span>
            </div>
            <p>
              Thirteen PRs merged upstream, including an AVX-512 test guard, split-tag tool-call
              delivery, trunk quant profiles, native FNV-1a hashing, and HARP-cache close and
              preflight guards. The DSML tool-call parser remains an unmerged review branch.
              The public repository is at v3.2.0.
            </p>
            <div class="contrib-foot">
              <span>CPU inference engine</span>
              <span>Repository ↗</span>
            </div>
          </a>

          <a
            href="https://github.com/PStarH/commander-compensations"
            target="_blank"
            rel="noopener noreferrer"
            class="contrib-card"
          >
            <div class="contrib-top">
              <span class="contrib-name">@commander/compensations</span>
              <span class="contrib-role">Author</span>
            </div>
            <p>
              A companion package for Praetor sagas: pre-built compensations for Stripe, GitHub,
              Slack and other external writes. The package encodes the inverse action so a failed
              saga does not leave an unowned side effect.
            </p>
            <div class="contrib-foot">
              <span>TypeScript package</span>
              <span>Repository ↗</span>
            </div>
          </a>
        </div>
      </section>

      <section class="pending-section" aria-labelledby="pending-title">
        <div class="section-kicker" id="pending-title">In progress / not public</div>
        <ul>
          <li>
            <strong>Proofline repository</strong> — the build, suite and demo are local. Publication
            is pending path sanitization and checksum regeneration.
          </li>
          <li>
            <strong>pi-rsi artifact package</strong> — the audit and figures are local research
            artifacts. No public repository or dataset link exists yet.
          </li>
          <li>
            <strong>Unprompted audit branch</strong> — the public repository is at v0.4.0; the
            latest audit branch is local and not pushed.
          </li>
          <li>
            <strong>Three upstream reproductions</strong> — prepared in isolated copies, none
            submitted. Details are withheld pending responsible disclosure.
          </li>
        </ul>
      </section>

      <footer class="index-footer">
        <router-link to="/" class="back-link">← Home</router-link>
        <a href="https://github.com/PStarH" target="_blank" rel="noopener noreferrer" class="back-link">
          GitHub ↗
        </a>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.work-index {
  --ink: #14171a;
  --muted: #5d6872;
  --faint: #7b8792;
  --line: rgba(20, 23, 26, 0.14);
  --line-strong: rgba(20, 23, 26, 0.28);
  --surface: rgba(255, 255, 255, 0.62);
  --accent: #1d4ed8;
  --accent-soft: rgba(29, 78, 216, 0.08);
  color: var(--ink);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.work-index.is-dark {
  --ink: #f3f5f8;
  --muted: #aab4c0;
  --faint: #85919e;
  --line: rgba(255, 255, 255, 0.14);
  --line-strong: rgba(255, 255, 255, 0.28);
  --surface: rgba(255, 255, 255, 0.04);
  --accent: #8fb4ff;
  --accent-soft: rgba(143, 180, 255, 0.1);
}

.work-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 140px;
}

.index-hero {
  border-top: 1px solid var(--line-strong);
  padding-top: 28px;
  margin-bottom: 64px;
}

.eyebrow,
.section-kicker {
  color: var(--faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.index-hero h1 {
  margin: 26px 0 22px;
  max-width: 1040px;
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(42px, 7vw, 84px);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 0.98;
}

.index-lead {
  max-width: 780px;
  margin: 0;
  color: var(--ink);
  font-size: clamp(17px, 2vw, 21px);
  line-height: 1.6;
}

.index-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin-top: 26px;
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
}

.contract {
  margin-bottom: 64px;
}

.contract-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 14px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.contract-item {
  padding: 18px 20px 18px 0;
  border-right: 1px solid var(--line);
}

.contract-item:last-child {
  border-right: 0;
}

.contract-term {
  margin-bottom: 6px;
  color: var(--ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contract-item p {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.55;
}

.work-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.work-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.work-card:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  transform: translateY(-2px);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}

.card-index {
  color: var(--accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
}

.card-axis {
  color: var(--faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.work-card h2 {
  margin: 0 0 6px;
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(27px, 3vw, 38px);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.card-subtitle {
  margin: 0 0 14px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.4;
}

.card-summary {
  margin: 0 0 24px;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.65;
}

.card-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin-top: auto;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.card-metric {
  padding: 12px 10px 12px 0;
  border-right: 1px solid var(--line);
}

.card-metric:last-child {
  border-right: 0;
}

.card-metric-value {
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(19px, 2.4vw, 27px);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}

.card-metric-label {
  margin-top: 5px;
  color: var(--muted);
  font-size: 10.5px;
  line-height: 1.35;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.03em;
}

.read-more {
  color: var(--ink);
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0;
  white-space: nowrap;
}

.method-section,
.research-section,
.contrib-section {
  margin-top: 64px;
}

.contrib-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.contrib-card {
  display: flex;
  flex-direction: column;
  min-height: 190px;
  padding: 24px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.contrib-card:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  transform: translateY(-2px);
}

.contrib-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.contrib-name {
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.contrib-role {
  color: var(--faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contrib-card p {
  margin: 0;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.65;
}

.contrib-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 18px;
  color: var(--faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
}

.section-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 16px;
}

.section-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.work-card.is-method {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  column-gap: 40px;
}

.work-card.is-method .card-top,
.work-card.is-method h2,
.work-card.is-method .card-subtitle,
.work-card.is-method .card-summary {
  grid-column: 1;
}

.work-card.is-method .card-metrics,
.work-card.is-method .card-footer {
  grid-column: 2;
}

.work-card.is-method .card-metrics {
  grid-row: 1 / span 3;
  align-self: start;
  margin-top: 38px;
}

.work-card.is-method .card-footer {
  grid-row: 4;
}

.pending-section {
  margin-top: 64px;
  padding-top: 24px;
  border-top: 1px solid var(--line-strong);
}

.pending-section ul {
  max-width: 860px;
  margin: 16px 0 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.7;
}

.pending-section li {
  margin-bottom: 9px;
}

.pending-section strong {
  color: var(--ink);
}

.index-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 64px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.back-link {
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
}

.back-link:hover {
  color: var(--ink);
}

@media (max-width: 980px) {
  .contract-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .contract-item:nth-child(2) {
    border-right: 0;
  }

  .contract-item:nth-child(-n + 2) {
    border-bottom: 1px solid var(--line);
  }

  .work-card.is-method {
    display: flex;
  }

  .work-card.is-method .card-metrics {
    margin-top: auto;
  }
}

@media (max-width: 760px) {
  .work-shell {
    width: min(100% - 32px, 1180px);
    padding-top: 46px;
  }

  .work-list {
    grid-template-columns: 1fr;
  }

  .contrib-grid {
    grid-template-columns: 1fr;
  }

  .contract-grid {
    grid-template-columns: 1fr;
  }

  .contract-item {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .contract-item:last-child {
    border-bottom: 0;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .card-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .card-metric-value {
    font-size: 21px;
  }

  .index-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
