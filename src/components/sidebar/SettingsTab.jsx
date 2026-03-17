import { useStore } from '@/store/useStore';
import { useHaptics } from '@/hooks/useHaptics';
import styles from './Sidebar.module.css';

function Row({ label, sub, children }) {
  return (
    <div className={styles.settingRow}>
      <div>
        <div className={styles.settingLabel}>{label}</div>
        {sub && <div className={styles.settingDesc}>{sub}</div>}
      </div>
      <div className={styles.settingControl}>{children}</div>
    </div>
  );
}

function NumberStepper({ value, min, max, step = 1, onChange }) {
  return (
    <div className={styles.stepper}>
      <button className={styles.stepBtn} onClick={() => onChange(Math.max(min, value - step))}>−</button>
      <span className={styles.stepVal}>{value}m</span>
      <button className={styles.stepBtn} onClick={() => onChange(Math.min(max, value + step))}>+</button>
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      className={`${styles.toggle} ${checked ? styles.toggleOn : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.toggleThumb} />
    </button>
  );
}

export function SettingsTab() {
  const settings       = useStore(s => s.settings);
  const updateSettings = useStore(s => s.updateSettings);
  const haptics        = useHaptics();

  const set = (key, val) => { haptics.tap(); updateSettings({ [key]: val }); };

  return (
    <div className={styles.pane}>
      <div className={styles.sectionTitle}>Timer durations</div>
      <div className={styles.settingGroup}>
        <Row label="Focus" sub="Work session length">
          <NumberStepper value={settings.focusDur} min={5} max={90} step={5} onChange={v => set('focusDur', v)} />
        </Row>
        <Row label="Short break" sub="Rest between sessions">
          <NumberStepper value={settings.shortDur} min={1} max={30} step={1} onChange={v => set('shortDur', v)} />
        </Row>
        <Row label="Long break" sub="Rest after a full cycle">
          <NumberStepper value={settings.longDur} min={5} max={60} step={5} onChange={v => set('longDur', v)} />
        </Row>
        <Row label="Sessions/cycle" sub="Before long break">
          <NumberStepper value={settings.longAfter} min={2} max={8} step={1} onChange={v => set('longAfter', v)} />
        </Row>
      </div>

      <div className={styles.sectionTitle} style={{ marginTop: 18 }}>Preferences</div>
      <div className={styles.settingGroup}>
        <Row label="Auto-start breaks" sub="Automatically start break timer">
          <Toggle checked={settings.autoStart} onChange={v => set('autoStart', v)} />
        </Row>
        <Row label="Sounds" sub="Play ambient & notification sounds">
          <Toggle checked={settings.sounds} onChange={v => set('sounds', v)} />
        </Row>
      </div>
    </div>
  );
}
