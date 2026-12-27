import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { facade, turn } from './chaityas';
import { filigree } from './janbahalTemples';
import { wire } from './newRoad';
import { signs, niche } from './templeCarving';
import { bell } from './asonTemples';
import { letters } from './shops';
import { label } from './pasal';

const brown = '#492922',
  dark = '#281a1e',
  teak = '#804633',
  brick = '#a84e33',
  iron = '#35313a',
  red = '#bc241d',
  gold = '#edab39',
  cream = '#f8e4bc',
  light = '#fff4bf';
const front = facade(0, 0, 0);
const dyes = ['#bf2344', '#ec9862', '#4062ab', '#edbf37', '#228976', '#d9c8ac', '#802445', '#49aec0'];

export function bags() {
  const m = villageMesh(true);
  m.box(0, 0.08, -0.49, 6, 2.62, 0.19, dark);
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.52;
    for (let j = 0; j < 3; j++) {
      const y = 1.09 + j * 0.541 + 0.042 * Math.sin(i * 3.4 + j),
        z = 0.5 - j * 0.142;
      const col = dyes[(i + 8 + j * 3) % 8];
      filigree(m, front, x, y + 0.367, z, 0.15, 0.167, col, 0.024);
      m.box(x, y, z, 0.428, 0.292, 0.146, col);
      m.box(x, y + 0.146, z + 0.077, 0.441, 0.153, 0.034, i % 2 ? cream : brown);
      m.box(x, y + 0.118, z + 0.105, 0.073, 0.081, 0.022, gold);
    }
    m.box(x, 0.124, 0.62, 0.431, 0.709, 0.386, dyes[(i + 9) % 8]);
    for (const s of signs) {
      m.box(x + 0.117 * s, 0.138, 0.823, 0.034, 0.67, 0.018, dark);
      m.crown(x + s * 0.14, 0.093, 0.732, 0.079, dark);
    }
    m.box(x, 0.836, 0.618, 0.197, 0.056, 0.07, iron);
  }
  return m.vertices();
}

function board(m: VillageMesh, name: string, local: string, x: number, y: number, z: number) {
  m.box(x, y, z, 1.122, 0.764, 0.113, cream);
  m.box(x, y + 0.024, z + 0.041, 1.067, 0.716, 0.057, '#145744');
  letters(m, name, y + 0.421, z + 0.075, name === 'ASON' ? 0.216 : 0.111, cream, x);
  label(m, local, x, y + 0.082, z + 0.076, 0.219, cream);
}

export function balkumariShrine() {
  const m = villageMesh(true);
  m.box(0, 0, -2.53, 8, 10, 5.06, brick);
  // Small sellers under canvas on either side of the flower canopy.
  for (const s of signs) {
    const x = 2.96 * s;
    m.box(x, 0, 0.041, 1.99, 2.89, 0.16, dark);
    m.quad(
      [x - 1, 3.1, 0],
      [x + 1, 3.1, 0],
      [x + 1, 2.66, 1.46],
      [x - 1, 2.66, 1.46],
      s > 0 ? '#4268ab' : cream,
    );
    for (let i = -3; i <= 3; i++) {
      const u = x + i * 0.26;
      m.box(u, 0.079, 0.452, 0.229, 0.561, 0.723, dyes[i + 4]);
      for (let j = 0; j < 4; j++) {
        const y = 0.763 + 0.44 * j;
        const col = dyes[(i + j + 4) % 8];
        m.box(u, y, 0.346, 0.219, 0.376, 0.369, col);
        m.box(u, y + 0.072, 0.535, 0.168, 0.107, 0.025, cream);
        if (s > 0) {
          m.box(u, y, 0.873, 0.023, 0.415, 0.027, iron);
          filigree(m, front, u, y + 0.256, 0.912, 0.092, 0.128, cream, 0.018);
          m.box(u, y + 0.069, 0.886, 0.176, 0.191, 0.092, col);
        }
      }
    }
  }
  for (let k = -2; k <= 2; k++) for (const y of [3.86, 6.61]) niche(m, 0, k * 1.484, y, 0.05, 1.52, true);
  return m.vertices();
}

