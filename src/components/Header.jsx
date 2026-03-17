import { useStore } from '@/store/useStore';
import styles from './Header.module.css';

export function Header() {
  const { streak, completedToday, xp, level } = useStore(s => ({
    streak:         s.streak,
    completedToday: s.completedToday,
    xp:             s.xp,
    level:          s.level,
  }));

  const xpPct = Math.min(((xp % 200) / 200) * 100, 100).toFixed(0);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoOrb} />
        Focus<em>Sphere</em>
      </div>
      <div className={styles.right}>
        <div className={styles.badge}>
          🔥 <strong>{streak}</strong> streak
        </div>
        <div className={styles.badge}>
          ⚡ <strong>{completedToday}</strong> today
        </div>
        <div className={styles.lvlBadge}>
          Lv.<strong>{level}</strong>
          <div className={styles.xpTrack}>
            <div className={styles.xpFill} style={{ width: `${xpPct}%` }} />
          </div>
          <span className={styles.xpNum}>{xp} XP</span>
        </div>
      </div>
    </header>
  );
}
