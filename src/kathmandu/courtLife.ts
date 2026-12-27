import { villageMesh } from '../lounge/mesh';

// Each path has clear space for a round trip between the stalls.
export const promenades = [
  [-32, -16.9, -32, -28.7],
  [-27.4, -28.1, -25.9, -28.1],
  [-12, -27.8, -3, -27.8],
  [-21.7, -19.28, -17.1, -19.28],
  [6, -27.7, 18.1, -27.7],
  [24.1, -24, 24.1, -17],
  [25.3, -11.2, 25.3, -4],
  [28.1, -7, 28.1, 8.8],
  [15.44, -11.8, 15.44, -5.1],
  [16.12, 11.24, 22.32, 11.24],
  [28.2, 24.7, 34, 24.7],
];
export function stroller(i: number, time: number) {
  const [x, z, ex, ez] = promenades[i],
    length = Math.hypot(ex - x, ez - z);
  const phase = (time * 1.13 + i * 3.73) % (2 * length + 2);
  const t = Math.min(length, phase, Math.max(0, 2 * length + 1 - phase));
  const turn = Math.max(0, Math.min(1, phase - length, 2 * length + 2 - phase));
  return {
    x: x + ((ex - x) * t) / length,
    z: z + ((ez - z) * t) / length,
    yaw: Math.atan2(ex - x, ez - z) + Math.PI * turn,
    stride: turn > 0 && turn < 1 ? 0 : Math.sin(t * 5.3) * 0.56,
  };
}

export function pigeon(white: boolean, peck: boolean, flap?: number) {
  const m = villageMesh(true);
  const wing = white ? '#f5efe7' : '#707787',
    neck = white ? '#d6ced2' : '#33585d';
  m.crown(0, 0.132, 0, 0.131, wing);
  m.branch([0, 0.143, -0.064], [0, 0.176, -0.262], 0.076, 0.026, neck);
  const y = peck ? 0.091 : 0.264,
    z = peck ? 0.18 : 0.096;
  m.branch([0, 0.141, 0.049], [0, y, z], 0.086, 0.047, neck);
  m.crown(0, y, z, 0.064, wing);
  m.branch([0, y, z + 0.045], [0, y - 0.034, z + 0.112], 0.025, 0.002, '#d58538');
  for (const s of [-1, 1]) {
    m.crown(s * 0.048, y + 0.01, z + 0.028, 0.012, '#170e13');
    if (flap !== undefined) {
      const span = 0.19 + 0.16 * Math.cos(flap);
      const y = 0.16 + 0.29 * Math.sin(flap);
      m.quad(
        [s * 0.06, 0.154, 0.104],
        [s * span * 0.63, y * 0.6 + 0.091, 0.116],
        [s * span, y, -0.054],
        [s * 0.062, 0.142, -0.134],
        wing,
      );
      m.tri([s * 0.062, 0.142, -0.134], [s * span, y, -0.054], [s * span * 0.88, y, -0.152], '#42485b');
      continue;
    }
    m.branch([s * 0.037, 0.091, 0], [s * 0.037, 0.012, 0.015], 0.009, 0.009, '#993e32');
    m.branch(
      [s * 0.085, 0.131, 0.046],
      [s * 0.064, 0.152, -0.152],
      0.058,
      0.032,
      white ? '#fffcf4' : '#495064',
    );
  }
  return m.vertices();
}
