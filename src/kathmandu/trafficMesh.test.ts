import { it, expect } from 'vitest';
import { saloon } from './boulevard';
import { cycleTrim } from '../lounge/cycles';
it('bounds the nearby taxi and both shared sets of bike fittings', () => {
  const meshes = [saloon('#fbf6e4', true, true), cycleTrim(true), cycleTrim(false)];
  for (const m of meshes) expect(m.every(Number.isFinite)).toBe(true);
  expect(meshes.reduce((n, m) => n + m.byteLength, 0)).toBeLessThan(512 * 1024);
});
