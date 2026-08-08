import type { Product } from '@/types';

export function formatCurrency(product: Pick<Product, 'price' | 'currency'>): string {
  if (product.currency === 'USD') {
    return `$${product.price.toLocaleString('en-US')}`;
  }
  return `₹${product.price.toLocaleString('en-IN')}`;
}

export function formatDateShort(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return `${formatDateShort(date)}, ${d.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })}`;
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function isValidPhone(phone: string): boolean {
  const digits = normalizePhone(phone);
  return /^[6-9]\d{9}$/.test(digits) || /^\d{10,13}$/.test(digits);
}

export function isValidClerkId(id: string): boolean {
  return /^[A-Za-z0-9-]{3,20}$/.test(id.trim());
}

export function hexToRgba(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function formatAddressLines(address: {
  name?: string;
  line1?: string;
  line2?: string;
  city?: string;
  district?: string;
  state?: string;
  country?: string;
  pincode?: string;
  phone?: string;
}): string[] {
  const lines: string[] = [];
  if (address.name) lines.push(address.name);
  if (address.line1) lines.push(address.line1);
  if (address.line2) lines.push(address.line2);
  const locality = [
    address.city,
    address.district,
    address.state,
    address.country,
  ]
    .filter(Boolean)
    .join(', ');
  if (locality) lines.push(`${locality}${address.pincode ? `, ${address.pincode}` : ''}`);
  if (address.phone) lines.push(address.phone);
  return lines;
}

export async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function delay<T>(value: T, ms = 450): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function isProd(): boolean {
  return process.env.NODE_ENV === 'production';
}
