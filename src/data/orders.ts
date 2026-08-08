import type { Address, CaseDetails, Order, OrderStatus, Product, ProductType, TagOption } from '@/types';
import { CLERKS } from './clerks';
import { AVAILABLE_TAGS } from './tags';

interface UserSeed {
  name: string;
  phone: string;
  caseNumber: string;
  address: Address;
}

const ADDRESS_BASE = {
  line1: '67/67A flat no D 1st floor, attaniyathu road vennala',
  line2: 'Near railway station',
  city: 'Kochi',
  district: 'Ernakulam',
  state: 'Kerala',
  country: 'India',
};

const USER_SEEDS: UserSeed[] = [
  {
    name: 'Soji Abraham',
    phone: '+91 98470 12345',
    caseNumber: 'WA 233/2024',
    address: { ...ADDRESS_BASE, name: 'Soji Abraham', pincode: '682028', phone: '+91 98470 12345' },
  },
  {
    name: 'Shaman',
    phone: '+91 96335 21870',
    caseNumber: 'OS/300179/2024',
    address: { ...ADDRESS_BASE, name: 'Shaman', pincode: '682020', phone: '+91 96335 21870' },
  },
  {
    name: 'Gopalan',
    phone: '+91 81293 45566',
    caseNumber: 'M.C. 455/2025',
    address: { ...ADDRESS_BASE, name: 'Gopalan', pincode: '680001', phone: '+91 81293 45566' },
  },
  {
    name: 'Laisamma George',
    phone: '+91 98765 43210',
    caseNumber: 'WA 233/2024',
    address: { ...ADDRESS_BASE, name: 'Laisamma George', pincode: '682028', phone: '+91 98765 43210' },
  },
  {
    name: 'Anil Philip',
    phone: '+91 94950 11223',
    caseNumber: 'OS/300179/2024',
    address: { ...ADDRESS_BASE, name: 'Anil Philip', pincode: '682042', phone: '+91 94950 11223' },
  },
  {
    name: 'Fathima Noushad',
    phone: '+91 79022 04411',
    caseNumber: 'OP 1201/2025',
    address: { ...ADDRESS_BASE, name: 'Fathima Noushad', pincode: '683101', phone: '+91 79022 04411' },
  },
  {
    name: 'Ravi Varma',
    phone: '+91 98460 77890',
    caseNumber: 'RP 88/2025',
    address: { ...ADDRESS_BASE, name: 'Ravi Varma', pincode: '680001', phone: '+91 98460 77890' },
  },
  {
    name: 'Sunitha Devi',
    phone: '+91 94470 23456',
    caseNumber: 'CC 12/2026',
    address: { ...ADDRESS_BASE, name: 'Sunitha Devi', pincode: '680025', phone: '+91 94470 23456' },
  },
  {
    name: 'Krishna Prasad',
    phone: '+91 99950 33445',
    caseNumber: 'WP(C) 220/2026',
    address: { ...ADDRESS_BASE, name: 'Krishna Prasad', pincode: '680101', phone: '+91 99950 33445' },
  },
  {
    name: 'Maya Nair',
    phone: '+91 90480 11234',
    caseNumber: 'SC 452/2025',
    address: { ...ADDRESS_BASE, name: 'Maya Nair', pincode: '682030', phone: '+91 90480 11234' },
  },
  {
    name: 'Sajeev Thomas',
    phone: '+91 95670 22334',
    caseNumber: 'IA 1991/2025',
    address: { ...ADDRESS_BASE, name: 'Sajeev Thomas', pincode: '680001', phone: '+91 95670 22334' },
  },
];

const COURT_SEEDS = [
  { complex: 'Court Complex, Kunnamkulam', detail: 'Kunnamkulam' },
  { complex: 'District Court Thrissur', detail: 'Thrissur' },
  { complex: 'JFCM 1 District Court Thrissur', detail: 'Thrissur' },
  { complex: 'Munsiff Court, Chalakudy', detail: 'Chalakudy' },
  { complex: 'High Court of Kerala, Ernakulam', detail: 'Ernakulam' },
];

interface ProductSeed {
  name: string;
  type: ProductType;
  price: number;
  currency: 'INR' | 'USD';
}

const PRODUCT_SEEDS: ProductSeed[] = [
  { name: 'Judgement #584854', type: 'judgement', price: 3500, currency: 'INR' },
  { name: 'Interim Order #487565', type: 'interim order', price: 150, currency: 'USD' },
  { name: 'Judgement #20114', type: 'judgement', price: 2500, currency: 'INR' },
  { name: 'Joint Petition Filed Under Section 13 B', type: 'other', price: 5000, currency: 'INR' },
  { name: 'Certified Copy #77812', type: 'other', price: 1200, currency: 'INR' },
  { name: 'Interim Order #33440', type: 'interim order', price: 1800, currency: 'INR' },
  { name: 'Judgement #90215', type: 'judgement', price: 4200, currency: 'INR' },
];

const STATUSES: OrderStatus[] = [
  'order placed',
  'order placed',
  'order placed',
  'payment completed',
  'payment completed',
  'assigned',
  'applied',
  'dispatched',
  'delivered',
  'delivered',
  'cancelled',
];

