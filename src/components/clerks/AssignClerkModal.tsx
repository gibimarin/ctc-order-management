'use client';

import { App, Checkbox, Modal, Select } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { AddClerkModal } from './AddClerkModal';
import styles from './AssignClerkModal.module.css';

interface AssignClerkModalProps {
  open: boolean;
  orderId: number;
  currentClerkId?: string;
  onClose: () => void;
}

const VISIBLE_COUNT = 5;

export function AssignClerkModal({ open, orderId, currentClerkId, onClose }: AssignClerkModalProps) {
  const clerks = useAppStore((s) => s.clerks);
  const assignClerk = useAppStore((s) => s.assignClerk);
  const { message } = App.useApp();
  const [selected, setSelected] = useState<string | undefined>(currentClerkId);
  const [submitting, setSubmitting] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  useEffect(() => {
    if (open) setSelected(currentClerkId);
  }, [open, currentClerkId]);

  const visible = clerks.slice(0, VISIBLE_COUNT);
  const more = clerks.slice(VISIBLE_COUNT);

  const toggle = (id: string) => {
    setSelected((prev) => (prev === id ? undefined : id));
  };

  const assign = async () => {
    if (!selected) return;
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const clerk = clerks.find((c) => c.id === selected);
      assignClerk(orderId, selected);
      message.success(`Clerk ${clerk?.name ?? ''} assigned successfully`);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Modal
        open={open}
        onCancel={onClose}
        title={null}
        footer={null}
        centered
        width={520}
        className={styles.modal}
      >
        <div className={styles.body}>
          <div className={styles.head}>
            <p className={styles.title}>Assign Authorized Personnel</p>
            <p className={styles.desc}>Select the person who is authorized to collect CTC document.</p>
          </div>

          <div className={styles.list} role="group" aria-label="Authorized personnel">
            {visible.map((clerk) => {
              const checked = selected === clerk.id;
              return (
                <label key={clerk.id} className={`${styles.item} ${checked ? styles.itemActive : ''}`}>
                  <Checkbox
                    checked={checked}
                    onChange={() => toggle(clerk.id)}
                    className={styles.checkbox}
                  />
                  <span className={styles.avatar}>{clerk.name.slice(0, 2).toUpperCase()}</span>
                  <span className={styles.itemInfo}>
                    <span className={styles.itemName}>{clerk.name}</span>
                    <span className={styles.itemMeta}>{clerk.clerkId} · {clerk.phone}</span>
                  </span>
                </label>
              );
            })}
            {clerks.length === 0 ? <p className={styles.emptyText}>No clerks available. Add a new clerk below.</p> : null}
          </div>

          {more.length > 0 ? (
            <div className={styles.moreBlock}>
              <label htmlFor="more-clerks" className={styles.moreLabel}>
                More Clerks
              </label>
              <Select
                id="more-clerks"
                showSearch
                allowClear
                placeholder="Select a clerk"
                value={selected && !visible.some((c) => c.id === selected) ? selected : undefined}
                onChange={(value) => setSelected(value ?? undefined)}
                options={more.map((c) => ({ label: `${c.name} (${c.clerkId})`, value: c.id }))}
                className={styles.moreSelect}
                popupClassName={styles.selectPopup}
              />
            </div>
          ) : null}

          <button type="button" className={styles.addNew} onClick={() => setAddOpen(true)}>
            <PlusOutlined />
            <span>Add New</span>
          </button>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className={styles.assignButton}
              onClick={assign}
              disabled={!selected || submitting}
            >
              {submitting ? 'Assigning…' : 'Assign Personnel'}
            </button>
          </div>
        </div>
      </Modal>

      <AddClerkModal open={addOpen} onClose={() => setAddOpen(false)} />
    </>
  );
}
