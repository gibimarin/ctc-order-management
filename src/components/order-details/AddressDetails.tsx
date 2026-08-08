'use client';

import type { Order } from '@/types';
import { formatAddressLines } from '@/lib/utils';
import { CopyButton } from '@/components/common/CopyButton';
import styles from './details.module.css';

export function AddressDetails({ order }: { order: Order }) {
  const address = order.details.address;
  const rows: Array<[string, string]> = [
    ['Pincode', address.pincode],
    ['Address Line 1', address.line1],
    ['Address Line 2', address.line2],
    ['City', address.city],
    ['District', address.district],
    ['State', address.state],
    ['Country', address.country],
  ];

  const cardLines = formatAddressLines(address);
  const fullAddress = [
    address.name,
    address.line1,
    address.line2,
    `${[address.city, address.district, address.state, address.country].filter(Boolean).join(', ')}, ${address.pincode}`,
    address.phone,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className={styles.stack}>
      <div className={styles.list}>
        {rows.map(([label, value]) => (
          <div className={styles.row} key={label}>
            <span className={styles.label}>{label}</span>
            <span className={styles.value}>{value}</span>
          </div>
        ))}
      </div>

      <div className={styles.cardBlock}>
        <div className={styles.cardHead}>
          <span className={styles.cardTitle}>Address Card</span>
          <CopyButton
            text={fullAddress}
            label="Copy Address"
            successMessage="Address copied"
            className={styles.copyAddress}
            ariaLabel="Copy formatted address"
          />
        </div>
        <address className={styles.addressCard}>
          {cardLines.map((line, i) => (
            <span key={`${line}-${i}`}>{line}</span>
          ))}
        </address>
      </div>
    </div>
  );
}
