import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/* ── Timer mode configs ── */
export const MODES = {
  focus: { label: 'FOCUS',       dur: 25 * 60, color: '#8B5CF6', hex: 0x8B5CF6, gColor: '#a78bfa' },
  short: { label: 'SHORT BREAK', dur:  5 * 60, color: '#06B6D4', hex: 0x06B6D4, gColor: '#67e8f9' },
  long:  { label: 'LONG BREAK',  dur: 15 * 60, color: '#10B981', hex: 0x10B981, gColor: '#6ee7b7' },
};

/* ── Achievement definitions ── */
export const ACHIEVEMENTS = [
  { id: 'first',    icon: '🔥', name: 'First Flame',  desc: 'Complete your first session',  threshold: 1   },
  { id: 'ten',      icon: '⚡', name: 'Power Surge',  desc: 'Complete 10 sessions',          threshold: 10  },
  { id: 'streak7',  icon: '🌙', name: 'Night Owl',    desc: '7-day focus streak',            threshold: 7   },
  { id: 'hundred',  icon: '🎯', name: 'Deep Focus',   desc: 'Complete 100 sessions',         threshold: 100 },
  { id: 'hours100', icon: '💎', name: 'Diamond Mind', desc: '100 hours of total focus',      threshold: 6000 },
  { id: 'five_day', icon: '🚀', name: 'Velocity',     desc: '5 sessions in one day',         threshold: 5   },
];

const DEFAULT_TASKS = [
  { id: 1, title: 'Study Power Systems',       est: 4, done: 2, tag: 'Study',  priority: 'high'   },
  { id: 2, title: 'Review Algorithm Problems', est: 3, done: 0, tag: 'Code',   priority: 'medium' },
  { id: 3, title: 'Write Project Proposal',    est: 2, done: 1, tag: 'Work',   priority: 'medium' },
  { id: 4, title: 'Debug REST API Endpoints',  est: 5, done: 3, tag: 'Code',   priority: 'low'    },
];

export const useStore = create(
  persist(
    (set, get) => ({
      /* ── Timer state ── */
      mode:      'focus',
      running:   false,
      timeLeft:  MODES.focus.dur,
      sesCount:  0,           // sessions in current cycle (0–3)

      /* ── Progress / gamification ── */
      completedToday: 3,
      totalSessions:  47,
      xp:             340,
      level:          4,
      streak:         7,
      focusMins:      75,
      lastSessionDate: null,

      /* ── Tasks ── */
      tasks:   DEFAULT_TASKS,
      selTask: 1,
      nextId:  5,

      /* ── Settings ── */
      settings: {
        focusDur:  25,
        shortDur:   5,
        longDur:   15,
        longAfter:  4,
        autoStart: false,
        sounds:    true,
      },

      /* ── Ambient ── */
      ambActive: null,

      /* ── Navigation (mobile) ── */
      activeTab: 'timer',

      /* ════════════ ACTIONS ════════════ */

      setMode: (mode) => set({
        mode,
        running:  false,
        timeLeft: MODES[mode].dur,
      }),

      setRunning: (running) => set({ running }),

      tick: () => {
        const { timeLeft } = get();
        if (timeLeft <= 0) return;
        set({ timeLeft: timeLeft - 1 });
      },

      completeSession: () => {
        const { mode, sesCount, completedToday, totalSessions, xp, focusMins, tasks, selTask, streak, lastSessionDate, settings } = get();

        if (mode === 'focus') {
          const newSesCount     = (sesCount + 1) % settings.longAfter;
          const newCompleted    = completedToday + 1;
          const newTotal        = totalSessions + 1;
          const newXP           = xp + 50;
          const newFocusMins    = focusMins + settings.focusDur;
          const newLevel        = Math.floor(newXP / 200) + 1;

          // Streak logic
          const today     = new Date().toDateString();
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          const newStreak = lastSessionDate === today
            ? streak
            : lastSessionDate === yesterday
              ? streak + 1
              : 1;

          // Advance active task
          const newTasks = tasks.map(t =>
            t.id === selTask && t.done < t.est
              ? { ...t, done: t.done + 1 }
              : t
          );

          const nextMode = newSesCount === 0 ? 'long' : 'short';

          set({
            sesCount:        newSesCount,
            completedToday:  newCompleted,
            totalSessions:   newTotal,
            xp:              newXP,
            level:           newLevel,
            focusMins:       newFocusMins,
            streak:          newStreak,
            lastSessionDate: today,
            tasks:           newTasks,
            mode:            nextMode,
            running:         false,
            timeLeft:        MODES[nextMode].dur,
          });
        } else {
          set({
            mode:     'focus',
            running:  false,
            timeLeft: MODES.focus.dur,
          });
        }
      },

      resetTimer: () => {
        const { mode, settings } = get();
        const dur = {
          focus: settings.focusDur * 60,
          short: settings.shortDur * 60,
          long:  settings.longDur  * 60,
        }[mode];
        set({ running: false, timeLeft: dur });
      },

      /* Tasks */
      addTask: (title, tag = 'Task', est = 2, priority = 'medium') => {
        const { tasks, nextId } = get();
        set({
          tasks: [{ id: nextId, title, tag, est, done: 0, priority }, ...tasks],
          nextId: nextId + 1,
        });
      },

      deleteTask: (id) => set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })),

      selectTask: (id) => set({ selTask: id }),

      updateTaskTag: (id, tag) => set(s => ({
        tasks: s.tasks.map(t => t.id === id ? { ...t, tag } : t),
      })),

      /* Settings */
      updateSettings: (patch) => set(s => ({ settings: { ...s.settings, ...patch } })),

      /* Ambient */
      setAmbient: (type) => set(s => ({ ambActive: s.ambActive === type ? null : type })),

      /* Navigation */
      setTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: 'focussphere-storage',
      partialize: (s) => ({
        tasks:           s.tasks,
        nextId:          s.nextId,
        totalSessions:   s.totalSessions,
        xp:              s.xp,
        level:           s.level,
        streak:          s.streak,
        focusMins:       s.focusMins,
        lastSessionDate: s.lastSessionDate,
        settings:        s.settings,
        sesCount:        s.sesCount,
      }),
    }
  )
);
