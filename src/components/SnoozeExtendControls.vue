<template>
  <div class="controls">
    <button class="btn btn-snooze" @click="store.snoozeBreak(5)">
      <span class="btn-icon">😴</span>
      <span>
        <span class="btn-main">Snooze</span>
        <span class="btn-sub">5 more minutes</span>
      </span>
    </button>

    <button class="btn btn-extend" @click="store.extendBreak(5)">
      <span class="btn-icon">➕</span>
      <span>
        <span class="btn-main">Extend</span>
        <span class="btn-sub">+5 minutes</span>
      </span>
    </button>

    <button class="btn btn-dismiss" @click="store.dismissBreak()">
      <span class="btn-icon">✓</span>
      <span>
        <span class="btn-main">Done</span>
        <span class="btn-sub">End break now</span>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useBreakStore } from '../stores/breakStore'
const store = useBreakStore()
</script>

<style scoped>
.controls {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
}

.btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  border-radius: 14px;
  border: 1px solid transparent;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;
  min-width: 130px;
}

.btn-icon {
  font-size: 1.3rem;
  line-height: 1;
}

.btn-main {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #f1f5f9;
}

.btn-sub {
  display: block;
  font-size: 0.65rem;
  color: #64748b;
  margin-top: 1px;
}

.btn-snooze {
  background: rgba(124, 58, 237, 0.1);
  border-color: rgba(124, 58, 237, 0.25);
}

.btn-snooze:hover {
  background: rgba(124, 58, 237, 0.18);
  border-color: rgba(124, 58, 237, 0.4);
  transform: translateY(-1px);
}

.btn-extend {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.2);
}

.btn-extend:hover {
  background: rgba(245, 158, 11, 0.15);
  border-color: rgba(245, 158, 11, 0.35);
  transform: translateY(-1px);
}

.btn-dismiss {
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.2);
}

.btn-dismiss:hover {
  background: rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.35);
  transform: translateY(-1px);
}

.btn:active {
  transform: scale(0.97);
}
</style>
