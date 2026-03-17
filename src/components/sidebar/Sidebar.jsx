import { useState } from 'react';
import { TasksTab    } from './TasksTab';
import { StatsTab    } from './StatsTab';
import { RewardsTab  } from './RewardsTab';
import { SettingsTab } from './SettingsTab';
import styles from './Sidebar.module.css';

const TABS = [
  { key: 'tasks',   label: 'Tasks'   },
  { key: 'stats',   label: 'Stats'   },
  { key: 'rewards', label: 'Rewards' },
  { key: 'settings',label: 'Settings'},
];

const PANES = {
  tasks:    <TasksTab    />,
  stats:    <StatsTab    />,
  rewards:  <RewardsTab  />,
  settings: <SettingsTab />,
};

export function Sidebar() {
  const [active, setActive] = useState('tasks');

  return (
    <div className={styles.sidebar}>
      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.key}
            className={`${styles.tabBtn} ${active === t.key ? styles.tabBtnActive : ''}`}
            onClick={() => setActive(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {PANES[active]}
    </div>
  );
}
