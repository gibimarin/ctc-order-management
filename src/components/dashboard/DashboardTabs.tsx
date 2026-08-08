'use client';

import { useAppStore, type TabKey } from '@/store/useAppStore';
import { COURTS, DISTRICTS, ELIGIBLE_USERS } from '@/data/filters';
import { CLERKS } from '@/data/clerks';
import styles from './DashboardTabs.module.css';

export function DashboardTabs() {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const ordersCount = useAppStore((s) => s.orders.length);

  const tabs: Array<{ key: TabKey; label: string; count: number }> = [
    { key: 'orders', label: 'Orders', count: ordersCount },
    { key: 'clerks', label: 'Clerks', count: CLERKS.length },
    { key: 'courts', label: 'Courts', count: COURTS.length },
    { key: 'districts', label: 'Districts', count: DISTRICTS.length },
    { key: 'eligible-users', label: 'Eligible Users', count: ELIGIBLE_USERS.length },
  ];

  return (
    <div className={styles.tabs} role="tablist" aria-label="Dashboard sections">
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={`${styles.tab} ${active ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <span className={styles.tabLabel}>{tab.label}</span>
            <span className={styles.tabCount}>{tab.count}</span>
          </button>
        );
      })}
    </div>
  );
}
