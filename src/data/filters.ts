import type { ProductType } from '@/types';

export const DISTRICTS: string[] = [
  'Thrissur',
  'Ernakulam',
  'Palakkad',
  'Kozhikode',
  'Malappuram',
  'Kottayam',
  'Kollam',
  'Thiruvananthapuram',
  'Alappuzha',
  'Kannur',
  'Kasaragod',
  'Pathanamthitta',
  'Idukki',
  'Wayanad',
];

export const COURT_ESTABLISHMENTS: string[] = [
  'Court Complex, Kunnamkulam',
  'District Court Thrissur',
  'JFCM 1 District Court Thrissur',
  'Munsiff Court, Chalakudy',
  'Additional District Court, Thrissur',
  'Principal Family Court, Thrissur',
  'High Court of Kerala, Ernakulam',
];

export interface CourtEntry {
  id: string;
  complex: string;
  detail: string;
  district: string;
  orders: number;
}

const COMPLEX_TYPES = [
  'Court Complex',
  'District Court',
  'Munsiff Court',
  'Sub Court',
  'Family Court',
  'Judicial First Class Magistrate Court',
];

const COMPLEX_LOCATIONS = [
  'Kunnamkulam',
  'Ayyanthole',
  'Thrissur',
  'Chalakudy',
  'Ernakulam',
  'Irumpupalam',
  'Ollur',
  'Wadakkancherry',
  'Vadakara',
  'Aluva',
  'Kochi',
  'Palakkad',
  'Kozhikode',
  'Kottayam',
  'Kollam',
  'Thiruvananthapuram',
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(32026);

export const COURTS: CourtEntry[] = Array.from({ length: 32 }, (_, i) => {
  const district = DISTRICTS[i % DISTRICTS.length];
  const location = COMPLEX_LOCATIONS[i % COMPLEX_LOCATIONS.length];
  const type = COMPLEX_TYPES[i % COMPLEX_TYPES.length];
  const isMain = i < COMPLEX_TYPES.length;
  const complex = `${type}, ${location}`;
  return {
    id: `crt-${i + 1}`,
    complex: isMain ? complex.replace(',', '') : complex,
    detail: `${location} · ${district}`,
    district,
    orders: 1 + Math.floor(rand() * 40),
  };
});

export interface EligibleUser {
  id: string;
  name: string;
  phone: string;
  role: string;
}

export const ELIGIBLE_USERS: EligibleUser[] = [
  { id: 'usr-1', name: 'Soji Abraham', phone: '+91 98470 12345', role: 'Advocate' },
  { id: 'usr-2', name: 'Shaman', phone: '+91 96335 21870', role: 'Litigant' },
  { id: 'usr-3', name: 'Gopalan', phone: '+91 81293 45566', role: 'Litigant' },
  { id: 'usr-4', name: 'Laisamma George', phone: '+91 98765 43210', role: 'Petitioner' },
  { id: 'usr-5', name: 'Anil Philip', phone: '+91 94950 11223', role: 'Advocate' },
  { id: 'usr-6', name: 'Fathima Noushad', phone: '+91 79022 04411', role: 'Litigant' },
  { id: 'usr-7', name: 'Ravi Varma', phone: '+91 98460 77890', role: 'Advocate' },
  { id: 'usr-8', name: 'Sunitha Devi', phone: '+91 94470 23456', role: 'Litigant' },
  { id: 'usr-9', name: 'Krishna Prasad', phone: '+91 99950 33445', role: 'Petitioner' },
  { id: 'usr-10', name: 'Maya Nair', phone: '+91 90480 11234', role: 'Litigant' },
  { id: 'usr-11', name: 'Sajeev Thomas', phone: '+91 95670 22334', role: 'Advocate' },
];

export interface ProductOption {
  type: ProductType | 'all';
  label: string;
}