export function flowerShrine() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 3.91, 3.34, 0.223, '#741718');
  for (let i = 0; i < 3; i++)
    m.box(0, 0.14 * i, 0.96, 3.86 - i * 0.195, 0.14, 2.04 - i * 0.217, brick, '#d89b72');
  for (const s of signs) {
    m.box(s * 1.476, 0.42, 1.23, 0.46, 0.51, 1.192, brick);
    m.box(s * 1.476, 0.93, 1.23, 0.546, 0.112, 1.275, '#db7954');
    m.box(s * 1.568, 0.437, 1.637, 0.097, 2.953, 0.1, red);
    m.branch([s * 1.32, 0.784, 1.706], [s * 1.32, 3.143, 1.706], 0.033, 0.03, gold);
    for (let y = 1.84; y < 2.92; y += 0.6)
      m.tri([s * 1.32, y, 1.706], [s * 1.32, y + 0.551, 1.706], [s * 0.688, y + 0.531, 1.711], gold);
    for (let j = 0; j < 4; j++) bell(m, s * (1.51 - j * 0.239), 1.094 + 0.112 * j, 1.83, 0.95 - 0.127 * j);
    m.branch([s * 1.55, 1.067, 1.832], [s * 0.72, 1.481, 1.832], 0.033, 0.027, gold);
    for (let j = 0; j < 5; j++) m.box(s * (0.68 + 0.103 * j), 0.45, 1.616, 0.042, 0.967, 0.054, brown);
  }
  // Green patterned covering, tapering above the seat.
  m.box(0, 0.418, 0.802, 1.447, 0.32, 0.879, brown);
  m.branch([0, 0.73, 0.772], [0, 1.884, 0.772], 0.754, 0.416, '#255649');
  m.branch([0, 1.884, 0.772], [0, 2.13, 0.772], 0.416, 0.096, '#24624f');
  for (let j = 0; j < 6; j++)
    for (let i = -3; i <= 3; i++) {
      const a = (i + 0.5 * (j % 2)) * 0.412;
      const pt = (v: number, u: number): V => {
        const r = 0.761 - 0.292 * v;
        return [r * Math.sin(a + u), 0.76 + v, 0.779 + r * Math.cos(a + u)];
      };
      const v = 0.101 + j * 0.181;
      m.quad(pt(v - 0.101, 0), pt(v, 0.166), pt(v + 0.101, 0), pt(v, -0.166), cream);
      m.quad(pt(v - 0.053, 0), pt(v, 0.087), pt(v + 0.053, 0), pt(v, -0.087), gold);
    }
  m.box(0, 3.072, 1.003, 3.79, 0.16, 2.01, red);
  for (let i = -18; i <= 18; i++) {
    const x = i * 0.103;
    m.quad(
      [x - 0.053, 3.691, 0],
      [x + 0.053, 3.691, 0],
      [x + 0.053, 3.173, 2.048],
      [x - 0.053, 3.173, 2.048],
      i % 2 ? red : '#dc4432',
    );
  }
  for (let j = -7; j <= 7; j++) {
    const x = j * 0.238;
    const n = 8 + Math.round(5 * Math.cos(1.7 * j) ** 2);
    for (let i = 0; i < n; i++)
      m.crown(
        x + 0.026 * Math.sin(i),
        3.066 - i * 0.071,
        1.935,
        0.081,
        (i + 3 * j + 24) % 8 < 4 ? '#ffca19' : '#ef4211',
      );
  }
  for (let i = -21; i <= 21; i++)
    m.crown(i * 0.071, 2.698 - 0.33 * Math.cos(i * 0.213) ** 2, 1.998, 0.093, i % 4 ? '#ffac0a' : red);
  for (let j = -2; j <= 2; j++) bell(m, j * 0.36, 2.266, 0.52, 0.84);
  board(m, 'BALKUMARI', 'बालकुमारी', 1.814, 2.196, 2.022);
  return m.vertices();
}

