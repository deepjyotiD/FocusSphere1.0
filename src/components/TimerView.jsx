import { useStore, MODES } from '@/store/useStore';
import { useTimer } from '@/hooks/useTimer';
import { useHaptics } from '@/hooks/useHaptics';
import { SceneCanvas } from './three/SceneCanvas';
import styles from './TimerView.module.css';

/* ── Progress ring (SVG) ── */
function ProgressRing({ progress, color }) {
  const r   = 125;
  const circ = 2 * Math.PI * r;
  return (
    <svg className={styles.progressSvg} viewBox="0 0 290 290">
      <circle cx="145" cy="145" r={r} fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1.5" />
      <circle
        cx="145" cy="145" r={r}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circ.toFixed(1)}
        strokeDashoffset={(circ * (1 - progress)).toFixed(1)}
        style={{ filter: `drop-shadow(0 0 8px ${color})`, transition: 'stroke .4s, stroke-dashoffset .9s linear' }}
      />
      <circle cx="145" cy="145" r="110" fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth="1" />
    </svg>
  );
}

/* ── Session dots ── */
function SessionDots({ sesCount, mode }) {
  return (
    <div className={styles.sessDots}>
      {Array.from({ length: 4 }, (_, i) => {
        const done    = i < sesCount;
        const current = i === sesCount && mode === 'focus';
        return (
          <div
            key={i}
            className={`${styles.sessDot} ${done ? styles.done : ''} ${current ? styles.current : ''}`}
          />
        );
      })}
    </div>
  );
}

/* ── Mode switcher pills ── */
function ModeSwitch() {
  const mode    = useStore(s => s.mode);
  const setMode = useStore(s => s.setMode);
  const haptics = useHaptics();

  const modes = [
    { key: 'focus', label: 'Focus'       },
    { key: 'short', label: 'Short Break' },
    { key: 'long',  label: 'Long Break'  },
  ];

  return (
    <div className={styles.modeSwitch}>
      {modes.map(m => (
        <button
          key={m.key}
          className={`${styles.modeBtn} ${mode === m.key ? styles.modeBtnActive : ''}`}
          onClick={() => { haptics.tap(); setMode(m.key); }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

/* ── Timer controls ── */
function Controls() {
  const running         = useStore(s => s.running);
  const setRunning      = useStore(s => s.setRunning);
  const resetTimer      = useStore(s => s.resetTimer);
  const completeSession = useStore(s => s.completeSession);
  const mode            = useStore(s => s.mode);
  const haptics         = useHaptics();

  const cfg = MODES[mode];

  const handlePlay = () => {
    haptics.tap();
    setRunning(!running);
  };
  const handleReset = () => {
    haptics.tap();
    resetTimer();
  };
  const handleSkip = () => {
    haptics.tap();
    completeSession();
  };

  return (
    <div className={styles.controls}>
      <button className={styles.ctrlBtn} onClick={handleReset} aria-label="Reset">↺</button>
      <button
        className={styles.playBtn}
        onClick={handlePlay}
        aria-label={running ? 'Pause' : 'Play'}
        style={{ background: cfg.color, boxShadow: `0 0 28px ${cfg.color}88` }}
      >
        {running ? '⏸' : '▶'}
      </button>
      <button className={styles.ctrlBtn} onClick={handleSkip} aria-label="Skip">⏭</button>
    </div>
  );
}

/* ── Ambient sound bar ── */
function AmbientBar() {
  const ambActive = useStore(s => s.ambActive);
  const setAmbient = useStore(s => s.setAmbient);
  const haptics   = useHaptics();

  const sounds = [
    { type: 'rain',   emoji: '🌧️', label: 'Rain'   },
    { type: 'cafe',   emoji: '☕', label: 'Café'   },
    { type: 'forest', emoji: '🌿', label: 'Forest' },
    { type: 'space',  emoji: '🌌', label: 'Space'  },
  ];

  return (
    <div className={styles.ambientBar}>
      {sounds.map(s => (
        <button
          key={s.type}
          className={`${styles.ambBtn} ${ambActive === s.type ? styles.ambBtnActive : ''}`}
          onClick={() => { haptics.tap(); setAmbient(s.type); }}
          aria-label={s.label}
          title={s.label}
        >
          {s.emoji}
        </button>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════
   Main TimerView
   ════════════════════════════════════════════ */
export function TimerView() {
  const { display, timeLeft } = useTimer();
  const mode     = useStore(s => s.mode);
  const running  = useStore(s => s.running);
  const sesCount = useStore(s => s.sesCount);
  const selTask  = useStore(s => s.selTask);
  const tasks    = useStore(s => s.tasks);

  const cfg      = MODES[mode];
  const progress = 1 - timeLeft / cfg.dur;
  const task     = tasks.find(t => t.id === selTask);

  return (
    <div className={styles.center}>
      {/* Progress bar at top */}
      <div className={`${styles.runBar} ${running ? styles.runBarOn : ''}`} />

      {/* 3D sphere canvas */}
      <SceneCanvas />

      {/* Active task pill */}
      {task && (
        <div className={styles.taskBar}>
          <div className={styles.taskDot} style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }} />
          <span>{task.title}</span>
        </div>
      )}

      {/* Timer overlay */}
      <div className={styles.timerOverlay}>
        <div className={styles.ringWrap}>
          <ProgressRing progress={progress} color={cfg.color} />
          <div className={styles.timerInner}>
            <div className={styles.modeLbl} style={{ color: cfg.color }}>
              {cfg.label}
            </div>
            <div
              className={styles.timerNum}
              style={{ backgroundImage: `linear-gradient(135deg, #ffffff, ${cfg.gColor})` }}
            >
              {display}
            </div>
            <SessionDots sesCount={sesCount} mode={mode} />
          </div>
        </div>

        <ModeSwitch />
        <Controls />
      </div>

      <AmbientBar />
      <div className={styles.settingsHint}>⚙ Settings</div>
    </div>
  );
}
