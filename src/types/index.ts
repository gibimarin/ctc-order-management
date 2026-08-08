/** Order lifecycle statuses used across the app. */
export type OrderStatus =
  | 'order placed'
  | 'payment completed'
  | 'assigned'
  | 'applied'
  | 'dispatched'
  | 'delivered'
  | 'cancelled';

export type ProductType = 'judgement' | 'interim order' | 'other';

export interface Address {
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  district: string;
  state: string;
  country: string;
  pincode: string;
}

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  price: number;
  currency: 'INR' | 'USD';
  orderDate?: string;
  file?: string;
}

export interface CaseDetails {
  caseNumber: string;
  legalName: string;
  name: string;
  email: string;
  phone: string;
  deliveryFeedback: string;
  issue: string;
  caseName: string;
  cnrNumber: string;
  courtEstablishment: string;
  documentType: string;
  orderNumber: string;
  orderDate: string;
}

export interface ESignDocument {
  id: string;
  label: string;
  digioId: string;
  status: 'completed' | 'pending' | 'failed';
  signedDocument?: string;
  auditLog?: string;
}

export interface OrderDetails {
  summary: {
    orderId: number;
    trackingId: string;
    events: Array<{ label: string; date: string }>;
  };
  caseAndCustomer: {
    caseNumber: string;
    legalName: string;
    name: string;
    email: string;
    phone: string;
    deliveryFeedback: string;
    issue: string;
  };
  address: Address;
  products: Product[];
  eSignDocuments: ESignDocument[];
}

export interface Order {
  id: number;
  user: {
    name: string;
    phone: string;
    caseNumber: string;
    avatarInitials: string;
    address: Address;
  };
  court: {
    complex: string;
    detail: string;
  };
  products: Product[];
  orderDate: string;
  orderTime: string;
  daysSincePayment: number;
  status: OrderStatus;
  tags: string[];
  note?: string;
  clerkId?: string;
  eCopy?: {
    uploaded: boolean;
    fileName?: string;
    uploadedAt?: string;
  };
  details: OrderDetails;
}

export interface Clerk {
  id: string;
  name: string;
  phone: string;
  clerkId: string;
}

export interface TagColor {
  name: string;
  hex: string;
}

export interface TagOption {
  id: string;
  name: string;
  color: string;
}

export interface FilterState {
  districts: string[];
  courtEstablishments: string[];
  products: ProductType[];
  testUsers: boolean;
  activeTagFilter: string[];
  activeProductFilter: ProductType[] | 'all';
}

export interface OrderFilters {
  search: string;
  district?: string;
  courtEstablishment?: string;
  product?: string;
  testUsers: boolean;
  status?: OrderStatus;
}

export interface UserInfo {
  name: string;
  phone: string;
  caseNumber: string;
  isTest: boolean;
}