const NOTES = [
  'Follow up case for details',
  'Waiting for court fee receipt',
  'Client confirmed via SMS',
  'Verify address before dispatch',
  'Customer requested call back',
  'Aadhaar verification pending',
  undefined,
  undefined,
  undefined,
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

const RAND = mulberry32(20260207);

function buildDetails(
  order: {
    id: number;
    user: UserSeed;
    court: { complex: string; detail: string };
    products: Product[];
    orderDate: string;
  },
): Order['details'] {
  const baseDate = new Date(order.orderDate);
  const user = order.user;
  const productTypeLabel =
    order.products[0]?.type === 'judgement'
      ? 'Certified True Copy - Judgment'
      : order.products[0]?.type === 'interim order'
        ? 'Certified True Copy - Interim Order'
        : 'Certified True Copy - Other Document';

  const caseDetails: CaseDetails = {
    caseNumber: user.caseNumber,
    legalName: user.name,
    name: user.name,
    email: `${user.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
    phone: user.phone.replace(/\s/g, ''),
    deliveryFeedback: '-',
    issue: 'N/A',
    caseName: `${user.name} & Other vs State Of Kerala & Others`,
    cnrNumber: 'KLHC010922112023',
    courtEstablishment: order.court.complex,
    documentType: productTypeLabel,
    orderNumber: `${order.id}/2026`,
    orderDate: `${baseDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`,
  };

  return {
    summary: {
      orderId: order.id,
      trackingId: `EL${String(767335963 + order.id)}IN`,
      events: [
        { label: 'Payment completed', date: `${order.orderDate} 01:54 PM` },
        { label: 'Order placed', date: `${order.orderDate} 02:01 PM` },
        { label: 'Assigned', date: addDays(baseDate, 4).toISOString().slice(0, 10) },
        { label: 'Applied', date: addDays(baseDate, 20).toISOString().slice(0, 10) },
        { label: 'Dispatched', date: addDays(baseDate, 22).toISOString().slice(0, 10) },
        { label: 'Delivered', date: addDays(baseDate, 28).toISOString().slice(0, 10) },
      ],
    },
    caseAndCustomer: {
      caseNumber: user.caseNumber,
      legalName: user.name,
      name: user.name,
      email: `${user.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      phone: user.phone.replace(/\s/g, ''),
      deliveryFeedback: '-',
      issue: 'N/A',
    },
    address: user.address,
    products: order.products,
    eSignDocuments: [
      {
        id: 'esign-1',
        label: 'eSign 1',
        digioId: `DIGIO-${String(8844200 + order.id)}`,
        status: order.products[0]?.type === 'other' ? 'pending' : 'completed',
        signedDocument: 'signed_judgement_01.pdf',
        auditLog: 'audit_log_01.json',
      },
    ],
  };
}

function buildOrder(index: number): Order {
  const user = USER_SEEDS[index % USER_SEEDS.length];
  const court = COURT_SEEDS[index % COURT_SEEDS.length];
  const base = new Date(2026, 0, 28, 12, 57);
  const orderDate = addDays(base, index % 48);
  const orderTime = `${orderDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })}`;

  const productCount = 1 + (index % 3 === 0 ? 1 : 0);
  const productSeeds = Array.from({ length: productCount }, (_, i) => PRODUCT_SEEDS[(index + i) % PRODUCT_SEEDS.length]);
  const products: Product[] = productSeeds.map((p, i) => ({
    id: `prd-${index}-${i}`,
    name: p.name,
    type: p.type,
    price: p.price,
    currency: p.currency,
    orderDate: i === 0 ? `${orderDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : undefined,
    file: i === 0 ? (index % 4 === 0 ? 'judgement_584854.pdf' : 'N/A') : undefined,
  }));

  const tagCount = Math.floor(RAND() * 3);
  const tagPool: TagOption[] = [...AVAILABLE_TAGS];
  const tags: string[] = [];
  for (let t = 0; t < tagCount && tagPool.length > 0; t += 1) {
    const idx = Math.floor(RAND() * tagPool.length);
    tags.push(tagPool[idx].name);
    tagPool.splice(idx, 1);
  }

  const status = STATUSES[(index * 7 + 3) % STATUSES.length];
  const hasClerk = index % 3 !== 1;
  const clerk = hasClerk ? CLERKS[index % CLERKS.length] : undefined;
  const note = NOTES[index % NOTES.length];

  return {
    id: 2298 - index,
    user: {
      name: user.name,
      phone: user.phone,
      caseNumber: user.caseNumber,
      avatarInitials: user.name
        .split(/\s+/)
        .map((n) => n[0])
        .slice(0, 2)
        .join(''),
      address: user.address,
    },
    court: {
      complex: court.complex,
      detail: court.detail,
    },
    products,
    orderDate: orderDate.toISOString().slice(0, 10),
    orderTime,
    daysSincePayment: 3 + (index % 14),
    status,
    tags,
    note,
    clerkId: clerk?.id,
    eCopy: index % 2 === 0 ? undefined : { uploaded: index % 4 === 0, fileName: index % 4 === 0 ? 'ecopy_0001.pdf' : undefined, uploadedAt: index % 4 === 0 ? '27 Feb 2026 06:03 PM' : undefined },
    details: buildDetails({ id: 2298 - index, user, court, products, orderDate: orderDate.toISOString().slice(0, 10) }),
  };
}

export const ORDERS: Order[] = Array.from({ length: 121 }, (_, i) => buildOrder(i));
