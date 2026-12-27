import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { facade, turn } from './chaityas';
import { roof } from './district';
import { letters } from './shops';
import { dark, edge, wood, ivory, signs, niche, finial, stone, elevation } from './templeCarving';
import { palm } from './soltini';
import { ticketHouse } from './gangaPath';

const plaster = '#cabda9',
  green = '#28534b',
  brown = '#533631',
  tiles = '#9d5037',
  brick = '#9f4934';
const shopTop = 3.62;

export function tank(m: VillageMesh, x: number, y: number, z: number) {
  const black = '#29262a',
    rim = '#474143';
  turn(
    m,
    x,
    y,
    z,
    0.61,
    [
      [0.12, 0.73, black],
      [1.29, 0.73, black],
      [0.17, 0.47, rim],
      [0.03, 0.33, black],
      [0.1, 0.33, rim],
      [0, 0, black],
    ],
    12,
  );
  for (let j = 0; j < 6; j++) turn(m, x, y + 0.18 + j * 0.21, z, 0.754, [[0.043, 0.754, rim]], 12);
}

// The six-bay house sits directly above four pasals on the far side of the market.
function shutterHouse(m: VillageMesh) {
  const at = facade(145, 81, 3),
    height = shopTop + 10.2;
  m.box(150, shopTop, 81, 10, 10.2, 24, plaster);
  for (let j = 0; j < 3; j++) {
    const y = shopTop + j * 3.4;
    m.box(144.97, y, 81, 0.59, 0.16, 24.1, stone, ivory);
    for (let k = -3; k <= 3; k++) {
      const z = 81 + 4 * k;
      m.box(144.82, y + 0.14, z, 0.38, 3.2, 0.36, ivory);
      for (const h of [0.14, 3.14]) m.box(144.75, y + h, z, 0.55, 0.21, 0.59, stone, ivory);
      if (k === 3) continue;
      const u = k * 4 + 2;
      const paint = ['bbgbbg', 'gggggb', 'bgggbb'][j][k + 3] === 'g' ? green : brown;
      m.box(144.93, y + 0.4, z + 2, 0.19, 2.24, 1.97, ivory);
      m.box(144.78, y + 0.47, z + 2, 0.13, 2.11, 1.74, paint);
      for (let l = 1; l < 18; l++) {
        const v = y + 0.47 + l * 0.114;
        m.quad(
          at(u - 0.83, v, 0.3),
          at(u + 0.83, v, 0.3),
          at(u + 0.83, v + 0.02, 0.3),
          at(u - 0.83, v + 0.02, 0.3),
          dark,
        );
      }
      m.box(144.69, y + 0.47, z + 2, 0.08, 2.11, 0.063, dark);
      for (const h of [0.32, 2.62]) m.box(144.76, y + h, z + 2, 0.66, 0.12, 2.21, ivory);
      m.tri(at(u - 1.13, y + 2.74, 0.38), at(u + 1.13, y + 2.74, 0.38), at(u, y + 3.11, 0.38), stone);
      for (const s of signs)
        m.branch(at(u + s * 1.16, y + 2.74, 0.42), at(u, y + 3.15, 0.42), 0.07, 0.07, ivory);
    }
  }
  m.box(150, height, 81, 10.4, 0.32, 24.4, ivory);
  m.box(145, height + 0.31, 81, 0.31, 0.81, 24, plaster);
  m.box(145, height + 1.1, 81, 0.39, 0.09, 24, ivory);
  for (let j = 0; j < 72; j++) m.box(144.66, height, 69.13 + j / 3, 0.24, 0.16, 0.16, stone);
  m.box(151, height + 0.32, 87, 4.1, 2.02, 4.28, brick);
  m.box(151, height + 2.34, 87, 4.42, 0.16, 4.54, stone);
  tank(m, 148, height + 0.32, 80);
  tank(m, 149.7, height + 0.32, 80);
}

