import { gate, landing, marketLevel, stairTop } from './foothills';
import type { VillageMesh, V } from './mesh';

const gold = '#e7a643',
  light = '#ffe59a',
  vermilion = '#b4372c',
  wine = '#761e24',
  blue = '#164069',
  turquoise = '#2e9991',
  timber = '#512926';
export const flags = ['#2859a8', '#fbf2cf', '#d54431', '#1a9276', '#ffc541'];
export function bunting(m: VillageMesh, a: V, b: V, n: number, dip: number) {
  const at = (i: number, h = 0): V => {
    const t = i / n;
    return [
      a[0] + (b[0] - a[0]) * t + h * 0.18,
      a[1] + (b[1] - a[1]) * t - dip * Math.sin(Math.PI * t) - h,
      a[2] + (b[2] - a[2]) * t + h * (0.24 + 0.17 * Math.cos(i * 3)),
    ];
  };
  for (let i = 0; i < n; i++) {
    m.quad(at(i), at(i + 1), at(i + 1, 0.035), at(i, 0.035), timber);
    m.quad(at(i + 0.04), at(i + 0.88), at(i + 0.88, 0.44), at(i + 0.03, 0.48), flags[i % 5]);
  }
}

export function mountainGate(m: VillageMesh, random: () => number) {
  const { box, quad, tri, branch, crown } = m;
  const { x, z, half, tread, steps, rise, foot } = gate;
  const stone = () =>
    ['#918677', '#b1a18b', '#b7ac98', '#8a8077', '#968c88', '#a89781'][Math.floor(random() * 6)];
  const y = landing;
  // Split treads with rough edges and bonded stone cheeks.
  for (let i = 0; i < steps; i++) {
    const h = marketLevel + i * rise,
      cz = foot - (i + 0.5) * tread;
    box(x, h - 0.2, cz, half * 2, rise + 0.185, tread, '#5d5347');
    for (let l = -half; l < half; ) {
      const r = Math.min(half, l + 0.62 + random() * 0.84);
      box(
        x + (l + r) / 2,
        h + 0.012,
        cz + 0.009,
        r - l - 0.009,
        rise - 0.012,
        tread - 0.006,
        stone(),
        stone(),
      );
      l = r;
    }
    for (const s of [-1, 1]) {
      const side = x + s * half;
      box(side, h - 0.19, cz, 0.53, 0.78, tread, stone());
      box(side, h + 0.59, cz, 0.65, 0.11, tread - 0.009, '#625c54', '#cdc1ad');
    }
  }
  box(x, y - 0.24, (z + stairTop) / 2, half * 2, 0.23, stairTop - z, '#655a54');
  for (let i = 0; i < 14; i++) {
    const d = (stairTop - z) / 14;
    for (let j = 0; j < 10; j++) {
      const w = half / 5;
      box(
        x - half + w * (j + 0.5),
        y - 0.058,
        stairTop - (i + 0.5) * d,
        w - 0.012,
        0.058,
        d - 0.012,
        '#7f7268',
        stone(),
      );
    }
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 6; j++) {
        const cx = x + s * (7.1 + j * 0.96 + (i % 2) * 0.34);
        box(cx, y - 1.25 + i * 0.32, z, 0.95, 0.31, 1.25, stone());
      }
  const face = z + 0.62;
  function flower(cx: number, cy: number, cz: number, r: number, c: string) {
    const at = (i: number, d: number): V => [
      cx + Math.cos((i * Math.PI) / 8) * r * d,
      cy + Math.sin((i * Math.PI) / 8) * r * d,
      cz,
    ];
    for (let i = 0; i < 16; i++) {
      tri(at(i, 0.5), at(i + 1, 1), at(i + 2, 0.5), i % 2 ? c : gold);
      tri(at(i, 0.51), at(i + 1, 0.51), [cx, cy, cz + 0.021], light);
    }
  }
  function roof(cx: number, h: number, w: number, d: number) {
    box(cx, h - 0.66, z, w * 1.6, 0.39, 1.78, wine);
    box(cx, h - 0.39, z, w * 1.82, 0.18, d * 1.5, blue);
    for (let i = -Math.floor(w * 1.72); i <= w * 1.72; i++) {
      const bx = cx + i * 0.48;
      box(bx, h - 0.65, z + 0.85, 0.28, 0.26, 0.72, i % 2 ? turquoise : vermilion);
      box(bx, h - 0.56, z + 1.22, 0.19, 0.12, 0.06, light);
      box(bx, h - 0.27, z + 0.96, 0.35, 0.17, d * 0.86, timber);
      box(bx, h - 0.26, z + 0.97 + d * 0.43, 0.24, 0.13, 0.055, gold);
    }
    const pt = (i: number, s: number, t: number, dy = 0): V => {
      const f = i / 24 - 1;
      return [cx + f * (w - t * 0.67), h + 0.5 * t + 0.46 * Math.pow(f, 10) + dy, z + s * d * (1 - t)];
    };
    for (const s of [-1, 1]) {
      for (let i = 0; i < 48; i++) {
        const a = pt(i, s, 0),
          b = pt(i + 1, s, 0);
        quad(a, b, pt(i + 1, s, 1), pt(i, s, 1), i % 2 ? '#cd7423' : '#ef9930');
        quad(a, b, pt(i + 1, s, 0, -0.11), pt(i, s, 0, -0.11), light);
        quad(pt(i, s, 0, -0.11), pt(i + 1, s, 0, -0.11), pt(i + 1, s, 0, -0.24), pt(i, s, 0, -0.24), blue);
        quad(pt(i, s, 0, -0.24), pt(i + 1, s, 0, -0.24), pt(i + 1, s, 1, -0.24), pt(i, s, 1, -0.24), timber);
      }
      for (const i of [0, 48]) {
        const tip = pt(i, s, 0),
          end: V = [tip[0] + (i === 0 ? -0.32 : 0.32), tip[1] + 0.34, tip[2]];
        branch(tip, end, 0.12, 0.035, gold);
        crown(...end, 0.086, light);
      }
    }
    box(cx, h + 0.48, z, w * 1.7, 0.17, 0.26, gold, light);
  }
  // Painted lintels, corbelled openings, brass bosses and geometric lotus panels.
  for (const side of [-1, 1, 0]) {
    const cx = x + side * 4.32,
      w = side ? 2.18 : 5.24,
      h = y + (side ? 4.5 : 6.35);
    roof(cx, h + 1.43, side ? 2.25 : 4.16, side ? 1.58 : 2.03);
    box(cx, h - 0.12, z, w + 0.18, 0.92, 1.2, wine);
    box(cx, h + 0.04, face, w - 0.13, 0.59, 0.11, gold);
    box(cx, h + 0.085, face + 0.06, w - 0.21, 0.5, 0.1, blue);
    const n = side ? 2 : 6;
    for (let j = -n; j <= n; j++)
      flower(cx + j * 0.356, h + 0.34, face + 0.12, 0.17, j % 2 ? turquoise : vermilion);
    for (const s of [-1, 1]) {
      const px = cx + (s * w) / 2;
      for (let j = 0; j < 5; j++) {
        const len = (5 - j) * w * 0.049;
        box(px - (s * len) / 2, h - 0.26 - j * 0.16, z, len, 0.19, 1.22, wine);
        box(px - (s * len) / 2, h - 0.25 - j * 0.16, face, len, 0.13, 0.06, j % 2 ? turquoise : vermilion);
      }
    }
    const leaves = side ? 2 : 4;
    for (let j = 0; j < leaves; j++) {
      const dx = w / leaves,
        bx = cx - w / 2 + (j + 0.5) * dx,
        ht = (side ? 2.4 : 2.85) + 0.25 * Math.cos((Math.PI * (bx - cx)) / w);
      box(bx, y, z, dx - 0.013, ht, 0.34, timber, gold);
      box(bx, y + 0.09, z + 0.18, dx - 0.119, ht - 0.18, 0.06, gold);
      box(bx, y + 0.17, z + 0.22, dx - 0.22, ht - 0.34, 0.05, side ? '#145852' : '#9b2630');
      for (const s of [-1, 1])
        for (const k of [0.35, ht - 0.35])
          flower(bx + s * (dx / 2 - 0.28), y + k, z + 0.256, 0.118, turquoise);
      flower(bx, y + ht * 0.51, z + 0.26, 0.31, gold);
      crown(bx, y + ht * 0.51, z + 0.28, 0.116, gold);
    }
  }
  for (const s of [-1, 1]) {
    for (const outer of [true, false]) {
      const px = x + s * (outer ? 5.86 : 2.94),
        h = outer ? 5.12 : 7.02;
      box(px, y, z, 0.85, h, 1.28, vermilion);
      box(px, y, face + 0.05, 0.72, h, 0.07, blue);
      for (const i of [-1, 1]) box(px + i * 0.35, y, face + 0.1, 0.044, h, 0.045, gold);
      const n = outer ? 6 : 8;
      for (let i = 0; i < n; i++) {
        const cy = y + 0.64 + (i * (h - 0.6)) / n;
        box(px, cy - 0.319, face + 0.11, 0.62, 0.636, 0.046, gold);
        box(px, cy - 0.29, face + 0.14, 0.56, 0.58, 0.045, i % 2 ? '#176465' : '#812337');
        flower(px, cy, face + 0.18, 0.263, flags[i % 5]);
      }
      for (let i = 0; i < 3; i++)
        box(px, y + i * 0.12, z, 1.06 - i * 0.08, 0.13, 1.67 - i * 0.061, [blue, turquoise, gold][i]);
    }
    bunting(m, [x + s * 4, y + 8.03, z + 1.96], [x + 13 * s, y + 2.6, z + 1], 20, 1.12);
    branch([x + 13 * s, y, z + 1], [x + 13 * s, y + 2.65, z + 1], 0.068, 0.046, timber);
  }
  for (const dx of [-1.43, 0, 1.43]) {
    const h = y + 8.41;
    branch([x + dx, h, z], [x + dx, h + 0.28, z], 0.28, 0.11, gold);
    crown(x + dx, h + 0.36, z, 0.191, light);
    branch([x + dx, h + 0.39, z], [x + dx, h + (dx ? 0.79 : 1.12), z], 0.133, 0.01, gold);
  }
}
