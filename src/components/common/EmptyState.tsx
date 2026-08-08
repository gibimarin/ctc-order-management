import { Empty } from 'antd';
import styles from './States.module.css';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({
  title = 'No data found',
  description = 'Nothing to display here yet.',
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className={styles.state}>
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div className={styles.emptyText}>
            <p className={styles.stateTitle}>{title}</p>
            <p className={styles.stateDesc}>{description}</p>
            {action ? <div className={styles.stateAction}>{action}</div> : null}
          </div>
        }
      />
    </div>
  );
}
