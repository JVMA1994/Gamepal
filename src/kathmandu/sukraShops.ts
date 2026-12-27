import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { arch, facade } from './chaityas';
import { roof } from './district';
import { letters, mannequin, sneaker } from './shops';
import { label } from './pasal';
import { signs } from './templeCarving';

const ivory = '#fff2d6',
  ink = '#251e25',
  red = '#a1192a',
  gold = '#ffcd63',
  glass = '#344450',
  jade = '#376457';
const cloth = ['#ca3e48', '#328e87', '#fab642', '#843568', '#4e87b6', '#fff2bd'];
const face = facade(0, 0, 0);

function disc(m: VillageMesh, x: number, y: number, z: number, r: number, color: string) {
  const p = (i: number): V => [x + r * Math.cos((i * Math.PI) / 6), y + r * Math.sin((i * Math.PI) / 6), z];
  for (let i = 0; i < 12; i++) m.tri([x, y, z], p(i), p(i + 1), color);
}

function condenser(m: VillageMesh, x: number, y: number, z: number) {
  m.box(x, y, z, 0.94, 0.66, 0.42, '#e4ddc9');
  disc(m, x - 0.09, y + 0.33, z + 0.216, 0.279, '#4d4746');
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    m.tri(
      [x - 0.09, y + 0.33, z + 0.224],
      [x - 0.09 + 0.24 * Math.cos(a), y + 0.33 + 0.24 * Math.sin(a), z + 0.224],
      [x - 0.09 + 0.21 * Math.cos(a + 0.6), y + 0.33 + 0.21 * Math.sin(a + 0.6), z + 0.224],
      '#847f75',
    );
  }
  disc(m, x - 0.09, y + 0.33, z + 0.233, 0.055, ivory);
  for (let i = 0; i < 6; i++)
    m.box(x + 0.309, y + 0.14 + i * 0.066, z + 0.214, 0.184, 0.024, 0.01, '#817c72');
}

function windowGrid(
  m: VillageMesh,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  frame: string,
  n: number,
  open = false,
) {
  m.box(x, y, z, w, h, 0.1, frame);
  m.box(x, y + 0.07, z + 0.053, w - 0.14, h - 0.14, 0.018, open ? '#211e23' : glass);
  for (let i = 1; i < n; i++) m.box(x - w / 2 + (w * i) / n, y, z + 0.081, 0.047, h, 0.04, frame);
  m.box(x, y + h * 0.67, z + 0.081, w, 0.05, 0.045, frame);
  m.box(x, y - 0.068, z, w + 0.17, 0.077, 0.28, frame);
  if (open)
    for (const s of signs) {
      const pt = (k: number, v: number, d = 0): V => [
        x + s * (w / 2 + 0.31 * k),
        y + v,
        z + 0.1 + 0.41 * k + d,
      ];
      m.quad(pt(0, 0), pt(1, 0), pt(1, h), pt(0, h), frame);
      for (let j = 0; j < 3; j++)
        m.quad(
          pt(0.12, 0.06 + (j * h) / 3, 0.014),
          pt(0.87, 0.06 + (j * h) / 3, 0.014),
          pt(0.87, ((j + 1) * h) / 3 - 0.06, 0.014),
          pt(0.12, ((j + 1) * h) / 3 - 0.06, 0.014),
          glass,
        );
    }
}

// Velvet neck forms. Flat facets keep even the small chains visible at street scale.
function necklace(m: VillageMesh, x: number, y: number, z: number, s: number, silver = false) {
  const p = (u: number, v: number, d = 0): V => [x + s * u, y + s * v, z + d];
  const metal = silver ? '#f5f2df' : gold;
  for (const sign of signs) {
    m.quad(p(0, 0), p(0.14 * sign, 0), p(0.23 * sign, 0.29), p(0, 0.41), sign > 0 ? '#3d1620' : '#59262e');
    m.quad(p(0, 0.25), p(0.23 * sign, 0.29), p(0.09 * sign, 0.43), p(0, 0.43), '#4a1a20');
    for (let i = 0; i < 4; i++) {
      const pt = (k: number, h: number) => p(sign * k * 0.041, 0.109 + k * k * 0.015 + h, 0.012);
      m.quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0.029), pt(i, 0.029), metal);
    }
  }
  m.quad(p(0, 0.036, 0.02), p(0.046, 0.104, 0.02), p(0, 0.155, 0.02), p(-0.046, 0.104, 0.02), metal);
}

