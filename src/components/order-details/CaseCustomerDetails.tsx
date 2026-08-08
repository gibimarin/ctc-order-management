'use client';

import type { Order } from '@/types';
import styles from './details.module.css';

export function CaseCustomerDetails({ order }: { order: Order }) {
  const data = order.details.caseAndCustomer;
  const rows: Array<[string, string]> = [
    ['Case Number', data.caseNumber],
    ['Legal Name', data.legalName],
    ['Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone],
    ['Delivery Feedback', data.deliveryFeedback],
    ['Issue', data.issue],
  ];

  return (
    <div className={styles.list}>
      {rows.map(([label, value]) => (
        <div className={styles.row} key={label}>
          <span className={styles.label}>{label}</span>
          <span className={styles.value}>{value}</span>
        </div>
      ))}
    </div>
  );
}
