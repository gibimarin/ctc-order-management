import type { Clerk } from '@/types';

const FIRST = [
  'Shabarinath', 'Rahul', 'Deepa', 'Arun', 'Fathima', 'Jithin', 'Meera', 'Sreekumar',
  'Anjali', 'Vishnu', 'Divya', 'Manu', 'Reshma', 'Akhil', 'Neethu', 'Suresh',
  'Priya', 'Anoop', 'Sneha', 'Ramesh', 'Bindu', 'Kiran', 'Lakshmi', 'Mohan',
  'Nithin', 'Omana', 'Praveen', 'Qureshi', 'Radhika', 'Santhosh', 'Tintu', 'Unni',
  'Vidya', 'Winson', 'Xavier', 'Yamuna', 'Zachariah', 'Amal', 'Bhavya', 'Chandra',
];

const LAST = [
  'Menon', 'Krishnan', 'Suresh', 'Pillai', 'Nair', 'Mathew', 'Thomas', 'George',
  'Varma', 'Prasad', 'Iyer', 'Unnikrishnan', 'Das', 'Kumar', 'Devi', 'Rajan',
  'Sankar', 'Mohan', 'Nambiar', 'Ravindran', 'Soman', 'Joseph', 'Paul', 'Kuriakose',
  'Varghese', 'Cherian', 'Philip', 'Daniel', 'Jacob', 'Abraham', 'Isaac', 'Jose',
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(400121);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

export const CLERKS: Clerk[] = Array.from({ length: 40 }, (_, i) => {
  const name = i < 7 ? FIRST[i] : `${pick(FIRST)} ${pick(LAST)}`;
  return {
    id: `clk-${i + 1}`,
    name,
    phone: `+91 9${String(100000000 + Math.floor(rand() * 899999999)).slice(0, 9)}`,
    clerkId: `CLK-${String(101 + i)}`,
  };
});
