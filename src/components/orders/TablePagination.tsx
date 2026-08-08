'use client';

import { App, Pagination } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import styles from './TablePagination.module.css';

interface TablePaginationProps {
  current: number;
  total: number;
  pageSize: number;
}

function renderItem(page: number, type: 'page' | 'prev' | 'next' | 'jump-prev' | 'jump-next', element: React.ReactNode) {
  if (type === 'prev') {
    return (
      <button type="button" className={styles.prevNext}>
        <LeftOutlined />
        <span>Previous</span>
      </button>
    );
  }
  if (type === 'next') {
    return (
      <button type="button" className={styles.prevNext}>
        <span>Next</span>
        <RightOutlined />
      </button>
    );
  }
  if (type === 'jump-prev' || type === 'jump-next') {
    return <span className={styles.jump}>…</span>;
  }
  return <span className={styles.pageNumber}>{page}</span>;
}

export function TablePagination({ current, total, pageSize }: TablePaginationProps) {
  const setPage = useAppStore((s) => s.setPage);
  const { message } = App.useApp();
  const [gotoValue, setGotoValue] = useState('');
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handleGoto = () => {
    const page = Number.parseInt(gotoValue, 10);
    if (!Number.isNaN(page) && page >= 1 && page <= totalPages) {
      setPage(page);
      setGotoValue('');
    } else {
      message.error(`Please enter a valid page between 1 and ${totalPages}`);
    }
  };

  return (
    <div className={styles.wrap}>
      <Pagination
        current={current}
        total={total}
        pageSize={pageSize}
        showSizeChanger={false}
        showQuickJumper={false}
        onChange={setPage}
        itemRender={renderItem}
        className={styles.pagination}
      />

      <div className={styles.goto}>
        <span className={styles.gotoLabel}>Go to</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={gotoValue}
          onChange={(e) => setGotoValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleGoto();
          }}
          className={styles.gotoInput}
          aria-label={`Go to page, max ${totalPages}`}
          placeholder={String(current)}
        />
        <span className={styles.gotoLabel}>Page</span>
      </div>
    </div>
  );
}
