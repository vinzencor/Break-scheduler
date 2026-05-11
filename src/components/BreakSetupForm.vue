<template>
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">Configure Your Session</h2>
      <p class="card-sub">Set how long your breaks are and how often you want them.</p>
    </div>

    <div class="fields">
      <div class="field">
        <label class="field-label">
          <span class="field-icon">☕</span>
          Break Duration
        </label>
        <div class="input-row">
          <input
            type="number"
            v-model.number="store.breakDuration"
            :disabled="store.isRunning"
            min="1"
            max="60"
            class="field-input"
          />
          <span class="field-unit">min</span>
        </div>
        <p class="field-hint">How long each break lasts</p>
      </div>

      <div class="field">
        <label class="field-label">
          <span class="field-icon">⏱</span>
          Work Interval
        </label>
        <div class="input-row">
          <input
            type="number"
            v-model.number="store.breakInterval"
            :disabled="store.isRunning"
            min="1"
            max="180"
            class="field-input"
          />
          <span class="field-unit">min</span>
        </div>
        <p class="field-hint">Time between breaks</p>
      </div>
    </div>

    <div class="status-row" v-if="store.isRunning">
      <div class="status-badge">
        <span class="status-dot"></span>
        Active
      </div>
      <span class="status-text">Next break in <strong>{{ store.formattedInterval }}</strong></span>
    </div>

    <div class="actions">
      <button v-if="!store.isRunning" class="btn btn-start" @click="store.startSession()">
        <span>▶</span> Start Session
      </button>
      <button v-else class="btn btn-stop" @click="store.stopSession()">
        <span>■</span> Stop Session
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBreakStore } from '../stores/breakStore'
const store = useBreakStore()
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 2rem;
  width: 100%;
  max-width: 460px;
  backdrop-filter: blur(10px);
}

.card-header {
  margin-bottom: 2rem;
  text-align: center;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 0.4rem;
}

.card-sub {
  font-size: 0.8rem;
  color: #475569;
}

.fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.field-icon {
  font-size: 0.85rem;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 0.5rem 0.75rem;
  transition: border-color 0.2s;
}

.input-row:focus-within {
  border-color: rgba(245, 158, 11, 0.5);
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.08);
}

.field-input {
  background: transparent;
  border: none;
  outline: none;
  color: #f1f5f9;
  font-size: 1.25rem;
  font-weight: 600;
  width: 100%;
  min-width: 0;
}

.field-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.field-input[type=number]::-webkit-inner-spin-button,
.field-input[type=number]::-webkit-outer-spin-button {
  opacity: 0.3;
}

.field-unit {
  font-size: 0.75rem;
  color: #475569;
  white-space: nowrap;
}

.field-hint {
  font-size: 0.7rem;
  color: #334155;
}

.status-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(245, 158, 11, 0.06);
  border: 1px solid rgba(245, 158, 11, 0.15);
  border-radius: 10px;
  padding: 0.6rem 1rem;
  margin-bottom: 1.5rem;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: #f59e0b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
  animation: blink 1.2s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

.status-text {
  font-size: 0.8rem;
  color: #94a3b8;
}

.status-text strong {
  color: #f1f5f9;
  font-variant-numeric: tabular-nums;
}

.actions {
  display: flex;
  justify-content: center;
}

.btn {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
  justify-content: center;
}

.btn-start {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #0a0a0f;
  box-shadow: 0 4px 20px rgba(245, 158, 11, 0.3);
}

.btn-start:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 28px rgba(245, 158, 11, 0.45);
}

.btn-stop {
  background: rgba(239, 68, 68, 0.12);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.25);
}

.btn-stop:hover {
  background: rgba(239, 68, 68, 0.2);
}

.btn:active {
  transform: scale(0.98);
}
</style>
