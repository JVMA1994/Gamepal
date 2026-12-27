import { villageMesh, type VillageMesh, type V } from '../lounge/mesh';
import { letters, showcase, storefront } from './shops';
import { mall } from './durbarMall';
import { station } from './trafficPolice';
import type { shops } from './avenue';

type Shop = (typeof shops)[number];
const ink = '#192635',
  glass = '#315878',
  light = '#fff4bf',
  gold = '#ffbe54',
  stone = '#ebdfcb',
  red = '#b63838',
  wood = '#82482f',
  steel = '#b1c1c7',
  leaf = '#35704b';
const sides = [-1, 1];

// All facades have their pavement at local Z=0. Window merchandise shares
// the same models as the five larger Gamepal stores across the road.
function shopBay(m: VillageMesh, x: number, w: number, name: string, c: string, kind: string) {
  m.box(x, 0, -4.2, w, 4.4, 3.4, wood);
  m.box(x, 0.03, -1.2, w, 0.1, 2.76, stone);
  m.box(x, 3.18, -1, w, 0.23, 3.09, ink);
  for (const s of sides) {
    m.box(x + s * (w / 2 - 0.14), 0, -1, 0.28, 4.43, 3.26, stone);
    m.box(x + s * w * 0.216, 0.13, -2.4, w * 0.4, 2.9, 0.15, s > 0 ? '#735045' : '#313c46');
    m.box(x + s * w * 0.27, 0.14, -1.08, 1.88, 0.19, 1.5, wood);
    showcase(m, kind, x + s * w * 0.27, (Math.floor(Math.abs(x)) % 2) + (s > 0 ? 2 : 0));
    m.box(x + s * 0.91, 0.12, 0.023, 0.077, 3.17, 0.088, steel);
    m.box(x + s * 0.18, 1, 0.12, 0.044, 1, 0.081, gold);
    for (let j = 0; j < 3; j++) m.box(x + s * (0.57 + 0.9 * j), 3, -1, 0.12, 0.13, 2.21, light);
  }
  m.box(x, 0.13, 0, 0.065, 3.17, 0.089, steel);
  m.box(x, 3.38, 0.11, w - 0.22, 1.26, 0.96, c);
  m.box(x, 3.39, 0.601, w - 0.27, 0.046, 0.032, gold);
  letters(m, name, 3.8, 0.62, Math.min(0.49, (w - 0.71) / name.length), light, x);
}

function apartment(m: VillageMesh, w: number, floors: number, color: string, offset = 0) {
  m.box(offset, 0, -8.6, w - 0.02, 4.7 + floors * 3.3, 7, color);
  for (let j = 0; j < floors; j++) {
    const y = 4.64 + 3.3 * j;
    m.box(offset, y, -3.51, w - 0.02, 3.3, 5.6, color);
    m.box(offset, y + 0.41, -0.64, w - 1.1, 2.47, 0.18, glass);
    const count = Math.floor(w / 2.24);
    for (let i = 0; i <= count; i++) {
      const x = offset + (w - 1.16) * (i / count - 0.5);
      m.box(x, y + 0.32, -0.49, 0.11, 2.69, 0.14, ink);
      if (i < count && (i + j) % 3 === 0)
        m.box(
          x + ((w - 1.16) / count) * 0.5,
          y + 0.45,
          -0.53,
          (w - 1.16) / count - 0.22,
          2.32,
          0.064,
          '#537580',
        );
    }
    m.box(offset, y, -0.45, w, 0.23, 2.13, color);
    for (const h of [0.48, 0.88, 1.21]) m.box(offset, y + h, 0.51, w, 0.052, 0.069, steel);
    for (let i = 0; i <= count; i++)
      m.box(offset + (w - 0.23) * (i / count - 0.5), y, 0.51, 0.067, 1.21, 0.061, steel);
  }
  m.box(offset, 4.64 + 3.3 * floors, -5.7, w, 0.26, 12.4, ink);
}

