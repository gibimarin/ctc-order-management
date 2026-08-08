'use client';

import { FilePdfOutlined, FileSearchOutlined } from '@ant-design/icons';
import type { MessageInstance } from 'antd/es/message/interface';
import type { Order } from '@/types';
import styles from './details.module.css';

interface ESignDetailsProps {
  order: Order;
  onMessage: MessageInstance['info'];
}

export function ESignDetails({ order, onMessage }: ESignDetailsProps) {
  const docs = order.details.eSignDocuments;

  if (docs.length === 0) {
    return <p className={styles.empty}>No e-sign documents for this order.</p>;
  }

  return (
    <div className={styles.stack}>
      {docs.map((doc) => (
        <div className={styles.productCard} key={doc.id}>
          <div className={styles.productHead}>
            <span className={styles.productTitle}>{doc.label}</span>
            <span
              className={styles.statusPill}
              style={{
                color: doc.status === 'completed' ? 'var(--color-success)' : 'var(--color-warning)',
                backgroundColor: doc.status === 'completed' ? 'rgba(31,157,85,0.12)' : 'rgba(234,179,8,0.14)',
              }}
            >
              {doc.status}
            </span>
          </div>
          <div className={styles.list}>
            <div className={styles.row}>
              <span className={styles.label}>Digio ID</span>
              <span className={styles.value}>{doc.digioId}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Status</span>
              <span className={styles.value}>{doc.status}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Signed Document</span>
              <span className={styles.value}>{doc.signedDocument ?? 'N/A'}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Audit Log</span>
              <span className={styles.value}>{doc.auditLog ?? 'N/A'}</span>
            </div>
          </div>
          <div className={styles.docActions}>
            <button
              type="button"
              className={styles.docButton}
              onClick={() => onMessage('Opening signed document preview…')}
              disabled={doc.status !== 'completed'}
            >
              <FilePdfOutlined />
              <span>View Signed Document</span>
            </button>
            <button
              type="button"
              className={styles.docButton}
              onClick={() => onMessage('Opening audit log…')}
              disabled={doc.status !== 'completed'}
            >
              <FileSearchOutlined />
              <span>View Audit Log</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
