import { describe, expect, it } from 'vitest';
import { follow, steer } from './followCamera';

describe('locked camera', () => {
  it('turns right in place and drives along the new heading independently of camera drag', () => {
    const p = { yaw: Math.PI };
    const stationary = steer(p, 1, 0, Math.PI / (2 * 2.65));
    expect(Math.hypot(...stationary)).toBe(0);
    const [x, z] = steer(p, 0, -1, .016);
    expect(x).toBeCloseTo(1);
    expect(z).toBeCloseTo(0);
    expect(steer(p, 0, 1, .016)[0]).toBeCloseTo(-1);
    expect(p.yaw).toBeCloseTo(Math.PI / 2);
  });

  it('takes the short path back across the angle seam at any frame rate', () => {
    for (const fps of [30, 60, 120]) {
      const view = { angle: Math.PI - .2 };
      for (let i = 0; i < fps; i++) follow(view, .2, 1 / fps);
      expect(view.angle).toBeCloseTo(Math.PI + .2, 5);
    }
  });
});
