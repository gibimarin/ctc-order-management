'use client';

import { App, Form, Input, Modal } from 'antd';
import { useState } from 'react';
import { TAG_COLORS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { hexToRgba } from '@/lib/utils';
import styles from './CreateTagModal.module.css';

interface CreateTagModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (name: string, color: string) => void;
}

interface FormValues {
  name: string;
}

export function CreateTagModal({ open, onClose, onCreated }: CreateTagModalProps) {
  const [form] = Form.useForm<FormValues>();
  const { message } = App.useApp();
  const [color, setColor] = useState(TAG_COLORS[0].hex);
  const [submitting, setSubmitting] = useState(false);
  const tags = useAppStore((s) => s.tags);
  const addTag = useAppStore((s) => s.addTag);

  const name = Form.useWatch('name', form) ?? '';

  const handleAdd = async () => {
    const values = await form.validateFields();
    const trimmed = values.name.trim();
    if (tags.some((t) => t.name.toLowerCase() === trimmed.toLowerCase())) {
      message.error('A tag with this name already exists');
      return;
    }
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      addTag(trimmed, color);
      message.success('Tag added successfully');
      onCreated?.(trimmed, color);
      form.resetFields();
      setColor(TAG_COLORS[0].hex);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={handleAdd}
      okText="Add Tag"
      cancelText="Cancel"
      confirmLoading={submitting}
      okButtonProps={{ disabled: name.trim().length < 2, className: styles.okButton }}
      title={null}
      footer={null}
      centered
      width={460}
      className={styles.modal}
    >
      <div className={styles.modalBody}>
        <div className={styles.head}>
          <p className={styles.title}>Support Tags</p>
          <p className={styles.subtitle}>Create new tags here</p>
        </div>

        <Form form={form} layout="vertical" requiredMark={false} onFinish={handleAdd}>
          <Form.Item
            label="New Tag Name"
            name="name"
            rules={[
              { required: true, message: 'Please enter a tag name' },
              { min: 2, message: 'Tag name must be at least 2 characters' },
              { max: 40, message: 'Tag name must be at most 40 characters' },
            ]}
          >
            <Input
              placeholder="Enter tag name"
              maxLength={40}
              className={styles.input}
              aria-label="New tag name"
            />
          </Form.Item>

          <div className={styles.colorBlock}>
            <p className={styles.colorLabel}>Choose Tag Color</p>
            <div className={styles.colorPalette} role="radiogroup" aria-label="Choose tag color">
              {TAG_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  role="radio"
                  aria-checked={color === c.hex}
                  aria-label={`Color ${c.name}`}
                  className={`${styles.swatch} ${color === c.hex ? styles.swatchActive : ''}`}
                  style={{ backgroundColor: c.hex }}
                  onClick={() => setColor(c.hex)}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className={styles.preview}>
            <span className={styles.previewLabel}>Preview</span>
            <span
              className={styles.previewChip}
              style={{ color, backgroundColor: hexToRgba(color, 0.12), borderColor: hexToRgba(color, 0.4) }}
            >
              <span className={styles.previewDot} style={{ backgroundColor: color }} />
              {name.trim() || 'Tag preview'}
            </span>
          </div>
        </Form>

        <div className={styles.footer}>
          <button type="button" className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.addButton}
            onClick={handleAdd}
            disabled={name.trim().length < 2 || submitting}
          >
            {submitting ? 'Adding…' : 'Add Tag'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
