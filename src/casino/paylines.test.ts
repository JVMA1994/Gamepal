import { it, expect } from 'vitest';
import { crossLines, initial, play, paidLines, paylines } from './round';

it('adds two crossing diagonals to one practice bet', () => {
  const grid = [0, 1, 0, 2, 0, 3, 0, 4, 0];
  let i = 0;
  const result = play({ ...initial('slot', 500, 2), choice: crossLines }, 'Spin', () => grid[i++] / 6);
  expect(paidLines(result).map((l) => l.name)).toEqual(['Down', 'Up']);
  expect(result.chips).toBe(500 - 5 + 5 * 16);
  expect(paidLines({ ...result, choice: '' })).toEqual([]);
});
it('requires three diagonal matches and counts only the longest prefix', () => {
  const numbers = [1, 2, 3, 4, 1, 2, 1, 4, 1, 2, 3, 4, 2, 2, 3];
  const lines = () => paidLines({ bank: 4, choice: crossLines, numbers }).filter((l) => l.name === 'Down');
  expect(lines()).toEqual([]);
  numbers[12] = 1;
  expect(lines()).toEqual([{ name: 'Down', rows: [0, 1, 2, 1, 0], multiple: 75 }]);
  numbers[8] = 0;
  expect(lines()[0].multiple).toBe(8);
  expect(paidLines({ bank: 3, choice: crossLines, numbers }).find((l) => l.name === 'Down')?.multiple).toBe(
    75,
  );
});
it('includes both four-reel paths and sums rows with diagonals', () => {
  expect(paylines(1, true).map((p) => p.rows)).toEqual([
    [1, 1, 1, 1],
    [0, 1, 2, 1],
    [2, 1, 0, 1],
  ]);
  const result = play({ ...initial('slot', 500, 2), choice: crossLines }, 'Spin', () => 0);
  expect(result.net).toBe(5 * (5 * 8 - 1));
});