type Display = 'gold' | 'silver' | 'fashion' | 'wool' | 'shoes' | 'food' | 'pharmacy';
export function display(kind: Display, width: number) {
  const m = villageMesh(true);
  const jewels = kind === 'gold' || kind === 'silver';
  m.box(0, 0, -0.57, 4.96, 2.58, 0.21, '#41252a');
  m.box(-0.73, 0, -0.15, 3.27, 0.58, 0.68, jewels ? '#862332' : ink);
  m.box(-0.73, 0.57, -0.13, 3.32, 0.048, 0.69, jewels ? gold : ivory);
  m.box(1.59, 0, -0.33, 1.22, 2.6, 0.08, glass);
  for (const x of [-2.37, 0.92, 2.32]) m.box(x, 0, 0.02, 0.136, 2.57, 0.38, jewels ? '#dbb892' : '#4c3531');
  for (const x of [1.41, 1.63]) m.box(x, 0.92, -0.22, 0.031, 0.57, 0.074, gold);
  for (let i = 0; i < 4; i++) m.box(-1.99 + i * 1.31, 2.43, 0.015, 0.46, 0.068, 0.22, '#fff4bf');
  if (jewels) {
    for (let j = 0; j < 3; j++) {
      const y = 0.62 + 0.58 * j,
        z = 0.122 - 0.19 * j;
      m.box(-0.73, y, z - 0.1, 3.1, 0.043, 0.29, '#c69857');
      for (let k = 0; k < 6; k++)
        necklace(m, -2.01 + k * 0.511, y + 0.05, z + 0.059, 1.05, kind === 'silver' || (k + j) % 7 === 4);
    }
  } else if (kind === 'fashion') {
    for (let j = 0; j < 3; j++) mannequin(m, -1.8 + j * 1.07, 0.23, cloth[j], j !== 1, 0.02);
  } else if (kind === 'shoes') {
    for (let j = 0; j < 3; j++) {
      m.box(-0.73, 0.64 + j * 0.55, 0, 3.05, 0.044, 0.36, ivory);
      for (let k = 0; k < 3; k++) sneaker(m, -1.74 + k, 0.69 + j * 0.55, 0.014, cloth[(j + k) % 6]);
    }
  } else if (kind === 'pharmacy') {
    for (let j = 0; j < 4; j++) {
      m.box(-0.73, 0.65 + j * 0.42, 0, 3.1, 0.033, 0.39, ivory);
      for (let i = 0; i < 14; i++)
        m.box(-2.16 + i * 0.22, 0.68 + j * 0.42, 0, 0.19, 0.31, 0.21, i % 3 ? ivory : jade);
    }
    m.box(-0.71, 1.15, 0.23, 0.27, 0.92, 0.06, jade);
    m.box(-0.71, 1.47, 0.23, 0.92, 0.27, 0.068, jade);
  } else if (kind === 'food') {
    for (let i = 0; i < 5; i++) {
      m.branch([-1.9 + 0.57 * i, 0.63, 0.03], [-1.9 + 0.57 * i, 1.11, 0.03], 0.018, 0.187, '#d69852');
      m.crown(-1.9 + 0.57 * i, 1.17, 0.03, 0.208, ['#ebb6a7', ivory, '#9ab676'][i % 3]);
    }
  } else {
    for (let i = 0; i < 10; i++) {
      const x = -2.13 + i * 0.308;
      m.box(x, 0.67, -0.18, 0.273, 1.59, 0.32, cloth[i % 6]);
      for (const y of [0.82, 0.88, 1.99]) m.box(x, y, 0, 0.277, 0.036, 0.046, ivory);
    }
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 5 + k; i++)
        m.box(-1.78 + k * 0.8, 0.61 + i * 0.089, 0.33, 0.76, 0.087, 0.45, cloth[(i + 2 * k) % 6]);
  }
  const mesh = m.vertices();
  for (let i = 0; i < mesh.length; i += 11) mesh[i] *= width / 5;
  return mesh;
}

