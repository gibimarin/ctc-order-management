'use client';

import { App, Dropdown, Input } from 'antd';
import {
  CalendarOutlined,
  DownOutlined,
  FilterOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { APP_SUBTITLE, APP_TITLE, PRODUCT_OPTIONS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { FilterUsersDrawer } from '@/components/filters/FilterUsersDrawer';
import styles from './DashboardHeader.module.css';

const TYPE_OPTIONS = [
  { key: 'all', label: 'All Orders' },
  { key: 'judgement', label: 'Judgement' },
  { key: 'interim order', label: 'Interim Order' },
  { key: 'other', label: 'Other' },
];

export function DashboardHeader() {
  const search = useAppStore((s) => s.search);
  const setSearch = useAppStore((s) => s.setSearch);
  const product = useAppStore((s) => s.product);
  const applyUserFilters = useAppStore((s) => s.applyUserFilters);
  const { message } = App.useApp();
  const [filterOpen, setFilterOpen] = useState(false);
  const [calendarMode, setCalendarMode] = useState(false);

  const currentType = TYPE_OPTIONS.find((o) => o.key === product) ?? TYPE_OPTIONS[0];

  return (
    <div className={styles.header}>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{APP_TITLE}</h1>
        <p className={styles.subtitle}>{APP_SUBTITLE}</p>
      </div>

      <div className={styles.actions}>
        <div className={styles.searchWrap}>
          <Input
            allowClear
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders, users, cases…"
            prefix={<SearchOutlined className={styles.searchIcon} />}
            className={styles.searchInput}
            aria-label="Search orders"
          />
        </div>

        <button
          type="button"
          className={`${styles.actionButton} ${styles.filterButton}`}
          onClick={() => setFilterOpen(true)}
          aria-label="Open filter users panel"
        >
          <FilterOutlined />
          <span>Filter Users</span>
        </button>

        <button
          type="button"
          className={styles.actionButton}
          onClick={() => {
            setCalendarMode((v) => !v);
            message.info(calendarMode ? 'Date range view disabled' : 'Date range view enabled');
          }}
          aria-label="Calendar view"
        >
          <CalendarOutlined />
        </button>

        <Dropdown
          menu={{
            items: TYPE_OPTIONS.map((o) => ({
              key: o.key,
              label: o.label,
            })),
            onClick: ({ key }) => applyUserFilters({ product: key }),
            selectable: true,
            selectedKeys: [product],
          }}
          trigger={['click']}
        >
          <button type="button" className={`${styles.actionButton} ${styles.typeButton}`} aria-label="Filter by order type">
            <span className={styles.typeLabel}>Type: {currentType.label}</span>
            <DownOutlined className={styles.typeCaret} />
          </button>
        </Dropdown>
      </div>

      <FilterUsersDrawer open={filterOpen} onClose={() => setFilterOpen(false)} />
    </div>
  );
}
