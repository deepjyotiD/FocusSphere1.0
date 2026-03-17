import { useStore } from '@/store/useStore';
import { useHaptics } from '@/hooks/useHaptics';
import styles from './MobileNav.module.css';

const TABS = [
  { key: 'timer',    icon: '⏱', label: 'Timer'    },
  { key: 'tasks',    icon: '✓',  label: 'Tasks'    },
  { key: 'stats',    icon: '📊', label: 'Stats'    },
  { key: 'rewards',  icon: '🏆', label: 'Rewards'  },
  { key: 'settings', icon: '⚙', label: 'Settings' },
];

export function MobileNav() {
  const activeTab = useStore(s => s.activeTab);
  const setTab    = useStore(s => s.setTab);
  const haptics   = useHaptics();

  return (
    <nav className={styles.nav}>
      {TABS.map(t => (
        <button
          key={t.key}
          className={`${styles.btn} ${activeTab === t.key ? styles.btnActive : ''}`}
          onClick={() => { haptics.tap(); setTab(t.key); }}
          aria-label={t.label}
          aria-current={activeTab === t.key ? 'page' : undefined}
        >
          <span className={styles.icon}>{t.icon}</span>
          <span className={styles.label}>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
