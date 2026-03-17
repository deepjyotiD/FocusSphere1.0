import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

/**
 * Drives the Pomodoro countdown.
 * Attaches / detaches a setInterval based on `running` state.
 * Calls completeSession() when timeLeft reaches 0.
 */
export function useTimer() {
  const running         = useStore(s => s.running);
  const timeLeft        = useStore(s => s.timeLeft);
  const tick            = useStore(s => s.tick);
  const completeSession = useStore(s => s.completeSession);
  const intervalRef     = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        const current = useStore.getState().timeLeft;
        if (current <= 0) {
          clearInterval(intervalRef.current);
          completeSession();
        } else {
          tick();
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running]);

  /* Formatted MM:SS */
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return { display: `${minutes}:${seconds}`, timeLeft };
}
