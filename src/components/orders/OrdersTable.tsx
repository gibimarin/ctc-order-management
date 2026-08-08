'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Order } from '@/types';
import { useOrders } from '@/hooks/useOrders';
import { useAppStore } from '@/store/useAppStore';
import { App, Empty } from 'antd';
import { copyToClipboard, formatAddressLines } from '@/lib/utils';
import { StatusDropdown } from './StatusDropdown';
import { ExpandedOrderRow } from './ExpandedOrderRow';
import { OrdersToolbar } from './OrdersToolbar';
import { TablePagination } from './TablePagination';
import {
  ClerkCell,
  CourtCell,
  ECopyCell,
  OrderActionsCell,
  OrderDateCell,
  ProductsCell,
  SerialCell,
  TagsCell,
  UserInfoCell,
} from './cells';
import { OrderDetailsDrawer } from '@/components/order-details/OrderDetailsDrawer';
import { ESignModal } from '@/components/order-details/ESignModal';
import { LoadingState } from '@/components/common/LoadingState';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import styles from './OrdersTable.module.css';

export function OrdersTable() {
  const { paged, total, safePage } = useOrders();
  const pageSize = useAppStore((s) => s.pageSize);
  const search = useAppStore((s) => s.search);
  const district = useAppStore((s) => s.district);
  const courtEstablishment = useAppStore((s) => s.courtEstablishment);
  const product = useAppStore((s) => s.product);
  const testUsers = useAppStore((s) => s.testUsers);
  const tagFilter = useAppStore((s) => s.tagFilter);
  const { message } = App.useApp();

  const [bootLoading, setBootLoading] = useState(true);
  const [filtering, setFiltering] = useState(false);
  const [failed, setFailed] = useState(false);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const [allExpanded, setAllExpanded] = useState(false);
  const [detailsOrder, setDetailsOrder] = useState<Order | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [esignOrder, setEsignOrder] = useState<Order | null>(null);
  const [esignOpen, setEsignOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBootLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  const filterSignature = useMemo(
    () => JSON.stringify({ search, district, courtEstablishment, product, testUsers, tagFilter }),
    [search, district, courtEstablishment, product, testUsers, tagFilter],
  );

  const [prevSignature, setPrevSignature] = useState(filterSignature);
  if (!bootLoading && prevSignature !== filterSignature) {
    setPrevSignature(filterSignature);
    setFiltering(true);
  }

  useEffect(() => {
    if (!filtering) return;
    const timer = setTimeout(() => setFiltering(false), 260);
    return () => clearTimeout(timer);
  }, [filtering]);

  const handleCopyAddress = useCallback(
    async (order: Order) => {
      try {
        await copyToClipboard(formatAddressLines(order.user.address).join('\n'));
        message.success('Address copied');
      } catch {
        message.error('Could not copy address');
      }
    },
    [message],
  );

  const viewOrder = (order: Order) => {
    setDetailsOrder(order);
    setDetailsOpen(true);
  };

  const eSignOrder = (order: Order) => {
    setEsignOrder(order);
    setEsignOpen(true);
  };

  const columns: ColumnsType<Order> = [
    {
      title: '#',
      width: 70,
      render: (_, order) => <SerialCell order={order} />,
    },
    {
      title: 'User Info',
      width: 250,
      render: (_, order) => <UserInfoCell order={order} onCopyAddress={() => handleCopyAddress(order)} />,
    },
    {
      title: 'Court Complex',
      width: 180,
      render: (_, order) => <CourtCell order={order} />,
    },
    {
      title: 'Products',
      width: 220,
      render: (_, order) => <ProductsCell order={order} />,
    },
    {
      title: 'Order Date',
      width: 150,
      render: (_, order) => <OrderDateCell order={order} />,
    },
    {
      title: 'Status',
      width: 168,
      render: (_, order) => <StatusDropdown orderId={order.id} status={order.status} />,
    },
    {
      title: 'Order Details / E-sign',
      width: 104,
      render: (_, order) => <OrderActionsCell onView={() => viewOrder(order)} onESign={() => eSignOrder(order)} />,
    },
    {
      title: 'Tags / Note',
      width: 230,
      render: (_, order) => <TagsCell order={order} />,
    },
    {
      title: 'Clerk',
      width: 168,
      render: (_, order) => <ClerkCell order={order} />,
    },
    {
      title: 'E-copy',
      width: 130,
      render: (_, order) => <ECopyCell order={order} />,
    },
  ];

  const toggleExpandAll = useCallback(() => {
    const next = !allExpanded;
    setAllExpanded(next);
    setExpandedKeys(next ? paged.map((o) => o.id) : []);
  }, [allExpanded, paged]);

  if (bootLoading) {
    return <LoadingState label="Loading orders…" />;
  }

  const hasActiveFilters = Boolean(search.trim() || district || courtEstablishment || product !== 'all' || testUsers || tagFilter.length > 0);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <OrdersToolbar
          visibleCount={paged.length}
          totalCount={total}
          allExpanded={allExpanded}
          onToggleExpand={toggleExpandAll}
        />

        {failed ? (
          <ErrorState title="Failed to load orders" message="Something went wrong while loading the orders table." onRetry={() => setFailed(false)} />
        ) : total === 0 ? (
          <EmptyState
            title={hasActiveFilters ? 'No matching orders' : 'No orders yet'}
            description={
              hasActiveFilters
                ? 'Try adjusting your search or clearing the active filters.'
                : 'Orders will appear here once they are placed.'
            }
          />
        ) : (
          <div className={styles.tableWrap}>
            <Table<Order>
              rowKey={(o) => o.id}
              columns={columns}
              dataSource={paged}
              loading={filtering}
              pagination={false}
              scroll={{ x: 1560 }}
              expandable={{
                expandedRowKeys: expandedKeys,
                onExpandedRowsChange: (keys) => {
                  setExpandedKeys([...keys]);
                  setAllExpanded(keys.length === paged.length);
                },
                expandRowByClick: false,
                expandedRowRender: (order) => (
                  <ExpandedOrderRow order={order} onView={() => viewOrder(order)} onESign={() => eSignOrder(order)} />
                ),
              }}
              locale={{
                emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No orders" />,
              }}
              className={styles.table}
            />
          </div>
        )}

        {total > 0 ? (
          <TablePagination current={safePage} total={total} pageSize={pageSize} />
        ) : null}
      </div>

      <OrderDetailsDrawer order={detailsOrder} open={detailsOpen} onClose={() => setDetailsOpen(false)} />
      {esignOrder ? <ESignModal open={esignOpen} order={esignOrder} onClose={() => setEsignOpen(false)} /> : null}
    </div>
  );
}