function arcade(m: VillageMesh, shop: Shop) {
  const w = shop.width;
  if (shop.sign === 'DUSK TERRACE') {
    apartment(m, w, 4, '#292931');
    for (let i = 0; i < 23; i++) m.box(-15.85 + i * 0.29, 4.55, 0.6, 0.14, 14.2, 0.36, '#53545b');
    for (let i = 0; i < 3; i++)
      shopBay(
        m,
        (i - 1) * 10.65,
        10.65,
        ['PETAL LOFT', 'BLUE HOUR', 'SUN DIAL'][i],
        [red, '#344275', ink][i],
        ['CLOTHING', 'SHOES', 'WATCHES'][i],
      );
    m.box(3.36, 14.41, 0.49, 24.9, 3.71, 0.72, ink);
    letters(m, 'DUSK TERRACE', 15.9, 0.87, 0.77, light, -2.74);
    letters(m, 'ROOFTOP DINING', 15.14, 0.87, 0.33, '#ff9774', -2.74);
    letters(m, 'FIRE FINCH', 15.78, 0.87, 0.76, gold, 9.36);
    // An angular finch with a folded wing and a long tail.
    m.tri([7.97, 17.52, 0.96], [9.96, 16.87, 0.96], [9.56, 17.41, 0.96], gold);
    m.tri([8.82, 17.28, 0.97], [9.84, 17.19, 0.97], [8.9, 17.98, 0.97], '#ee6446');
    m.crown(9.92, 17.35, 0.94, 0.29, '#ee6446');
    m.crown(9.98, 17.46, 1.2, 0.051, ink);
    m.tri([10.12, 17.43, 0.98], [10.69, 17.31, 0.98], [10.12, 17.24, 0.98], gold);
    m.box(-5.53, 3.8, 0.84, 0.95, 5.88, 0.31, '#4d2735');
    for (const [j, c] of [...'LOUNGE'].entries()) letters(m, c, 8.65 - j * 0.82, 1.03, 0.54, gold, -5.53);
    return;
  }
  const first = shop.sign === 'PIPAL ARCADE',
    second = shop.sign === 'INDIGO LANE';
  const names = first
    ? ['CLOVER', 'GILT', 'PIPAL']
    : second
      ? ['PLUME', 'INDIGO', 'PINE WALK']
      : ['MOON DIAL', 'JUNIPER', 'KITE'];
  m.box(0, 0, -6, w, 4.81, 9.12, stone);
  for (let i = 0; i < 3; i++)
    shopBay(
      m,
      ((i - 1) * w) / 3,
      w / 3,
      names[i],
      [red, ink, '#22604b'][i],
      ['CLOTHING', 'WATCHES', 'SHOES'][i],
    );
  if (first) {
    apartment(m, w, 2, '#bda286');
    m.box(5.1, 9.21, 0.81, 9.88, 3.63, 0.63, ink);
    m.box(5.1, 9.44, 1.14, 9.55, 3.2, 0.05, '#5157a8');
    letters(m, 'DURBAR MARG', 10.68, 1.18, 0.65, light, 5.1);
    letters(m, 'EVENING MARKET', 9.92, 1.18, 0.35, gold, 5.1);
  } else {
    m.box(0, 4.66, -5, w, 0.22, 11.43, ink);
    m.box(0, 0, -9, w, second ? 7 : 10, 7, '#ae957c');
    if (!second) {
      // White arched passage between the shop windows.
      m.box(0, 0.12, 0.74, 4.11, 4.81, 0.28, stone);
      m.box(0, 0.12, 0.89, 2.48, 2.05, 0.05, ink);
      for (let j = 0; j < 16; j++) {
        const p = (k: number): V => [
          1.24 * Math.cos((k * Math.PI) / 16),
          2.16 + 1.1 * Math.sin((k * Math.PI) / 16),
          0.92,
        ];
        m.tri([0, 2.14, 0.92], p(j), p(j + 1), ink);
      }
      letters(m, 'JUNIPER', 3.74, 0.91, 0.44, wood);
    }
  }
}

