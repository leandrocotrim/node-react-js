import { memo } from 'react';
import styles from './Card.module.css';

const PRIORITY_COLORS = {
  urgent: 'var(--color-danger)',
  high: 'var(--color-warning)',
  medium: 'var(--color-accent)',
  low: 'var(--color-success)',
};

/**
 * React.memo — prevents re-render when parent re-renders but task props unchanged.
 * Demonstrates render optimization discussion point.
 */
const Card = memo(({ task, onClick }) => (
  <div
    className={`${styles.card} ${task.isOverdue ? styles.overdue : ''}`}
    onClick={() => onClick?.(task)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onClick?.(task)}
    aria-label={`Task: ${task.title}`}
  >
    <div
      className={styles.priorityBar}
      style={{ backgroundColor: PRIORITY_COLORS[task.priority?.toLowerCase()] }}
    />
    <div className={styles.content}>
      <p className={styles.title}>{task.title}</p>
      {task.description && <p className={styles.description}>{task.description}</p>}
      <div className={styles.meta}>
        {task.isOverdue && <span className={styles.overdueTag}>Overdue</span>}
        {task.tags?.map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>
      {task.assignee && (
        <p className={styles.assignee}>👤 {task.assignee.name}</p>
      )}
    </div>
  </div>
));

Card.displayName = 'Card';
export default Card;
