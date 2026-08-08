'use client';

import type { Order } from '@/types';
import { formatCurrency } from '@/lib/utils';
import styles from './details.module.css';

export function ProductDetails({ order }: { order: Order }) {
  const products = order.details.products;

  if (products.length === 0) {
    return <p className={styles.empty}>No products for this order.</p>;
  }

  return (
    <div className={styles.stack}>
      {products.map((product, index) => (
        <div className={styles.productCard} key={product.id}>
          <div className={styles.productHead}>
            <span className={styles.productTitle}>Product {index + 1}</span>
            <span className={styles.productPrice}>{formatCurrency(product)}</span>
          </div>
          <div className={styles.list}>
            <div className={styles.row}>
              <span className={styles.label}>Type</span>
              <span className={styles.value}>{product.type}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Order Date</span>
              <span className={styles.value}>{product.orderDate ?? 'N/A'}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>File</span>
              <span className={styles.value}>{product.file ?? 'N/A'}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
