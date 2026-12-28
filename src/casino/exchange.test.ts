import { expect, it } from 'vitest';
import { initialWallet, readWallet } from '../arcade/shop';
import { changeChips } from './exchange';

it('buys chips with either balance and settles a round once', () => {
  const buy = changeChips(initialWallet, { kind: 'buy', amount: 2, currency: 'cash' });
  expect(buy).toMatchObject({ cash: 18, coins: 10000, casinoChips: 20000 });
  const both = changeChips(buy, { kind: 'buy', amount: 75, currency: 'coins' });
  expect(both).toMatchObject({ cash: 18, coins: 9925, casinoChips: 20075 });
  const action = { kind: 'round', before: 20075, after: 20100 } as const;
  const won = changeChips(both, action);
  expect(won.casinoChips).toBe(20100);
  expect(changeChips(won, action)).toBe(won);
});
it('preserves saved credit at the old rate and keeps fractional returns independent', () => {
  const wallet = readWallet(JSON.stringify({ ...initialWallet, chipCredit: 4750, casinoChips: 10101 }));
  expect(wallet.cashCredit).toBe(475000);
  const partial = changeChips(wallet, { kind: 'return', currency: 'coins', amount: 1 });
  const cash = changeChips(readWallet(JSON.stringify(partial)), {
    kind: 'return',
    currency: 'cash',
    amount: 10000,
  });
  expect(cash).toMatchObject({ cash: 21, cashCredit: 465000, coinCredit: 99, coins: 10000 });
  const end = changeChips(cash, { kind: 'return', currency: 'coins', amount: 100 });
  expect(end).toMatchObject({ coins: 10099, coinCredit: 99, casinoChips: 0 });
});
it.each(['cash', 'coins'] as const)('retains the exact 1%% on split returns to %s', (currency) => {
  const wallet = { ...initialWallet, casinoChips: 20000 };
  const first = changeChips(wallet, { kind: 'return', currency, amount: 733 });
  expect(changeChips(readWallet(JSON.stringify(first)), { kind: 'return', currency, amount: 19267 })).toEqual(
    changeChips(wallet, { kind: 'return', currency, amount: 20000 }),
  );
});
it('rejects overdrafts and invalid exchanges', () => {
  for (const amount of [0, -1, 0.5, NaN, 100000]) {
    for (const currency of ['cash', 'coins'] as const)
      for (const kind of ['buy', 'return'] as const)
        expect(changeChips(initialWallet, { kind, amount, currency })).toBe(initialWallet);
  }
});
