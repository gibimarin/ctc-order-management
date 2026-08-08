'use client';

import { App, Form, Input, Modal } from 'antd';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { isValidClerkId, isValidPhone } from '@/lib/utils';
import styles from './AddClerkModal.module.css';

interface AddClerkModalProps {
  open: boolean;
  onClose: () => void;
  clerkToEdit?: { id: string; name: string; phone: string; clerkId: string } | null;
}

interface FormValues {
  name: string;
  phone: string;
  clerkId: string;
}

export function AddClerkModal({ open, onClose, clerkToEdit = null }: AddClerkModalProps) {
  const [form] = Form.useForm<FormValues>();
  const { message } = App.useApp();
  const [submitting, setSubmitting] = useState(false);
  const addClerk = useAppStore((s) => s.addClerk);
  const updateClerk = useAppStore((s) => s.updateClerk);
  const existingClerks = useAppStore((s) => s.clerks);

  const isEdit = Boolean(clerkToEdit);

  const handleSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const name = values.name.trim();
      if (!isEdit && existingClerks.some((c) => c.clerkId.toLowerCase() === values.clerkId.trim().toLowerCase())) {
        message.error('A clerk with this Clerk ID already exists');
        setSubmitting(false);
        return;
      }
      if (isEdit && clerkToEdit) {
        updateClerk({ id: clerkToEdit.id, name, phone: values.phone.trim(), clerkId: values.clerkId.trim() });
        message.success('Clerk updated successfully');
      } else {
        addClerk({ name, phone: values.phone.trim(), clerkId: values.clerkId.trim() });
        message.success('Clerk added successfully');
      }
      onClose();
      form.resetFields();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={null}
      footer={null}
      centered
      width={480}
      className={styles.modal}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <p className={styles.title}>{isEdit ? 'Edit Clerk' : 'Add Clerk'}</p>
          <p className={styles.desc}>Add a new authorized person by providing details.</p>
        </div>

        <Form
          form={form}
          layout="vertical"
          requiredMark
          onFinish={handleSubmit}
          initialValues={
            isEdit && clerkToEdit
              ? { name: clerkToEdit.name, phone: clerkToEdit.phone, clerkId: clerkToEdit.clerkId }
              : undefined
          }
        >
          <Form.Item
            label="Clerk Name"
            name="name"
            rules={[
              { required: true, message: 'Please enter the clerk name' },
              { min: 2, message: 'Name must be at least 2 characters' },
            ]}
          >
            <Input placeholder="Enter clerk name" className={styles.input} aria-label="Clerk name" />
          </Form.Item>

          <Form.Item
            label="Phone Number"
            name="phone"
            rules={[
              { required: true, message: 'Please enter the phone number' },
              { validator: (_, value: string) => (value && isValidPhone(value) ? Promise.resolve() : Promise.reject(new Error('Enter a valid 10-digit phone number'))) },
            ]}
          >
            <Input
              placeholder="Enter phone number (e.g. 9876543210)"
              className={styles.input}
              aria-label="Phone number"
            />
          </Form.Item>

          <Form.Item
            label="Clerk ID"
            name="clerkId"
            rules={[
              { required: true, message: 'Please enter the clerk ID' },
              { validator: (_, value: string) => (value && isValidClerkId(value) ? Promise.resolve() : Promise.reject(new Error('Clerk ID must be 3-20 alphanumeric characters'))) },
            ]}
          >
            <Input placeholder="Enter clerk ID (e.g. CLK-201)" className={styles.input} aria-label="Clerk ID" />
          </Form.Item>
        </Form>

        <div className={styles.footer}>
          <button type="button" className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.saveButton}
            onClick={() => form.submit()}
            disabled={submitting}
          >
            {submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Add & Save'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
