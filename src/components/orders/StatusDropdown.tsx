'use client';

import { App, Dropdown } from 'antd';
import { CheckOutlined, DownOutlined } from '@ant-design/icons';
import { STATUS_META, STATUS_OPTIONS } from '@/constants';
import type { OrderStatus } from '@/types';
import { hexToRgba } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import styles from './StatusDropdown.module.css';

interface StatusDropdownProps {
  orderId: number;
  status: OrderStatus;
}

export function StatusDropdown({ orderId, status }: StatusDropdownProps) {
  const updateOrderStatus = useAppStore((s) => s.updateOrderStatus);
  const { message } = App.useApp();
  const meta = STATUS_META[status];

  const handleChange = (next: OrderStatus) => {
    if (next === status) return;
    updateOrderStatus(orderId, next);
    message.success(`Status updated to "${STATUS_META[next].label}"`);
  };

  return (
    <Dropdown
      trigger={['click']}
      menu={{
        items: STATUS_OPTIONS.map((s) => ({
          key: s,
          label: (
            <span className={styles.menuItem}>
              <span className={styles.menuDot} style={{ backgroundColor: STATUS_META[s].color }} />
              {STATUS_META[s].label}
              {s === status ? <CheckOutlined className={styles.menuCheck} /> : null}
            </span>
          ),
        })),
        onClick: ({ key }) => handleChange(key as OrderStatus),
        selectedKeys: [status],
      }}
    >
      <button
        type="button"
        className={styles.pill}
        style={{ color: meta.color, backgroundColor: hexToRgba(meta.color, 0.12), borderColor: hexToRgba(meta.color, 0.35) }}
        aria-label={`Status: ${meta.label}. Click to update.`}
      >
        <span className={styles.dot} style={{ backgroundColor: meta.color }} aria-hidden="true" />
        <span className={styles.label}>{meta.label}</span>
        <DownOutlined className={styles.caret} aria-hidden="true" />
      </button>
    </Dropdown>
  );
}
