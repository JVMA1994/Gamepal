import { villageMesh, type VillageMesh } from '../lounge/mesh';
import { facade } from './chaityas';
import { paintings } from './courtStalls';
import { grocer, marketBrick, plant, pot } from './hillMarket';
import { letters } from './shops';
import type { shopRows } from './summit';
import { door, lattice } from './templeCourt';

type Style = (typeof shopRows)[number]['style'];
const sides = [-1, 1],
  wine = '#a52a23',
  timber = '#532c22',
  dark = '#351e1c',
  cream = '#f8edce',
  jade = '#22644e',
  ochre = '#e8a636';
const bay = { x: 0, z: 0, w: 6.7, d: 5.6, h: 7.7 };

function pitchedRoof(m: VillageMesh, y: number) {
  for (const s of sides) {
    const x = 3.35 * s;
    m.tri([x, y, -2.8], [x, y, 2.8], [x, y + 1.78, 0], '#7d402e');
    for (let j = -8; j < 8; j++) {
      const a = j * 0.42,
        b = a + 0.42;
      m.quad(
        [a, y + 1.81, 0],
        [b, y + 1.81, 0],
        [b, y - 0.12, s * 3.66],
        [a, y - 0.12, s * 3.66],
        j % 2 ? '#995338' : '#a86146',
      );
      m.branch([a, y + 1.81, 0], [a, y - 0.12, s * 3.66], 0.029, 0.032, '#b87654');
    }
    m.box(0, y - 0.23, s * 3.61, 6.73, 0.113, 0.106, dark);
    for (let j = -3; j <= 3; j++) {
      m.branch([j, y - 1.13, s * 2.77], [j, y - 0.14, s * 3.56], 0.08, 0.095, timber);
      m.box(j, y - 0.28, s * 3.53, 0.13, 0.16, 0.47, dark);
    }
  }
  m.box(0, y + 1.77, 0, 6.74, 0.099, 0.16, dark);
}

