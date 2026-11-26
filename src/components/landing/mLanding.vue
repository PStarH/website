<script setup>
import { ref, onMounted, computed, inject } from 'vue'
import { ArrowRight, ChevronRight } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import SelectedWork from './SelectedWork.vue'
import mArticleResearch from './mArticleResearch.vue'
import mAwards from './mAwards.vue'

const router = useRouter()
const roles = ref(['Systems Engineer', 'Evaluation Researcher', 'Security Auditor', 'Local-first Builder'])
const currentRoleIndex = ref(0)
const typedText = ref('')
const showCursor = ref(true)
const isDarkMode = inject('isDarkMode', ref(true))

const skills = [
  { name: 'Agent systems', type: 'info', icon: 'code' },
  { name: 'Evaluation', type: 'success', icon: 'brain' },
  { name: 'Security', type: 'warning', icon: 'bar-chart' },
  { name: 'Local-first', type: 'primary', icon: 'code' },
]

onMounted(() => {
  typeNextRole()
  setInterval(() => {
    showCursor.value = !showCursor.value
  }, 500)
})

function typeNextRole() {
  const role = roles.value[currentRoleIndex.value]
  let charIndex = 0

  const typingInterval = setInterval(() => {
    if (charIndex < role.length) {
      typedText.value += role[charIndex]
      charIndex++
    } else {
      clearInterval(typingInterval)
      setTimeout(() => {
        eraseRole()
      }, 2000)
    }
  }, 100)
}

function eraseRole() {
  const eraseInterval = setInterval(() => {
    if (typedText.value.length > 0) {
      typedText.value = typedText.value.slice(0, -1)
    } else {
      clearInterval(eraseInterval)
      currentRoleIndex.value = (currentRoleIndex.value + 1) % roles.value.length
      setTimeout(() => {
        typeNextRole()
      }, 500)
    }
  }, 50)
}

const gradientStyle = computed(() => ({
  background: 'linear-gradient(90deg, #008CFF, #FF4D6D)',
  '-webkit-background-clip': 'text',
  '-webkit-text-fill-color': 'transparent',
}))
</script>

<template>
  <div class="homepage">
    <n-grid :cols="1">
      <n-gi>
        <div class="intro">
          <h1 class="name" :style="gradientStyle">Hello, I'm Xinghan Pan!</h1>
          <n-flex :justify="'center'">
            <n-avatar :size="289" :src="`/website/images/landingAvatar.jpg`" round class="avatar" />
          </n-flex>
          <n-divider />
          <div class="role-container">
            <span class="role">I'm a </span>
            <span class="typed-role">{{ typedText }}<span class="cursor"
                :class="{ 'cursor-visible': showCursor }">|</span></span>
          </div>
          <p class="description">
            I build and audit local-first AI agent systems. My work sits at the boundary between
            agent runtimes, external side effects, and evaluation: make the boundary explicit,
            attach evidence, and report what failed.
          </p>
          <div class="hero-proof">
            <span><strong>573</strong> agent trials audited</span>
            <span><strong>1,539</strong> tests passing</span>
            <span><strong>130</strong> recovery assertions</span>
          </div>
          <div class="hero-actions">
            <button class="hero-cta is-primary" @click="router.push('/work')">
              Selected work
              <ArrowRight :size="16" />
            </button>
            <button class="hero-cta" @click="router.push('/work/pi-rsi-harness')">
              Read the harness audit
            </button>
          </div>
          <div class="skills">
            <n-tag v-for="skill in skills" :key="skill.name" :type="skill.type" class="skill-tag">
              <template #icon>
                <n-icon :component="ChevronRight" />
              </template>
              {{ skill.name }}
            </n-tag>
          </div>
        </div>
      </n-gi>
    </n-grid>
    <SelectedWork />
    <n-divider />
    <div class="projects-section">
      <h2 :style="gradientStyle">Projects I've Worked On</h2>
      <n-grid :cols="1" :x-gap="24" :y-gap="24">
        <n-gi>
          <div class="projectsCard" @click="router.push({ name: 'project' })">
            <div class="project-title"><b>Explained Algorithms</b></div>
            <div>
              <n-text :depth="3">
                Using real-life examples and actual Leetcode problems, I explain the algorithms and data structures in a
                way
                that is easy to understand and remember with implementation of the algorithm that can be viewed by the
                user
                visually.
              </n-text>
            </div>
          </div>
        </n-gi>
      </n-grid>
    </div>
    <n-divider />
    <mAwards />
    <n-divider />
    <mArticleResearch />
  </div>
</template>

<style scoped>
.homepage {
  padding: 48px 24px;
  max-width: 1080px;
  margin: 24px 0;
  flex: 1;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

.intro {
  margin-bottom: 48px;
}

.name {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 16px;
}

.role-container {
  font-size: 24px;
  margin-bottom: 24px;
}

.role {
  color: v-bind("isDarkMode ? '#9E9E9E' : '#666666'");
}

.typed-role {
  font-weight: bold;
  color: #008CFF;
}

.cursor {
  display: inline-block;
  width: 2px;
  background-color: #008CFF;
  animation: blink 0.7s infinite;
}

.cursor-visible {
  opacity: 1;
}

@keyframes blink {
  0% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

.description {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 18px;
  color: v-bind("isDarkMode ? '#E0E0E0' : '#333333'");
}

.hero-proof {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0 0 18px;
  color: v-bind("isDarkMode ? '#9E9E9E' : '#666666'");
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.03em;
}

.hero-proof strong {
  color: #008CFF;
  font-size: 13px;
  font-weight: 700;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid v-bind("isDarkMode ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.18)'");
  border-radius: 999px;
  background: transparent;
  color: v-bind("isDarkMode ? '#F0F0F0' : '#1A1A1A'");
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.hero-cta:hover {
  border-color: #008CFF;
  color: #008CFF;
}

.hero-cta.is-primary {
  border-color: #008CFF;
  background: #008CFF;
  color: #ffffff;
}

.hero-cta.is-primary:hover {
  background: #0070d6;
  color: #ffffff;
}

.skills {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

.skill-tag {
  font-size: 14px;
}

.avatar {
  transition: transform 0.3s ease-in-out;
}

.avatar:hover {
  transform: scale(1.05);
}

.projects-section {
  margin-top: 32px;
}

.projects-section h2 {
  font-size: 32px;
  margin-bottom: 24px;
}

.project-card {
  cursor: pointer;
  transition: all 0.3s;
  background-color: v-bind("isDarkMode ? 'rgba(45, 45, 68, 0.8)' : 'rgba(255, 255, 255, 0.8)'");
  backdrop-filter: blur(10px);
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: v-bind("isDarkMode ? '0 4px 12px rgba(255, 255, 255, 0.1)' : '0 4px 12px rgba(0, 0, 0, 0.1)'");
}

@media (max-width: 768px) {
  .homepage {
    padding: 24px 16px;
  }

  .name {
    font-size: 36px;
  }

  .role-container {
    font-size: 20px;
  }

  .description {
    font-size: 16px;
  }

  .hero-proof {
    gap: 4px 12px;
    font-size: 10px;
  }

  .hero-cta {
    padding: 8px 12px;
    font-size: 12px;
  }

  .skills {
    flex-wrap: wrap;
  }

  .projects-section h2 {
    font-size: 28px;
  }
}
</style>
