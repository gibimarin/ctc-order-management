'use client';

import { useMemo, useState } from 'react';
import { App, Popconfirm, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { Clerk } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { AddClerkModal } from '@/components/clerks/AddClerkModal';
import { EmptyState } from '@/components/common/EmptyState';
import styles from './panels.module.css';

export function ClerksPanel() {
  const clerks = useAppStore((s) => s.clerks);
  const orders = useAppStore((s) => s.orders);
  const deleteClerk = useAppStore((s) => s.deleteClerk);
  const { message } = App.useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [editClerk, setEditClerk] = useState<Clerk | null>(null);

  const assignedCount = useMemo(() => {
    const counts = new Map<string, number>();
    orders.forEach((o) => {
      if (o.clerkId) counts.set(o.clerkId, (counts.get(o.clerkId) ?? 0) + 1);
    });
    return counts;
  }, [orders]);

  const columns: ColumnsType<Clerk> = [
    {
      title: 'Clerk Name',
      dataIndex: 'name',
      width: 220,
      render: (name: string) => (
        <span className={styles.clerkNameCell}>
          <span className={styles.avatarSmall}>{name.slice(0, 2).toUpperCase()}</span>
          {name}
        </span>
      ),
    },
    { title: 'Clerk ID', dataIndex: 'clerkId', width: 140 },
    { title: 'Phone Number', dataIndex: 'phone', width: 180 },
    {
      title: 'Orders Assigned',
      key: 'orders',
      width: 160,
      render: (_, clerk) => <span>{assignedCount.get(clerk.id) ?? 0}</span>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, clerk) => (
        <div className={styles.rowActions}>
          <button
            type="button"
            className={styles.rowActionButton}
            aria-label={`Edit ${clerk.name}`}
            onClick={() => setEditClerk(clerk)}
          >
            <EditOutlined />
          </button>
          <Popconfirm
            title="Delete clerk"
            description={`Delete ${clerk.name}? This cannot be undone.`}
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
            onConfirm={() => {
              deleteClerk(clerk.id);
              message.success(`Clerk ${clerk.name} deleted`);
            }}
          >
            <button type="button" className={styles.rowActionButton} aria-label={`Delete ${clerk.name}`}>
              <DeleteOutlined />
            </button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.panel}>
      <div className={styles.panelHead}>
        <p className={styles.panelTitle}>Authorized Clerks</p>
        <button type="button" className={styles.addButton} onClick={() => setAddOpen(true)}>
          <PlusOutlined />
          <span>Add Clerk</span>
        </button>
      </div>

      {clerks.length === 0 ? (
        <EmptyState
          title="No clerks yet"
          description="Add an authorized clerk to start assigning orders."
          action={
            <button type="button" className={styles.addButton} onClick={() => setAddOpen(true)}>
              <PlusOutlined />
              <span>Add Clerk</span>
            </button>
          }
        />
      ) : (
        <div className={styles.panelTable}>
          <Table<Clerk>
            rowKey="id"
            columns={columns}
            dataSource={clerks}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            scroll={{ x: 720 }}
            className={styles.table}
          />
        </div>
      )}

      <AddClerkModal
        open={addOpen}
        onClose={() => {
          setAddOpen(false);
          setEditClerk(null);
        }}
        clerkToEdit={editClerk}
      />
    </div>
  );
}