function tables(m: VillageMesh, w: number, y: number) {
  for (let i = 0; i < Math.floor(w / 3); i++) {
    const x = 3 * (i - (Math.floor(w / 3) - 1) / 2);
    m.branch([x, y, -1.49], [x, y + 0.82, -1.49], 0.11, 0.08, ink);
    m.box(x, y + 0.82, -1.49, 1.16, 0.097, 1.13, wood);
    for (const s of sides) {
      m.box(x + s * 0.9, y, -1.51, 0.52, 0.54, 0.55, '#a34536');
      m.box(x + s * 1.13, y + 0.49, -1.51, 0.097, 0.63, 0.55, wood);
      m.branch([x + s * 0.26, y + 0.92, -1.37], [x + s * 0.26, y + 1.12, -1.37], 0.076, 0.11, stone);
    }
    m.branch([x, y + 2.42, -1.4], [x, y + 3.24, -1.4], 0.021, 0.022, ink);
    m.branch([x, y + 2.34, -1.4], [x, y + 2.57, -1.4], 0.31, 0.079, gold);
    m.crown(x, y + 2.32, -1.4, 0.11, light);
  }
}
function dining(m: VillageMesh, shop: Shop) {
  const w = shop.width,
    music = shop.sign === 'SOFT TUNES',
    chicken = shop.sign === 'CHILLI ROOST';
  apartment(m, w, music ? 3 : 2, music ? '#2d3045' : stone);
  m.box(0, 0, -4, w, 3.6, 2, ink);
  for (let i = -1; i <= 1; i++) {
    m.box(i * w * 0.29, 1.59, -2.95, w * 0.226, 1.27, 0.18, shop.color);
    for (let j = 0; j < 4; j++)
      m.box(i * w * 0.29, 1.78 + j * 0.24, -2.84, w * 0.17, 0.054, 0.021, j ? stone : gold);
  }
  m.box(0, 0, -1, w, 0.15, 3.4, '#a08773');
  tables(m, w, 0.15);
  for (let i = 0; i <= 6; i++) m.box((w - 0.12) * (i / 6 - 0.5), 0, 0, 0.105, 3.4, 0.12, ink);
  m.box(0, 3.35, -1.11, w, 1.27, 3.44, shop.color);
  m.box(0, 3.36, 0.64, w, 0.04, 0.05, gold);
  letters(m, shop.sign, 3.69, 0.66, music ? 0.72 : 0.54, light, 0.4);
  if (music) {
    // A pair of floating notes and a multicolour sound wave on the glass.
    letters(m, 'CAFE', 3.83, 0.66, 0.41, gold, 6.55);
    m.box(0, 5, 0.64, 15.9, 8.88, 0.63, '#251f3d');
    for (let j = -18; j <= 18; j++) {
      const h = 0.52 + 1.51 * (1 + Math.cos(j * 1.43));
      m.box(j * 0.398, 8.32 - h / 2, 0.99, 0.164, h, 0.087, j % 3 ? '#ef6b99' : '#81e7dc');
    }
    for (const x of [-5.52, -3.83]) {
      m.crown(x, 10.45, 1.22, 0.51, gold);
      m.box(x + 0.42, 10.49, 1.22, 0.14, 2.12, 0.15, gold);
    }
    m.box(-4.24, 12.37, 1.22, 1.82, 0.33, 0.16, gold);
    letters(m, 'SOFT TUNES', 11, 1.22, 0.78, light, 1.72);
    for (let i = 0; i < 42; i++) m.crown(i * 0.375 - 7.71, 5.51, 1.16, 0.069, light);
  } else if (chicken) {
    m.crown(-3.77, 3.98, 0.71, 0.35, gold);
    m.tri([-3.45, 4, 0.74], [-3.45, 4.2, 0.74], [-3.17, 4, 0.74], light);
    for (let i = 0; i < 3; i++) m.crown(-3.99 + i * 0.19, 4.26, 0.72, 0.107, '#ff8842');
    m.crown(-3.68, 4.07, 1.04, 0.047, ink);
  } else {
    m.tri([-4.34, 4.44, 0.7], [-3.1, 4.44, 0.7], [-3.86, 3.5, 0.7], gold);
    for (let i = 0; i < 3; i++) m.crown(-4 + i * 0.25, 4.21 - (i % 2) * 0.25, 0.73, 0.09, red);
  }
}

