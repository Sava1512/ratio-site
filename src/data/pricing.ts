import pricesData from './prices.json';

export type PriceEntryMode = 'fixed' | 'from' | 'range' | 'plus' | 'custom';

export interface PriceEntry {
  label: string;
  mode: PriceEntryMode;
  min: number | null;
  max: number | null;
  customLabel?: string;
  avitoFallback?: string;
  suffix?: string;
  term?: string;
}

export type PriceKey = keyof typeof pricesData.items;

export const priceItems = pricesData.items as Record<PriceKey, PriceEntry>;

export function formatNum(amount: number): string {
  return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPrice(key: PriceKey, opts?: { withSuffix?: boolean; forceFrom?: boolean }): string {
  const item = priceItems[key];
  const cur = pricesData.currency || '₽';
  const suf = opts?.withSuffix === false ? '' : (item.suffix || '');

  if (item.mode === 'custom' || item.min == null) {
    return item.customLabel || 'по смете';
  }
  if (item.mode === 'plus') {
    return `+${formatNum(item.min)} ${cur}${suf}`;
  }
  if (item.mode === 'from' || (opts?.forceFrom && (item.mode === 'range' || item.mode === 'fixed'))) {
    return `от ${formatNum(item.min)} ${cur}${suf}`;
  }
  if (item.mode === 'range' && item.max != null) {
    return `${formatNum(item.min)} – ${formatNum(item.max)} ${cur}${suf}`;
  }
  return `${formatNum(item.min)} ${cur}${suf}`;
}

export function numericEstimateOf(key: PriceKey): number {
  const item = priceItems[key];
  return item.mode === 'custom' || item.min == null ? 0 : item.min;
}
