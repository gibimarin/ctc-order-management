'use client';

import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useAppStore } from '@/store/useAppStore';
import { COURTS } from '@/data/filters';
import { EmptyState } from '@/components/common/EmptyState';
import styles from './panels.module.css';

export function CourtsPanel() {
  const orders = useAppStore((s) => s.orders);

  const columns: ColumnsType<(typeof COURTS)[number]> = [
    {
      title: 'Court Establishment',
      dataIndex: 'complex',
      width: 300,
      render: (complex: string) => <span className={styles.courtName}>{complex}</span>,
    },
    { title: 'Location', dataIndex: 'detail', width: 220 },
    { title: 'District', dataIndex: 'district', width: 140 },
    { title: 'Orders', dataIndex: 'orders', width: 100 },
  ];

  return (
    <div className={styles.panel}>
      <div className={styles.panelHead}>
        <p className={styles.panelTitle}>Court Establishments ({COURTS.length})</p>
        <p className={styles.panelSubtitle}>{orders.length} orders across all courts</p>
      </div>

      {COURTS.length === 0 ? (
        <EmptyState title="No courts" description="Courts will appear here once configured." />
      ) : (
        <div className={styles.panelTable}>
          <Table
            rowKey="id"
            columns={columns}
            dataSource={COURTS}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            scroll={{ x: 760 }}
            className={styles.table}
          />
        </div>
      )}
    </div>
  );
}