// Alternate gables toward the square with long runs of overhanging tile.
function timberHouse(
  m: VillageMesh,
  start: number,
  end: number,
  levels: number,
  paint: string,
  gable: boolean,
  detail?: 'balcony' | 'red shutters' | 'green shutters',
) {
  const span = end - start,
    z = (start + end) / 2,
    height = shopTop + (levels - 1) * 2.86;
  const bays = Math.max(2, Math.floor(span / 2.8));
  m.box(150, shopTop, z, 10, height - shopTop, span, paint);
  for (let j = 1; j < levels; j++) {
    const y = shopTop + (j - 1) * 2.86;
    m.box(144.96, y, z, 0.43, 0.15, span, wood, edge);
    const balcony = j === 1 && detail === 'balcony';
    if (balcony) {
      m.box(144.58, y + 0.54, z, 1.01, 1.77, 4.13, wood);
      for (const h of [0.43, 2.29]) m.box(144.42, y + h, z, 1.37, 0.16, 4.53, dark, edge);
      for (const k of [-1, 0, 1]) {
        niche(m, 3, z + k * 1.28, y + 0.77, -144.04, 1.36, true);
        m.branch([145, y + 0.13, z + k * 1.56], [143.96, y + 0.53, z + k * 1.56], 0.09, 0.1, wood);
      }
      continue;
    }
    for (let k = 0; k < bays; k++) {
      const u = start + ((k + 0.5) * span) / bays;
      const h = j === levels - 1 ? 1.47 : 1.14;
      niche(m, 3, u, y + 0.76, -145, h, true);
      if (detail === 'red shutters' || detail === 'green shutters') {
        for (const s of signs)
          m.box(144.85, y + 0.74, u + s * 0.94, 0.15, h, 0.59, detail === 'red shutters' ? '#85362c' : green);
      }
    }
  }
  const a = span / 2,
    rise = gable ? 1.94 : 1.39;
  for (const s of signs) {
    if (gable) {
      m.quad(
        [144.36, height, z + s * (a + 0.15)],
        [155.4, height, z + s * (a + 0.15)],
        [155.4, height + rise, z],
        [144.36, height + rise, z],
        tiles,
      );
      m.branch([144.36, height, z + s * (a + 0.15)], [144.36, height + rise, z], 0.109, 0.109, wood);
    } else {
      m.quad(
        [150 + s * 6.19, height, start],
        [150 + s * 6.19, height, end],
        [150, height + rise, end],
        [150, height + rise, start],
        tiles,
      );
      m.tri([143.81, height, z + s * a], [156.19, height, z + s * a], [150, height + rise, z + s * a], paint);
    }
  }
  if (gable) {
    m.tri([144.54, height, start], [144.54, height, end], [144.54, height + rise, z], paint);
    m.box(144.7, height - 0.15, z, 0.79, 0.17, span, wood);
  } else {
    m.box(143.82, height - 0.13, z, 0.17, 0.16, span, wood);
    m.box(150, height + rise, z, 0.22, 0.17, span, wood);
    for (let j = 0; j <= bays; j++) {
      const u = start + 0.24 + (j * (span - 0.48)) / bays;
      m.branch([145, height - 0.86, u], [143.81, height + 0.06, u], 0.092, 0.116, wood);
    }
  }
}

