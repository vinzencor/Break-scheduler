export interface BreakSettings {
  breakDuration: number; // Duration of the break in minutes
  intervalDuration: number; // Interval between breaks in minutes
}

export interface TimerState {
  remainingTime: number; // Remaining time in seconds
  isActive: boolean; // Indicates if the timer is currently running
}

export interface SnoozeOptions {
  snoozeDuration: number; // Duration of the snooze in minutes
  extendDuration: number; // Duration to extend the break in minutes
}