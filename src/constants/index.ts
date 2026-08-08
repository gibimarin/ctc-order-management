import type { OrderStatus, ProductType, TagColor } from '@/types';

export const APP_NAME = 'CourtLine';
export const APP_TITLE = 'Certified True Copy (47834)';
export const APP_SUBTITLE = 'Manage Your CTC Orders Here';

export const PAGE_SIZE = 10;

export const STATUS_OPTIONS: OrderStatus[] = [
  'order placed',
  'payment completed',
  'assigned',
  'applied',
  'dispatched',
  'delivered',
  'cancelled',
];

export const STATUS_META: Record<OrderStatus, { color: string; bg: string; label: string }> = {
  'order placed': { color: '#8a6d1a', bg: '#fff8e1', label: 'Order Placed' },
  'payment completed': { color: '#1e6f4f', bg: '#e5f6ee', label: 'Payment Completed' },
  assigned: { color: '#1b5aa6', bg: '#e8f0fe', label: 'Assigned' },
  applied: { color: '#6a4bb8', bg: '#f0ebfc', label: 'Applied' },
  dispatched: { color: '#0b7285', bg: '#e0f7fa', label: 'Dispatched' },
  delivered: { color: '#2e7d32', bg: '#e8f5e9', label: 'Delivered' },
  cancelled: { color: '#b3261e', bg: '#fdecea', label: 'Cancelled' },
};

export const PRODUCT_OPTIONS: Array<{ value: ProductType | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'judgement', label: 'Judgement' },
  { value: 'interim order', label: 'Interim Order' },
  { value: 'other', label: 'Other' },
];

export const TAG_COLORS: TagColor[] = [
  { name: 'blue', hex: '#2563eb' },
  { name: 'green', hex: '#16a34a' },
  { name: 'orange', hex: '#ea580c' },
  { name: 'purple', hex: '#9333ea' },
  { name: 'pink', hex: '#db2777' },
  { name: 'red', hex: '#dc2626' },
  { name: 'teal', hex: '#0d9488' },
  { name: 'brown', hex: '#92400e' },
  { name: 'indigo', hex: '#4f46e5' },
  { name: 'cyan', hex: '#0891b2' },
  { name: 'lime', hex: '#65a30d' },
  { name: 'slate', hex: '#475569' },
];

export const SIDEBAR_NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { key: 'orders', label: 'Orders', icon: 'file-text', badge: 121 },
  { key: 'clerks', label: 'Clerks', icon: 'team' },
  { key: 'courts', label: 'Courts', icon: 'bank' },
  { key: 'districts', label: 'Districts', icon: 'environment' },
  { key: 'eligible-users', label: 'Eligible Users', icon: 'user' },
] as const;

export type SidebarKey = (typeof SIDEBAR_NAV)[number]['key'] | 'dashboard' | 'settings' | 'help';

export const ORDER_SUMMARY_LABELS = ['Payment completed', 'Order placed', 'Assigned', 'Applied', 'Dispatched', 'Delivered'] as const;
