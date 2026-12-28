import { villageMesh, type V } from '../lounge/mesh';
import { watches, lineup } from './gallery';

const tau = 2 * Math.PI;
const steel = '#bcc9d9',
  snow = '#faf5ec',
  dark = '#13141d',
  brass = '#efa963';
const spectrum = [
  '#df1458',
  '#fa3644',
  '#fa8131',
  '#ffe235',
  '#66b843',
  '#088585',
  '#1658ba',
  '#4935cf',
  '#942aba',
  '#dc1178',
];
const polar = (a: number, r: number, z: number, x = 0, y = 0): V => [
  x + r * Math.sin(a),
  y + r * Math.cos(a),
  z,
];
export function watch(id: number) {
  const m = villageMesh(true),
    metal = watches[id].paint;
  const pearl = id === 2,
    rect = id === 3,
    barrel = id === 1 || id === 7,
    mechanical = barrel || id === 5;
  const dial = ['#d29264', '#252327', '#fff1d8', '#5e2c1b', '#06244b', '#014645', '#080912', '#191820'][id];
  const ink = pearl || !id ? dark : id === 7 || id === 4 ? brass : snow;
  // Sample the bezel as a superellipse. The pearl model tapers at the crown.
  function contour(a: number, r: number, z: number): V {
    const shape = (v: number) => Math.sign(v) * Math.abs(v) ** (rect ? 0.22 : barrel ? 0.57 : 1);
    return [
      r * shape(Math.sin(a)) * (pearl ? 0.765 - 0.112 * Math.cos(a) : rect ? 0.8 : 1),
      r * shape(Math.cos(a)) * (pearl ? 1.3 : barrel ? 1.14 : 1),
      z,
    ];
  }
  function shell(r: number, s: number, z: number, h: number, c: string) {
    for (let i = 0; i < 96; i++) {
      const a = (tau * i) / 96,
        b = a + tau / 96;
      m.quad(contour(a, r, z), contour(a, s, h), contour(b, s, h), contour(b, r, z), c);
    }
  }
  function disc(x: number, y: number, z: number, r: number, c: string, n = 40) {
    for (let i = 0; i < n; i++)
      m.tri([x, y, z], polar((i * tau) / n, r, z, x, y), polar(((i + 1) * tau) / n, r, z, x, y), c);
  }
  const mark = (a: number, r: number, s: number, z: number, w: number, c: string, x = 0, y = 0) => {
    const [u, v] = polar(a, r, z, x, y),
      [l, h] = polar(a, s, z, x, y),
      dx = w * Math.cos(a),
      dy = -w * Math.sin(a);
    m.quad([u + dx, v + dy, z], [u - dx, v - dy, z], [l - dx, h - dy, z], [l + dx, h + dy, z], c);
  };
  for (const s of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      const y = s * (0.42 + 0.092 * j),
        z = -0.017 - j * j * 0.0029;
      if (!pearl) m.box(0, y - 0.048, z - 0.009, rect ? 0.297 : 0.5, 0.097, 0.06, dark);
      if (pearl) {
        for (const k of [-1, 0, 1]) m.crown(k * 0.107, y, z, k ? 0.058 : 0.082, k ? metal : '#fff2f1');
      } else if (id === 0 || rect || id === 6) {
        const cols = rect ? 5 : 3,
          w = rect ? 0.062 : 0.175;
        for (let k = 0; k < cols; k++)
          m.box(
            (k - (cols - 1) / 2) * w,
            y - 0.045,
            z,
            w - 0.008,
            0.086,
            k % 2 ? 0.104 : 0.088,
            k % 2 && id === 6 ? '#9da9b6' : metal,
          );
      } else {
        const leather = id === 4,
          strap = leather ? '#54281f' : id === 5 ? '#005150' : '#242631';
        m.box(0, y - 0.051, z, 0.555, 0.102, 0.095, strap);
        if (leather)
          for (const k of [-1, 1]) m.box(k * 0.239, y - 0.027, z + 0.05, 0.009, 0.054, 0.015, metal);
        else if (id !== 5) m.box(0, y - 0.021, z + 0.049, 0.37, 0.042, 0.009, '#0e1016');
      }
    }
    if (!pearl)
      for (const k of [-1, 1])
        m.branch([k * 0.31, s * 0.31, 0], [k * 0.284, s * 0.58, -0.016], 0.091, 0.043, metal);
  }
  shell(0, 0.514, -0.13, -0.13, metal);
  shell(0.514, 0.539, -0.13, -0.107, metal);
  shell(0.539, 0.539, -0.107, 0.085, metal);
  shell(0.539, 0.517, 0.085, 0.115, metal);
  shell(0.517, 0.45, 0.115, 0.117, id === 6 ? dark : id === 5 ? '#124247' : metal);
  shell(0.45, 0.422, 0.117, 0.094, metal);
  shell(0.422, 0, 0.094, 0.094, dial);
  if (!id) {
    for (let j = 1; j < 10; j++)
      for (let i = 0; i < j * 7; i++)
        disc(
          ...polar((tau * (i + 0.5)) / (j * 7), 0.042 * j, 0.099),
          0.009,
          i % 3 ? '#eed2a4' : '#fff0c9',
          5,
        );
  }
  if (id === 6) {
    m.box(0.207, -0.044, 0.124, 0.105, 0.085, 0.01, snow);
    for (const x of [0.238, 0.275])
      for (const y of [-0.024, 0, 0.024]) m.box(x, y, 0.133, 0.026, 0.006, 0.004, dark);
    for (const s of [-1, 1]) m.box(0.275 + 0.013 * s, -0.023, 0.133, 0.006, 0.049, 0.004, dark);
    m.box(0.224, -0.021, 0.133, 0.006, 0.021, 0.004, dark);
    m.box(0.251, 0, 0.133, 0.006, 0.025, 0.004, dark);
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48;
    if (id === 0 || id === 1 || pearl || rect) {
      const gem = contour(a, 0.488, 0.121);
      if (!id)
        m.quad(
          contour(a, 0.454, 0.122),
          contour(a, 0.519, 0.128),
          contour(a + 0.12, 0.519, 0.128),
          contour(a + 0.12, 0.454, 0.122),
          spectrum[Math.floor((i * 10) / 48)],
        );
      else if (!pearl || i % 2 === 0) m.crown(...gem, pearl ? 0.055 : 0.022, i % 3 ? snow : steel);
    } else if (id === 6 || id === 5) mark(a, i % 4 ? 0.502 : 0.47, 0.512, 0.12, i % 4 ? 0.003 : 0.009, snow);
  }
  const mid = pearl ? -0.189 : 0,
    r = pearl ? 0.238 : rect ? 0.305 : 0.391;
  if (pearl) {
    for (let j = 0; j < 6; j++)
      for (let i = -5; i <= 5; i++)
        m.crown(i * 0.047, 0.072 + j * 0.059 - i * i * 0.004, 0.1, 0.022, i % 3 ? '#f5dac3' : snow);
    disc(0, mid, 0.115, 0.263, metal);
    disc(0, mid, 0.116, 0.25, snow);
  }
  function register(x: number, y: number, size: number, gear: boolean) {
    disc(x, y, 0.122, size, gear ? steel : ink);
    disc(x, y, 0.124, size * 0.91, gear ? dark : dial);
    for (let i = 0; i < 20; i++)
      mark(
        (i * tau) / 20,
        size * (gear ? 0.66 : 0.78),
        size * 0.89,
        0.126,
        gear ? 0.006 : 0.002,
        gear ? brass : ink,
        x,
        y,
      );
    if (gear) {
      for (let i = 0; i < 6; i++) mark((i * tau) / 6, 0, size * 0.7, 0.127, 0.008, steel, x, y);
      disc(x, y, 0.129, 0.022, brass);
      disc(x, y, 0.13, 0.013, '#ae0d54');
    } else mark(y + 3 * x, 0, 0.72 * size, 0.13, 0.005, ink, x, y);
  }
  if (mechanical) {
    for (const s of [-1, 1]) {
      register(0.181 * s, 0.053 * s, 0.115, true);
      for (const h of [-1, 1])
        m.branch(
          [0, 0.066 * h, 0.136],
          [0.265 * s, 0.245 * h, 0.136],
          0.016,
          0.024,
          id === 7 ? brass : steel,
        );
    }
    register(0, -0.216, 0.103, true);
    if (barrel)
      for (const s of [-1, 1])
        for (const k of [-1, 1]) {
          disc(0.429 * s, k * 0.471, 0.124, 0.03, steel);
          mark(1, -0.02, 0.02, 0.125, 0.004, dark, 0.429 * s, k * 0.471);
        }
  } else if (!id || id === 4) {
    register(0, -0.203, 0.105, false);
    if (id === 4) register(0, 0.204, 0.118, true);
    else for (const s of [-1, 1]) register(0.196 * s, 0, 0.101, false);
  }
  for (let i = 0; i < 60; i++) {
    const a = (i * tau) / 60;
    if (id === 6 && i % 5 === 0) disc(...polar(a, r - 0.038, 0.143, 0, mid), 0.025, ink, 16);
    else mark(a, r * (i % 5 ? 0.957 : 0.813), r, 0.143, i % 5 ? 0.002 : 0.011, ink, 0, mid);
  }
  for (const [a, l, w] of [
    [-1.04, 0.67, 0.021],
    [1.02, 0.93, 0.014],
    [3.62, 0.95, 0.004],
  ]) {
    mark(a, -0.054, r * l, 0.157, w, a === 3.62 ? '#cf3435' : ink, 0, mid);
    if (w > 0.01) mark(a, 0.041, r * l - 0.016, 0.159, w * 0.35, metal, 0, mid);
  }
  disc(0, mid, 0.163, 0.027, metal);
  disc(0, mid, 0.165, 0.012, dark);
  for (const k of [0, 1, -1]) {
    if (k && (rect || pearl || id === 6)) continue;
    const x = pearl ? 0.32 : rect ? 0.41 : 0.511,
      y = pearl ? -0.285 : k * 0.225;
    m.branch([x, y, 0], [x + 0.089, y, 0], k ? 0.043 : 0.07, k ? 0.043 : 0.07, metal);
  }
  return m.vertices();
}

export function glassCases() {
  const m = villageMesh();
  for (const { x, z, level } of lineup) if (level === 3) m.box(x, 0.93, z, 1.36, 0.86, 3.72, steel);
  return m.vertices();
}
