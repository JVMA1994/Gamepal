import { villageMesh, type V } from '../lounge/mesh';
import type { Model } from './gallery';

// Full-scale interior study viewed from the right-hand driver's seat.
export function cabin({ type, paint }: Model) {
  const m = villageMesh(true);
  const classic = type === 'Heritage',
    luxe = classic || type === 'Limousine' || type === 'Grand tourer';
  const hide = classic ? '#85472c' : luxe ? '#cbb29c' : '#292836',
    accent = luxe ? '#f4c68c' : paint;
  const trim = classic ? '#622c1c' : '#20202b',
    dark = '#10111b',
    lit = '#a1eeff',
    steel = '#adb3ba';
  const ring = (x: number, y: number, z: number, r: number, w: number, c: string) => {
    const pt = (i: number): V => [
      x + r * Math.sin((i * Math.PI) / 24),
      y + r * Math.cos((i * Math.PI) / 24),
      z,
    ];
    for (let i = 0; i < 48; i++) m.branch(pt(i), pt(i + 1), w, w, c);
  };
  m.box(0, -0.1, 0, 2, 0.16, 3, dark);
  m.box(0, 1.55, 0, 2, 0.12, 2.45, trim);
  m.box(0, 0.03, 1.21, 2, 0.95, 0.13, hide);
  m.box(0, 0.03, -0.93, 2, 0.87, 0.45, trim);
  m.box(0, 0.59, -0.71, 2, 0.18, 0.1, hide);
  m.box(0, 0.755, -0.637, 2, 0.013, 0.015, accent);
  m.box(0, 0.82, -0.78, 2, 0.09, 0.31, dark);
  m.box(0, 0.72, -1.45, 1.91, 0.061, 1.1, paint);
  m.box(0, 0.04, 0, 0.32, 0.45, 1.9, trim);
  for (const side of [-1, 1]) {
    m.box(side * 0.974, 0.04, 0, 0.11, 0.875, 2.49, hide);
    m.box(side * 0.919, 0.788, 0, 0.017, 0.034, 2.31, accent);
    m.box(side * 0.903, 0.55, 0, 0.13, 0.086, 1.54, trim);
    m.box(side * 0.898, 0.71, -0.17, 0.04, 0.042, 0.205, steel);
    m.branch([side * 0.95, 0.89, -0.93], [side * 0.82, 1.55, -0.51], 0.059, 0.066, trim);
    m.branch([side * 0.95, 0.89, 1.21], [side * 0.82, 1.55, 0.96], 0.08, 0.09, trim);
    m.box(side * 0.94, 0.86, 0.455, 0.11, 0.73, 0.132, trim);
    m.box(side * 0.907, 1.481, 0, 0.196, 0.12, 2.29, trim);
    const x = 0.43 * side;
    m.box(x, 0.26, 0.22, 0.632, 0.155, 0.68, hide);
    m.box(x, 0.4, 0.54, 0.61, 0.65, 0.131, hide);
    m.box(x - 0.001, 1.039, 0.54, 0.073, 0.125, 0.04, steel);
    m.box(x, 1.126, 0.54, 0.399, 0.267, 0.154, hide);
    for (const edge of [-1, 1]) {
      m.branch([x + edge * 0.27, 0.39, 0.436], [x + edge * 0.241, 1.018, 0.48], 0.071, 0.059, hide);
      m.branch([x + edge * 0.207, 0.4, 0.427], [x + edge * 0.194, 1.01, 0.443], 0.006, 0.006, accent);
    }
    for (let i = 0; i < 9; i++) m.box(x, 0.452 + i * 0.062, 0.468, 0.38, 0.006, 0.015, trim);
    for (let i = 0; i < 5; i++) m.box(side * 0.808, 0.786 + i * 0.014, -0.611, 0.15, 0.006, 0.055, steel);
  }
  for (const x of [0.32, 0.54]) {
    m.box(x, 0.76, -0.658, 0.211, 0.206, 0.039, dark);
    ring(x, 0.866, -0.632, 0.089, 0.006, steel);
    for (let j = -12; j <= 12; j++) {
      const a = j * 0.208;
      m.box(
        x + 0.073 * Math.sin(a),
        0.863 + 0.073 * Math.cos(a),
        -0.624,
        0.006,
        0.009,
        0.012,
        j > 8 ? '#f3454a' : lit,
      );
    }
    m.branch([x, 0.864, -0.612], [x + (x > 0.4 ? 0.033 : -0.057), 0.908, -0.612], 0.005, 0.002, '#ff6347');
  }
  m.box(0, 0.624, -0.658, 0.368, 0.228, 0.108, dark);
  if (classic) {
    ring(0, 0.741, -0.585, 0.079, 0.007, accent);
    m.branch([0, 0.74, -0.581], [0.036, 0.759, -0.581], 0.004, 0.004, pearl);
  } else {
    for (let i = 0; i < 8; i++)
      m.box(
        -0.116 + i * 0.032,
        0.663,
        -0.596,
        0.018,
        0.081 + 0.042 * Math.sin(i * 1.9),
        0.007,
        i % 3 ? lit : accent,
      );
  }
  for (let i = -2; i <= 2; i++)
    m.branch([i * 0.059, 0.55, -0.63], [i * 0.059, 0.55, -0.583], 0.023, 0.021, steel);
  m.branch([0, 0.478, -0.25], [0, 0.651, -0.25], 0.024, 0.041, steel);
  m.crown(0, 0.65, -0.25, 0.055, trim);
  ring(0.43, 0.824, -0.348, 0.197, 0.021, classic ? trim : dark);
  ring(0.43, 0.824, -0.347, 0.173, 0.004, accent);
  for (const a of [-Math.PI / 2, Math.PI / 2, Math.PI])
    m.branch(
      [0.43, 0.824, -0.348],
      [0.43 + 0.184 * Math.sin(a), 0.824 + 0.184 * Math.cos(a), -0.348],
      0.045,
      0.019,
      steel,
    );
  m.branch([0.43, 0.824, -0.62], [0.43, 0.824, -0.302], 0.051, 0.074, dark);
  m.box(0.43, 0.805, -0.296, 0.035, 0.034, 0.009, accent);
  m.box(0, 1.32, -0.58, 0.34, 0.102, 0.041, trim);
  m.box(0, 1.336, -0.553, 0.313, 0.077, 0.01, '#526478');
  m.box(0, 1.42, -0.58, 0.028, 0.13, 0.034, steel);
  return m.vertices();
}
const pearl = '#fff5db';
