import { useStore } from '@/store/useStore';
import styles from './Sidebar.module.css';

/* Random but stable-ish heatmap data */
const HM_DATA = [
  0,0,1,2,0,1,0,
  0,3,2,1,4,2,1,
  1,0,2,3,2,1,0,
  4,2,3,4,2,1,0,
];

export function StatsTab() {
  const { completedToday, totalSessions, streak, focusMins } = useStore(s => ({
    completedToday: s.completedToday,
    totalSessions:  s.totalSessions,
    streak:         s.streak,
    focusMins:      s.focusMins,
  }));

  const h = Math.floor(focusMins / 60);
  const m = focusMins % 60;
  const focusDisplay = h > 0 ? `${h}h ${m}m` : `${m}m`;

  const stats = [
    { label: 'Today',      value: completedToday, sub: 'sessions',   hi: true  },
    { label: 'Focus time', value: focusDisplay,   sub: '',            hi: true  },
    { label: 'Streak',     value: `🔥 ${streak}`, sub: 'days',        hi: false },
    { label: 'All-time',   value: totalSessions,  sub: 'sessions',    hi: true  },
  ];

  return (
    <div className={styles.pane}>
      <div className={styles.statsGrid}>
        {stats.map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={`${styles.statVal} ${s.hi ? styles.statHi : ''}`}>{s.value}</div>
            {s.sub && <div className={styles.statSub}>{s.sub}</div>}
          </div>
        ))}
      </div>

      <div className={styles.hmWrap}>
        <div className={styles.hmTitle}>Activity — last 28 days</div>
        <div className={styles.hmGrid}>
          {HM_DATA.map((v, i) => (
            <div key={i} className={`${styles.hmCell} ${styles[`hm${Math.min(v,4)}`]}`} />
          ))}
        </div>
        <div className={styles.hmLegend}>
          <span>Less</span>
          {[0,1,2,3,4].map(v => (
            <div key={v} className={`${styles.hmCell} ${styles[`hm${v}`]}`} style={{ width: 10, height: 10 }} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