// Five bays of carved woodwork follow the clipped corners of the building.
export function timberArcade() {
  const m = villageMesh(true);
  m.box(0, 0, -2.82, 8, 9.4, 4.71, brick);
  m.box(0, 0, -0.346, 7.99, 2.653, 0.26, dark);
  m.box(0, 0, 0.123, 8, 0.302, 1.447, brick, '#af8870');
  m.box(0, 0.302, 0.134, 7.94, 0.146, 1.239, brown);
  const edge = (x: number) => 0.741 - 0.612 * Math.max(0, Math.abs(x) - 2.34);
  for (let j = 0; j <= 5; j++) {
    const x = (j - 2.5) * 1.56,
      z = edge(x);
    m.box(x, 0.413, z, 0.177, 2.219, 0.192, brown);
    for (let i = 0; i < 9; i++) m.box(x, 1.498 + i * 0.118, z, 0.233, 0.071, 0.24, i % 2 ? teak : brown);
    for (let i = 0; i < 3; i++)
      m.box(x, 2.406 + i * 0.079, z, 0.281 + i * 0.131, 0.078, 0.29 + i * 0.086, teak);
    if (j === 5) break;
    const p = (u: number, y: number, d = 0): V => [x + u, y, edge(x + u) + d];
    function band(y: number, h: number, d: number, color: string) {
      m.quad(p(0, y, d), p(1.56, y, d), p(1.56, y + h, d), p(0, y + h, d), color);
    }
    band(2.59, 3.48, 0.036, brown);
    band(5.98, 2.25, -0.315, brick);
    for (const y of [2.61, 3.23, 3.41, 5.318, 5.58, 5.93]) {
      band(y, 0.081, 0.141, teak);
      band(y + 0.081, 0.058, 0.128, dark);
    }
    for (let k = 0; k < 14; k++) {
      const u = (1.56 * k) / 14,
        v = (1.56 * (k + 1)) / 14;
      const curve = (a: number) =>
        2.239 + 0.34 * Math.sin((a * Math.PI) / 1.56) - 0.049 * Math.sin(a * 22) ** 2;
      m.quad(p(u, curve(u), 0.12), p(v, curve(v), 0.12), p(v, 2.666, 0.12), p(u, 2.666, 0.12), brown);
      for (const s of signs)
        m.quad(
          p(u, 2.819, 0.077),
          p(u + 0.027, 2.819, 0.077),
          p(u + 0.027 + s * 0.309, 3.18, 0.077),
          p(u + s * 0.309, 3.18, 0.077),
          teak,
        );
    }
    for (const u of [0.065, 0.286, 1.263, 1.462]) {
      m.branch(p(u, 3.336, 0.143), p(u, 5.513, 0.143), 0.071, 0.064, teak);
      for (const y of [3.561, 4.959, 5.231]) m.crown(...p(u, y, 0.15), 0.091, brown);
    }
    m.quad(
      p(0.329, 3.608, 0.043),
      p(1.211, 3.608, 0.043),
      p(1.211, 5.199, 0.043),
      p(0.329, 5.199, 0.043),
      dark,
    );
    for (let k = 0; k < 4; k++) {
      const u = 0.358 + k * 0.219;
      if (j % 2 && k === 2) continue;
      m.quad(
        p(u, 3.673, 0.074),
        p(u + 0.208, 3.673, 0.074),
        p(u + 0.208, 5.136, 0.074),
        p(u, 5.136, 0.074),
        '#85523a',
      );
    }
    for (const y of [5.92, 8.113]) {
      m.quad(p(0, y + 0.567, -0.478), p(1.56, y + 0.567, -0.478), p(1.56, y, 1.021), p(0, y, 1.021), dark);
      band(y - 0.16, 0.178, 1.021, y < 7 ? '#a23b30' : brown);
      if (y < 7) band(y - 0.191, 0.031, 1.024, '#dea477');
      for (let k = 0; k < 6; k++) {
        const u = k * 0.26;
        m.branch(p(u, y - 0.613, -0.075), p(u, y - 0.012, 0.914), 0.062, 0.062, brown);
      }
    }
    for (let k = 0; k < 3; k++) {
      const u = 0.331 + 0.441 * k;
      if (k === 0 || k === 2) {
        const a = x + u;
        turn(
          m,
          a,
          1.718,
          0.21,
          0.079,
          [
            [0.137, 0.139, cream],
            [0.175, 0.077, '#cb8847'],
            [0.058, 0.01, cream],
          ],
          7,
        );
        m.branch([a, 2.077, 0.21], [a, 2.658, 0.21], 0.009, 0.012, brown);
      }
      const top = 0.88 + 0.173 * ((j + k) % 4);
      for (let h = 0.509; h < top; h += 0.138)
        m.box(x + u, h, 0.154, 0.421, 0.135, 0.531, (j + k) % 2 ? cream : '#cb8745');
      const h = 0.509 + Math.ceil((top - 0.509) / 0.138) * 0.138;
      for (let l = 0; l < 3; l++) {
        const col = ['#b3411f', '#e4b458', '#efe1bf'][(k + j + l) % 3];
        m.crown(x + u + 0.11 * (l - 1), h + 0.041, 0.221, 0.097, col);
        m.box(x + u + 0.11 * (l - 1), h - 0.055, 0.307, 0.073, 0.058, 0.016, cream);
      }
      m.branch(p(u, 3.304, 0.271), p(u, 3.096, 0.271), 0.013, 0.011, iron);
      m.crown(...p(u, 3.036, 0.271), 0.065, [light, red, '#63babc'][k]);
    }
  }
  return m.vertices();
}

