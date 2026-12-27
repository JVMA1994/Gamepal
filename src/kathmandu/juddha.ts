import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { junction } from './gangaPath';
import { signs } from './templeCarving';

const tau = 2 * Math.PI;
const ash = '#a49788',
  marble = '#d7caba',
  light = '#eee3cc',
  shadow = '#796c63';
const bronze = '#635d44',
  patina = '#494b3b',
  fold = '#34372e',
  relief = '#938361',
  glint = '#b39a68';
const dais = 6.14;

// Circular courses with independent radial joints. Four flights widen the drum at the approaches.
function drum(m: VillageMesh) {
  const stone = ['#b5a898', '#c9baab', '#bdb3a5', '#d5c7b1', '#b0a39d', '#a69e95', '#c5baaa'];
  const p = (j: number, y: number, r: number): V => [
    r * Math.sin((j * tau) / 80),
    y,
    r * Math.cos((j * tau) / 80),
  ];
  let y = 0;
  for (const [row, radius] of [junction.radius, 4.66, 4.66, 4.28, 4.28, 2.16].entries()) {
    const h = row === 0 ? 0.13 : 0.19;
    for (let i = 0; i < 80; i++) {
      const sector = (i + 4) % 20;
      const stairs = sector < 8;
      const r = stairs && row > 0 && row < 5 ? junction.radius - row * 0.195 : radius;
      const a = i + 0.015,
        b = i + 0.985;
      m.quad(
        p(i, y, r - 0.021),
        p(i + 1, y, r - 0.021),
        p(i + 1, y + h, r - 0.021),
        p(i, y + h, r - 0.021),
        shadow,
      );
      m.quad(
        p(a, y + 0.008, r),
        p(b, y + 0.008, r),
        p(b, y + h - 0.012, r),
        p(a, y + h - 0.012, r),
        stone[(i * 37 + row * 4) % 7],
      );
      if ((sector === 0 || sector === 7) && r > radius) {
        const end = sector === 0 ? i : i + 1;
        m.quad(p(end, y, r), p(end, y, radius), p(end, y + h, radius), p(end, y + h, r), ash);
      }
      m.tri(p(i + 1, y + h, r), [0, y + h, 0], p(i, y + h, r), i % 4 === 0 ? '#cfc2b4' : marble);
    }
    y += h;
  }
}

function cartouche(m: VillageMesh, s: number) {
  const pt = (x: number, y: number, z: number): V => [s * x, y, s * z];
  const arc = (
    x: number,
    y: number,
    rx: number,
    ry: number,
    a: number,
    b: number,
    w: number,
    z: number,
    c: string,
  ) => {
    const at = (i: number, r: number, depth = z) =>
      pt(x + (rx + r) * Math.cos(i), y + (ry + r) * Math.sin(i), depth);
    for (let j = 0; j < 20; j++) {
      const u = a + ((b - a) * j) / 20,
        v = u + (b - a) / 20;
      m.quad(at(u, 0), at(u, w), at(v, w), at(v, 0), c);
      m.quad(at(u, w), at(v, w), at(v, w, z - 0.085), at(u, w, z - 0.085), ash);
    }
  };
  arc(0, 5.47, 0, 0, 0, tau, 0.469, 1.58, ash);
  arc(0, 5.49, 0.424, 0.424, 0, Math.PI, 0.11, 1.616, light);
  arc(0, 5.49, 0.377, 0.377, 0, Math.PI, 0.029, 1.631, marble);
  m.box(0, 5.87, s * 1.59, 0.137, 0.145, 0.167, marble);
  arc(0, 5.37, 0.154, 0.208, 0, tau, 0.036, 1.66, light);
  arc(0, 5.37, 0.132, 0.181, 0, tau, 0.018, 1.67, shadow);
  arc(0, 5.37, 0.001, 0.055, 0, tau, 0.13, 1.65, marble);
  for (const t of signs) {
    arc(t * 0.275, 5.35, 0.079, 0.083, -0.6, 5.35, 0.025, 1.66, light);
    arc(t * 0.105, 5.66, 0.049, 0.053, 0.2, 5.84, 0.022, 1.65, light);
    m.branch(pt(t * 0.36, 5.36, 1.634), pt(t * 0.16, 5.03, 1.636), 0.032, 0.019, light);
    m.crown(...pt(t * 0.151, 5.037, 1.63), 0.05, marble);
  }
}

