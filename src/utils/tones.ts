export interface ToneMeta {
  tone: 0 | 1 | 2 | 3 | 4;
  name: string;
  symbol: string;
  contour: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
  hex: string;
}

export const TONE_META: Record<0 | 1 | 2 | 3 | 4, ToneMeta> = {
  1: {
    tone: 1,
    name: 'Thanh 1 (Ngang cao)',
    symbol: 'ˉ',
    contour: '55 — Cao, đều',
    textClass: 'text-[#C83E2B]',
    bgClass: 'bg-[#C83E2B]/10',
    borderClass: 'border-[#C83E2B]/25',
    hex: '#C83E2B',
  },
  2: {
    tone: 2,
    name: 'Thanh 2 (Đi lên)',
    symbol: 'ˊ',
    contour: '35 — Đọc vút lên',
    textClass: 'text-[#1F6F5B]',
    bgClass: 'bg-[#1F6F5B]/10',
    borderClass: 'border-[#1F6F5B]/25',
    hex: '#1F6F5B',
  },
  3: {
    tone: 3,
    name: 'Thanh 3 (Xuống rồi lên)',
    symbol: 'ˇ',
    contour: '214 — Trầm uốn lên',
    textClass: 'text-[#2563EB]',
    bgClass: 'bg-[#2563EB]/10',
    borderClass: 'border-[#2563EB]/25',
    hex: '#2563EB',
  },
  4: {
    tone: 4,
    name: 'Thanh 4 (Dứt khoát)',
    symbol: 'ˋ',
    contour: '51 — Hạ mạnh xuống',
    textClass: 'text-[#7C3AED]',
    bgClass: 'bg-[#7C3AED]/10',
    borderClass: 'border-[#7C3AED]/25',
    hex: '#7C3AED',
  },
  0: {
    tone: 0,
    name: 'Thanh nhẹ',
    symbol: '·',
    contour: 'Nhẹ, ngắn',
    textClass: 'text-[#57534E]',
    bgClass: 'bg-[#57534E]/10',
    borderClass: 'border-[#57534E]/20',
    hex: '#57534E',
  },
};

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}
