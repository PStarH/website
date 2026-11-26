<script setup>
import { computed, inject, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { getNextWork, getWorkBySlug, readingContract } from '@/data/work.js'

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
})

const isDarkMode = inject('isDarkMode', ref(true))
const work = computed(() => getWorkBySlug(props.slug))
const nextWork = computed(() => (work.value ? getNextWork(work.value.slug) : null))
const previousTitle = document.title

watchEffect(() => {
  if (work.value) {
    document.title = `${work.value.title} — Xinghan Pan`
  }
})

onMounted(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
})

onUnmounted(() => {
  document.title = previousTitle
})

function parseInline(text) {
  if (!text) return []
  const parts = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let cursor = 0
  let match

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push({ type: 'text', text: text.slice(cursor, match.index) })
    }

    const token = match[0]
    if (token.startsWith('**')) {
      parts.push({ type: 'strong', text: token.slice(2, -2) })
    } else {
      parts.push({ type: 'code', text: token.slice(1, -1) })
    }
    cursor = match.index + token.length
  }

  if (cursor < text.length) {
    parts.push({ type: 'text', text: text.slice(cursor) })
  }

  return parts
}

function barWidth(value, max) {
  if (!max) return 0
  return `${Math.max(1.5, Math.min(100, (value / max) * 100))}%`
}
</script>

<template>
  <article v-if="work" class="work-page" :class="{ 'is-dark': isDarkMode }">
    <div class="work-shell">
      <router-link to="/work" class="back-link">← Selected work</router-link>

      <header class="work-hero">
        <div class="eyebrow">
          <span class="eyebrow-index">{{ work.order }}</span>
          <span>{{ work.axis }}</span>
          <span class="eyebrow-sep">/</span>
          <span>{{ work.category }}</span>
        </div>

        <h1>{{ work.title }}</h1>
        <p class="subtitle">{{ work.subtitle }}</p>
        <p class="summary">{{ work.summary }}</p>

        <div class="metric-grid">
          <div v-for="metric in work.metrics" :key="metric.label" class="metric">
            <div class="metric-value">{{ metric.value }}</div>
            <div class="metric-label">{{ metric.label }}</div>
            <div v-if="metric.note" class="metric-note">{{ metric.note }}</div>
          </div>
        </div>

        <div v-if="work.links && work.links.length" class="hero-links">
          <template v-for="link in work.links" :key="link.label">
            <a
              v-if="link.href"
              :href="link.href"
              class="hero-link"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
            >
              {{ link.label }} <span aria-hidden="true">↗</span>
            </a>
            <span v-else class="hero-link is-disabled">
              {{ link.label }} <span class="pending">{{ link.note || 'pending' }}</span>
            </span>
          </template>
        </div>
      </header>

      <div class="work-body">
        <div class="work-main">
          <template v-for="(block, index) in work.sections" :key="index">
            <p v-if="block.type === 'lead'" class="lead">
              <template v-for="(part, partIndex) in parseInline(block.text)" :key="partIndex">
                <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                <span v-else>{{ part.text }}</span>
              </template>
            </p>

            <h2 v-else-if="block.type === 'heading'">{{ block.text }}</h2>

            <p v-else-if="block.type === 'paragraph'" class="body-text">
              <template v-for="(part, partIndex) in parseInline(block.text)" :key="partIndex">
                <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                <span v-else>{{ part.text }}</span>
              </template>
            </p>

            <ul v-else-if="block.type === 'bullets'" class="body-list">
              <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
                <template v-for="(part, partIndex) in parseInline(item)" :key="partIndex">
                  <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                  <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                  <span v-else>{{ part.text }}</span>
                </template>
              </li>
            </ul>

            <ol v-else-if="block.type === 'numbered'" class="body-list is-numbered">
              <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
                <template v-for="(part, partIndex) in parseInline(item)" :key="partIndex">
                  <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                  <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                  <span v-else>{{ part.text }}</span>
                </template>
              </li>
            </ol>

            <div v-else-if="block.type === 'table'" class="table-block">
              <div v-if="block.caption" class="block-caption">{{ block.caption }}</div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th
                        v-for="(column, columnIndex) in block.columns"
                        :key="column"
                        :class="{ 'is-right': block.align && block.align[columnIndex] === 'right' }"
                      >
                        {{ column }}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(row, rowIndex) in block.rows" :key="rowIndex">
                      <td
                        v-for="(cell, cellIndex) in row"
                        :key="cellIndex"
                        :class="{ 'is-right': block.align && block.align[cellIndex] === 'right' }"
                      >
                        <template v-for="(part, partIndex) in parseInline(cell)" :key="partIndex">
                          <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                          <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                          <span v-else>{{ part.text }}</span>
                        </template>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <figure v-else-if="block.type === 'figure'" class="figure">
              <div class="figure-frame">
                <img :src="block.src" :alt="block.alt" loading="lazy" decoding="async" />
              </div>
              <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
            </figure>

            <div v-else-if="block.type === 'bars'" class="bars-block">
              <div v-if="block.caption" class="block-caption">{{ block.caption }}</div>
              <div class="bars">
                <div v-for="item in block.items" :key="item.label" class="bar-row">
                  <div class="bar-label">{{ item.label }}</div>
                  <div class="bar-track">
                    <div class="bar-fill" :style="{ width: barWidth(item.value, block.max) }"></div>
                  </div>
                  <div class="bar-value">{{ item.display }}</div>
                </div>
              </div>
              <p v-if="block.note" class="block-note">{{ block.note }}</p>
            </div>

            <aside v-else-if="block.type === 'callout'" class="callout">
              <div class="callout-title">{{ block.title }}</div>
              <p>
                <template v-for="(part, partIndex) in parseInline(block.text)" :key="partIndex">
                  <strong v-if="part.type === 'strong'">{{ part.text }}</strong>
                  <code v-else-if="part.type === 'code'">{{ part.text }}</code>
                  <span v-else>{{ part.text }}</span>
                </template>
              </p>
            </aside>
          </template>
        </div>

        <aside class="work-side">
          <div class="side-card">
            <div class="side-label">Status</div>
            <p class="side-status">{{ work.status }}</p>
            <div class="side-label">Period</div>
            <p>{{ work.period }}</p>
            <div class="side-label">Stack</div>
            <div class="stack-list">
              <span v-for="item in work.stack" :key="item">{{ item }}</span>
            </div>
          </div>

          <div class="side-card">
            <div class="side-label">Thesis</div>
            <p class="side-thesis">{{ work.thesis }}</p>
          </div>

          <div class="side-card">
            <div class="side-label">Reading contract</div>
            <dl class="contract-list">
              <template v-for="item in readingContract" :key="item.term">
                <dt>{{ item.term }}</dt>
                <dd>{{ item.text }}</dd>
              </template>
            </dl>
          </div>
        </aside>
      </div>

      <nav v-if="nextWork" class="work-next" aria-label="Next case">
        <div>
          <div class="side-label">Next</div>
          <div class="next-title">{{ nextWork.title }}</div>
        </div>
        <router-link :to="`/work/${nextWork.slug}`" class="next-link">
          Read case <span aria-hidden="true">→</span>
        </router-link>
      </nav>
    </div>
  </article>

  <div v-else class="work-page is-empty" :class="{ 'is-dark': isDarkMode }">
    <div class="work-shell">
      <router-link to="/work" class="back-link">← Selected work</router-link>
      <h1>Case not found</h1>
      <p class="body-text">The requested case study does not exist.</p>
    </div>
  </div>
