<template>
  <div class="app">
    <FullscreenBreakOverlay v-if="store.isBreakActive" />
    <div class="dashboard" :class="{ 'dashboard--blurred': store.isBreakActive }">
      <header class="app-header">
        <div class="logo-row">
          <span class="logo-pulse"></span>
          <span class="logo-name">BreakFlow</span>
        </div>
        <p class="tagline">Mindful breaks &mdash; peak performance</p>
      </header>
      <BreakSetupForm />
    </div>
    <MiniTimerWidget />
  </div>
</template>

<script setup lang="ts">
import { useBreakStore } from './stores/breakStore'
import BreakSetupForm from './components/BreakSetupForm.vue'
import MiniTimerWidget from './components/MiniTimerWidget.vue'
import FullscreenBreakOverlay from './components/FullscreenBreakOverlay.vue'

const store = useBreakStore()
</script>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: #09090f;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #f1f5f9;
  min-height: 100vh;
}
</style>

<style scoped>
.app {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 15% 15%, rgba(124, 58, 237, 0.07) 0%, transparent 55%),
    radial-gradient(ellipse at 85% 85%, rgba(245, 158, 11, 0.06) 0%, transparent 55%),
    #09090f;
}

.dashboard {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  transition: filter 0.4s ease;
}

.dashboard--blurred {
  filter: blur(6px);
  pointer-events: none;
  user-select: none;
}

.app-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.logo-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.logo-pulse {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 14px #f59e0b, 0 0 28px rgba(245, 158, 11, 0.45);
  animation: glow-pulse 2.2s ease-in-out infinite;
}

@keyframes glow-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: 0.6; }
}

.logo-name {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, #f8fafc 30%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.tagline {
  color: #475569;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
</style>
