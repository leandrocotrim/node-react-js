import { useMemo } from 'react';
import Card from '../Card/Card';
import styles from './Column.module.css';

/**
 * PATTERN: Composite — Column is part of the Board→Column→Card tree.
 * useMemo: tasks are sorted in the component — memoized to avoid re-sort on unrelated re-renders.
 */
const Column = ({ column, onCardClick }) => {
  const sortedTasks = useMemo(
    () => [...(column.tasks ?? [])].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [column.tasks],
  );

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <h3 className={styles.title}>{column.title}</h3>
        <span className={styles.count}>{sortedTasks.length}</span>
      </div>
      <div className={styles.taskList}>
        {sortedTasks.map((task) => (
          <Card key={task.id} task={task} onClick={onCardClick} />
        ))}
      </div>
    </div>
  );
};

export default Column;
