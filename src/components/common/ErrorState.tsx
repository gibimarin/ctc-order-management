'use client';

import { Alert, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import styles from './States.module.css';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load the data. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className={styles.errorWrap}>
      <Alert
        type="error"
        showIcon
        message={title}
        description={message}
        action={
          onRetry ? (
            <Button size="small" icon={<ReloadOutlined />} onClick={onRetry}>
              Retry
            </Button>
          ) : undefined
        }
      />
    </div>
  );
}