</template>

<style scoped>
.work-page {
  --ink: #14171a;
  --muted: #5d6872;
  --faint: #7b8792;
  --line: rgba(20, 23, 26, 0.14);
  --line-strong: rgba(20, 23, 26, 0.28);
  --surface: rgba(255, 255, 255, 0.66);
  --surface-strong: rgba(255, 255, 255, 0.9);
  --accent: #1d4ed8;
  --accent-soft: rgba(29, 78, 216, 0.09);
  --code-bg: rgba(20, 23, 26, 0.06);
  color: var(--ink);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.work-page.is-dark {
  --ink: #f3f5f8;
  --muted: #aab4c0;
  --faint: #85919e;
  --line: rgba(255, 255, 255, 0.14);
  --line-strong: rgba(255, 255, 255, 0.28);
  --surface: rgba(255, 255, 255, 0.04);
  --surface-strong: rgba(255, 255, 255, 0.07);
  --accent: #8fb4ff;
  --accent-soft: rgba(143, 180, 255, 0.1);
  --code-bg: rgba(255, 255, 255, 0.08);
}

.work-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 140px;
}

.back-link {
  display: inline-block;
  margin-bottom: 42px;
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
}

.back-link:hover {
  color: var(--ink);
}

.work-hero {
  border-top: 1px solid var(--line-strong);
  padding-top: 28px;
  margin-bottom: 64px;
}

.eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.eyebrow-index {
  color: var(--accent);
}

.eyebrow-sep {
  color: var(--faint);
}

.work-hero h1 {
  margin: 26px 0 12px;
  max-width: 980px;
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(42px, 7vw, 88px);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 0.98;
}

.subtitle {
  margin: 0 0 22px;
  max-width: 760px;
  color: var(--muted);
  font-size: clamp(18px, 2.1vw, 25px);
  line-height: 1.35;
}