function coffee(m: VillageMesh) {
  apartment(m, 30, 2, '#bfb7ad');
  for (let i = 0; i < 3; i++)
    shopBay(
      m,
      (i - 1) * 10,
      10,
      ['TRAIL THREAD', 'CLOUD CUP', 'TERRACE'][i],
      [ink, wood, red][i],
      ['CLOTHING', 'JEWELLERY', 'HATS'][i],
    );
  m.box(0, 11.38, -6, 30, 4.21, 4.41, wood);
  m.box(0, 11.39, -2, 30, 0.13, 5.52, stone);
  tables(m, 30, 11.52);
  for (let j = 0; j < 26; j++) m.box(-14.65 + j * 1.17, 15.03, -5, 0.23, 0.31, 12, wood);
  m.box(0, 15.36, -5, 30, 0.17, 12, '#efb47c');
  for (const s of sides) m.box(s * 14.53, 11.39, 0.49, 0.86, 4.6, 0.85, red);
  m.box(0, 15.24, 0.87, 30, 1, 0.64, red);
  for (const y of [11.53, 12.58]) m.box(0, y, 0.68, 30, 0.124, 0.14, ink);
  for (let i = -16; i <= 16; i++) m.box(i * 0.92, 11.61, 0.68, 0.055, 0.99, 0.062, steel);
  for (let i = -13; i <= 13; i++) m.box(i * 0.28, 6.3, 0.88, 0.18, 10.92, 0.44, ink);
  m.box(0, 14.24, 1.13, 7.64, 2.93, 0.19, '#302c30');
  letters(m, 'CLOUD CUP', 15.65, 1.25, 0.715, light);
  letters(m, 'ROOFTOP COFFEE', 14.76, 1.25, 0.361, gold);
  m.branch([0, 10.3, 1.25], [0, 11.8, 1.25], 0.79, 1.13, stone);
  m.branch([0, 11.8, 1.25], [0, 11.88, 1.25], 1.13, 0.06, wood);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 6; i++) {
      const p = (a: number): V => [j * 0.46 - 0.46 + 0.15 * Math.sin(a), 12.05 + 0.26 * a, 1.29];
      m.branch(p(i), p(i + 1), 0.057, 0.054, light);
    }
  for (const x of [-12, -8, 8, 12]) {
    m.box(x, 11.62, 0.13, 2.4, 0.48, 0.58, wood);
    for (let i = -2; i <= 2; i++) m.crown(x + 0.39 * i, 12.2, 0.12, 0.33, leaf);
  }
}

export function retailFront(shop: Shop) {
  if (shop.name.startsWith('Gamepal')) return storefront(shop);
  if (shop.sign === 'TRAFFIC POLICE') return station();
  if (shop.sign === 'DURBAR MALL') return mall();
  const m = villageMesh(true);
  switch (shop.sign) {
    case 'SOFT TUNES':
    case 'CHILLI ROOST':
    case 'EMBER SLICE':
      dining(m, shop);
      break;
    case 'CLOUD CUP':
      coffee(m);
      break;
    case 'PAPER KITE':
      shopBay(m, 0, 10, shop.sign, shop.color, 'HATS');
      apartment(m, 10, 2, stone);
      break;
    default:
      arcade(m, shop);
  }
  return m.vertices();
}
