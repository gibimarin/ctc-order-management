'use client';

import { App, Modal, Progress, Steps } from 'antd';
import {
  AuditOutlined,
  CheckCircleFilled,
  FileSearchOutlined,
  FileTextOutlined,
  SignatureOutlined,
} from '@ant-design/icons';
import { useEffect, useState } from 'react';
import type { Order } from '@/types';
import { delay } from '@/lib/utils';
import styles from './ESignModal.module.css';

interface ESignModalProps {
  open: boolean;
  order: Order;
  onClose: () => void;
}

const E_SIGN_DIGIO_ID = 'DIGIO-8842119';

export function ESignModal({ open, order, onClose }: ESignModalProps) {
  const { message } = App.useApp();
  const [stage, setStage] = useState<'idle' | 'signing' | 'done'>(order.details.eSignDocuments[0]?.status === 'completed' ? 'done' : 'idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (open) {
      setStage(order.details.eSignDocuments[0]?.status === 'completed' ? 'done' : 'idle');
      setProgress(0);
    }
  }, [open, order.id, order.details.eSignDocuments]);

  const initiate = async () => {
    setStage('signing');
    for (let p = 10; p <= 100; p += 15) {
      setProgress(p);
      await delay(null, 220);
    }
    setStage('done');
    message.success('Document e-signed successfully');
  };

  return (
    <Modal open={open} onCancel={onClose} footer={null} centered width={520} className={styles.modal}>
      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.headIcon}>
            <SignatureOutlined />
          </span>
          <div>
            <p className={styles.title}>E-sign Document</p>
            <p className={styles.subtitle}>
              Order #{order.id} · {order.user.name}
            </p>
          </div>
        </div>

        <div className={styles.doc}>
          <span className={styles.docIcon}>
            <FileTextOutlined />
          </span>
          <div className={styles.docInfo}>
            <span className={styles.docName}>{order.details.eSignDocuments[0]?.label ?? 'eSign 1'}</span>
            <span className={styles.docMeta}>Digio ID: {E_SIGN_DIGIO_ID}</span>
          </div>
          {stage === 'done' ? (
            <span className={styles.completed}>
              <CheckCircleFilled /> Completed
            </span>
          ) : (
            <span className={styles.pending}>Pending</span>
          )}
        </div>

        {stage === 'signing' ? (
          <div className={styles.progressBlock}>
            <Progress percent={progress} status="active" strokeColor="#2e5bff" />
            <p className={styles.progressText}>Sending signature request via Digio…</p>
          </div>
        ) : null}

        <div className={styles.steps}>
          <Steps
            size="small"
            current={stage === 'done' ? 2 : stage === 'signing' ? 1 : 0}
            items={[
              { title: 'Request', icon: <FileSearchOutlined /> },
              { title: 'Signing', icon: <SignatureOutlined /> },
              { title: 'Completed', icon: <AuditOutlined /> },
            ]}
          />
        </div>

        {stage === 'done' ? (
          <div className={styles.actions}>
            <button type="button" className={styles.viewButton} onClick={() => message.info('Opening signed document preview…')}>
              View Signed Document
            </button>
            <button type="button" className={styles.viewButton} onClick={() => message.info('Opening audit log…')}>
              View Audit Log
            </button>
          </div>
        ) : (
          <div className={styles.actions}>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              Cancel
            </button>
            <button type="button" className={styles.signButton} onClick={initiate} disabled={stage === 'signing'}>
              {stage === 'signing' ? 'Signing…' : 'Initiate E-sign'}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
