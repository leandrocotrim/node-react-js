import { useCallback, useState } from 'react';
import { useQuery, useSubscription } from '@apollo/client';
import Column from '../Column/Column';
import Modal from '../Modal/Modal';
import Card from '../Card/Card';
import styles from './Board.module.css';
import { GET_TASKS } from '../../graphql/queries/task.queries';
import { TASK_UPDATED_SUBSCRIPTION } from '../../graphql/mutations/task.mutations';

/**
 * PATTERN: Composite root — Board → Column → Card.
 * Demonstrates useQuery (Apollo), useSubscription (real-time), and useCallback optimization.
 */
const Board = ({ board }) => {
  const [selectedTask, setSelectedTask] = useState(null);

  const { data, loading, error } = useQuery(GET_TASKS, {
    variables: { page: 1, limit: 100 },
    fetchPolicy: 'cache-and-network',
  });

  // Real-time subscription — taskUpdated events update Apollo cache automatically
  useSubscription(TASK_UPDATED_SUBSCRIPTION, {
    variables: { boardId: board.id },
    onData: ({ client, data: subData }) => {
      if (!subData.data) return;
      client.cache.modify({
        fields: {
          tasks(existing) {
            return { ...existing, items: [...(existing.items ?? []), subData.data.taskUpdated] };
          },
        },
      });
    },
  });

  const handleCardClick = useCallback((task) => setSelectedTask(task), []);
  const handleCloseModal = useCallback(() => setSelectedTask(null), []);

  const columnsWithTasks = board.columns?.map((col) => ({
    ...col,
    tasks: data?.tasks?.items?.filter((t) => t.columnId === col.id) ?? [],
  })) ?? [];

  if (loading) return <p className={styles.status}>Loading board...</p>;
  if (error) return <p className={styles.status} style={{ color: 'var(--color-danger)' }}>Error loading tasks</p>;

  return (
    <>
      <div className={styles.board}>
        <h2 className={styles.boardTitle}>{board.title}</h2>
        <div className={styles.columns}>
          {columnsWithTasks.map((col) => (
            <Column key={col.id} column={col} onCardClick={handleCardClick} />
          ))}
        </div>
      </div>

      <Modal isOpen={!!selectedTask} onClose={handleCloseModal} title={selectedTask?.title ?? ''}>
        {selectedTask && <Card task={selectedTask} />}
      </Modal>
    </>
  );
};

export default Board;
