/**
 * Wraps the Vibration API for haptic feedback on mobile.
 * Silently no-ops on unsupported devices.
 */
export function useHaptics() {
  const vibrate = (pattern = 10) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  };

  return {
    tap:      () => vibrate(8),
    success:  () => vibrate([40, 30, 40]),
    complete: () => vibrate([60, 40, 80, 40, 60]),
    error:    () => vibrate([20, 10, 20]),
  };
}
