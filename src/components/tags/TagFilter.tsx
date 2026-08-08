'use client';

import { App, Checkbox, Popover } from 'antd';
import { TagsOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { TagChip } from './TagChip';
import styles from './TagFilter.module.css';

export function TagFilter() {
  const tags = useAppStore((s) => s.tags);
  const applied = useAppStore((s) => s.tagFilter);
  const applyTagFilter = useAppStore((s) => s.applyTagFilter);
  const resetTagFilter = useAppStore((s) => s.resetTagFilter);
  const { message } = App.useApp();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>(applied);

  const openPopover = (next: boolean) => {
    if (next) setSelected(applied);
    setOpen(next);
  };

  const toggle = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]));
  };

  const apply = () => {
    applyTagFilter(selected);
    setOpen(false);
    message.success(selected.length ? `Applied ${selected.length} tag filter${selected.length > 1 ? 's' : ''}` : 'Tag filters cleared');
  };

  const reset = () => {
    setSelected([]);
    resetTagFilter();
    setOpen(false);
    message.success('Tag filters reset');
  };

  const activeCount = applied.length;

  return (
    <Popover
      open={open}
      onOpenChange={openPopover}
      trigger="click"
      placement="bottomLeft"
      overlayClassName={styles.popoverWrap}
      content={
        <div className={styles.popover}>
          <p className={styles.title}>Tags</p>
          <p className={styles.subtitle}>Filter orders by tag</p>
          <div className={styles.list} role="group" aria-label="Filter orders by tags">
            {tags.map((tag) => (
              <label key={tag.id} className={styles.option}>
                <Checkbox
                  checked={selected.includes(tag.name)}
                  onChange={() => toggle(tag.name)}
                  className={styles.checkbox}
                >
                  <TagChip label={tag.name} color={tag.color} size="small" />
                </Checkbox>
              </label>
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
        className={`${styles.trigger} ${activeCount > 0 ? styles.triggerActive : ''}`}
        aria-label="Filter by tags"
      >
        <TagsOutlined />
        <span>Tags</span>
        {activeCount > 0 ? <span className={styles.count}>{activeCount}</span> : null}
      </button>
    </Popover>
  );
}
