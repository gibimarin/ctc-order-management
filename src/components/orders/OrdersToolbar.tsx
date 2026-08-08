'use client';

import { App } from 'antd';
import { ColumnHeightOutlined, ColumnWidthOutlined } from '@ant-design/icons';
import { TagFilter } from '@/components/tags/TagFilter';
import { ProductFilter } from '@/components/filters/ProductFilter';
import styles from './OrdersToolbar.module.css';

interface OrdersToolbarProps {
  visibleCount: number;
  totalCount: number;
  allExpanded: boolean;
  onToggleExpand: () => void;
}

export function OrdersToolbar({ visibleCount, totalCount, allExpanded, onToggleExpand }: OrdersToolbarProps) {
  const { message } = App.useApp();

  return (
    <div className={styles.toolbar}>
      <p className={styles.resultCount}>
        Showing <strong>{visibleCount}</strong> of <strong>{totalCount}</strong> orders
      </p>
      <div className={styles.controls}>
        <TagFilter />
        <ProductFilter />
        <button
          type="button"
          className={styles.expandButton}
          onClick={() => {
            onToggleExpand();
            message.info(allExpanded ? 'All rows collapsed' : 'All rows expanded');
          }}
          aria-label={allExpanded ? 'Collapse all rows' : 'Expand all rows'}
        >
          {allExpanded ? <ColumnWidthOutlined /> : <ColumnHeightOutlined />}
          <span>{allExpanded ? 'Collapse Rows' : 'Expand Rows'}</span>
        </button>
      </div>
    </div>
  );
}
