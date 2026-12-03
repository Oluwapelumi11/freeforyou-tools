// Currency list + money formatting shared by the live preview and the PDF.
// The PDF uses pdf-lib's standard Helvetica (WinAnsi), which cannot encode
// symbols like ₦ or ₹. So we only use a symbol when it is WinAnsi-safe and
// otherwise fall back to the ISO code — keeping preview and PDF identical.

export interface Currency {
  code: string;
  name: string;
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'NZD', name: 'New Zealand Dollar' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'CNY', name: 'Chinese Yuan' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'NGN', name: 'Nigerian Naira' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'AED', name: 'UAE Dirham' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'MXN', name: 'Mexican Peso' },
];

// Symbols guaranteed encodable by Helvetica's WinAnsi encoding.
const SAFE_SYMBOLS: Record<string, string> = {
  USD: '$', CAD: '$', AUD: '$', NZD: '$', SGD: '$', MXN: '$',
  BRL: 'R$', GBP: '£', EUR: '€', JPY: '¥', CNY: '¥',
};

export function decimals(code: string): number {
  return code === 'JPY' ? 0 : 2;
}

export function formatMoney(amount: number, code: string): string {
  const dec = decimals(code);
  const safe = Number.isFinite(amount) ? amount : 0;
  const n = safe.toLocaleString('en-US', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
  const sym = SAFE_SYMBOLS[code];
  return sym ? `${sym}${n}` : `${code} ${n}`;
}