export function yitachapa() {
  const m = villageMesh(true);
  m.box(0, 0, -3, 12, 7.84, 5.36, brown);
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.31;
    niche(m, 0, x, 3.186, 0, 1.39, true);
    m.box(x, 0, 0.097, 0.133, 3.151, 0.166, teak);
    m.branch([x, 0, 1.968], [x, 4.478, 0.291], 0.087, 0.068, '#9e7251');
    for (let j = 0; j < 5; j++) {
      const u = x + 0.19 * (j - 2),
        c = dyes[(i + j + 6) % 8];
      m.box(u, 1.632, 0.49, 0.033, 1.041, 0.036, c);
      m.box(u, 1.509, 0.49, 0.176, 0.24, 0.146, c);
      for (let k = 0; k < 3; k++)
        m.box(u, 0.349 + 0.338 * k, 0.32, 0.173, 0.299, 0.29, dyes[(k + j + i + 6) % 8]);
    }
    m.branch([x + 0.38, 0.12, 0.772], [x + 0.38, 0.468, 0.772], 0.167, 0.221, dyes[(i + 4) % dyes.length]);
  }
  for (let j = -12; j < 12; j++) {
    const pt = (i: number, t: number): V => [
      0.5 * i,
      6.19 - 0.943 * t - 0.101 * Math.sin(i * 1.57) ** 2 * t,
      -0.3 + 1.783 * t,
    ];
    m.quad(pt(j, 0), pt(j + 1, 0), pt(j + 1, 1), pt(j, 1), j % 2 ? '#414f8b' : '#364885');
    m.quad(pt(j, 1), pt(j + 1, 1), pt(j + 1, 1.195), pt(j, 1.195), '#303869');
  }
  m.box(0, 3.297, 0.76, 1.29, 0.52, 0.065, '#18533e');
  letters(m, 'YITACHAPA', 3.484, 0.807, 0.12, cream);
  return m.vertices();
}

export function asonBoard() {
  const m = villageMesh(true);
  m.box(0, 0, 0, 0.081, 4.554, 0.085, iron);
  board(m, 'ASON', 'असन', 0, 2.46, 0.065);
  return m.vertices();
}

export function lane() {
  const m = villageMesh(true);
  m.box(-238, -0.18, -71, 106, 0.18, 36, '#caac94');
  for (const s of signs) {
    const z = s > 0 ? -68.937 : -73.24;
    for (let j = 0; j < 7; j++) {
      const x = -185 - j * 9.7;
      for (let i = 0; i < 5; i++)
        wire(
          m,
          (t) => [
            x - t * 9.7,
            3.74 + 0.056 * i - (0.4 + 0.147 * Math.sin(i * 5 + j)) * Math.sin(t * Math.PI),
            z + 0.061 * i,
          ],
          0.018 + i * 0.002,
          7,
        );
      if (j % 2 === 1) {
        wire(m, (t) => [x + 0.487 * Math.sin(t * 13), 3.521 + 0.416 * Math.cos(t * 13), z], 0.027, 23);
        for (let k = 0; k < 3; k++)
          wire(
            m,
            (t) => [x + 0.704 * k * t, 4.332 + 0.109 * k - 0.67 * Math.sin(Math.PI * t), z - s * 4.39 * t],
            0.019,
          );
      }
    }
  }
  return m.vertices();
}