function plinth(m: VillageMesh) {
  drum(m);
  const slab = (y: number, h: number, w: number, c: string) => m.box(0, y, 0, w, h, w, c, light);
  slab(1.08, 0.17, 3.39, ash);
  slab(1.25, 0.17, 3.23, marble);
  slab(1.42, 0.12, 3.06, ash);
  slab(1.54, 0.67, 2.94, marble);
  slab(2.21, 0.083, 3.01, shadow);
  slab(2.293, 0.115, 3.09, marble);
  slab(2.408, 0.076, 2.95, light);
  slab(2.484, 0.116, 2.72, ash);
  slab(2.6, 2.45, 2.46, shadow);
  for (const s of signs) {
    for (let i = -7; i <= 7; i++) {
      m.box(i * 0.171, 1.592, s * 1.48, 0.098, 0.51, 0.049, ash);
      m.box(s * 1.48, 1.592, i * 0.171, 0.049, 0.51, 0.098, ash);
    }
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 4; i++) {
        const c = [marble, '#bfb2a5', '#cdc1b5', '#d6cabc'][(i + j * j) % 4];
        const a = i * 0.625 - 1.25,
          b = a + 0.625,
          offset = (j % 2) * 0.215;
        const block = (l: number, r: number) =>
          m.box(s * 1.232, 2.6 + j * 0.273, (l + r) / 2, 0.046, 0.267, r - l - 0.009, c);
        block(a + offset, Math.min(1.25, b + offset));
        if (i === 0 && offset) block(a, a + offset);
      }
    m.box(0, 2.61, s * 1.237, 2.48, 2.44, 0.06, marble);
    m.box(0, 2.665, s * 1.283, 1.99, 2.33, 0.05, light);
    // Fine broken strokes suggest the two panels of engraving at street scale.
    for (let i = 0; i < 37; i++) {
      if (i === 16) continue;
      for (let j = 0; j < 12; j++) {
        if (i > 32 && Math.abs(j - 5.5) > 38 - i) continue;
        const x = j * 0.148 - 0.885,
          y = 4.88 - i * 0.058,
          z = s * 1.317;
        const w = 0.128 + 0.018 * Math.cos(i * 34 + j * 5);
        m.quad(
          [x, y, z],
          [x + w, y, z],
          [x + w, y + 0.014, z],
          [x, y + 0.014, z],
          (i + j) % 3 === 1 ? ash : '#b6a89a',
        );
      }
    }
  }
  slab(5.05, 0.09, 2.82, ash);
  slab(5.14, 0.2, 2.67, marble);
  slab(5.34, 0.09, 2.88, shadow);
  slab(5.43, 0.1, 2.99, ash);
  slab(5.53, 0.09, 3.13, light);
  slab(5.62, 0.12, 2.71, marble);
  slab(5.74, 0.19, 2.37, marble);
  slab(5.93, 0.09, 1.9, fold);
  slab(6.02, 0.12, 1.77, bronze);
  for (const s of signs) {
    cartouche(m, s);
    for (const t of signs) {
      m.box(t * 0.87, 5.93, s * 1.036, 0.115, 0.08, 0.12, fold);
      m.branch([t * 0.87, 6, s * 1.01], [t * 0.838, 6.145, s * 0.916], 0.072, 0.088, fold);
    }
  }
}

