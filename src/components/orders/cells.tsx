'use client';

import {
  CopyOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  FilePdfOutlined,
  FileTextOutlined,
  MoreOutlined,
  PaperClipOutlined,
  ShareAltOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { App, Dropdown, Popconfirm, Tooltip } from 'antd';
import type { Order } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { formatCurrency, formatDateShort, formatDateTime } from '@/lib/utils';
import { TagChip } from '@/components/tags/TagChip';
import { TagSelector } from '@/components/tags/TagSelector';
import { EcopyUpload } from './EcopyUpload';
import styles from './cells.module.css';

export function UserInfoCell({ order, onCopyAddress }: { order: Order; onCopyAddress: () => void }) {
  return (
    <div className={styles.userInfo}>
      <span className={styles.avatar} aria-hidden="true">
        {order.user.avatarInitials}
      </span>
      <div className={styles.userText}>
        <span className={styles.userName}>{order.user.name}</span>
        <span className={styles.userPhone}>{order.user.phone}</span>
        <span className={styles.userCase}>{order.user.caseNumber}</span>
        <button type="button" className={styles.copyAddressButton} onClick={onCopyAddress}>
          <CopyOutlined />
          <span>Copy Address</span>
        </button>
      </div>
    </div>
  );
}

export function CourtCell({ order }: { order: Order }) {
  return (
    <div className={styles.courtCell}>
      <span className={styles.courtComplex}>{order.court.complex}</span>
      <span className={styles.courtDetail}>{order.court.detail}</span>
    </div>
  );
}

export function ProductsCell({ order }: { order: Order }) {
  return (
    <div className={styles.productsCell}>
      {order.products.map((product) => (
        <div key={product.id} className={styles.productRow}>
          <span className={styles.productName}>{product.name}</span>
          <span className={styles.productPrice}>{formatCurrency(product)}</span>
        </div>
      ))}
    </div>
  );
}

export function OrderDateCell({ order }: { order: Order }) {
  return (
    <div className={styles.dateCell}>
      <span className={styles.dateMain}>{formatDateShort(order.orderDate)}</span>
      <span className={styles.dateTime}>{order.orderTime}</span>
      <span className={styles.dateElapsed}>
        {order.daysSincePayment === 1
          ? '1 day since payment'
          : `${String(order.daysSincePayment).padStart(2, '0')} days since payment`}
      </span>
    </div>
  );
}

export function OrderActionsCell({
  order,
  onView,
  onESign,
}: {
  order: Order;
  onView: () => void;
  onESign: () => void;
}) {
  return (
    <div className={styles.actionsCell}>
      <Tooltip title="View order details">
        <button type="button" className={styles.iconAction} onClick={onView} aria-label="View order details">
          <EyeOutlined />
        </button>
      </Tooltip>
      <Tooltip title="E-sign documents">
        <button type="button" className={styles.iconAction} onClick={onESign} aria-label="E-sign documents">
          <FilePdfOutlined />
        </button>
      </Tooltip>
      <span className={styles.actionLabels}>
        <span className={styles.actionLabel}>View</span>
        <span className={styles.actionLabel}>E-sign</span>
      </span>
    </div>
  );
}

export function ClerkCell({ order }: { order: Order }) {
  const clerks = useAppStore((s) => s.clerks);
  const deleteClerk = useAppStore((s) => s.deleteClerk);
  const { message } = App.useApp();
  const clerk = clerks.find((c) => c.id === order.clerkId);

  if (!clerk) {
    return (
      <span className={styles.unassigned} aria-label="Not assigned">
        —
      </span>
    );
  }

  const items = [
    { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
    { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    { key: 'share', icon: <ShareAltOutlined />, label: 'Share' },
  ];

  const handleMenu = (key: string) => {
    if (key === 'edit') {
      message.info(`Edit clerk ${clerk.name}`);
    } else if (key === 'share') {
      message.success(`Assignment shared with ${clerk.name}`);
    }
  };

  return (
    <div className={styles.clerkCell}>
      <span className={styles.clerkAvatar}>{clerk.name.slice(0, 2).toUpperCase()}</span>
      <span className={styles.clerkName}>{clerk.name}</span>
      <Dropdown
        trigger={['click']}
        menu={{
          items,
          onClick: ({ key }) => {
            if (key === 'delete') return;
            handleMenu(key);
          },
        }}
        placement="bottomRight"
      >
        <button type="button" className={styles.moreButton} aria-label={`Actions for clerk ${clerk.name}`}>
          <MoreOutlined />
        </button>
      </Dropdown>
      <Popconfirm
        title="Delete clerk"
        description={`Delete ${clerk.name} from the clerk list?`}
        okText="Delete"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
        onConfirm={() => {
          deleteClerk(clerk.id);
          message.success(`Clerk ${clerk.name} deleted`);
        }}
      >
        <button type="button" className={styles.deleteButton} aria-label={`Delete clerk ${clerk.name}`}>
          <DeleteOutlined />
        </button>
      </Popconfirm>
    </div>
  );
}

export function ECopyCell({ order }: { order: Order }) {
  const { message } = App.useApp();
  const setECopy = useAppStore((s) => s.setECopy);

  if (order.eCopy?.uploaded) {
    return (
      <div className={styles.ecopyCell}>
        <span className={styles.ecopyDone}>
          <FileTextOutlined />
          <span>{order.eCopy.fileName}</span>
        </span>
      </div>
    );
  }

  const handleSuccess = (fileName: string) => {
    setECopy(order.id, { uploaded: true, fileName, uploadedAt: 'Just now' });
    message.success('Upload completed');
  };

  return (
    <div className={styles.ecopyCell}>
      <EcopyUpload onSuccess={handleSuccess} onError={() => message.error('Upload failed. Please try again.')} />
    </div>
  );
}

export function TagsCell({ order }: { order: Order }) {
  const tags = useAppStore((s) => s.tags);
  const addOrderTag = useAppStore((s) => s.addOrderTag);
  const removeOrderTag = useAppStore((s) => s.removeOrderTag);

  const tagMeta = (name: string) => tags.find((t) => t.name === name);

  return (
    <div className={styles.tagsCell}>
      <div className={styles.tagList}>
        {order.tags.map((name) => {
          const meta = tagMeta(name);
          if (!meta) return null;
          return (
            <TagChip
              key={name}
              label={name}
              color={meta.color}
              size="small"
              trigger="remove"
              onRemove={() => removeOrderTag(order.id, name)}
            />
          );
        })}
        {order.note ? (
          <Tooltip title={order.note}>
            <span className={styles.noteChip}>
              <PaperClipOutlined />
            </span>
          </Tooltip>
        ) : null}
        {order.tags.length === 0 && !order.note ? <span className={styles.noTags}>—</span> : null}
      </div>
      <div className={styles.tagActions}>
        <TagSelector
          orderId={order.id}
          selected={order.tags}
          onToggle={(tag) =>
            order.tags.includes(tag) ? removeOrderTag(order.id, tag) : addOrderTag(order.id, tag)
          }
        />
      </div>
    </div>
  );
}

export function SerialCell({ order }: { order: Order }) {
  return <span className={styles.serial}>{order.id}</span>;
}