const shopLabels: Record<string, string> = {
  PHARMACY: 'औषधि',
  'HILL BREADS': 'बेकरी',
  'TUKI TAILORS': 'सिलाइ',
  'SAREE SANSAR': 'कपडा',
  'FINE COLLECTION': 'कपडा',
  'KUMKUM JEWELS': 'सुन चाँदी',
  'SHREE OM JEWELS': 'सुन चाँदी',
  'GOLD PALACE': 'सुन चाँदी',
  'JAI SHREE JEWELLERY': 'सुन चाँदी',
  'CITY GEMS': 'सुन चाँदी',
  'SILVER HOUSE': 'सुन चाँदी',
};
function fascia(m: VillageMesh, x: number, y: number, z: number, w: number, name: string, i: number) {
  const [paint, txt] = [
    [red, ivory],
    ['#611326', gold],
    ['#faebca', '#962635'],
    ['#242229', ivory],
    ['#aa2328', gold],
    [jade, ivory],
  ][i % 6];
  m.box(x, y, z, w - 0.05, 0.736, 0.38, paint);
  m.box(x, y + 0.027, z + 0.2, w - 0.102, 0.023, 0.018, txt);
  const local = shopLabels[name];
  if (local) label(m, local, x, y + 0.341, z + 0.215, 0.36, txt);
  letters(
    m,
    name,
    y + (local ? 0.082 : 0.208),
    z + 0.211,
    Math.min(local ? 0.184 : 0.345, (w - 0.39) / name.length),
    txt,
    x,
  );
}

export const bishalNames = [
  'SILVER PALACE',
  'OM GOLD HOUSE',
  'RADHA KRISHNA',
  'SHANTI JEWELLERS',
  'KUMKUM JEWELS',
  'LUCKY JEWELLERS',
  'SUPREME JEWELLERS',
  'DIAMOND HOUSE',
  'SHREE BALAJI',
  'SHREE OM JEWELS',
  'SITAL GOLD',
];
export const oppositeNames = [
  'VALLEY JEWELLERS',
  'HILL BREADS',
  'RED HILL GOLD',
  'J AND J SILVER HOUSE',
  'LANTERN JEWELLERS',
  'JAI SHREE JEWELLERY',
  'SILVER HOUSE',
  'GOLD PALACE',
  'JUNE JEWELLERS',
  'TUKI TAILORS',
  'SILVER ESTATE',
  'WINGS COLLECTION',
];
export const afterBishal = [
  [
    'GOVIND STORE',
    'FINE COLLECTION',
    'CLOUD SHOES',
    'CITY GEMS',
    'GRAND WOOL CENTER',
    'MOMENTS',
    'SUPERIOR SHAWL',
    'GAURAV',
    'FOLD FASHION',
    'GOLD AND SILVER',
  ],
  [
    'JEWELLERS',
    'FASHION HOUSE',
    'MITRO IMPEX',
    'SILVER STORE',
    'DOVE PLAZA',
    'GOLD AND SILVER',
    'PRINCE FASHION',
    'SAREE SANSAR',
    'PHARMACY',
    'SILK HOUSE',
  ],
];
export function merchandise(name: string): Display {
  if (name.includes('SILVER')) return 'silver';
  if (/GOLD|JEWEL|GEM|DIAMOND|OM HOUSE|RADHA|BALAJI/.test(name)) return 'gold';
  if (/CREAM|BREADS|CAFE/.test(name)) return 'food';
  if (/SHOE/.test(name)) return 'shoes';
  if (name === 'PHARMACY') return 'pharmacy';
  return /FASHION|COLLECTION|TAILOR|CORNER|MOMENTS/.test(name) ? 'fashion' : 'wool';
}

