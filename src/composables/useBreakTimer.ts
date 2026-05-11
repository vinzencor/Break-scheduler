import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

export function useBreakTimer() {
    const breakDuration = ref(0);
    const breakInterval = ref(0);
    const isBreakTime = ref(false);
    const timer = ref(null);
    const timeLeft = ref(0);

    const startBreakTimer = () => {
        if (breakDuration.value > 0) {
            timeLeft.value = breakDuration.value * 60; // Convert minutes to seconds
            isBreakTime.value = true;

            timer.value = setInterval(() => {
                if (timeLeft.value > 0) {
                    timeLeft.value--;
                } else {
                    clearInterval(timer.value);
                    isBreakTime.value = false;
                    // Trigger break overlay or notification here
                }
            }, 1000);
        }
    };

    const stopBreakTimer = () => {
        clearInterval(timer.value);
        isBreakTime.value = false;
        timeLeft.value = 0;
    };

    const snoozeBreak = (snoozeTime) => {
        stopBreakTimer();
        breakDuration.value = snoozeTime; // Set new break duration
        startBreakTimer();
    };

    const extendBreak = (extraTime) => {
        timeLeft.value += extraTime * 60; // Add extra time in seconds
    };

    const formattedTimeLeft = computed(() => {
        const minutes = Math.floor(timeLeft.value / 60);
        const seconds = timeLeft.value % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    });

    onMounted(() => {
        // Any initialization logic if needed
    });

    onBeforeUnmount(() => {
        stopBreakTimer();
    });

    return {
        breakDuration,
        breakInterval,
        isBreakTime,
        timeLeft,
        startBreakTimer,
        stopBreakTimer,
        snoozeBreak,
        extendBreak,
        formattedTimeLeft,
    };
}