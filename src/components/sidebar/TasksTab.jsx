import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { useHaptics } from '@/hooks/useHaptics';
import styles from './Sidebar.module.css';

const TAG_OPTIONS = ['Study', 'Code', 'Work', 'Task'];

export function TasksTab() {
  const tasks      = useStore(s => s.tasks);
  const selTask    = useStore(s => s.selTask);
  const addTask    = useStore(s => s.addTask);
  const deleteTask = useStore(s => s.deleteTask);
  const selectTask = useStore(s => s.selectTask);
  const haptics    = useHaptics();
  const [input, setInput] = useState('');
  const [tag, setTag]     = useState('Task');
  const [est, setEst]     = useState(2);

  const handleAdd = () => {
    const v = input.trim();
    if (!v) return;
    addTask(v, tag, est);
    haptics.tap();
    setInput('');
  };

  return (
    <div className={styles.pane}>
      {/* Input area */}
      <div className={styles.taskForm}>
        <input
          className={styles.taskInput}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Add a task…"
          maxLength={80}
        />
        <div className={styles.taskFormRow}>
          <select
            className={styles.tagSelect}
            value={tag}
            onChange={e => setTag(e.target.value)}
          >
            {TAG_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className={styles.estRow}>
            <span className={styles.estLabel}>🍅</span>
            <button className={styles.estBtn} onClick={() => setEst(Math.max(1, est - 1))}>−</button>
            <span className={styles.estNum}>{est}</span>
            <button className={styles.estBtn} onClick={() => setEst(Math.min(12, est + 1))}>+</button>
          </div>
          <button className={styles.addBtn} onClick={handleAdd}>Add</button>
        </div>
      </div>

      {/* Task list */}
      <div className={styles.taskList}>
        {tasks.length === 0 && (
          <div className={styles.empty}>No tasks yet. Add one above!</div>
        )}
        {tasks.map(t => (
          <div
            key={t.id}
            className={`${styles.taskItem} ${t.id === selTask ? styles.taskActive : ''}`}
            onClick={() => { haptics.tap(); selectTask(t.id); }}
          >
            <div className={styles.taskTitle}>{t.title}</div>
            <div className={styles.taskMeta}>
              <span className={`${styles.tag} ${styles[`tag${t.tag}`]}`}>{t.tag}</span>
              <div className={styles.pomRow}>
                {Array.from({ length: t.est }, (_, i) => (
                  <div key={i} className={`${styles.pom} ${i < t.done ? styles.pomDone : ''}`} />
                ))}
              </div>
              <button
                className={styles.delBtn}
                onClick={e => { e.stopPropagation(); haptics.tap(); deleteTask(t.id); }}
                aria-label="Delete task"
              >✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
