import { create } from 'zustand';
import type { Clerk, Order, OrderStatus, TagOption } from '@/types';
import { ORDERS } from '@/data/orders';
import { CLERKS } from '@/data/clerks';
import { AVAILABLE_TAGS } from '@/data/tags';
import { COURT_ESTABLISHMENTS, DISTRICTS } from '@/data/filters';
import { uid } from '@/lib/utils';

export type TabKey = 'orders' | 'clerks' | 'courts' | 'districts' | 'eligible-users';

interface AppState {
  orders: Order[];
  tags: TagOption[];
  clerks: Clerk[];
  districts: string[];
  courtEstablishments: string[];

  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;

  search: string;
  setSearch: (value: string) => void;

  district: string | undefined;
  courtEstablishment: string | undefined;
  product: string;
  testUsers: boolean;
  tagFilter: string[];
  applyUserFilters: (f: { district?: string; courtEstablishment?: string; product?: string; testUsers?: boolean }) => void;
  resetUserFilters: () => void;
  applyTagFilter: (tags: string[]) => void;
  resetTagFilter: () => void;

  page: number;
  pageSize: number;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;

  updateOrderStatus: (orderId: number, status: OrderStatus) => void;
  addOrderTag: (orderId: number, tagName: string) => void;
  removeOrderTag: (orderId: number, tagName: string) => void;
  assignClerk: (orderId: number, clerkId: string) => void;
  addClerk: (clerk: Omit<Clerk, 'id'>) => Clerk;
  updateClerk: (clerk: Clerk) => void;
  deleteClerk: (clerkId: string) => void;
  addTag: (name: string, color: string) => TagOption;
  setECopy: (orderId: number, state: Order['eCopy']) => void;
}

export const useAppStore = create<AppState>((set) => ({
  orders: ORDERS,
  tags: AVAILABLE_TAGS,
  clerks: CLERKS,
  districts: DISTRICTS,
  courtEstablishments: COURT_ESTABLISHMENTS,

  activeTab: 'orders',
  setActiveTab: (activeTab) => set({ activeTab, page: 1 }),

  search: '',
  setSearch: (search) => set({ search, page: 1 }),

  district: undefined,
  courtEstablishment: undefined,
  product: 'all',
  testUsers: false,
  tagFilter: [],
  applyUserFilters: (f) =>
    set({
      district: f.district,
      courtEstablishment: f.courtEstablishment,
      product: f.product ?? 'all',
      testUsers: f.testUsers ?? false,
      page: 1,
    }),
  resetUserFilters: () => set({ district: undefined, courtEstablishment: undefined, product: 'all', testUsers: false, page: 1 }),
  applyTagFilter: (tagFilter) => set({ tagFilter, page: 1 }),
  resetTagFilter: () => set({ tagFilter: [], page: 1 }),

  page: 1,
  pageSize: 10,
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),

  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    })),
  addOrderTag: (orderId, tagName) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, tags: o.tags.includes(tagName) ? o.tags : [...o.tags, tagName] } : o,
      ),
    })),
  removeOrderTag: (orderId, tagName) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, tags: o.tags.filter((t) => t !== tagName) } : o)),
    })),
  assignClerk: (orderId, clerkId) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, clerkId } : o)),
    })),
  addClerk: (clerk) => {
    const newClerk: Clerk = { ...clerk, id: uid('clk') };
    set((state) => ({ clerks: [...state.clerks, newClerk] }));
    return newClerk;
  },
  updateClerk: (clerk) =>
    set((state) => ({
      clerks: state.clerks.map((c) => (c.id === clerk.id ? clerk : c)),
    })),
  deleteClerk: (clerkId) => set((state) => ({ clerks: state.clerks.filter((c) => c.id !== clerkId) })),
  addTag: (name, color) => {
    const tag: TagOption = { id: uid('tag'), name, color };
    set((state) => ({ tags: [...state.tags, tag] }));
    return tag;
  },
  setECopy: (orderId, state) =>
    set((s) => ({ orders: s.orders.map((o) => (o.id === orderId ? { ...o, eCopy: state } : o)) })),
}));