export function marketHouses() {
  const m = villageMesh(true);
  m.box(151, 0, 96, 9.5, shopTop, 116, dark);
  timberHouse(m, 38, 45, 5, '#843e2e', false);
  timberHouse(m, 45, 51, 3, '#c3baad', true, 'red shutters');
  timberHouse(m, 51, 56, 4, '#97442e', false);
  timberHouse(m, 56, 61, 5, '#853b2a', true);
  timberHouse(m, 61, 69, 3, '#e1ceb0', true, 'balcony');
  shutterHouse(m);
  timberHouse(m, 93, 99, 3, brick, false);
  timberHouse(m, 99, 105, 3, '#c59e62', false, 'balcony');
  timberHouse(m, 105, 129, 4, '#91412d', false);
  timberHouse(m, 129, 141, 4, '#d0b999', false, 'green shutters');
  timberHouse(m, 141, 154, 3, brick, false);
  // Washing strung below the upper windows.
  m.branch([144.49, 6.57, 51], [144.49, 6.42, 56], 0.021, 0.021, dark);
  ['#367867', ivory, '#be4935', '#3a465b', '#e9b555', ivory].forEach((c, i) => {
    const z = 51.51 + i * 0.76,
      y = 6.55 - i * 0.023;
    m.box(144.49, y - 0.71, z, 0.055, 0.71, 0.43, c);
    m.box(144.49, y - 0.25, z, 0.057, 0.24, 0.69, c);
  });
  for (const [z, h] of [
    [43, 17],
    [57, 16],
    [69, 12],
    [97, 14],
    [111, 15],
  ]) {
    m.box(159, 0, z, 8, h, 12, brick);
    m.box(159, h, z, 8.2, 0.2, 12.3, stone);
    tank(m, 157, h + 0.2, z - 2);
  }
  // Existing outbuildings behind Kumari Ghar.
  m.box(132.5, 0, 132, 5, 7.52, 36, '#bb7b5a');
  roof(m, 132.5, 7.52, 132, 6.5, 37, 1.12, '#773e2f');
  m.box(117, 0, 144.5, 6, 2.78, 5, '#d1b797');
  roof(m, 117, 2.78, 144.5, 7.3, 5.94, 1.2, '#673629');
  m.box(113.96, 0, 144.5, 0.22, 2.26, 1.45, wood);
  return m.vertices();
}

// Opposite the end of the palace, the concrete floor slabs continue
// across a change from lime render to exposed brick.
function cornerBlock(
  m: VillageMesh,
  x: number,
  z: number,
  levels: number,
  left: string,
  right: string,
  streetCorner = false,
) {
  const h = shopTop + levels * 2.96;
  const inset = streetCorner ? 1.48 : 0;
  m.box(x + inset / 2, 0, z - 5.84, 12 - inset, shopTop, 8.32, dark);
  m.box(x - 3, shopTop, z - 5, 6, h - shopTop, 10, left);
  m.box(x + 3, shopTop, z - 5, 6, h - shopTop, 10, right);
  for (let j = 0; j < levels; j++) {
    const y = shopTop + j * 2.96;
    m.box(x, y, z - 5, 12.19, 0.13, 10.22, '#9e9181');
    for (const i of streetCorner ? [0] : [0, 3]) {
      const { box } = elevation(m, i);
      for (let k = 0; k < (i ? 3 : 4); k++) {
        const u = i ? z - 8 + 3 * k : x - 4.5 + 3 * k,
          face = i ? 6 - x : z;
        box(u, y + 0.71, face + 0.042, 1.79, 1.46, 0.13, '#352628');
        box(u, y + 0.81, face + 0.12, 0.56, 1.27, 0.071, '#25353a');
        for (const s of signs)
          box(u + 0.587 * s, y + 0.81, face + 0.13, 0.49, 1.27, 0.09, (j + k) % 3 ? brown : green);
        for (const v of [0.62, 2.17]) box(u, y + v, face + 0.09, 2.01, 0.099, 0.43, stone);
      }
    }
  }
  m.box(x, h, z - 5, 12.22, 0.21, 10.26, stone);
  m.box(x, h + 0.21, z - 0.18, 12, 0.77, 0.36, right);
  m.box(x - 3, h + 0.21, z - 0.17, 6, 0.77, 0.4, left);
  m.box(x + 2, h + 0.21, z - 6.6, 4.4, 2.47, 3.6, brick);
  m.box(x + 2, h + 2.68, z - 6.6, 4.66, 0.18, 3.85, stone);
  tank(m, x - 2, h + 0.21, z - 3.7);
  for (const s of signs) {
    m.box(x + 5.87 * s, 3.23, z + 0.65, 0.12, 1.95, 1.39, s === 1 ? '#ad6723' : '#76352b');
    for (let j = 0; j < 4; j++) m.box(x + 5.87 * s, 3.61 + 0.33 * j, z + 0.76, 0.16, 0.069, 0.72, ivory);
  }
}

