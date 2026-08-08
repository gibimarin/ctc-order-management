'use client';

import { useMemo } from 'react';
import { EnvironmentOutlined } from '@ant-design/icons';
import { useAppStore } from '@/store/useAppStore';
import { COURTS, DISTRICTS } from '@/data/filters';
import { EmptyState } from '@/components/common/EmptyState';
import styles from './panels.module.css';

export function DistrictsPanel() {
  const orders = useAppStore((s) => s.orders);

  const districtStats = useMemo(() => {
    return DISTRICTS.map((district) => {
      const courtCount = COURTS.filter((c) => c.district === district).length;
      const orderCount = orders.filter((o) => o.court.detail.includes(district) || o.court.complex.includes(district)).length;
      return { district, courtCount, orderCount };
    });
  }, [orders]);

  return (
    <div className={styles.panel}>
      <div className={styles.panelHead}>
        <p className={styles.panelTitle}>Districts ({DISTRICTS.length})</p>
        <p className={styles.panelSubtitle}>Order coverage by district</p>
      </div>

      {districtStats.length === 0 ? (
        <EmptyState title="No districts" description="Districts will appear here once configured." />
      ) : (
        <div className={styles.districtGrid}>
          {districtStats.map((d) => (
            <div className={styles.districtCard} key={d.district}>
              <span className={styles.districtIcon}>
                <EnvironmentOutlined />
              </span>
              <div className={styles.districtInfo}>
                <span className={styles.districtName}>{d.district}</span>
                <span className={styles.districtMeta}>
                  {d.courtCount} courts · {d.orderCount} orders
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