export function bishalBay() {
  const m = villageMesh(true);
  m.box(0, 0, -6.4, 5, 4.22, 6.24, ink);
  m.box(0, 2.98, -2.94, 5, 0.92, 1.16, ink);
  m.box(0, 3.88, -4.59, 5, 9.76, 10, '#b75942');
  m.quad([-2.5, 3.865, -3.35], [2.5, 3.865, -3.35], [2.5, 3.865, 0.44], [-2.5, 3.865, 0.44], '#ceaa8d');
  for (let j = 0; j < 3; j++) {
    const y = 4.16 + j * 3.17;
    m.box(0, y, 0.52, 5, 0.176, 0.65, '#a96150', '#c89a7d');
    windowGrid(m, 0, y + 0.48, 0.45, 3.58, 2.14, '#d7d1bd', 5);
    m.box(-2.36, y, 0.444, 0.11, 3.17, 0.275, '#904b3d');
    if (j === 0) for (const x of [-1.13, 1.05]) condenser(m, x, y + 0.18, 0.786);
  }
  m.box(0, 13.64, -4.52, 5, 0.18, 10.96, '#d39676');
  for (let i = 0; i < 10; i++) m.box(-2.41 + i * 0.5, 13.82, 0.35, 0.048, 0.78, 0.05, ink);
  m.box(0, 14.56, 0.35, 5, 0.055, 0.055, ink);
  m.box(-2.26, 0.4, -0.03, 0.48, 3.49, 0.53, '#c69881');
  for (const y of [0.47, 1.84, 3.6]) m.box(-2.26, y, -0.03, 0.52, 0.08, 0.59, '#eac7a9');
  m.box(-2.26, 2.06, -0.03, 0.58, 1.48, 0.625, '#291e2b');
  necklace(m, -2.26, 2.45, 0.295, 1.18);
  for (const x of [-1.2, 1.2]) m.box(x, 3.72, -1.54, 0.4, 0.145, 0.4, '#ffebbc');
  m.box(0, 0.16, -1.52, 5, 0.28, 3.85, '#c2aa92', '#a64341');
  m.box(0, 0.169, 0.57, 5, 0.137, 0.34, '#b8aa98');
  return m.vertices();
}

export function bishalSignage() {
  const m = villageMesh(true);
  bishalNames.forEach((name, i) =>
    fascia(m, 77.5 - 5 * i, 3.01, -73.23, 5, name, [3, 0, 2, 1, 5, 0, 2, 3, 2, 1, 0][i]),
  );
  // Recessed driveway at the very end of the arcade.
  m.box(22.5, 0, -76.85, 5, 13.71, 6.4, '#ac5846');
  m.box(22.5, 0.02, -73.61, 4.71, 3.13, 0.14, '#150f17');
  for (const s of signs) m.box(22.5 + s * 2.35, 0, -72.29, 0.32, 4.26, 3.35, '#a85f51');
  m.box(22.5, 3.08, -72.18, 5, 1.03, 3.29, '#d9c8ac');
  letters(m, 'BISHAL BAZAR', 3.69, -70.526, 0.236, ink, 22.5);
  letters(m, 'BASEMENT PARKING', 3.22, -70.526, 0.263, red, 22.5);
  m.box(22.5, 4.08, -72.01, 5.24, 0.212, 3.74, '#99302d');
  m.box(22.5, 4.21, -72.7, 5, 9.48, 4.63, '#a85941');
  for (const y of [4.64, 7.81, 10.98]) windowGrid(m, 22.5, y, -70.34, 3.51, 2.25, ivory, 5);
  for (let i = 0; i < 5; i++) m.box(22.5, 3.015, -71.12 - i * 0.55, 1.01, 0.073, 0.089, '#fce3a3');
  return m.vertices();
}