// Sculpted in horizontal sections, measured from the boots. The face points along +Z.
function figure(m: VillageMesh) {
  const pt = (x: number, y: number, z: number): V => [x, y + dais, z];
  const rod = (a: V, b: V, r: number, d: number, c: string) => m.branch(pt(...a), pt(...b), r, d, c);
  const bead = (x: number, y: number, z: number, r: number, c: string) => m.crown(...pt(x, y, z), r, c);
  type Ring = [height: number, width: number, depth: number, forward: number];
  function shape(x: number, rings: Ring[], c: string, n = 14) {
    const at = ([y, w, d, z]: Ring, i: number) =>
      pt(x + w * Math.sin((i * tau) / n), y, z + d * Math.cos((i * tau) / n));
    for (let j = 1; j < rings.length; j++) {
      const a = rings[j - 1],
        b = rings[j];
      for (let i = 0; i < n; i++) m.quad(at(a, i), at(a, i + 1), at(b, i + 1), at(b, i), c);
    }
  }
  // Fluted mantle, open from the shoulders down, with a doubled hem.
  const point = (i: number, t: number) => {
    const opening = 0.76 + 0.49 * Math.sin(t * Math.PI);
    const a = opening + (i * (tau - 2 * opening)) / 42;
    const r = 0.46 + 0.36 * (1 - t) ** 2 + (0.041 + 0.017 * (1 - t)) * Math.cos(a * 13);
    return pt(
      r * Math.sin(a),
      2.17 * t + 0.039 * (1 - t) * (1 + Math.sin(a * 5)),
      r * 0.83 * Math.cos(a) - 0.071,
    );
  };
  for (let i = 0; i < 42; i++) {
    for (const [a, b] of [
      [0, 0.025],
      [0.025, 0.12],
      [0.12, 0.73],
      [0.73, 0.946],
      [0.946, 1],
    ]) {
      m.quad(
        point(i, a),
        point(i + 1, a),
        point(i + 1, b),
        point(i, b),
        a === 0 ? relief : i % 3 === 1 ? patina : bronze,
      );
    }
    m.tri(point(i, 1), point(i + 1, 1), pt(0, 2.23, 0), bronze);
  }
  for (const s of signs) {
    const x = s * 0.153;
    shape(
      x,
      [
        [0, 0.102, 0.189, 0.051],
        [0.068, 0.115, 0.2, 0.052],
        [0.14, 0.099, 0.122, 0.004],
        [0.47, 0.117, 0.117, 0],
        [0.69, 0.099, 0.107, 0.004],
        [1, 0.137, 0.144, 0],
      ],
      fold,
    );
    for (let i = 0; i < 5; i++) {
      const y = 0.15 + i * 0.095;
      rod([x, y, 0], [x, y + 0.037, 0.002], 0.126, 0.121, patina);
    }
    rod([s * 0.325, 2.076, 0], [s * 0.458, 1.66, 0.019], 0.18, 0.137, bronze);
    rod([s * 0.334, 2.078, -0.012], [s * 0.454, 1.752, 0.017], 0.183, 0.184, patina);
    const hand: V = s === 1 ? [0.398, 1.406, 0.268] : [-0.443, 1.189, 0.244];
    rod([s * 0.456, 1.68, 0.09], hand, 0.135, 0.089, bronze);
    rod([hand[0], hand[1] + 0.082, hand[2] - 0.044], hand, 0.112, 0.108, relief);
    bead(hand[0], hand[1] - 0.046, hand[2] + 0.018, 0.097, patina);
    for (let j = 0; j < 4; j++)
      bead(hand[0] + (j - 1.5) * 0.034, hand[1] - 0.068, hand[2] + 0.078, 0.026, bronze);
    shape(
      0.344 * s,
      [
        [2.09, 0.148, 0.195, 0],
        [2.163, 0.156, 0.201, 0],
        [2.207, 0.019, 0.023, 0],
      ],
      relief,
      10,
    );
  }
  rod([0.397, 1.47, 0.298], [0.4, 0.55, 0.314], 0.036, 0.044, fold);
  rod([0.4, 0.55, 0.314], [0.32, 0.001, 0.34], 0.044, 0.022, fold);
  rod([0.304, 1.255, 0.305], [0.515, 1.255, 0.305], 0.024, 0.026, relief);
  bead(0.396, 1.494, 0.294, 0.045, glint);
  shape(
    0,
    [
      [0.776, 0.352, 0.249, 0],
      [1.35, 0.305, 0.226, 0],
      [1.6, 0.29, 0.219, 0],
      [2.087, 0.369, 0.248, 0],
      [2.211, 0.173, 0.149, 0],
    ],
    bronze,
    22,
  );
  for (const [y, w, d] of [
    [0.783, 0.36, 0.256],
    [0.864, 0.354, 0.253],
    [1.32, 0.322, 0.237],
    [1.578, 0.302, 0.229],
    [2.195, 0.174, 0.159],
  ])
    shape(
      0,
      [
        [y, w, d, 0],
        [y + 0.035, w, d, 0],
      ],
      relief,
    );
  rod([0, 0.79, 0.253], [0, 2.162, 0.241], 0.011, 0.012, relief);
  for (const s of signs) {
    for (let j = 0; j < 6; j++) bead(0.085 * s, 1.56 + j * 0.103, 0.234, 0.019, glint);
    for (let j = 0; j < 19; j++) {
      const a = j * 2.39;
      bead(s * 0.205 + 0.048 * Math.cos(a), 0.895 + j * 0.07, 0.205 + 0.01 * Math.sin(a), 0.018, relief);
    }
    rod([s * 0.21, 2.1, 0.218], [s * 0.159, 1.469, 0.294], 0.014, 0.018, relief);
    shape(
      s * 0.159,
      [
        [1.138, 0.061, 0.059, 0.286],
        [1.338, 0.053, 0.051, 0.29],
        [1.39, 0.025, 0.025, 0.29],
        [1.426, 0.048, 0.046, 0.29],
        [1.47, 0.014, 0.014, 0.29],
      ],
      relief,
      10,
    );
    for (let j = 0; j <= 16; j++) {
      const x = (0.283 * (j - 8)) / 8;
      bead(x, 1.815 + 2.97 * x * x + s * 0.039, 0.269 - 1.18 * x * x, 0.022, glint);
    }
  }
  for (let i = 0; i < 3; i++) bead(0.124 + i * 0.059, 1.986, 0.24 - 0.024 * i, 0.039, glint);
  bead(0, 1.747, 0.277, 0.06, relief);
  shape(
    0,
    [
      [2.206, 0.13, 0.125, 0],
      [2.292, 0.12, 0.139, 0.012],
      [2.316, 0.119, 0.137, 0.065],
      [2.4, 0.166, 0.174, 0.033],
      [2.53, 0.178, 0.186, 0.021],
      [2.665, 0.15, 0.158, 0.01],
    ],
    bronze,
    18,
  );
  for (const s of signs) {
    bead(0.177 * s, 2.444, 0.012, 0.046, bronze);
    bead(0.066 * s, 2.478, 0.189, 0.033, fold);
    rod([s * 0.021, 2.523, 0.217], [s * 0.12, 2.511, 0.159], 0.02, 0.016, patina);
    rod([s * 0.006, 2.396, 0.221], [s * 0.084, 2.373, 0.19], 0.023, 0.018, fold);
    rod([s * 0.084, 2.373, 0.19], [s * 0.117, 2.401, 0.166], 0.018, 0.006, fold);
  }
  rod([-0.048, 2.349, 0.199], [0.048, 2.349, 0.199], 0.01, 0.01, patina);
  rod([0, 2.51, 0.193], [0, 2.418, 0.241], 0.018, 0.033, bronze);
  shape(
    0,
    [
      [2.542, 0.208, 0.219, 0.001],
      [2.62, 0.198, 0.21, 0],
      [2.727, 0.136, 0.151, 0],
      [2.81, 0.029, 0.046, 0.01],
    ],
    patina,
    20,
  );
  for (let j = 0; j < 24; j++) {
    const a = (j * tau) / 24;
    bead(0.207 * Math.sin(a), 2.575, 0.22 * Math.cos(a), 0.021, relief);
    if (j % 3 === 0)
      rod(
        [0.186 * Math.sin(a), 2.625, 0.203 * Math.cos(a)],
        [0.057 * Math.sin(a), 2.778, 0.058 * Math.cos(a)],
        0.012,
        0.006,
        relief,
      );
  }
  bead(0, 2.66, 0.197, 0.048, glint);
  // The feather curls over the crown and fans out behind the helmet.
  const plume = (j: number): V => {
    const a = (j * 3.97) / 20;
    return [0.018 - 0.093 * Math.sin(a), 2.756 + 0.364 * Math.sin(a), -0.238 + 0.354 * Math.cos(a)];
  };
  for (let j = 0; j < 20; j++) {
    const r = 0.028 + 0.059 * Math.sin(j * 0.14);
    const a = plume(j),
      b = plume(j + 1);
    rod(a, b, r, r + 0.003, bronze);
    rod([a[0] + r, a[1], a[2]], [b[0] + r, b[1], b[2]], 0.009, 0.009, relief);
  }
  rod(plume(20), [0, 2.155, -0.232], 0.054, 0.024, patina);
}

export function juddhaShamsher() {
  const m = villageMesh(true);
  plinth(m);
  figure(m);
  return m.vertices();
}
