import type { Currency, Wallet } from '../arcade/shop';

export const chipRate = { cash: 10_000, coins: 1 } as const;
export type ChipAction =
  | { kind: 'buy' | 'return'; amount: number; currency: Currency }
  | { kind: 'round'; before: number; after: number };

// Keep the 1% fee exact even when a player returns one chip at a time.
export function returnCredit(w: Wallet, currency: Currency) {
  return currency === 'coins' ? (w.coinCredit ?? 0) : (w.cashCredit ?? 0);
}

export function changeChips(w: Wallet, action: ChipAction): Wallet {
  const balance = w.casinoChips ?? 0;
  if (action.kind === 'round') {
    const { before, after } = action;
    if (before !== balance || before < 0 || !Number.isSafeInteger(after) || after < 0) return w;
    return { ...w, casinoChips: after };
  }
  const { amount: n, currency } = action;
  if (!Number.isSafeInteger(n) || n <= 0) return w;
  const rate = chipRate[currency];
  if (action.kind === 'buy') {
    if (n > w[currency] || !Number.isSafeInteger(balance + n * rate)) return w;
    return { ...w, [currency]: w[currency] - n, casinoChips: balance + n * rate };
  }
  const units = rate * 100;
  const credit = returnCredit(w, currency) + n * 99;
  const total = w[currency] + Math.floor(credit / units);
  if (n > balance || !Number.isSafeInteger(credit) || !Number.isSafeInteger(total)) return w;
  const remainder = currency === 'coins' ? 'coinCredit' : 'cashCredit';
  return { ...w, [currency]: total, casinoChips: balance - n, [remainder]: credit % units };
}