function terrace(m: VillageMesh) {
  m.box(0, 5.83, 0, 7.02, 0.26, 5.86, '#b7aea2', cream);
  m.box(0, 6.09, 0, 6.73, 0.38, 5.6, cream);
  m.branch([-1.7, 6.39, 1.48], [-1.7, 7.81, 1.48], 0.71, 0.71, '#282932');
  for (let i = 0; i < 5; i++)
    m.branch([-1.7, 6.54 + i * 0.27, 1.48], [-1.7, 6.58 + i * 0.27, 1.48], 0.74, 0.74, '#46464b');
  m.branch([-1.7, 7.81, 1.48], [-1.7, 7.91, 1.48], 0.71, 0, dark);
  m.branch([0.2, 6, 1], [0.2, 8.64, 1], 0.027, 0.021, dark);
  for (let j = 0; j < 5; j++) m.box(0.2, 7.52 + j * 0.23, 1, 1.48 - j * 0.17, 0.026, 0.038, dark);
  for (const s of sides) m.box(s * 3, 6.42, 2.57, 0.049, 1.01, 0.05, timber);
  m.box(0, 7.35, 2.57, 6, 0.019, 0.019, timber);
  for (let j = 0; j < 6; j++)
    m.box(
      1.8 - j * 0.63,
      6.64 + (j % 2) * 0.14,
      2.57,
      0.52,
      0.73 - (j % 2) * 0.14,
      0.038,
      [jade, cream, '#cb473c'][j % 3],
    );
}
export function shopMesh(style: Style) {
  const m = villageMesh(true);
  if (style === 'spices' || style === 'metal') {
    grocer(m, bay, style === 'spices' ? 'GORAKHNATH SPICES' : 'DHATUKALA METAL CRAFT');
    return m.vertices();
  }
  const art = style === 'cream' || style === 'green' || style === 'mustard';
  const flat = style === 'flat',
    h = art ? 8.7 : 5.85;
  if (style !== 'brick' && style !== 'tea') {
    const walls = {
      cream: '#e4d4ba',
      mustard: '#ca9b52',
      green: '#94ad94',
      plaster: '#a3bfc1',
      paints: '#9cafb1',
      flat: '#eee5d3',
      kites: '#e6c789',
    };
    m.box(0, 0, 0, 6.7, h, 5.6, walls[style]);
  }
  m.box(0, 0, 0, 6.74, 0.31, 5.63, '#776c61');
  if (flat) terrace(m);
  else pitchedRoof(m, h);
  for (let y = 2.87; y < h; y += 2.93) m.box(0, y, 0, 6.82, 0.15, 5.75, flat ? cream : timber);
  const at = facade(0, 0, 0);
  if (art) {
    for (const s of sides) {
      m.box(s * 1.53, 0.42, 2.943, 2.99, 0.146, 0.61, timber);
      for (let j = -3; j <= 3; j++)
        pot(m, 1.53 * s + j * 0.394, 0.566, 3, 0.18, j % 2 ? '#c56b36' : '#885133');
      paintings(
        m,
        s * 1.53,
        1.09,
        2.94,
        (s > 0 ? 2 : 0) + (style === 'cream' ? 0 : style === 'green' ? 1 : 3),
      );
    }
    m.box(0, 2.55, 2.87, 6.68, 0.26, 0.33, dark);
    for (const j of [-1, 0, 1]) m.box(j * 3.19, 0, 2.988, 0.132, 2.6, 0.2, timber);
  } else {
    door(m, at, 0.062, 2.8);
    for (const s of sides) lattice(m, at, s * 2.23, 0.94, 2.8, false, 1.04);
    plant(m, 2.68, 3.03);
    for (const s of sides) {
      lattice(m, facade(0, 0, s > 0 ? 1 : 3), 0, 3.77, 3.35, false);
      m.box(s * 3.21, 0, 2.87, 0.084, 5.61, 0.082, '#605454');
    }
  }
  for (let level = 1; level < (art ? 3 : 2); level++)
    for (const j of [-1, 0, 1]) {
      const x = j * 2.06,
        y = 0.94 + level * 2.87;
      if (flat) {
        m.box(x, y, 2.84, 1.05, 1.55, 0.09, j ? jade : '#896451');
        m.box(x, y, 2.904, 0.048, 1.55, 0.07, cream);
        m.tri([x - 0.69, y + 1.57, 2.934], [x + 0.69, y + 1.57, 2.934], [x, y + 1.88, 2.934], '#cabda9');
      } else {
        lattice(m, at, x, y, 2.8, style === 'mustard' && !j, 1.16);
        for (const s of sides) {
          m.box(x, y + (s > 0 ? 1.24 : -0.15), 2.88, 1.55, 0.132, 0.26, timber);
          if (style === 'green') m.box(x + s * 0.759, y, 2.87, 0.334, 1.26, 0.14, jade);
        }
      }
    }
  if (style === 'tea' || style === 'paints') {
    const tea = style === 'tea';
    m.box(0, 3.49, 2.99, 4.12, 1.31, 0.09, tea ? jade : cream);
    letters(m, tea ? 'SURYODAYA' : 'PHULBARI', 4.15, 3.051, 0.31, tea ? ochre : wine, -0.617);
    letters(m, tea ? 'TEA' : 'PAINTS', 3.71, 3.051, 0.23, tea ? cream : '#304780', -0.617);
    if (tea) {
      m.box(1.34, 3.88, 3.083, 0.71, 0.382, 0.086, cream);
      m.box(1.34, 3.79, 3.083, 0.93, 0.046, 0.069, cream);
      for (let j = 0; j < 9; j++)
        m.crown(
          1.71 + 0.153 * Math.sin((j * Math.PI) / 8),
          4.08 + 0.126 * Math.cos((j * Math.PI) / 8),
          3.08,
          0.045,
          cream,
        );
      for (const s of sides)
        m.branch([-2.22 + s * 0.34, 0, 3.9], [-2.22 + s * 0.34, 5.83, 2.93], 0.034, 0.038, ochre);
      for (let j = 1; j <= 14; j++) m.box(-2.22, 0.39 * j, 3.9 - 0.065 * j, 0.69, 0.048, 0.042, ochre);
    } else {
      for (let j = 0; j < 5; j++) {
        const x = 0.664 + j * 0.197;
        m.quad(
          [x, 3.56, 3.05],
          [x + 0.196, 3.56, 3.05],
          [x + 0.59, 4.71, 3.05],
          [x + 0.394, 4.71, 3.05],
          [wine, ochre, jade, '#4057a2', '#9a4389'][j],
        );
      }
      for (let j = 0; j < 6; j++)
        m.box(
          2.57,
          2.99 + j * 0.136,
          2.82,
          0.41 + 0.56 * Math.sin(j) ** 2,
          0.129,
          0.051,
          j % 2 ? '#984e35' : '#ac6445',
        );
    }
  } else if (style === 'kites') {
    for (let i = 0; i < 5; i++) {
      const x = -1.07 + i * 0.53,
        y = 3.3 + (i % 2) * 0.39;
      for (const s of sides)
        m.tri(
          [x, y - 0.39, 2.98],
          [x + 0.32 * s, y, 2.98],
          [x, y + 0.28, 2.98],
          [wine, jade, ochre, '#2864a0'][(i + 1 + s) % 4],
        );
      m.branch([x, y - 0.39, 2.98], [x + 0.13, y - 0.71, 2.98], 0.016, 0.01, dark);
    }
  } else if (style === 'brick' || style === 'plaster') {
    for (let i = 0; i < 7; i++)
      m.branch(
        [1.1 + i * 0.105, 5.53, 3],
        [1.08 + i * 0.105, 5 - (i % 3) * 0.12, 3],
        0.066,
        0.019,
        i % 2 ? wine : ochre,
      );
    for (let i = 0; i < 3; i++) {
      const x = -2.23 + 0.44 * i;
      m.branch([x, 0, 3.1], [x, 0.44, 3.1], 0.197, 0.216, '#699db9');
      m.branch([x, 0.44, 3.1], [x, 0.576, 3.1], 0.216, 0.08, '#a4d1e7');
      m.branch([x, 0.576, 3.1], [x, 0.66, 3.1], 0.08, 0.076, '#254e85');
    }
  }
  return m.vertices();
}
export function shopMasonry(style: Style) {
  if (style === 'spices' || style === 'metal') return marketBrick(bay);
  if (style === 'brick' || style === 'tea') {
    const m = villageMesh(true);
    m.box(0, 0, 0, 6.7, 5.85, 5.6, style === 'tea' ? '#914b35' : '#ad5738');
    return m.vertices();
  }
}
