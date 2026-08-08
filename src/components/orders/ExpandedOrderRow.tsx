'use client';

import { App } from 'antd';
import { UserAddOutlined, EyeOutlined, FilePdfOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { Order } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import { EcopyUpload } from './EcopyUpload';
import { AssignClerkModal } from '@/components/clerks/AssignClerkModal';
import styles from './ExpandedOrderRow.module.css';

interface ExpandedOrderRowProps {
  order: Order;
  onView: () => void;
  onESign: () => void;
}

export function ExpandedOrderRow({ order, onView, onESign }: ExpandedOrderRowProps) {
  const { message } = App.useApp();
  const clerks = useAppStore((s) => s.clerks);
  const setECopy = useAppStore((s) => s.setECopy);
  const [assignOpen, setAssignOpen] = useState(false);
  const clerk = clerks.find((c) => c.id === order.clerkId);

  return (
    <div className={styles.row}>
      <div className={styles.section}>
        <p className={styles.sectionTitle}>E-copy</p>
        {order.eCopy?.uploaded ? (
          <div className={styles.ecopyStatus}>
            <span className={styles.ecopyDone}>
              {order.eCopy.fileName}
            </span>
            <span className={styles.ecopyMeta}>Uploaded {order.eCopy.uploadedAt}</span>
          </div>
        ) : (
          <EcopyUpload
            onSuccess={(fileName) => {
              setECopy(order.id, { uploaded: true, fileName, uploadedAt: 'Just now' });
              message.success('Upload completed');
            }}
            onError={() => message.error('Upload failed. Please try again.')}
          />
        )}
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Assigned Clerk</p>
        <div className={styles.clerkLine}>
          <span className={styles.clerkChip}>{clerk?.name ?? 'Not assigned'}</span>
          <button type="button" className={styles.assignButton} onClick={() => setAssignOpen(true)}>
            <UserAddOutlined />
            <span>Assign</span>
          </button>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Order Snapshot</p>
        <div className={styles.snapshot}>
          <div className={styles.snapshotRow}>
            <span className={styles.snapshotLabel}>Products</span>
            <span className={styles.snapshotValue}>
              {order.products.map((p) => `${p.name} · ${formatCurrency(p)}`).join(', ')}
            </span>
          </div>
          <div className={styles.snapshotRow}>
            <span className={styles.snapshotLabel}>Order Date</span>
            <span className={styles.snapshotValue}>
              {formatDateShort(order.orderDate)} · {order.orderTime}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Quick Actions</p>
        <div className={styles.quickActions}>
          <button type="button" className={styles.quickButton} onClick={onView}>
            <EyeOutlined />
            <span>View</span>
          </button>
          <button type="button" className={styles.quickButton} onClick={onESign}>
            <FilePdfOutlined />
            <span>E-sign</span>
          </button>
        </div>
      </div>

      <AssignClerkModal
        open={assignOpen}
        orderId={order.id}
        currentClerkId={order.clerkId}
        onClose={() => setAssignOpen(false)}
      />
    </div>
  );
}
