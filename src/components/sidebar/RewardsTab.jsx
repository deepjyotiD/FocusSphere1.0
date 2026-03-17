import { useStore, ACHIEVEMENTS } from '@/store/useStore';
import styles from './Sidebar.module.css';

export function RewardsTab() {
  const { totalSessions, streak, completedToday, focusMins } = useStore(s => ({
    totalSessions:  s.totalSessions,
    streak:         s.streak,
    completedToday: s.completedToday,
    focusMins:      s.focusMins,
  }));

  const isUnlocked = (a) => {
    switch (a.id) {
      case 'first':    return totalSessions  >= 1;
      case 'ten':      return totalSessions  >= 10;
      case 'streak7':  return streak         >= 7;
      case 'hundred':  return totalSessions  >= 100;
      case 'hours100': return focusMins      >= 6000;
      case 'five_day': return completedToday >= 5;
      default:         return false;
    }
  };

  const unlocked = ACHIEVEMENTS.filter(a => isUnlocked(a));
  const locked   = ACHIEVEMENTS.filter(a => !isUnlocked(a));

  return (
    <div className={styles.pane}>
      {unlocked.length > 0 && (
        <>
          <div className={styles.sectionTitle}>Unlocked</div>
          <div className={styles.achievList}>
            {unlocked.map(a => (
              <div key={a.id} className={styles.achiev}>
                <div className={styles.achievIcon}>{a.icon}</div>
                <div>
                  <div className={styles.achievName}>{a.name}</div>
                  <div className={styles.achievDesc}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {locked.length > 0 && (
        <>
          <div className={styles.sectionTitle} style={{ marginTop: 16 }}>Locked</div>
          <div className={styles.achievList}>
            {locked.map(a => (
              <div key={a.id} className={`${styles.achiev} ${styles.achievLocked}`}>
                <div className={styles.achievIcon}>{a.icon}</div>
                <div>
                  <div className={styles.achievName}>{a.name}</div>
                  <div className={styles.achievDesc}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