// All shop elevations face +Z. The entire left bank turns through 180°.
export function houses(names: string[], width: number, seed: number) {
  const m = villageMesh(true);
  names.forEach((name, i) => {
    const x = (i - (names.length - 1) / 2) * width,
      k = i + seed;
    const floors = width === 5 ? 2 : [2, 3, 2, 2, 4, 3, 3, 2, 4, 3][k % 10];
    const wall = ['#e4d8bd', '#f5e7dc', '#f4edcd', '#e8e6d9', '#c9d5c5', '#eac9b2'][k % 6];
    const frame = [jade, '#734739', '#376379', ink, '#92937b'][k % 5];
    const h = 3.5 + floors * 2.79;
    m.box(x, 0, -4.73, width, 3.5, 7.91, ink);
    m.box(x, 2.52, -0.45, width, 0.98, 0.84, ink);
    m.box(x, 3.5, -4.07, width, h - 3.5, 8.14, wall);
    for (const y of [3.46, 8.87, h - 0.1, h + 0.06])
      m.box(x, y, 0.045, width, 0.127, 0.33 + (y >= h ? 0.25 : 0), wall);
    for (let j = 0; j < floors; j++) {
      const y = 4 + j * 2.79,
        upper = j > 1;
      for (const s of signs)
        windowGrid(
          m,
          x + s * width * 0.244,
          y,
          0.034,
          upper ? 2.29 : 1.03,
          1.8,
          upper ? ivory : frame,
          upper ? 4 : 2,
          !upper && (s + j + k) % 3 === 0,
        );
      if (upper) {
        m.box(x, y - 0.48, 0.27, width, 0.14, 1.28, wall);
        m.box(x, y + 0.39, 0.87, width, 0.06, 0.065, ink);
        for (let q = 0; q < 12; q++) m.box(x - width / 2 + 0.5 * q, y - 0.36, 0.87, 0.04, 0.75, 0.049, ink);
      }
    }
    if (k % 3 !== 2) condenser(m, x, 3.89, 0.29);
    if (k % 4 === 1 || k % 5 === 0) {
      m.box(x, h, -3, width - 0.84, 2.44, 4.85, k % 2 ? '#b2634d' : wall);
      m.box(x, h + 2.44, -3, width, 0.17, 5.21, '#998e82');
      windowGrid(m, x, h + 0.34, -0.52, width - 1.53, 1.7, ivory, 4);
    }
    m.box(x - width / 2 + 0.09, 3.54, 0.169, 0.083, h - 3.54, 0.093, '#96867a');
    fascia(m, x, 2.756, 0.17, width, name, width === 5 ? [0, 1, 4, 0, 4][k % 5] : k);
    if (k % 3 === 0) {
      for (let j = 0; j < 14; j++) {
        const a = x - width / 2 + (j * width) / 14,
          b = a + width / 14;
        m.quad([a, 2.64, 1], [b, 2.64, 1], [b, 2.82, 0], [a, 2.82, 0], j % 2 ? ivory : frame);
      }
    }
  });
  return m.vertices();
}

