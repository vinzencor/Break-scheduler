<template>
  <div class="widget" :class="{ 'widget--mini': isMini, 'widget--running': store.isRunning }">
    <!-- Mini (sticky note) view -->
    <template v-if="isMini">
      <div class="mini-content" @click="isMini = false" title="Click to expand">
        <span class="mini-dot" :class="{ 'mini-dot--break': store.isBreakActive }"></span>
        <span class="mini-time">{{ store.isRunning ? (store.isBreakActive ? store.formattedBreak : store.formattedInterval) : '--:--' }}</span>
      </div>
    </template>

    <!-- Expanded view -->
    <template v-else>
      <div class="widget-header">
        <span class="widget-label">{{ store.isBreakActive ? '🛑 Break' : '⏱ Next Break' }}</span>
        <button class="minimize-btn" @click="isMini = true" title="Minimize">▬</button>
      </div>
      <div class="widget-time">
        {{ store.isRunning ? (store.isBreakActive ? store.formattedBreak : store.formattedInterval) : '--:--' }}
      </div>
      <div class="widget-sub" v-if="!store.isRunning">
        Not running — start a session above
      </div>
      <div class="widget-sub" v-else-if="store.isBreakActive">
        Break ends in {{ store.formattedBreak }}
      </div>
      <div class="widget-sub" v-else>
        {{ store.breakDuration }}m break every {{ store.breakInterval }}m
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBreakStore } from '../stores/breakStore'

const store = useBreakStore()
const isMini = ref(false)
</script>

<style scoped>
.widget {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 100;
  background: rgba(15, 15, 25, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  min-width: 160px;
  padding: 1rem;
}

.widget--mini {
  min-width: 0;
  width: 80px;
  height: 80px;
  border-radius: 14px;
  padding: 0;
  cursor: pointer;
  border-color: rgba(245, 158, 11, 0.2);
}

.widget--running {
  border-color: rgba(245, 158, 11, 0.25);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(245, 158, 11, 0.1);
}

/* Mini view */
.mini-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
}

.mini-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
  animation: blink 1.4s ease-in-out infinite;
}

.mini-dot--break {
  background: #ef4444;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.mini-time {
  font-size: 0.85rem;
  font-weight: 700;
  color: #f1f5f9;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

/* Expanded view */
.widget-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.widget-label {
  font-size: 0.7rem;
  font-weight: 700;
  color: #f59e0b;
  text-transform: uppercase;
  letter-spacing: 0.07em;
}

.minimize-btn {
  background: none;
  border: none;
  color: #475569;
  cursor: pointer;
  font-size: 0.6rem;
  padding: 2px 4px;
  border-radius: 4px;
  line-height: 1;
  transition: color 0.2s;
}

.minimize-btn:hover {
  color: #94a3b8;
}

.widget-time {
  font-size: 1.75rem;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  margin-bottom: 0.4rem;
}

.widget-sub {
  font-size: 0.68rem;
  color: #475569;
  line-height: 1.3;
}
</style>
