import { Spin } from 'antd';
import styles from './States.module.css';

interface LoadingStateProps {
  label?: string;
  full?: boolean;
}

export function LoadingState({ label = 'Loading…', full = true }: LoadingStateProps) {
  return (
    <div className={`${styles.state} ${full ? styles.full : ''}`}>
      <Spin size="large" />
      <p className={styles.loadingText}>{label}</p>
    </div>
  );
}
