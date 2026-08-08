'use client';

import { App, Checkbox, Popover } from 'antd';
import { PlusOutlined, TagOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { CreateTagModal } from './CreateTagModal';
import { TagChip } from './TagChip';
import styles from './TagSelector.module.css';

interface TagSelectContentProps {
  orderId: number;
  selected: string[];
  onToggle: (tagName: string) => void;
  onClose: () => void;
}

function TagSelectContent({ orderId, selected, onToggle, onClose }: TagSelectContentProps) {
  const tags = useAppStore((s) => s.tags);
  const [createOpen, setCreateOpen] = useState(false);

  const handleCreate = () => {
    onClose();
    setCreateOpen(true);
  };

  return (
    <div className={styles.popover}>
      <p className={styles.popoverTitle}>Choose Tag</p>
      <div className={styles.tagList} role="group" aria-label="Available tags">
        {tags.map((tag) => {
          const checked = selected.includes(tag.name);
          return (
            <label key={tag.id} className={styles.tagOption}>
              <Checkbox
                checked={checked}
                onChange={() => onToggle(tag.name)}
                className={styles.checkbox}
              />
              <TagChip label={tag.name} color={tag.color} size="small" />
            </label>
          );
        })}
        {tags.length === 0 ? <p className={styles.emptyText}>No tags yet. Create one below.</p> : null}
      </div>
      <button type="button" className={styles.createButton} onClick={handleCreate}>
        <PlusOutlined />
        <span>Create New Tag</span>
      </button>
      <CreateTagModal open={createOpen} onClose={() => setCreateOpen(false)} onCreated={() => {}} />
    </div>
  );
}

interface TagSelectorProps {
  orderId: number;
  selected: string[];
  onToggle: (tagName: string) => void;
}

export function TagSelector({ orderId, selected, onToggle }: TagSelectorProps) {
  const [open, setOpen] = useState(false);
  const { message } = App.useApp();

  const toggle = (tagName: string) => {
    const willAdd = !selected.includes(tagName);
    onToggle(tagName);
    message.success(willAdd ? `Tag "${tagName}" added` : `Tag "${tagName}" removed`);
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement="bottomLeft"
      content={<TagSelectContent orderId={orderId} selected={selected} onToggle={toggle} onClose={() => setOpen(false)} />}
      overlayClassName={styles.popoverWrap}
    >
      <button type="button" className={styles.chooseButton} aria-label="Choose tags">
        <TagOutlined />
        <span>Choose Tag</span>
      </button>
    </Popover>
  );
}