export function waterDelivery() {
  const m = villageMesh(true);
  m.box(0, 0.532, 0, 1.79, 0.291, 2.884, cream);
  for (const s of signs) {
    for (const z of [-0.967, 0.967])
      m.branch([0.73 * s, 0.376, z], [s * 0.963, 0.376, z], 0.368, 0.368, dark);
    for (let i = -2; i <= 2; i++) m.box(s * 0.868, 0.821, i * 0.695, 0.049, 1.348, 0.048, iron);
    for (let i = 0; i < 4; i++) m.box(s * 0.868, 0.914 + i * 0.39, 0, 0.063, 0.037, 2.83, iron);
  }
  for (let i = -1; i <= 1; i++)
    for (let j = -2; j <= 2; j++)
      for (let k = 0; k < 2; k++) {
        const x = i * 0.534,
          z = j * 0.535,
          y = 0.823 + 0.657 * k;
        turn(
          m,
          x,
          y,
          z,
          0.223,
          [
            [0.08, 0.244, '#179cd0'],
            [0.302, 0.235, '#1082ae'],
            [0.079, 0.241, '#26add2'],
            [0.094, 0.091, '#1384c3'],
            [0.094, 0.083, '#18609e'],
            [0, 0, cream],
          ],
          8,
        );
      }
  return m.vertices();
}

export function umbrella(pink: boolean) {
  const m = villageMesh(true);
  m.box(0, 0, 0, 0.051, 2.65, 0.049, dark);
  m.box(0, 0.124, 0, 0.804, 0.728, 0.787, brown);
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      if (j === 0 && i === 0) continue;
      m.crown(i * 0.245, 0.902, j * 0.245, 0.132, (i + j) % 2 ? gold : '#d64a1c');
    }
  for (let j = 0; j < 12; j++) {
    const p = (i: number, r: number, h: number): V => [
      r * Math.cos((i * Math.PI) / 6),
      h,
      r * Math.sin((i * Math.PI) / 6),
    ];
    const c = pink
      ? j % 2
        ? cream
        : '#e085ac'
      : ['#eb4846', '#f1b613', '#378d5a', '#695795'][Math.floor(j / 3)];
    m.tri([0, 2.683, 0], p(j, 1.338, 2.221), p(j + 1, 1.338, 2.221), c);
    m.quad(p(j, 1.338, 2.221), p(j + 1, 1.338, 2.221), p(j + 1, 1.338, 2.071), p(j, 1.338, 2.071), c);
  }
  return m.vertices();
}

export function planter() {
  const m = villageMesh(true);
  turn(m, 0, 0, 0, 0.32, [
    [0.17, 0.236, brick],
    [0.07, 0.079, brown],
    [0.893, 0.09, brick],
    [0.271, 0.396, red],
    [0.39, 0.46, brick],
    [0.076, 0.501, red],
    [0.012, 0, brown],
  ]);
  for (let i = 0; i < 6; i++) {
    const x = 0.294 * Math.cos(i * 3.7),
      z = 0.287 * Math.sin(i * 3.7),
      y = 2.293 + 0.31 * Math.sin(i * 2.65);
    m.branch([0, 1.85, 0], [x, y, z], 0.027, 0.009, brown);
    m.crown(x, y, z, 0.229, i % 2 ? '#7c9a41' : '#4d6d32');
  }
  return m.vertices();
}

export function bricks() {
  const m = villageMesh(true);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 11 - j * 0.72; i++)
      m.box(
        (i - 5) * 0.301 + 0.15 * (j % 2),
        0.123 * j,
        0,
        0.296,
        0.119,
        0.66,
        i % 2 ? brick : '#b96643',
        '#d38051',
      );
  return m.vertices();
}

// Tall brick corner with a glazed shop window and a pale band at each floor.
export function tallShop() {
  const m = villageMesh(true);
  m.box(0, 0, -2.731, 6, 18.14, 5.469, brick);
  for (let j = 0; j < 6; j++) {
    const y = 0.481 + j * 2.94;
    for (const x of [-1.37, 1.37]) {
      m.box(x, y, 0.069, 2.273, 2.142, 0.128, iron);
      m.box(x, y + 0.111, 0.149, 2.112, 1.938, 0.073, j < 2 ? '#477493' : '#38536d');
      for (const s of signs) m.box(x + s * 0.387, y, 0.183, 0.062, 2.108, 0.056, iron);
    }
    m.box(0, y + 2.372, 0.079, 6.012, 0.137, 0.764, cream);
  }
  m.box(0, 2.862, 0.921, 6.017, 0.126, 2.009, '#b95357');
  m.box(2.354, 3.59, 0.306, 0.974, 1.024, 0.123, cream);
  letters(m, 'ATM', 3.942, 0.381, 0.264, iron, 2.354);
  return m.vertices();
}
