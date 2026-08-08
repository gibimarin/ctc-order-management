'use client';

import { App, Popover } from 'antd';
import { CheckOutlined, FilterOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { PRODUCT_OPTIONS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import styles from './ProductFilter.module.css';

export function ProductFilter() {
  const product = useAppStore((s) => s.product);
  const applyUserFilters = useAppStore((s) => s.applyUserFilters);
  const { message } = App.useApp();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>(product);

  const openPopover = (next: boolean) => {
    if (next) setSelected(product);
    setOpen(next);
  };

  const apply = () => {
    applyUserFilters({ product: selected });
    setOpen(false);
    message.success(selected === 'all' ? 'Showing all products' : `Filtered by ${selected}`);
  };

  const reset = () => {
    setSelected('all');
    applyUserFilters({ product: 'all' });
    setOpen(false);
    message.success('Product filter reset');
  };

  const isFiltered = product !== 'all';

  return (
    <Popover
      open={open}
      onOpenChange={openPopover}
      trigger="click"
      placement="bottomLeft"
      overlayClassName={styles.popoverWrap}
      content={
        <div className={styles.popover}>
          <p className={styles.title}>Product</p>
          <p className={styles.subtitle}>Filter orders by product type</p>
          <div className={styles.list} role="group" aria-label="Filter by product type">
            {PRODUCT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={selected === opt.value}
                className={`${styles.option} ${selected === opt.value ? styles.optionActive : ''}`}
                onClick={() => setSelected(opt.value)}
              >
                <span className={styles.radioOuter}>
                  {selected === opt.value ? (
                    <span className={styles.radioInner}>
                      <CheckOutlined />
                    </span>
                  ) : null}
                </span>
                <span className={styles.optionLabel}>{opt.label}</span>
              </button>
            ))}
          </div>
          <div className={styles.footer}>
            <button type="button" className={styles.resetButton} onClick={reset}>
              Reset Filter
            </button>
            <button type="button" className={styles.applyButton} onClick={apply}>
              Apply
            </button>
          </div>
        </div>
      }
    >
      <button
        type="button"
        className={`${styles.trigger} ${isFiltered ? styles.triggerActive : ''}`}
        aria-label="Filter by product type"
      >
        <FilterOutlined />
        <span>Product</span>
        {isFiltered ? <span className={styles.count}>{PRODUCT_OPTIONS.find((o) => o.value === product)?.label}</span> : null}
      </button>
    </Popover>
  );
}
