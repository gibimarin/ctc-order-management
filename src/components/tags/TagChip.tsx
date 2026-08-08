'use client';

import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import { hexToRgba } from '@/lib/utils';
import styles from './TagChip.module.css';

interface TagChipProps {
  label: string;
  color: string;
  onRemove?: () => void;
  trigger?: 'remove' | 'add';
  onClick?: () => void;
  size?: 'small' | 'default';
  className?: string;
}

export function TagChip({
  label,
  color,
  onRemove,
  trigger,
  onClick,
  size = 'default',
  className,
}: TagChipProps) {
  const interactive = Boolean(trigger && onClick);

  return (
    <span
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onClick : undefined}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`${styles.chip} ${size === 'small' ? styles.small : ''} ${interactive ? styles.interactive : ''} ${className ?? ''}`}
      style={{
        color,
        backgroundColor: hexToRgba(color, 0.1),
        borderColor: hexToRgba(color, 0.35),
      }}
      title={label}
    >
      <span className={styles.dot} style={{ backgroundColor: color }} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
      {trigger === 'remove' && onRemove ? (
        <button
          type="button"
          className={styles.remove}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Remove tag ${label}`}
        >
          <CloseOutlined />
        </button>
      ) : null}
      {trigger === 'add' ? (
        <span className={styles.addIcon} aria-hidden="true">
          <PlusOutlined />
        </span>
      ) : null}
    </span>
  );
}
