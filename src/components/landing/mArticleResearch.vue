<template>
  <div class="article-research-section-mobile">
    <h2 :style="gradientStyle">Articles & Research</h2>
    <n-space vertical size="large">
      <div
        v-for="item in items"
        :key="item.title"
        class="article-card-mobile"
        role="link"
        tabindex="0"
        :style="{ cursor: 'pointer' }"
        @click="open(item)"
        @keydown.enter="open(item)"
        @keydown.space.prevent="open(item)"
      >
        <div class="article-header-mobile">
          <div class="article-title-mobile"><b>{{ item.title }}</b></div>
          <div class="article-date-mobile">{{ item.type === 'paper' ? 'Paper' : 'Article' }}</div>
        </div>
        <div class="article-content-mobile">
          <n-text :depth="3">{{ item.description }}</n-text>
        </div>
        <div class="article-tags-mobile">
          <n-tag :type="item.external ? 'info' : 'success'" size="small">
            {{ item.external ? 'External' : 'On this site' }}
          </n-tag>
        </div>
      </div>
    </n-space>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { articlesAndPapers } from '@/data/articlesAndPapers.js'

const router = useRouter()
const items = computed(() => articlesAndPapers.slice(0, 6))

const gradientStyle = computed(() => ({
  background: 'linear-gradient(90deg, #008CFF, #FF4D6D)',
  'background-clip': 'text',
  '-webkit-background-clip': 'text',
  color: 'transparent',
  '-webkit-text-fill-color': 'transparent'
}))

function open(item) {
  if (!item.url) return
  if (item.external) {
    window.open(item.url, '_blank', 'noopener,noreferrer')
  } else {
    router.push(item.url)
  }
}
</script>

<style scoped>
.article-research-section-mobile {
  margin-bottom: 48px;
  padding: 0 16px;
}

.article-research-section-mobile h2 {
  font-size: 24px;
  margin-bottom: 20px;
  font-weight: 700;
  text-align: center;
}

.article-card-mobile {
  border-radius: 12px;
  padding: 16px;
  background: var(--n-card-color);
  border: 1px solid var(--n-border-color);
  transition: all 0.3s ease;
}

.article-card-mobile:active {
  transform: scale(0.98);
  box-shadow: 0 4px 16px rgba(0, 140, 255, 0.15);
}

.article-header-mobile {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  gap: 8px;
}

.article-title-mobile {
  font-size: 16px;
  color: var(--n-text-color);
  flex: 1;
  line-height: 1.4;
}

.article-date-mobile {
  font-size: 12px;
  color: var(--n-text-color-disabled);
  font-weight: 500;
  white-space: nowrap;
}

.article-content-mobile {
  margin-bottom: 12px;
  line-height: 1.5;
  font-size: 14px;
}

.article-tags-mobile {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

@media (hover: none) and (pointer: coarse) {
  .article-card-mobile:hover {
    transform: none;
    box-shadow: none;
  }
}
</style>
