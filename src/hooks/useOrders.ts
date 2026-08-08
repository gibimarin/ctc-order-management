import { useMemo } from 'react';
import type { Order, OrderStatus, ProductType } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { PAGE_SIZE } from '@/constants';

export const TEST_USERS = new Set(['Fathima Noushad', 'Ravi Varma', 'Maya Nair']);

export interface OrdersQuery {
  search: string;
  district?: string;
  courtEstablishment?: string;
  product?: string;
  testUsers: boolean;
  tagFilter: string[];
  status?: OrderStatus;
}

export function filterOrders(orders: Order[], query: OrdersQuery): Order[] {
  const {
    search,
    district,
    courtEstablishment,
    product,
    testUsers,
    tagFilter,
    status,
  } = query;
  const q = search.trim().toLowerCase();

  return orders.filter((order) => {
    if (status && order.status !== status) return false;
    if (testUsers && !TEST_USERS.has(order.user.name)) return false;
    if (district && !`${order.court.complex} ${order.court.detail}`.toLowerCase().includes(district.toLowerCase())) {
      return false;
    }
    if (courtEstablishment && order.court.complex !== courtEstablishment) return false;
    if (product && product !== 'all') {
      const type = product.toLowerCase() as ProductType;
      if (!order.products.some((p) => p.type === type)) return false;
    }
    if (tagFilter.length > 0 && !tagFilter.some((tag) => order.tags.includes(tag))) return false;
    if (q) {
      const haystack = [
        String(order.id),
        order.user.name,
        order.user.phone,
        order.user.caseNumber,
        order.court.complex,
        order.court.detail,
        ...order.products.map((p) => p.name),
        ...order.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function useOrders() {
  const orders = useAppStore((s) => s.orders);
  const search = useAppStore((s) => s.search);
  const district = useAppStore((s) => s.district);
  const courtEstablishment = useAppStore((s) => s.courtEstablishment);
  const product = useAppStore((s) => s.product);
  const testUsers = useAppStore((s) => s.testUsers);
  const tagFilter = useAppStore((s) => s.tagFilter);
  const page = useAppStore((s) => s.page);
  const pageSize = useAppStore((s) => s.pageSize);

  return useMemo(() => {
    const filtered = filterOrders(orders, {
      search,
      district,
      courtEstablishment,
      product,
      testUsers,
      tagFilter,
    });
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);
    return { filtered, paged, total, totalPages, safePage };
  }, [orders, search, district, courtEstablishment, product, testUsers, tagFilter, page, pageSize]);
}

export function useTagColor(name: string): string {
  const tags = useAppStore((s) => s.tags);
  return tags.find((t) => t.name === name)?.color ?? '#475569';
}
