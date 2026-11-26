<script setup>
import { inject, ref } from 'vue'
import { flagshipWork } from '@/data/work.js'

const isDarkMode = inject('isDarkMode', ref(true))
</script>

<template>
  <section class="selected-work-section" :class="{ 'is-dark': isDarkMode }">
    <div class="selected-shell">
      <div class="selected-head">
        <div>
          <div class="selected-kicker">Selected work</div>
          <h2>Four systems. Measured boundaries.</h2>
          <p>
            External side effects, local runtime boundaries, evaluation contracts and replayable
            evidence. Every case states what was measured and where the claim stops.
          </p>
        </div>
        <router-link to="/work" class="selected-all">
          All cases <span aria-hidden="true">→</span>
        </router-link>
      </div>

      <div class="selected-grid">
        <router-link
          v-for="item in flagshipWork"
          :key="item.slug"
          :to="`/work/${item.slug}`"
          class="selected-card"
        >
          <div class="selected-top">
            <span class="selected-index">{{ item.order }}</span>
            <span class="selected-axis">{{ item.axis }}</span>
          </div>

          <h3>{{ item.title }}</h3>
          <p class="selected-subtitle">{{ item.subtitle }}</p>

          <div class="selected-metrics">
            <div v-for="metric in item.metrics.slice(0, 2)" :key="metric.label" class="selected-metric">
              <div class="selected-metric-value">{{ metric.value }}</div>
              <div class="selected-metric-label">{{ metric.label }}</div>
            </div>
          </div>

          <div class="selected-foot">
            <span>{{ item.status }}</span>
            <span class="selected-read">Read <span aria-hidden="true">→</span></span>
          </div>
        </router-link>
      </div>

      <div class="selected-note">
        <span>Also on the site</span>
        <span>QBank release gate · 64 candidates, 57 exact discrepancies, 0 gold</span>
        <router-link to="/work/qbank-gate">Method note →</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.selected-work-section {
  --sw-ink: #14171a;
  --sw-muted: #5d6872;
  --sw-faint: #7b8792;
  --sw-line: rgba(20, 23, 26, 0.14);
  --sw-line-strong: rgba(20, 23, 26, 0.26);
  --sw-surface: rgba(255, 255, 255, 0.6);
  --sw-accent: #1d4ed8;
  --sw-accent-soft: rgba(29, 78, 216, 0.08);
  width: 100%;
  padding: 96px 0 72px;
  color: var(--sw-ink);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.selected-work-section.is-dark {
  --sw-ink: #f3f5f8;
  --sw-muted: #aab4c0;
  --sw-faint: #85919e;
  --sw-line: rgba(255, 255, 255, 0.14);
  --sw-line-strong: rgba(255, 255, 255, 0.26);
  --sw-surface: rgba(255, 255, 255, 0.04);
  --sw-accent: #8fb4ff;
  --sw-accent-soft: rgba(143, 180, 255, 0.09);
}

.selected-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
}

.selected-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--sw-line-strong);
  margin-bottom: 30px;
}

.selected-kicker {
  margin-bottom: 12px;
  color: var(--sw-faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.selected-head h2 {
  margin: 0 0 12px;
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: clamp(34px, 5vw, 58px);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1;
}

.selected-head p {
  max-width: 620px;
  margin: 0;
  color: var(--sw-muted);
  font-size: 14.5px;
  line-height: 1.6;
}

.selected-all {
  flex: 0 0 auto;
  padding-bottom: 4px;
  color: var(--sw-ink);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.selected-all:hover {
  color: var(--sw-accent);
}

.selected-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.selected-card {
  display: flex;
  flex-direction: column;
  min-height: 300px;
  padding: 20px;
  border: 1px solid var(--sw-line);
  background: var(--sw-surface);
  color: var(--sw-ink);
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.selected-card:hover {
  border-color: var(--sw-accent);
  background: var(--sw-accent-soft);
  transform: translateY(-2px);
}

.selected-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.selected-index {
  color: var(--sw-accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
}

.selected-axis {
  color: var(--sw-faint);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.selected-card h3 {
  margin: 0 0 6px;
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.selected-subtitle {
  margin: 0 0 18px;
  color: var(--sw-muted);
  font-size: 12.5px;
  line-height: 1.45;
}

.selected-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0;
  margin-top: auto;
  border-top: 1px solid var(--sw-line);
  border-bottom: 1px solid var(--sw-line);
}

.selected-metric {
  padding: 11px 8px 11px 0;
  border-right: 1px solid var(--sw-line);
}

.selected-metric:last-child {
  border-right: 0;
}

.selected-metric-value {
  font-family: 'Montserrat', 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}

.selected-metric-label {
  margin-top: 5px;
  color: var(--sw-muted);
  font-size: 9.5px;
  line-height: 1.35;
}

.selected-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 14px;
  color: var(--sw-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9px;
  letter-spacing: 0.03em;
}

.selected-read {
  color: var(--sw-ink);
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0;
  white-space: nowrap;
}

.selected-note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--sw-line);
  color: var(--sw-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.03em;
}

.selected-note span:first-child {
  color: var(--sw-faint);
  text-transform: uppercase;
}

.selected-note a {
  margin-left: auto;
  color: var(--sw-ink);
  text-decoration: none;
}

.selected-note a:hover {
  color: var(--sw-accent);
}

@media (max-width: 1080px) {
  .selected-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .selected-work-section {
    padding-top: 64px;
  }

  .selected-shell {
    width: min(100% - 32px, 1180px);
  }

  .selected-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }

  .selected-grid {
    grid-template-columns: 1fr;
  }

  .selected-card {
    min-height: 0;
  }

  .selected-note a {
    margin-left: 0;
  }
}
</style>