export const mallNames = ['DEV CORNER', 'ANNAPURNA GEMS', 'NEW ROAD SHOES', 'ICE CREAM'];
export function newRoadMall() {
  const m = villageMesh(true),
    peach = '#edab89',
    maroon = '#602c29';
  m.box(0, 0, -4.5, 14, 10.67, 7.31, peach);

  for (const i of [-1, 0, 1]) m.box(i * 3.5, 0, 0.07, 0.17, 3.43, 0.28, ivory);
  m.box(0, 2.58, -0.41, 14, 0.9, 0.83, ink);
  m.box(0, 3.47, -0.36, 14, 7.2, 0.78, peach);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 3.5;
    fascia(m, x, 2.73, 0.17, 3.48, mallNames[i], [3, 2, 1, 0][i]);
    for (const y of [3.59, 7.14]) {
      m.box(x - 1.69, y, 0.116, 0.371, 3.28, 0.33, ivory);
      for (const d of [-0.1, 0, 0.1])
        m.box(x - 1.69, y + 0.27, 0.295 + d * 0.1, 0.042, 2.57, 0.068, '#dcb597');
      for (const d of [0.05, 0.26, 2.89, 3.02]) m.box(x - 1.69, y + d, 0.15, 0.55, 0.122, 0.49, ivory);
    }
    arch(m, face, x, 3.99, 0.058, 2.63, 2.88, ivory);
    arch(m, face, x, 4.09, 0.072, 2.29, 2.55, maroon);
    arch(m, face, x, 4.2, 0.088, 2.08, 2.36, glass);
    for (let k = 1; k < 8; k++) {
      const a = (k * Math.PI) / 8;
      m.branch(
        [x, 5.51, 0.131],
        [x + 1.05 * Math.cos(a), 5.51 + 1.05 * Math.sin(a), 0.131],
        0.033,
        0.03,
        maroon,
      );
    }
    windowGrid(m, x, 4.02, 0.12, 2.25, 1.58, maroon, 4);
    windowGrid(m, x, 7.71, 0.075, 1.87, 2.12, maroon, 3, i === 1);
  }
  for (const y of [3.47, 3.65, 7, 7.18, 10.36, 10.62, 10.81])
    m.box(0, y, 0.04, 14.07, 0.124, y > 10 ? 0.91 : 0.69, ivory);
  for (let j = 0; j < 48; j++) m.box(-6.86 + j * 0.29, 10.48, 0.287, 0.134, 0.17, 0.23, '#f7d9b6');
  m.box(0, 10.66, -3.82, 14.27, 0.26, 8.47, ivory);
  return m.vertices();
}
export function mallCorner() {
  const m = villageMesh(true);
  m.box(0, 0, -1.54, 2.78, 10.82, 3.13, '#e6a482');
  for (const s of signs) m.box(s * 1.21, 0, 0.07, 0.2, 10.82, 0.24, ivory);
  for (const y of [3.47, 7.03, 10.63]) m.box(0, y, 0.064, 2.97, 0.186, 0.62, ivory);
  m.box(0, 0.06, 0.098, 1.96, 3.24, 0.26, glass);
  for (const x of [-0.9, 0, 0.9]) m.box(x, 0.06, 0.25, 0.08, 2.73, 0.13, ink);
  for (const x of [-0.17, 0.17]) m.box(x, 0.94, 0.3, 0.046, 0.67, 0.071, gold);
  m.box(0, 2.64, 0.26, 2.11, 8.51, 0.32, ivory);
  'NEW ROAD MALL'.split('').forEach((ch, i) => letters(m, ch, 10.41 - 0.629 * i, 0.437, 0.526, red));
  return m.vertices();
}