function ticketBooth(m: VillageMesh) {
  const [x, z, w, d] = ticketHouse;
  m.box(x, 0, z, w + 0.25, 0.29, d + 0.25, stone);
  m.box(x, 0.29, z, w, 1.05, d, brick);
  m.box(x, 1.34, z, w, 1.61, d, dark);
  for (const y of [1.24, 2.72]) m.box(x, y, z, w + 0.23, 0.16, d + 0.23, wood, edge);
  for (const s of signs) {
    for (let j = 0; j <= 14; j++) {
      const post = j === 0 || j === 14;
      m.box(
        x + w * (j / 14 - 0.5),
        post ? 0.29 : 1.44,
        z + (s * d) / 2,
        post ? 0.17 : 0.063,
        post ? 2.63 : 1.32,
        0.16,
        wood,
      );
      m.box(x + (s * w) / 2, 1.44, z + d * (j / 14 - 0.5), 0.14, 1.32, 0.067, wood);
    }
    m.box(x + s * 1.13, 1.39, z + d / 2 + 0.09, 0.18, 1.36, 0.22, edge);
  }
  m.box(x, 1.45, z + d / 2 + 0.12, 2.1, 1.21, 0.08, '#171519');
  m.box(x, 1.26, z + d / 2 + 0.19, 2.64, 0.19, 0.66, wood, edge);
  m.box(x, 2.25, z + d / 2 + 0.18, 2.51, 0.53, 0.1, '#792726');
  letters(m, 'ENTRY TICKETS', 2.42, z + d / 2 + 0.24, 0.16, '#ffdd91', x);
  for (let i = 0; i < 4; i++) {
    const at = facade(x, z, i);
    const a = (i % 2 ? d : w) / 2 + 0.64,
      b = (i % 2 ? w : d) / 2 + 0.64;
    const pt = (u: number, t: number) =>
      at(u * a * (1 - t), 2.95 + 1.11 * t * t + 0.18 * u ** 8 * (1 - t), b * (1 - t));
    for (let j = -14; j < 14; j++) {
      const u = j / 14,
        v = (j + 1) / 14,
        c = j % 2 ? '#544747' : '#635350';
      m.quad(pt(u, 0), pt(v, 0), pt(v, 0.5), pt(u, 0.5), c);
      m.tri(pt(u, 0.5), pt(v, 0.5), pt(0, 1), c);
      m.quad(at(u * a, 2.81, b), at(v * a, 2.81, b), pt(v, 0), pt(u, 0), wood);
    }
    for (let k = 0; k < 4; k++) m.branch(pt(1, k / 4), pt(1, (k + 1) / 4), 0.07, 0.08, dark);
  }
  finial(m, x, 4.05, z, 0.38);
  palm(m, x - 2.78, z - 0.69, 5.22);
}

export function marketEnd() {
  const m = villageMesh(true);
  cornerBlock(m, 122, 37.64, 5, '#d2c6b8', brick, true);
  cornerBlock(m, 140, 37.64, 4, '#ac745e', '#cebc9f');
  cornerBlock(m, 133, 24, 5, brick, brick);
  m.box(123.4, -0.18, 23, 15.2, 0.18, 30, '#b6a998');
  for (const s of signs) {
    const x = 133 + 3 * s;
    m.box(x, 0, 24, 5.96, shopTop, 0.24, dark);
    m.box(x, 2.82, 24.15, 5.7, 0.61, 0.37, s === 1 ? green : edge);
    m.box(x, 0.14, 24.13, 4.98, 2.39, 0.22, s === 1 ? '#516166' : wood);
  }
  for (const x of [115.2, 133.4, 144.66]) {
    m.box(x, 0, 37.7, 0.17, 8.94, 0.17, '#605c57');
    m.box(x, 8.41, 37.7, 0.16, 0.14, 1.49, dark);
  }
  for (const [a, b] of [
    [103, 115.2],
    [115.2, 133.4],
    [133.4, 144.66],
  ]) {
    for (let k = 0; k < 4; k++) {
      const wire = (t: number): V => [
        a + t * (b - a),
        8.49 - 4 * t * (1 - t) * (0.61 + 0.21 * k),
        37.13 + k * 0.39,
      ];
      for (let j = 0; j < 8; j++) m.branch(wire(j / 8), wire((j + 1) / 8), 0.018, 0.018, '#292529');
    }
  }
  ticketBooth(m);
  return m.vertices();
}
