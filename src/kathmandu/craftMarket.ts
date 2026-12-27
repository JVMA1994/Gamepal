import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { mask, paintings } from './courtStalls';
import { turn } from './chaityas';
import { dark, gilt, ivory, signs, wood } from './templeCarving';
import { terrace, type Ware } from './gangaPath';

const gold = '#ffd773',
  red = '#aa1933',
  blue = '#195478',
  tau = Math.PI * 2;
export function marketBase() {
  const m = villageMesh(true);
  const { left, right, start, end, height, lip } = terrace;
  for (const inset of [lip, 0])
    m.box(
      (left + right) / 2,
      inset ? 0 : height / 2,
      (start + end) / 2,
      right - left + 2 * inset,
      height / 2,
      end - start + 2 * inset,
      '#943f30',
      '#cd7858',
    );
  for (const z of [99, 67]) {
    m.box(118.8, 0, z, 0.07, 1.13, 0.07, dark);
    for (const s of signs)
      turn(
        m,
        118.8,
        0.22,
        z + s * 0.252,
        0.168,
        [
          [0.69, 0.23, s === 1 ? '#157957' : '#ae2233'],
          [0.07, 0.23, dark],
          [0, 0, '#241c24'],
        ],
        8,
      );
  }
  return m.vertices();
}
export function canopy(alternate: boolean) {
  const m = villageMesh(true);
  m.branch([0, 0, -0.58], [0, 2.91, -0.58], 0.037, 0.025, dark);
  const at = (i: number, r: number, y: number): V => [
    r * Math.cos((tau * i) / 16),
    y,
    -0.58 + r * Math.sin((tau * i) / 16),
  ];
  const colors = alternate ? ['#229157', ivory, '#d33239', ivory] : [blue, gold, '#d33239', ivory];
  for (let i = 0; i < 16; i++) {
    const c = colors[(i >> 1) % 4];
    m.tri(at(i, 0.95, 2.71), at(i + 1, 0.95, 2.71), [0, 2.91, -0.58], c);
    m.quad(at(i, 0.95, 2.71), at(i + 1, 0.95, 2.71), at(i + 1, 1.86, 2.34), at(i, 1.86, 2.34), c);
    m.quad(at(i, 1.86, 2.34), at(i + 1, 1.86, 2.34), at(i + 1, 1.86, 2.22), at(i, 1.86, 2.22), c);
  }
  m.crown(0, 2.93, -0.58, 0.074, gilt);
  return m.vertices();
}

function singingBowls(m: VillageMesh) {
  for (let j = 0; j < 3; j++) {
    const n = 7 + j * 2,
      r = 1.47 / n;
    for (let i = 0; i < n; i++) {
      const x = ((i - (n - 1) / 2) * 3.12) / n,
        z = [-0.37, 0.043, 0.388][j];
      const bronze = (i + j) % 3 ? '#c88737' : '#88562d';
      turn(
        m,
        x,
        0.65,
        z,
        r * 0.52,
        [
          [0.18 * r, 0.82 * r, bronze],
          [0.53 * r, 1.02 * r, gilt],
          [0.21 * r, r, bronze],
          [0.068 * r, 0.94 * r, gold],
          [-0.12 * r, 0.903 * r, gilt],
          [-0.39 * r, 0.82 * r, '#97632e'],
          [-0.33 * r, 0.55 * r, bronze],
          [0, 0, gilt],
        ],
        14,
      );
      if ((i + j) % 3 === 1)
        m.branch(
          [x - r * 0.81, 0.65 + r, z - r * 0.54],
          [x + r * 1.08, 0.67 + r, z + r * 0.78],
          0.021,
          0.034,
          wood,
        );
    }
  }
}

function jewellery(m: VillageMesh) {
  const dye = ['#25c5bb', '#f24931', gold, '#499fd6', ivory];
  for (const s of signs) m.box(s * 1.448, 0.65, -0.35, 0.062, 1.34, 0.06, wood);
  for (const y of [1.17, 1.94]) m.box(0, y, -0.35, 3, 0.065, 0.075, wood);
  for (let i = 0; i < 14; i++) {
    const x = (i - 6.5) * 0.208;
    for (const j of [0, 1]) {
      const pt = (k: number, r: number): V => [
        x + Math.sin((k * tau) / 16) * r,
        (j ? 1.57 : 0.94) + Math.cos((k * tau) / 16) * r * (j ? 4.9 : 1.5),
        -0.3,
      ];
      for (let k = 0; k < 16; k++)
        m.quad(
          pt(k, 0.085),
          pt(k + 1, 0.085),
          pt(k + 1, 0.06),
          pt(k, 0.06),
          j ? dye[(i + (k % 2)) % 5] : gold,
        );
      if (!j) m.branch([x, 1.185, -0.3], [x, 1.054, -0.3], 0.011, 0.012, gilt);
      m.crown(x, j ? 1.165 : 0.8, -0.295, 0.045, dye[i % 5]);
    }
    for (let k = 0; k < 4; k++)
      turn(
        m,
        x,
        0.65,
        0.018 + k * 0.14,
        0.071,
        [
          [0.06, 0.072, dye[(i + k) % 5]],
          [0, 0.048, gold],
          [-0.06, 0.048, wood],
        ],
        8,
      );
  }
}

function khukuris(m: VillageMesh) {
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.275;
    const at = (a: number, b: number): V => [x + a, 0.665, b];
    const blade = i % 2 ? '#c9d3df' : '#939da9';
    m.quad(at(-0.035, -0.18), at(0.034, -0.18), at(0.127, 0.222), at(-0.049, 0.229), blade);
    m.tri(at(0.127, 0.222), at(-0.049, 0.229), at(-0.109, 0.52), blade);
    m.tri(at(-0.049, 0.229), at(-0.078, 0.191), at(-0.109, 0.52), ivory);
    m.quad(at(-0.049, 0.229), at(-0.078, 0.191), at(-0.041, -0.18), at(-0.035, -0.18), ivory);
    m.branch(at(0, -0.51), at(0, -0.18), 0.047, 0.029, i % 2 ? dark : wood);
    for (const z of [-0.524, -0.37, -0.195])
      m.box(x, 0.65, z, z === -0.195 ? 0.15 : 0.091, 0.062, 0.031, gilt);
  }
}
export function craftDisplay(kind: Ware) {
  const m = villageMesh(true);
  const cloth = kind === 'jewellery' || kind === 'paintings' ? blue : red;
  m.box(0, 0.035, 0, 3.26, 0.615, 1.18, cloth);
  for (const s of signs) {
    m.box(0, 0.089, s * 0.591, 3.25, 0.137, 0.012, gilt);
    for (let i = -9; i <= 9; i++) {
      const x = i * 0.169;
      m.quad(
        [x - 0.078, 0.157, s * 0.601],
        [x, 0.222, s * 0.601],
        [x + 0.078, 0.157, s * 0.601],
        [x, 0.092, s * 0.601],
        cloth,
      );
    }
  }
  switch (kind) {
    case 'bowls':
      singingBowls(m);
      break;
    case 'jewellery':
      jewellery(m);
      break;
    case 'khukuri':
      khukuris(m);
      break;
    case 'paintings':
      paintings(m, 0, 0.65, -0.366, 2);
      break;
    case 'masks':
      m.box(0, 0.65, -0.39, 3, 1.38, 0.07, dark);
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 2; j++) mask(m, (i - 2.5) * 0.48, 1 + j * 0.61, -0.27, i + j * 3);
      break;
  }
  return m.vertices();
}
