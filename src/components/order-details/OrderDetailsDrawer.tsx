'use client';

import { App, Drawer, Tabs } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { Order } from '@/types';
import { CopyButton } from '@/components/common/CopyButton';
import { CaseCustomerDetails } from './CaseCustomerDetails';
import { AddressDetails } from './AddressDetails';
import { ProductDetails } from './ProductDetails';
import { ESignDetails } from './ESignDetails';
import { formatDateTime } from '@/lib/utils';
import styles from './OrderDetailsDrawer.module.css';

interface OrderDetailsDrawerProps {
  order: Order | null;
  open: boolean;
  onClose: () => void;
}

export function OrderDetailsDrawer({ order, open, onClose }: OrderDetailsDrawerProps) {
  const { message } = App.useApp();
  const [activeTab, setActiveTab] = useState('case');

  if (!order) return null;

  const summary = order.details.summary;
  const copyDetailsText = [
    `Order ID: ${summary.orderId}`,
    `Tracking ID: ${summary.trackingId}`,
    ...summary.events.map((e) => `${e.label}: ${e.date}`),
  ].join('\n');

  const items = [
    { key: 'case', label: 'Case & Customer Details', children: <CaseCustomerDetails order={order} /> },
    { key: 'address', label: 'Address', children: <AddressDetails order={order} /> },
    { key: 'products', label: 'Products', children: <ProductDetails order={order} /> },
    {
      key: 'esign',
      label: 'Digio eSign Documents',
      children: <ESignDetails order={order} onMessage={message.info} />,
    },
  ];

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      width={560}
      title={null}
      closable={false}
      className={styles.drawer}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <p className={styles.title}>Order Details</p>
          <div className={styles.headActions}>
            <CopyButton
              text={copyDetailsText}
              label="Copy Details"
              successMessage="Order details copied"
              className={styles.copyButton}
              ariaLabel="Copy order details"
            />
            <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close order details">
              <CloseOutlined />
            </button>
          </div>
        </div>

        <div className={styles.summary}>
          <div className={styles.summaryGrid}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Order ID</span>
              <span className={styles.summaryValue}>#{summary.orderId}</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Tracking ID</span>
              <span className={styles.summaryValue}>{summary.trackingId}</span>
            </div>
          </div>
          <div className={styles.timeline}>
            {summary.events.map((event, index) => {
              const done = event.date.length > 0 && index < 4;
              return (
                <div className={`${styles.event} ${done ? styles.eventDone : ''}`} key={event.label}>
                  <span className={styles.eventDot} aria-hidden="true" />
                  <div className={styles.eventBody}>
                    <span className={styles.eventLabel}>{event.label}</span>
                    <span className={styles.eventDate}>{formatDateTime(event.date)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={items}
          className={styles.tabs}
          tabBarStyle={{ fontWeight: 500 }}
        />
      </div>
    </Drawer>
  );
}
