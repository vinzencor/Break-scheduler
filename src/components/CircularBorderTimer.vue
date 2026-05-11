<template>
  <div class="circular-timer" :style="{ width: size + 'px', height: size + 'px' }">
    <svg class="ring-svg" :viewBox="`0 0 ${size} ${size}`">
      <!-- Track ring -->
      <circle
        class="ring-track"
        :cx="size/2" :cy="size/2" :r="radius"
      />
      <!-- Progress ring -->
      <circle
        class="ring-progress"
        :cx="size/2" :cy="size/2" :r="radius"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
      />
    </svg>
    <div class="inner">
      <div class="inner-time" :style="{ fontSize: size * 0.16 + 'px' }">{{ formattedTime }}</div>
      <div class="inner-label">remaining</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  progress: number        // 0 (done) → 1 (full)
  formattedTime: string
  size?: number           // diameter in px
}>(), {
  size: 200
})

const STROKE = 10
const radius = computed(() => props.size / 2 - STROKE)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => circumference.value * (1 - props.progress))
</script>

<style scoped>
.circular-timer {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ring-svg {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

.ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.05);
  stroke-width: 10;
}

.ring-progress {
  fill: none;
  stroke: #f59e0b;
  stroke-width: 10;
  stroke-linecap: round;
  filter: drop-shadow(0 0 10px rgba(245, 158, 11, 0.8));
  transition: stroke-dashoffset 1s linear;
}

.inner {
  position: relative;
  text-align: center;
}

.inner-time {
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.inner-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #475569;
  margin-top: 0.35rem;
}
</style>
