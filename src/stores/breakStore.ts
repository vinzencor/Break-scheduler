import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission()
  }
}

function fireNotification() {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('⏰ Break Time!', {
      body: 'Step away & recharge. Your break has started.',
      icon: '/icon-512.png',
      requireInteraction: true,
    })
  }
}

function playBreakSound() {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioCtx.createOscillator()
    const gainNode = audioCtx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioCtx.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.5)

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5)

    oscillator.start()
    oscillator.stop(audioCtx.currentTime + 0.5)
  } catch (e) {
    console.error('Audio play failed', e)
  }
}

function enterFullscreen() {
  const el = document.documentElement
  if (el.requestFullscreen) el.requestFullscreen()
  else if ((el as any).webkitRequestFullscreen) (el as any).webkitRequestFullscreen()
}

function exitFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen?.()
  }
}

export const useBreakStore = defineStore('break', () => {
  const breakDuration = ref(5)   // minutes
  const breakInterval = ref(25)  // minutes
  const intervalCountdown = ref(0) // seconds until next break
  const breakCountdown = ref(0)    // seconds remaining in current break
  const isBreakActive = ref(false)
  const isRunning = ref(false)
  let _timer: ReturnType<typeof setInterval> | null = null

  const formattedInterval = computed(() => {
    const v = intervalCountdown.value
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`
  })

  const formattedBreak = computed(() => {
    const v = breakCountdown.value
    return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`
  })

  // 1 → 0 as break countdown depletes
  const breakProgress = computed(() => {
    const total = breakDuration.value * 60
    return total === 0 ? 0 : breakCountdown.value / total
  })

  // 1 → 0 as interval countdown depletes
  const intervalProgress = computed(() => {
    const total = breakInterval.value * 60
    return total === 0 ? 0 : intervalCountdown.value / total
  })

  function _tick() {
    if (isBreakActive.value) {
      if (breakCountdown.value > 0) {
        breakCountdown.value--
      } else {
        isBreakActive.value = false
        exitFullscreen()
        intervalCountdown.value = breakInterval.value * 60
      }
    } else {
      if (intervalCountdown.value > 0) {
        intervalCountdown.value--
      } else {
        isBreakActive.value = true
        breakCountdown.value = breakDuration.value * 60
        fireNotification()
        playBreakSound()
        enterFullscreen()
      }
    }
  }

  function startSession() {
    if (_timer) clearInterval(_timer)
    requestNotificationPermission()
    intervalCountdown.value = breakInterval.value * 60
    breakCountdown.value = 0
    isBreakActive.value = false
    isRunning.value = true
    _timer = setInterval(_tick, 1000)
  }

  function stopSession() {
    if (_timer) { clearInterval(_timer); _timer = null }
    isRunning.value = false
    isBreakActive.value = false
    intervalCountdown.value = 0
    breakCountdown.value = 0
  }

  function snoozeBreak(minutes = 5) {
    isBreakActive.value = false
    exitFullscreen()
    intervalCountdown.value = minutes * 60
  }

  function extendBreak(minutes = 5) {
    breakCountdown.value += minutes * 60
  }

  function dismissBreak() {
    isBreakActive.value = false
    exitFullscreen()
    intervalCountdown.value = breakInterval.value * 60
  }

  return {
    breakDuration, breakInterval,
    intervalCountdown, breakCountdown,
    isBreakActive, isRunning,
    formattedInterval, formattedBreak,
    breakProgress, intervalProgress,
    startSession, stopSession,
    snoozeBreak, extendBreak, dismissBreak,
  }
})