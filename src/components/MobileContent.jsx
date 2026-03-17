import { useStore } from '@/store/useStore';
import { TimerView  } from './TimerView';
import { TasksTab   } from './sidebar/TasksTab';
import { StatsTab   } from './sidebar/StatsTab';
import { RewardsTab } from './sidebar/RewardsTab';
import { SettingsTab} from './sidebar/SettingsTab';
import styles from './MobileContent.module.css';

export function MobileContent() {
  const activeTab = useStore(s => s.activeTab);

  return (
    <div className={styles.content} key={activeTab}>
      {activeTab === 'timer'    && <TimerView />}
      {activeTab === 'tasks'    && <div className={styles.panel}><TasksTab    /></div>}
      {activeTab === 'stats'    && <div className={styles.panel}><StatsTab    /></div>}
      {activeTab === 'rewards'  && <div className={styles.panel}><RewardsTab  /></div>}
      {activeTab === 'settings' && <div className={styles.panel}><SettingsTab /></div>}
    </div>
  );
}