export function cafe() {
  const m = villageMesh(true);
  m.box(90, 0, -77, 12, 6.52, 7.88, '#d57940');
  roof(m, 90, 6.45, -76.21, 13.11, 10.52, 2.24, '#a34431');
  for (let i = 0; i < 4; i++) {
    const x = 85.5 + i * 3;
    windowGrid(m, x, 0.17, -73.02, 2.62, 2.56, ink, 3);
    windowGrid(m, x, 3.73, -73.02, 2.39, 2.16, ink, 3);
    for (let k = 0; k < 8; k++) {
      const u = x - 1.5 + 0.375 * k;
      m.quad(
        [u, 2.67, -71.43],
        [u + 0.375, 2.67, -71.43],
        [u + 0.375, 3.29, -73],
        [u, 3.29, -73],
        k % 2 ? '#c98e83' : ivory,
      );
    }
    m.box(x - 1.45, 3.23, -71.51, 0.185, 3.32, 0.18, '#732b27');
    for (let j = 0; j < 14; j++) {
      const t = j / 14;
      m.box(x - 1.39 + t * 3, 3.3, -71.47, 0.219, 0.94 - 0.36 * Math.sin(Math.PI * t), 0.23, ivory);
    }
    for (const s of signs) {
      const a = x + s * 0.78;
      m.branch([a, 3.44, -71.23], [a, 3.84, -71.23], 0.143, 0.237, '#9e4333');
      for (let j = -3; j <= 3; j++)
        m.tri(
          [a, 3.84, -71.24],
          [a + 0.14 * j, 4.51 - 0.038 * j * j, -71.09],
          [a + 0.051 * j + 0.094, 4.14, -71.18],
          j % 2 ? jade : '#6b933a',
        );
    }
  }
  for (const s of signs) {
    m.box(90 + s * 5.71, 0.16, -72.13, 0.34, 3.09, 0.37, ivory);
    m.box(90 + s * 3, 0.84, -72.12, 2.44, 0.123, 0.83, '#ae6739');
    for (const u of signs) m.box(90 + s * 3 + 0.95 * u, 0.16, -72.12, 0.076, 0.71, 0.09, ink);
  }
  m.box(90, 3.19, -72.21, 12.34, 0.21, 2.52, ivory);
  m.box(90, 4.31, -71.43, 12, 0.066, 0.07, '#75282a');
  fascia(m, 90, 2.54, -70.95, 6.46, 'PETAL CAFE', 1);
  for (const x of [86.4, 92.64]) {
    m.box(x, 3.4, -72.34, 0.06, 2, 0.066, ink);
    for (let j = 0; j < 10; j++) {
      const p = (n: number): V => [
        x + 1.43 * Math.cos((n * Math.PI) / 5),
        5.09,
        -72.34 + 1.43 * Math.sin((n * Math.PI) / 5),
      ];
      m.tri(p(j), p(j + 1), [x, 5.59, -72.34], j % 2 ? ivory : '#d54036');
    }
  }
  m.box(82, 0, -76, 4.01, 4.69, 4.68, ink);
  for (const x of [80.28, 83.72]) m.box(x, 0, -72.16, 0.56, 4.52, 3.15, '#e39e91');
  m.box(82, 3.36, -72, 4.01, 1.25, 3.11, '#edaf92');
  letters(m, 'BISHAL BAZAR', 3.79, -70.43, 0.28, red, 82);
  roof(m, 82, 4.58, -72, 4.95, 4.11, 1.26, '#b34534');
  return m.vertices();
}

export function mallReturn() {
  const m = villageMesh(true);
  m.box(0, 0, -0.38, 3.84, 10.69, 0.76, '#e9a37e');
  for (const y of [3.42, 7.11, 10.51]) {
    m.box(0, y, 0.07, 3.91, 0.174, 0.49, ivory);
    m.box(-1.72, y - 3.24, 0.03, 0.27, 3.27, 0.45, ivory);
  }
  for (const y of [4.04, 7.61]) windowGrid(m, 0, y, 0.01, 2.28, 2.18, '#572727', 4);
  windowGrid(m, 0, 0.16, 0.06, 2.93, 2.51, ink, 3);
  fascia(m, 0, 2.7, 0.2, 3.51, 'FASHION', 3);
  // The last Ganga Path house presents a narrow side wall to the intersection.
  for (let i = 0; i < 5; i++) {
    windowGrid(m, -3.91, 4.02 + i * 2.58, -0.71, 1.64, 1.41, ivory, 3, i % 2 === 0);
    m.box(-3.91, 3.34 + i * 2.58, -0.69, 4.21, 0.105, 0.21, '#efd8b3');
  }
  m.box(-3.91, 0, -0.84, 4.22, 3.31, 0.36, '#622f26');
  for (let i = 0; i < 22; i++) m.box(-3.91, 0.19 + i * 0.096, -0.6, 3.55, 0.082, 0.09, '#847e78');
  fascia(m, -3.91, 2.52, -0.55, 4.08, 'NEW ROAD', 1);
  return m.vertices();
}
