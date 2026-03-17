import { Header        } from './Header';
import { Sidebar        } from './sidebar/Sidebar';
import { TimerView      } from './TimerView';
import { MobileNav      } from './MobileNav';
import { MobileContent  } from './MobileContent';
import { Cursor         } from './Cursor';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <>
      <Cursor />
      <div className={styles.app}>
        <Header />

        {/* ── Desktop layout ── */}
        <div className={styles.desktop}>
          <Sidebar />
          <TimerView />
        </div>

        {/* ── Mobile layout ── */}
        <div className={styles.mobile}>
          <MobileContent />
          <MobileNav />
        </div>
      </div>
    </>
  );
}
