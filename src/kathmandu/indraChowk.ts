import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { roof } from './district';
import { wire } from './newRoad';
import { flowerStand } from './maruMarket';
import { signs, elevation } from './templeCarving';
import { letters } from './shops';

// Frontages before the fork and beside the left lane.
export const chowkShops = [
  [-47, -73.4, 0, 1],
  [-59, -74.15, 0, 2],
  [-71, -52.6, Math.PI, 3],
  [-83, -52.6, Math.PI, 6],
  [-95, -52.6, Math.PI, 7],
];
const ivory = '#f7f0dd',
  dark = '#342129';
function highStreet(m: VillageMesh, x: number, z: number, w: number, h: number, color: string) {
  const { box } = elevation(m, 1);
  box(-z, 0, x - 4, w, h, 8, color);
  for (let j = 0; j < h - 2; j += 2.86) {
    box(-z, j + 2.68, x, w, 0.166, 0.28, ivory);
    for (let i = -1; i <= 1; i++) {
      const a = -z + i * w * 0.315;
      box(a, j + 0.44, x + 0.05, w * 0.255, 1.87, 0.11, '#443c3e');
      box(a, j + 0.46, x + 0.112, w * 0.21, 1.74, 0.04, '#405466');
      box(a, j + 0.46, x + 0.143, 0.064, 1.74, 0.044, ivory);
    }
  }
  box(-z, 2.29, x + 0.29, w, 0.62, 0.46, '#b02332');
  for (let i = -4; i <= 4; i++)
    box(
      -z + w * 0.091 * i,
      0.2,
      x + 0.26,
      w * 0.063,
      1.95,
      0.38,
      ['#d78f33', '#a52d43', '#3f8876'][Math.abs(i) % 3],
    );
}
function bunting(m: VillageMesh, x: number, z: number) {
  const p = (i: number, h = 0): V => [x, 7.64 - 1.24 * Math.sin((i * Math.PI) / 22) - h, z + i * 0.42 - 4.62];
  for (let i = 0; i < 22; i++) {
    m.quad(p(i), p(i + 1), p(i + 1, 0.024), p(i, 0.024), dark);
    const col = ['#225896', '#eee1ca', '#c0282d', '#1e7951', '#ffa72a'][i % 5];
    if (z < -63) m.tri(p(i), p(i + 0.97), p(i + 0.46, 0.45), col);
    else m.quad(p(i), p(i + 0.87), p(i + 0.87, 0.39), p(i, 0.39), col);
  }
}
function fruitCart(m: VillageMesh, x: number, z: number) {
  m.box(x, 0.74, z, 2.07, 0.17, 1.19, '#623d27');
  for (const s of signs) {
    const a = z + s * 0.56;
    const edge = (i: number, r: number): V => [
      x + r * Math.cos((i * Math.PI) / 10),
      0.406 + r * Math.sin((i * Math.PI) / 10),
      a,
    ];
    for (let i = 0; i < 20; i++) {
      m.quad(edge(i, 0.4), edge(i + 1, 0.4), edge(i + 1, 0.359), edge(i, 0.359), dark);
      m.tri(edge(i, 0.359), edge(i + 0.23, 0.359), [x, 0.406, a], dark);
    }
    m.box(x + 0.88 * s, 0, z, 0.056, 0.75, 0.055, dark);
  }
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 9; k++)
      m.crown(
        x - 0.888 + k * 0.22,
        0.98 + 0.082 * Math.sin(k * 0.42),
        z - 0.43 + j * 0.215,
        0.151,
        ['#ee8226', '#d33732', '#acbb3d'][Math.floor(k / 3)],
      );
}
export function indraChowk() {
  const m = villageMesh(true);
  // Paved apron beneath the temple, shops and vendors around the two lanes.
  m.box(-71.7, -0.21, -63, 66, 0.203, 34, '#ad9d8b');
  for (const x of [-46, -58]) {
    m.box(x, 0, -41.28, 12, 13.47, 6.53, '#cf8c65');
    for (let j = 0; j < 4; j++) m.box(x - 4.5 + 3 * j, 10.8, -44.61, 2.08, 1.95, 0.22, '#4f4545');
    m.box(x, 13.41, -41.25, 12, 0.224, 7.1, ivory);
  }
  highStreet(m, -68, -48.35, 10.1, 17.24, '#b36d54');
  roof(m, -72, 17.22, -48.35, 9.67, 11.32, 3.41, '#aa593b');
  m.box(-68.74, 17.33, -48.35, 1.9, 1.69, 3.47, ivory);
  m.box(-67.74, 17.48, -48.35, 0.135, 1.36, 3.06, '#374351');
  roof(m, -68.74, 19.02, -48.35, 2.51, 3.81, 0.71, '#ac5736');
  for (const s of signs) m.branch([-72, 20.54, -48 + s * 1.24], [-72, 25, -48], 0.096, 0.076, dark);
  for (const i of [-1, 0, 1]) m.box(-72, 24.41, -48 + i * 0.32, 0.26, 1.35, 0.21, ivory);
  for (const y of [6.27, 9.31]) {
    m.box(-67.74, y, -50.18, 0.22, 0.89, 5.01, '#237151');
    m.branch([-67.64, y + 0.43, -48.26], [-67.6, y + 0.43, -48.26], 0.31, 0.005, '#ebb84a');
    for (let j = 0; j < 2; j++)
      m.box(-67.6, y + 0.24 + 0.31 * j, -50.51, 0.046, 0.11, 3.33 - j * 0.37, ivory);
  }
  highStreet(m, -80.5, -59.94, 3.4, 17.34, '#e3ba70');
  highStreet(m, -82.8, -63.8, 4, 15.24, '#9e5144');
  highStreet(m, -104, -56, 8.12, 11.6, '#c77462');
  // Windows and shops along the back of the divider.
  m.box(-92.9, 0, -60.12, 21, 11.48, 3.3, '#cb926c');
  for (let i = 0; i < 10; i++) {
    const x = -83.43 - 2.09 * i;
    for (const y of [0.32, 3.13, 6.07, 8.84]) m.box(x, y, -58.42, 1.21, 1.98, 0.12, '#50363a');
    m.box(x, 2.27, -58.3, 2.09, 0.61, 0.47, ['#8e3441', '#255c51', '#d89032'][i % 3]);
  }
  for (const x of [-69, -79, -90]) bunting(m, x, -57.03);
  for (const [i, x] of [-47.6, -51.2, -54.9].entries()) flowerStand(m, x, -72.22, i % 2);
  fruitCart(m, -46.01, -56.23);
  fruitCart(m, -65.92, -54.62);
  // Driver parasols shade the handlebars in front of the red canopies.
  for (const [j, z] of [-59.27, -61.5, -63.84, -65.52].entries()) {
    const x = -61.47 + 0.18 * Math.sin(j),
      y = 2.24 + 0.092 * Math.sin(j * 3.66);
    m.branch([x, 0, z], [x, y + 0.2, z], 0.019, 0.018, dark);
    const p = (i: number, r: number, h: number): V => [
      x + r * Math.cos((i * Math.PI) / 8),
      y + h,
      z + r * Math.sin((i * Math.PI) / 8),
    ];
    for (let k = 0; k < 16; k++) {
      const c = ['#576074', '#999da1', '#40736f', '#575169'][j];
      m.quad(p(k, 0.81, 0), p(k + 1, 0.81, 0), p(k + 1, 0.56, 0.14), p(k, 0.56, 0.14), c);
      m.tri(p(k, 0.56, 0.14), p(k + 1, 0.56, 0.14), [x, y + 0.25, z], c);
      if (k % 2 === 0) m.branch(p(k, 0.81, 0), [x, y + 0.26, z], 0.007, 0.011, ivory);
    }
  }
  // The wayfinding sign is on a post at the edge of the pavilion.
  m.box(-63.78, 0, -66.82, 0.15, 7.24, 0.15, '#605654');
  m.box(-63.77, 3.13, -66.82, 0.21, 0.53, 2.32, '#145581');
  for (let i = 0; i < 6; i++) {
    wire(
      m,
      (t) => [-63.78 + 5 * t, 5.62 + i * 0.181 - 0.62 * Math.sin(t * Math.PI), -66.82 - 7.32 * t],
      0.027,
    );
    wire(
      m,
      (t) => [-63.78 + 8 * t, 5.62 + i * 0.185 - 0.88 * Math.sin(t * Math.PI), -66.82 + 12.35 * t],
      0.021,
    );
    wire(
      m,
      (t) => [-63.78 - 17 * t, 5.62 + i * 0.181 - 0.62 * Math.sin(t * Math.PI), -66.82 - 0.63 * t],
      0.029,
    );
    wire(
      m,
      (t) => [
        -63.75 + 0.42 * Math.cos(t * Math.PI * 2),
        5.63 + i * 0.122 + 0.46 * Math.sin(t * Math.PI * 2),
        -66.68 - i * 0.056,
      ],
      0.032,
      14,
    );
  }
  return m.vertices();
}
export function asonSign() {
  const m = villageMesh(true);
  letters(m, 'ASON', 3.28, 0.122, 0.243, ivory, -0.27);
  m.tri([0.55, 3.22, 0.122], [1, 3.4, 0.122], [0.55, 3.58, 0.122], ivory);
  return m.vertices();
}