.summary {
  max-width: 760px;
  margin: 0 0 38px;
  color: var(--ink);
  font-size: 17px;
  line-height: 1.65;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.metric {
  padding: 22px 22px 20px 0;
  border-right: 1px solid var(--line);
}

.metric:last-child {
  border-right: 0;
}

.metric-value {
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}

.metric-label {
  margin-top: 9px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
}

.metric-note {
  margin-top: 5px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.4;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.hero-link {
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  padding: 9px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.hero-link:hover {
  background: var(--accent-soft);
  border-color: var(--accent);
}

.hero-link.is-disabled {
  color: var(--muted);
  cursor: default;
}

.pending {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.work-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 64px;
  align-items: start;
}

.work-main {
  min-width: 0;
}

.lead {
  margin: 0 0 34px;
  font-size: clamp(19px, 2.1vw, 23px);
  line-height: 1.55;
  letter-spacing: -0.012em;
}

.work-main h2 {
  margin: 56px 0 16px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(22px, 2.6vw, 31px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.body-text {
  margin: 0 0 18px;
  color: var(--ink);
  font-size: 16px;
  line-height: 1.75;
}

.lead strong,
.body-text strong,
.body-list strong {
  font-weight: 700;
}

.work-main code,
.callout code {
  padding: 0.12em 0.35em;
  border-radius: 4px;
  background: var(--code-bg);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.88em;
}

.body-list {
  margin: 0 0 22px;
  padding-left: 20px;
  color: var(--ink);
  font-size: 15.5px;
  line-height: 1.7;
}

.body-list li {
  margin-bottom: 9px;
  padding-left: 4px;
}

.body-list.is-numbered {
  padding-left: 22px;
}

.table-block,
.bars-block {
  margin: 30px 0 34px;
}

.block-caption {
  margin-bottom: 10px;
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.06em;
  line-height: 1.5;
  text-transform: uppercase;
}

.table-wrap {
  overflow-x: auto;
  border-top: 1px solid var(--line-strong);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.5;
}

th,
td {
  padding: 12px 14px 12px 0;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
}

th {
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

td {
  color: var(--ink);
}

th.is-right,
td.is-right {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.figure {
  margin: 32px 0 36px;
}

.figure-frame {
  padding: 14px;
  border: 1px solid var(--line);
  background: #ffffff;
}

.figure-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.figure figcaption {
  margin-top: 10px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.55;
}

.bars {
  display: grid;
  gap: 14px;
}

.bar-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr) 96px;
  gap: 14px;
  align-items: center;
}

.bar-label {
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.bar-track {
  height: 14px;
  background: var(--code-bg);
  border-radius: 2px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
}

.bar-value {
  color: var(--ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  text-align: right;
  white-space: nowrap;
}

.block-note {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.55;
}

.callout {
  margin: 34px 0;
  padding: 22px 24px;
  border-left: 3px solid var(--accent);
  background: var(--accent-soft);
}

.callout-title {
  margin-bottom: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.callout p {
  margin: 0;
  color: var(--ink);
  font-size: 14.5px;
  line-height: 1.7;
}

.work-side {
  position: sticky;
  top: 96px;
  display: grid;
  gap: 16px;
}

.side-card {
  padding: 18px;
  border: 1px solid var(--line);
  background: var(--surface);
}

.side-label {
  margin-bottom: 7px;
  color: var(--faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.side-card p {
  margin: 0 0 18px;
  color: var(--ink);
  font-size: 13px;
  line-height: 1.55;
}

.side-card p:last-child {
  margin-bottom: 0;
}

.side-status {
  font-weight: 600;
}

.side-thesis {
  font-size: 14px !important;
  line-height: 1.6 !important;
}

.stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stack-list span {
  padding: 4px 7px;
  border: 1px solid var(--line);
  color: var(--muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
}

.contract-list {
  margin: 0;
}

.contract-list dt {
  margin-top: 10px;
  color: var(--ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.contract-list dt:first-child {
  margin-top: 0;
}

.contract-list dd {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}

.work-next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 84px;
  padding-top: 24px;
  border-top: 1px solid var(--line-strong);
}

.next-title {
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.next-link {
  flex: 0 0 auto;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.next-link:hover {
  color: var(--accent);
}

.is-empty h1 {
  margin-top: 0;
}

@media (max-width: 980px) {
  .work-body {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .work-side {
    position: static;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .work-side .side-card:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 720px) {
  .work-shell {
    width: min(100% - 32px, 1180px);
    padding-top: 46px;
  }

  .back-link {
    margin-bottom: 30px;
  }

  .metric-grid {
    grid-template-columns: 1fr;
  }

  .metric {
    padding: 18px 0;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .metric:last-child {
    border-bottom: 0;
  }

  .work-side {
    grid-template-columns: 1fr;
  }

  .bar-row {
    grid-template-columns: 96px minmax(0, 1fr);
  }

  .bar-value {
    grid-column: 2;
    text-align: left;
  }

  .work-next {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
