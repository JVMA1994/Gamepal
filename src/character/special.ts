// Special garments and shoes from Pahiran, the Chautari shop. They are built on
// the same body as the studio outfits so mannequins, the studio and the worlds
// all show the same piece. Woven patterns are painted into dense fabric meshes
// with vertex colours; embroidery, borders, sashes and jewellery are geometry.
import type { Look } from './catalog';
import { Model, tone, tau, type Point, type Ring } from './geometry';
import type { GarmentName, ShoeName } from '../pasal/catalog';

const { sin, cos, abs, max, min, floor, hypot, atan2, PI } = Math;
type RGB = [number, number, number];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;
const fract = (v: number) => v - floor(v);
const at4 = (p: Point, r: number): [number, number, number, number] => [p[0], p[1], p[2], r];
const gold = '#e7b24a',
  pearl = '#fff3dc';

export type Spec = {
  men: boolean;
  top: string;
  trim: string;
  collar: string;
  sleeve: number;
  hem: number;
  skirt?: string;
  pants?: string;
};

export const specs: Record<GarmentName, Spec> = {
  'Velvet Coin Set': { men: false, top: '#4a1328', trim: gold, collar: '#4a1328', sleeve: 1.77, hem: 1.777, skirt: '#3a383b' },
  'Phulbutta Shawl Set': { men: false, top: '#2140a8', trim: '#e0508a', collar: '#2140a8', sleeve: 1.77, hem: 1.777, skirt: '#19181d' },
  'Velvet Cholo Set': { men: false, top: '#6b0f22', trim: gold, collar: gold, sleeve: 1.77, hem: 1.777, skirt: '#efe8ea' },
  'Dhaka Wrap Set': { men: false, top: '#f1f3f8', trim: '#2c4f9e', collar: '#2c4f9e', sleeve: 2.67, hem: 1.777, skirt: '#0f5a3e' },
  'Black Daura Suruwal': { men: true, top: '#19181c', trim: '#2a2427', collar: '#19181c', sleeve: 1.77, hem: 1.1, pants: '#19181c' },
  'Dhaka Border Daura': { men: true, top: '#c9ccd2', trim: '#c0262d', collar: '#c0262d', sleeve: 1.77, hem: 1.2, pants: '#c4c7cd' },
  'Taupe Border Daura': { men: true, top: '#7e7471', trim: '#8b1e24', collar: '#8b1e24', sleeve: 1.77, hem: 1.24, pants: '#7a706d' },
  'Linen Daura Set': { men: true, top: '#d8c5a2', trim: '#1d1a1a', collar: '#d8c5a2', sleeve: 1.77, hem: 1.2, pants: '#d2bf9c' },
};

export function special(l: Look) {
  return l.special && l.special !== 'None' ? specs[l.special] : undefined;
}

/** Subdivide body rows so painted patterns have enough vertices to read. */
export function dense(rows: Ring[], k: number): Ring[] {
  const out: Ring[] = [];
  for (let i = 0; i < rows.length - 1; i++)
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const a = rows[i],
        b = rows[i + 1];
      out.push([0, 1, 2, 3, 4].map((c) => (a[c] ?? 0) + ((b[c] ?? 0) - (a[c] ?? 0)) * t) as Ring);
    }
  out.push(rows[rows.length - 1]);
  return out;
}

/** Sleeve rows that follow the arm from the cuff to the shoulder. Row 1 is the cuff. */
export function sleeveRows(arm: Ring[], sleeve: number, r: number, sx: number, s: number): Ring[] {
  const at = (y: number): Ring => {
    let i = 0;
    while (i < arm.length - 2 && arm[i + 1][0] < y) i++;
    const a = arm[i],
      b = arm[i + 1];
    const t = max(0, min(1, (y - a[0]) / (b[0] - a[0])));
    return [0, 1, 2, 3, 4].map((c) => (a[c] ?? 0) + ((b[c] ?? 0) - (a[c] ?? 0)) * t) as Ring;
  };
  const cover = (row: Ring, k = 1.2): Ring => [row[0], row[1] * k + 0.018, row[2] * k + 0.018, row[3], row[4]];
  const start = cover(at(sleeve), 1.25);
  const rows: Ring[] = [[sleeve, 0.04, 0.04, start[3], start[4]], start];
  for (let y = sleeve + 0.08; y < 2.93; y += 0.08) rows.push(cover(at(y)));
  rows.push([2.965, r * 1.26, r * 1.26, 0, sx], [3.069, r * 1.115, r * 1.113, 0, sx - s * 0.03], [3.136, r * 0.82, r * 0.88, 0, sx - s * 0.061], [3.165, 0.034, 0.061, 0, sx - s * 0.129]);
  return rows;
}

// ---------------------------------------------------------------- patterns
type Paint = (x: number, y: number, z: number) => RGB;
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;
const hash = (a: number, b: number) => fract(sin(a * 127.1 + b * 311.7) * 43758.5453);

/** Woven dhaka: repeating diamonds in rows, read along u and across v. */
function dhaka(base: string, colors: string[]) {
  const b = rgb(base),
    cs = colors.map(rgb);
  return (u: number, v: number): RGB => {
    const cell = floor(u * 1.4);
    const du = abs(fract(u * 1.4) - 0.5),
      dv = abs(fract(v) - 0.5);
    const d = du + dv;
    if (d < 0.16) return cs[(cell + 1) % cs.length];
    if (d < 0.3) return cs[cell % cs.length];
    if (d > 0.44 && d < 0.5) return cs[(cell + 2) % cs.length];
    return b;
  };
}

function paints(name: GarmentName): { top?: Paint; legs?: Paint } {
  const angle = (x: number, z: number) => atan2(x, z) / tau + 0.5;
  switch (name) {
    case 'Phulbutta Shawl Set': {
      // Brocade: lighter blue flowers on a lattice with fine gold threads.
      const base = rgb('#2140a8'), light = rgb('#7fa6f0'), thread = rgb('#d7b45c');
      return {
        top: (x, y, z) => {
          const u = angle(x, z) * 18, v = y * 6;
          const cu = fract(u + 0.5 * (floor(v) % 2)) - 0.5, cv = fract(v) - 0.5;
          const r = hypot(cu, cv * 1.2), petal = 0.28 + 0.09 * cos(5 * atan2(cv, cu));
          if (r < 0.1) return thread;
          if (r < petal) return mix(base, light, 0.85);
          return abs(cu) > 0.47 || abs(cv) > 0.47 ? mix(base, thread, 0.35) : base;
        },
      };
    }
    case 'Dhaka Wrap Set': {
      // White blouse with a blue ogee and dot print.
      const base = rgb('#f1f3f8'), blue = rgb('#2c4f9e'), red = rgb('#c5304a');
      return {
        top: (x, y, z) => {
          const u = angle(x, z) * 16, v = y * 7;
          const cu = fract(u + 0.5 * (floor(v) % 2)) - 0.5, cv = fract(v) - 0.5;
          const drop = hypot(cu * 1.4, cv + 0.12 * cos(cu * PI)) - 0.3;
          if (abs(drop) < 0.07) return blue;
          if (hypot(cu, cv) < 0.07) return red;
          return base;
        },
      };
    }
    case 'Black Daura Suruwal': {
      // Fine red and white dashes in vertical rows.
      const base = rgb('#19181c'), red = rgb('#c63a3a'), white = rgb('#e8e4dc');
      const dots: Paint = (x, y, z) => {
        const u = angle(x, z) * 34, v = y * 7;
        const cu = fract(u) - 0.5, cv = fract(v + 0.5 * (floor(u) % 2)) - 0.5;
        if (abs(cu) < 0.16 && abs(cv) < 0.2) return floor(u) % 3 === 0 ? white : red;
        return base;
      };
      return { top: dots, legs: dots };
    }
    case 'Linen Daura Set': {
      // Slubbed natural linen.
      const base = rgb('#d8c5a2');
      const slub: Paint = (x, y, z) => {
        const n = hash(floor(y * 60), floor(angle(x, z) * 90));
        return mix(base, n > 0.5 ? rgb('#e6d6b8') : rgb('#c7b28c'), 0.35 * abs(n - 0.5) * 2);
      };
      return { top: slub, legs: slub };
    }
    case 'Dhaka Border Daura':
    case 'Taupe Border Daura': {
      const base = rgb(specs[name].top);
      const weave: Paint = (x, y, z) => mix(base, rgb('#ffffff'), 0.05 * hash(floor(y * 50), floor(angle(x, z) * 70)));
      return { top: weave, legs: weave };
    }
    case 'Velvet Cholo Set': {
      // Velvet sheen and sparse gold dots on the cholo.
      const base = rgb('#6b0f22'), dot = rgb(gold);
      return {
        top: (x, y, z) => {
          const u = angle(x, z) * 22, v = y * 8;
          const cu = fract(u + 0.5 * (floor(v) % 2)) - 0.5, cv = fract(v) - 0.5;
          return hypot(cu, cv) < 0.1 ? dot : base;
        },
      };
    }
    default:
      return {};
  }
}

/** Recolour a range of already-built vertices with a pattern. */
function repaint(m: Model, [first, end]: [number, number], paint: Paint) {
  const v = m.vertices;
  for (let i = first; i < end; i++) {
    const k = i * 11;
    const [r, g, b] = paint(v[k], v[k + 1] / m.height, v[k + 2]);
    v[k + 6] = r;
    v[k + 7] = g;
    v[k + 8] = b;
  }
}

// ---------------------------------------------------------------- shapes
export type Fit = {
  bulk: number;
  hip: number;
  mid: number;
  depth: number;
  chest: number;
  male: boolean;
  skin: string;
  suit: Ring[];
};
export type Ranges = { suit: [number, number]; sleeves: [number, number][]; legs: [number, number][] };

/** Radius of the torso surface at height y, in direction a (0 faces front). */
function torso(fit: Fit, y: number, a: number, out = 0): Point {
  const rows = fit.suit;
  let i = 1;
  while (i < rows.length - 2 && rows[i + 1][0] < y) i++;
  const lo = rows[i],
    hi = rows[i + 1];
  const t = max(0, min(1, (y - lo[0]) / (hi[0] - lo[0] || 1)));
  const w = lo[1] + (hi[1] - lo[1]) * t + out,
    d = lo[2] + (hi[2] - lo[2]) * t + out,
    z = (lo[3] ?? 0) + ((hi[3] ?? 0) - (lo[3] ?? 0)) * t;
  return [w * sin(a), y, z + d * cos(a)];
}

/** A flat band laid along a path on the body, coloured along its length. */
function ribbon(
  m: Model,
  path: Point[],
  width: number,
  color: string | ((u: number, side: number) => RGB),
  lift = 0.012,
  gloss = 0.2,
) {
  const pts: Point[] = [];
  const steps = path.length > 20 ? 1 : m.compact ? 3 : 8;
  for (let i = 0; i < path.length - 1; i++)
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      pts.push([0, 1, 2].map((c) => path[i][c] + (path[i + 1][c] - path[i][c]) * t) as Point);
    }
  pts.push(path[path.length - 1]);
  let along = 0;
  const lengths = pts.map((p, i) => (along += i ? hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], p[2] - pts[i - 1][2]) : 0));
  const frames = pts.map((p, i) => {
    const a = pts[max(0, i - 1)],
      b = pts[min(pts.length - 1, i + 1)];
    const tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2];
    const out = [p[0], 0, p[2]];
    const ol = hypot(out[0], out[2]) || 1;
    const n: Point = [out[0] / ol, 0, out[2] / ol];
    // side = tangent x normal
    let sx = ty * n[2] - tz * n[1], sy = tz * n[0] - tx * n[2], sz = tx * n[1] - ty * n[0];
    const sl = hypot(sx, sy, sz) || 1;
    sx /= sl; sy /= sl; sz /= sl;
    return { n, s: [sx, sy, sz] as Point };
  });
  const corners: [number, number][] = [
    [-1, 1],
    [1, 1],
    [1, -0.4],
    [-1, -0.4],
  ];
  const solid = typeof color === 'string' ? color : '#ffffff';
  m.surface(
    solid,
    pts.length - 1,
    (a, j) => {
      const k = Math.round((a / tau) * 4) % 4;
      const [cs, cn] = corners[k];
      const { n, s } = frames[j],
        p = pts[j];
      return [0, 1, 2].map((c) => p[c] + n[c] * lift * (1 + cn) + s[c] * cs * width * 0.5) as Point;
    },
    4,
    gloss,
    typeof color === 'string' ? undefined : (_, a, j) => color(lengths[j], Math.round((a / tau) * 4) % 4 < 2 ? 1 : -1),
  );
}

/** A patterned ring band around a body part (hems, cuffs, sashes). */
function band(m: Model, rows: Ring[], paint: (u: number, y: number) => RGB, n = 96, gloss = 0.14) {
  // Subdivide by height so woven rows have enough vertices to read.
  const step = m.compact ? 0.1 : 0.03;
  const r: Ring[] = [];
  for (let i = 0; i < rows.length - 1; i++) {
    const k = max(1, Math.ceil(abs(rows[i + 1][0] - rows[i][0]) / step));
    r.push(...dense([rows[i], rows[i + 1]], k).slice(0, -1));
  }
  r.push(rows[rows.length - 1]);
  m.surface(
    '#ffffff',
    r.length - 1,
    (a, i) => {
      const [y, w, d, z = 0, x = 0] = r[i];
      return [x + w * sin(a), y, z + d * cos(a)];
    },
    m.compact ? max(48, n / 2) : n,
    gloss,
    (p, a) => paint(a / tau, p[1]),
  );
}

/** A loop of beads hanging from the neck, lowest at the front. */
function strand(m: Model, fit: Fit, color: string | ((i: number) => string), count: number, drop: number, bead: number, top = 3.12) {
  for (let i = 0; i < count; i++) {
    const a = -PI + (tau * (i + 0.5)) / count;
    const front = (1 + cos(a)) / 2;
    const y = top - drop * front * front;
    const p = torso(fit, y, a, bead * 0.9 + 0.02);
    m.ball(typeof color === 'string' ? color : color(i), p[0], p[1], p[2], bead, bead, bead, 0, m.compact || bead < 0.03 ? 6 : 8, 0.35);
  }
}

/** A drape over the shoulders and torso, between a neckline and a hem. */
function drape(
  m: Model,
  fit: Fit,
  color: string,
  top: (a: number) => number,
  hem: (a: number) => number,
  out = 0.06,
  gloss = 0.3,
  tint?: (a: number, row: number) => RGB | undefined,
) {
  const rows = m.compact ? 10 : 26;
  const base = rgb(color);
  m.surface(
    color,
    rows,
    (a, j) => {
      const y = hem(a) + ((top(a) - hem(a)) * j) / rows;
      return torso(fit, y, a, out + 0.012 * (1 - j / rows));
    },
    m.compact ? 56 : 112,
    gloss,
    tint ? (_, a, j) => tint(a, j / rows) ?? base : undefined,
  );
}

/** A five-petal embroidered flower facing out from the body. */
function flower(m: Model, fit: Fit, y: number, a: number, size: number, petal: string, heart: string, out: number) {
  const c = torso(fit, y, a, out);
  const n: Point = [sin(a), 0, cos(a)],
    side: Point = [cos(a), 0, -sin(a)];
  for (let i = 0; i < 5; i++) {
    const t = (tau * i) / 5 + 0.3;
    const dx = cos(t) * size, dy = sin(t) * size;
    m.ball(petal, c[0] + side[0] * dx + n[0] * 0.01, c[1] + dy, c[2] + side[2] * dx + n[2] * 0.01, size * 0.62, size * 0.62, size * 0.62, 0, 8, 0.3);
  }
  m.ball(heart, c[0] + n[0] * 0.03, c[1], c[2] + n[2] * 0.03, size * 0.45, size * 0.45, size * 0.45, 0, 8, 0.35);
  // Two leaves.
  for (const k of [-1, 1]) {
    const lx = cos(a) * k * size * 1.9, lz = -sin(a) * k * size * 1.9;
    m.stroke('#3d8a3a', [
      [c[0] + side[0] * k * size * 0.9 + n[0] * 0.005, c[1] - size * 0.8, c[2] + side[2] * k * size * 0.9 + n[2] * 0.005, size * 0.12],
      [c[0] + lx * 0.8 + n[0] * 0.01, c[1] - size * 1.4, c[2] + lz * 0.8 + n[2] * 0.01, size * 0.3],
      [c[0] + lx + n[0] * 0.005, c[1] - size * 1.9, c[2] + lz + n[2] * 0.005, size * 0.08],
    ], 6, 0.2);
  }
}

// The overlapping front edge of a wrap garment: collar, across the chest,
// then down the side to the hem.
function wrapEdge(fit: Fit, hem: number, curve: 'straight' | 'curved', top = 3.2): Point[] {
  const pts: Point[] = [];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  for (let y = top; y > hem + 0.015; y -= 0.035) {
    let a: number;
    if (curve === 'straight') a = -0.62 + 1.7 * smooth(min(1, (top - y) / 0.85));
    else {
      // Across the chest, back toward the centre at the waist, then out to the side seam.
      const t = min(1, (top - y) / 0.6);
      a = -0.62 + 1.2 * smooth(t) - 0.12 * smooth(max(0, min(1, (2.6 - y) / 0.4))) + 0.5 * smooth(max(0, min(1, (2.25 - y) / 0.45)));
    }
    pts.push(torso(fit, y, a, 0.004));
  }
  pts.push(torso(fit, hem + 0.015, pts.length ? atan2(pts[pts.length - 1][0], pts[pts.length - 1][2]) : 1, 0.004));
  return pts;
}

/** Garment details drawn after the body. */
export function dress(m: Model, l: Look, sp: Spec, fit: Fit, ranges: Ranges) {
  const name = l.special as GarmentName;
  const { bulk, hip, depth } = fit;
  const p = paints(name);
  if (p.top) {
    repaint(m, ranges.suit, p.top);
    for (const r of ranges.sleeves) repaint(m, r, p.top);
  }
  if (p.legs) for (const r of ranges.legs) repaint(m, r, p.legs);

  // ---------------- women: skirt
  if (sp.skirt) {
    const w = 0.728 * bulk;
    const profile: Ring[] = [
      [0.33, w, 0.55 * bulk],
      [0.61, w * 0.943, 0.512 * bulk],
      [1.2, (w * 0.943 + hip + 0.091) / 2, (0.512 * bulk + 0.4 * bulk) / 2],
      [1.77, hip + 0.091, 0.4 * bulk],
      [2.019, hip + 0.035, 0.37 * bulk],
    ];
    const skirtPaint = skirtPattern(name, sp.skirt);
    m.rings(sp.skirt, [[0.33, 0.001, 0.001], [0.33, w - 0.002, 0.55 * bulk - 0.002]], 48);
    band(m, profile, skirtPaint, m.compact ? 64 : 160, name === 'Velvet Cholo Set' ? 0.12 : 0.1);
    // Front overlap of the wrap, with the hem lifting slightly at the opening.
    const edge: Point[] = [];
    for (let i = 0; i <= 8; i++) {
      const y = 0.34 + (i / 8) * 1.66;
      const t = (y - 0.33) / 1.69;
      const width = w * 0.943 + (hip + 0.091 - w * 0.943) * t;
      const dz = 0.512 * bulk + (0.4 * bulk - 0.512 * bulk) * t;
      edge.push([width * sin(0.55), y, dz * cos(0.55) + 0.006]);
    }
    const edgeColor = name === 'Velvet Cholo Set' ? '#b5172b' : name === 'Dhaka Wrap Set' ? '#0a4630' : tone(sp.skirt, 0.7);
    m.stroke(edgeColor, edge.map(([x, y, z]) => [x, y, z, name === 'Velvet Cholo Set' ? 0.03 : 0.012]), 6);
    if (!m.compact) skirtMotifs(m, name, w, bulk);
  }

  // ---------------- women: tops, shawls and jewellery
  if (name === 'Velvet Coin Set') {
    // Velvet shawl over the right shoulder, falling to the left hip.
    const neckline = (a: number) => 3.2 - 0.5 * max(0, cos(a)) ** 3;
    const hem = (a: number) => 1.86 - 0.42 * sin(a + 0.35);
    drape(m, fit, '#5a0f2a', neckline, hem, 0.055, 0.32, (a, row) =>
      !m.compact && hash(floor(a * 30), floor(row * 24)) > 0.93 ? rgb(gold) : undefined,
    );
    const border: Point[] = [];
    for (let i = 0; i <= 36; i++) {
      const a = -PI + (tau * i) / 36;
      border.push(torso(fit, hem(a) + 0.03, a, 0.075));
    }
    ribbon(m, border, 0.07, (u) => (fract(u * 9) < 0.5 ? rgb(gold) : rgb('#c8902f')), 0.006, 0.45);
    if (!m.compact)
      for (let i = 0; i < 44; i++) {
        const a = -PI + (tau * (i + 0.5)) / 44;
        const q = torso(fit, hem(a) - 0.035, a, 0.085);
        m.ball(gold, q[0], q[1], q[2], 0.028, 0.028, 0.028, 0, 8, 0.6);
      }
    const front: Point[] = [];
    for (let i = 0; i <= 10; i++) front.push(torso(fit, neckline(0.15) - i * 0.13, 0.15 + i * 0.05, 0.075));
    ribbon(m, front, 0.05, gold, 0.006, 0.45);
    strand(m, fit, (i) => (i % 3 === 0 ? gold : '#1d7a45'), m.compact ? 22 : 40, 0.5, 0.03);
    strand(m, fit, (i) => (i % 2 ? gold : '#b02a2a'), m.compact ? 18 : 30, 0.32, 0.026, 3.15);
    if (!m.compact)
      for (let i = 0; i < 7; i++) {
        const a = (i - 3) * 0.16;
        const q = torso(fit, 2.68 + abs(i - 3) * 0.035, a, 0.11);
        m.ball(gold, q[0], q[1], q[2], 0.045, 0.045, 0.016, 0, 12, 0.6);
      }
  }
  if (name === 'Phulbutta Shawl Set') {
    const neckline = (a: number) => 3.2 - 0.62 * max(0, cos(a)) ** 4;
    const hem = (a: number) => 1.78 + 0.1 * sin(a);
    drape(m, fit, '#a3101c', neckline, hem, 0.06, 0.32);
    // Scalloped embroidered hem.
    const scallop: Point[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = -PI + (tau * i) / 96;
      scallop.push(torso(fit, hem(a) + 0.03 + 0.03 * abs(sin(a * 12)), a, 0.078));
    }
    ribbon(m, scallop, 0.04, '#f0b52a', 0.006, 0.4);
    const front: Point[] = [];
    for (let i = 0; i <= 10; i++) front.push(torso(fit, 3.06 - i * 0.12, -0.32 + i * 0.03, 0.078));
    ribbon(m, front, 0.04, '#f0b52a', 0.006, 0.4);
    const blooms: [number, number, number, string][] = m.compact
      ? [[2.5, 0.35, 0.09, '#f2c12e'], [2.1, -0.4, 0.09, '#d8232f'], [2.4, PI, 0.1, '#f2c12e']]
      : [
          [2.62, 0.45, 0.085, '#f2c12e'], [2.25, -0.25, 0.08, '#d8232f'], [1.98, 0.6, 0.075, '#f2c12e'],
          [2.42, -0.75, 0.08, '#f2c12e'], [2.05, -1.05, 0.07, '#d8232f'], [2.7, 1.25, 0.07, '#d8232f'],
          [2.2, 1.45, 0.08, '#f2c12e'], [2.55, PI, 0.09, '#f2c12e'], [2.1, PI - 0.6, 0.08, '#d8232f'],
          [2.1, -PI + 0.6, 0.08, '#d8232f'], [2.6, -1.6, 0.075, '#d8232f'], [1.95, 0.05, 0.07, '#d8232f'],
        ];
    for (const [y, a, s, c] of blooms) flower(m, fit, y, a, s, c, c === '#f2c12e' ? '#d8232f' : '#f2c12e', 0.075);
    strand(m, fit, '#e9774a', m.compact ? 16 : 26, 0.36, 0.045, 3.14);
    for (let k = 0; k < 3; k++) strand(m, fit, '#1f8a43', m.compact ? 24 : 54, 0.5 + k * 0.05, 0.02, 3.13);
  }
  if (name === 'Velvet Cholo Set') {
    // Gold embroidered wrap edge, neckline and patuka.
    ribbon(m, wrapEdge(fit, 2.35, 'straight'), 0.08, (u) => (fract(u * 14) < 0.5 ? rgb(gold) : rgb('#f7d27e')), 0.008, 0.5);
    const neck: Point[] = [];
    for (let i = 0; i <= 24; i++) neck.push(torso(fit, 3.1 + 0.05 * cos(-PI + (tau * i) / 24), -PI + (tau * i) / 24, 0.01));
    ribbon(m, neck, 0.06, gold, 0.006, 0.5);
    band(m, [[1.86, hip + 0.105, 0.41 * bulk], [2.0, hip + 0.085, 0.4 * bulk], [2.14, fit.mid + 0.07, depth + 0.07]], (u, y) =>
      y < 1.89 || abs(fract(u * 24) - 0.5) < 0.02 ? rgb('#e9e4da') : rgb('#f7f4ee'), 96, 0.1);
    m.stroke('#f7f4ee', [[-hip * 0.8, 2.0, 0.3, 0.06], [-hip * 0.86, 1.7, 0.34, 0.07], [-hip * 0.8, 1.35, 0.38, 0.05]], 8);
    strand(m, fit, (i) => (i % 2 ? '#dcdcdc' : '#bfbfbf'), m.compact ? 16 : 26, 0.46, 0.045, 3.12);
    strand(m, fit, '#f2c21c', m.compact ? 30 : 64, 0.34, 0.02, 3.14);
    strand(m, fit, (i) => (i % 5 ? '#1e7a3f' : gold), m.compact ? 26 : 56, 0.62, 0.018, 3.12);
  }
  if (name === 'Dhaka Wrap Set') {
    strand(m, fit, (i) => (i % 6 === 0 ? gold : '#1f8a43'), m.compact ? 26 : 60, 0.62, 0.022, 3.14);
    strand(m, fit, (i) => (i % 6 === 3 ? gold : '#2aa055'), m.compact ? 24 : 54, 0.48, 0.02, 3.15);
  }

  // ---------------- men
  if (sp.men) {
    const hem = sp.hem;
    const curve = name === 'Taupe Border Daura' ? 'curved' : 'straight';
    const edge = wrapEdge(fit, hem, curve);
    if (name === 'Dhaka Border Daura' || name === 'Taupe Border Daura') {
      const weave = borderWeave(name);
      ribbon(m, edge, 0.085, (u, side) => weave(u * 22, side > 0 ? 0.3 : 0.7), 0.008, 0.2);
      const hemRows: Ring[] = [
        [hem - 0.005, hip + 0.06, 0.37 * bulk],
        [hem + 0.09, hip + 0.058, 0.368 * bulk],
      ];
      band(m, hemRows, (u, y) => weave(u * 60, (y - hem) * 10), 128, 0.2);
      const collar: Ring[] = [
        [3.14, 0.262, 0.255],
        [3.3, 0.222, 0.218],
      ];
      band(m, collar, (u, y) => weave(u * 24, (y - 3.14) * 6), 96, 0.2);
    } else if (name === 'Linen Daura Set') {
      m.stroke('#1d1a1a', edge.map(([x, y, z]) => [x, y, z + 0.004, 0.012]), 6);
      m.rings('#1d1a1a', [[hem, hip + 0.06, 0.372 * bulk], [hem + 0.025, hip + 0.06, 0.372 * bulk]], 48);
      m.rings('#d8c5a2', [[3.13, 0.26, 0.254], [3.3, 0.222, 0.218]], 48);
      m.rings('#1d1a1a', [[3.29, 0.224, 0.22], [3.31, 0.222, 0.218]], 48);
      // Tie closures at the chest and the side seam.
      for (const [y, a] of [[2.62, 0.78], [2.15, 1.08], [1.75, 1.08]] as const) {
        const q = torso(fit, y, a, 0.02);
        m.ball('#d0bd99', q[0], q[1], q[2], 0.03, 0.03, 0.03, 0, 8);
        m.stroke('#d0bd99', [[q[0], q[1], q[2], 0.012], [q[0] + 0.04, q[1] - 0.16, q[2] + 0.04, 0.012]], 6);
        m.stroke('#d0bd99', [[q[0], q[1], q[2], 0.012], [q[0] + 0.09, q[1] - 0.12, q[2] + 0.02, 0.012]], 6);
      }
    } else if (name === 'Black Daura Suruwal') {
      m.stroke('#3a2c30', edge.map(([x, y, z]) => [x, y, z + 0.004, 0.012]), 6);
      // White patuka with a red edge, tied at the side.
      band(m, [[1.8, hip + 0.12, 0.42 * bulk], [1.97, hip + 0.1, 0.41 * bulk], [2.18, fit.mid + 0.09, depth + 0.08]], (u, y) =>
        y < 1.86 ? rgb('#b3192b') : abs(fract(u * 20) - 0.5) < 0.03 ? rgb('#e6e1d8') : rgb('#f6f3ee'), 112, 0.1);
      m.stroke('#f6f3ee', [[hip * 0.85, 1.95, 0.32, 0.065], [hip * 0.95, 1.7, 0.33, 0.07], [hip * 0.9, 1.42, 0.35, 0.05]], 8);
      m.stroke('#b3192b', [[hip * 0.9, 1.44, 0.355, 0.052], [hip * 0.88, 1.36, 0.36, 0.045]], 6);
      strand(m, fit, (i) => (i % 9 === 0 ? '#e8b24a' : '#b51d2a'), m.compact ? 30 : 70, 0.85, 0.028, 3.15);
    }
  }
}

function borderWeave(name: GarmentName) {
  return name === 'Dhaka Border Daura'
    ? dhaka('#c0262d', ['#f08a24', '#1f4a3c', '#f2e6d6', '#151515'])
    : dhaka('#8b1e24', ['#1f6b3a', '#e88a2a', '#f2c84b', '#8b1e24']);
}

/** Sleeve-end trim around the cuff row. Called while the arm is built so it moves with the arm. */
export function cuff(m: Model, l: Look, [y, w, d, z = 0, x = 0]: Ring) {
  const name = l.special as GarmentName;
  const ring = (h: number, k: number, c: string, gloss = 0.2) =>
    m.rings(c, [[y - 0.01, w * k, d * k, z, x], [y + h, w * k, d * k, z, x]], 32, gloss);
  if (name === 'Dhaka Border Daura' || name === 'Taupe Border Daura') {
    const weave = borderWeave(name);
    band(m, [[y - 0.01, w * 1.05, d * 1.05, z, x], [y + 0.11, w * 1.05, d * 1.05, z, x]], (u, v) => weave(u * 18, (v - y) * 9), 64, 0.2);
  } else if (name === 'Linen Daura Set') ring(0.03, 1.04, '#1d1a1a');
  else if (name === 'Phulbutta Shawl Set') {
    ring(0.13, 1.05, '#e0508a', 0.25);
    m.rings(gold, [[y + 0.12, w * 1.06, d * 1.06, z, x], [y + 0.145, w * 1.06, d * 1.06, z, x]], 32, 0.5);
  } else if (name === 'Velvet Cholo Set' || name === 'Velvet Coin Set') ring(0.08, 1.05, gold, 0.5);
  else if (name === 'Dhaka Wrap Set') ring(0.04, 1.02, '#2c4f9e');
}

/** Trouser-hem trim. Called while the leg is built so it moves with the leg. */
export function ankle(m: Model, l: Look, x: number, leg: number) {
  const name = l.special as GarmentName;
  if (name === 'Dhaka Border Daura' || name === 'Taupe Border Daura') {
    const weave = borderWeave(name);
    band(m, [[0.15, leg * 0.81, 0.19, 0, x], [0.26, leg * 0.81, 0.19, 0, x]], (u, y) => weave(u * 16, (y - 0.15) * 10), 64, 0.2);
  } else if (name === 'Linen Daura Set') {
    m.rings('#1d1a1a', [[0.145, leg * 0.81, 0.186, 0, x], [0.17, leg * 0.81, 0.186, 0, x]], 32);
  }
}

function skirtPattern(name: GarmentName, base: string): (u: number, y: number) => RGB {
  const b = rgb(base);
  switch (name) {
    case 'Velvet Coin Set': {
      const line = rgb('#a8955f'), dark = rgb('#1f1d22');
      return (u, y) => {
        if (y < 0.42) return fract(u * 64) < 0.5 ? rgb(gold) : rgb('#7a6436');
        const cu = fract(u * 24), cy = fract(y * 4.2);
        if (cu < 0.07 || cy < 0.07) return line;
        if ((cu > 0.47 && cu < 0.53) || (cy > 0.47 && cy < 0.53)) return dark;
        return (floor(u * 24) + floor(y * 4.2)) % 2 ? b : mix(b, dark, 0.35);
      };
    }
    case 'Phulbutta Shawl Set': {
      const speck = rgb('#3a3742');
      return (u, y) => {
        if (y < 0.37) return fract(u * 48) < 0.5 ? rgb('#d8232f') : rgb('#f2c12e');
        return hash(floor(u * 160), floor(y * 40)) > 0.82 ? speck : b;
      };
    }
    case 'Velvet Cholo Set': {
      const red = rgb('#c8283d'), leaf = rgb('#6b8a6e'), border = rgb('#b5172b');
      return (u, y) => {
        if (y < 0.43) return y > 0.4 ? rgb('#efe8ea') : border;
        const cu = fract(u * 20 + 0.5 * (floor(y * 6.5) % 2)) - 0.5, cy = fract(y * 6.5) - 0.5;
        const r = hypot(cu, cy * 0.9);
        const rose = 0.26 + 0.07 * cos(5 * atan2(cy, cu));
        if (r < rose * 0.45) return mix(red, rgb('#7d1020'), 0.5);
        if (r < rose) return red;
        if (abs(abs(cu) - 0.36) < 0.06 && abs(cy) < 0.2) return leaf;
        return b;
      };
    }
    case 'Dhaka Wrap Set': {
      const yellow = rgb('#f2c418'), red = rgb('#d02a2a'), green = rgb('#0f5a3e');
      const weave = dhaka('#f2c418', ['#d02a2a', '#1b6b44', '#d02a2a', '#2c3a8c']);
      return (u, y) => {
        if (y < 0.64) return weave(u * 70, (y - 0.33) * 6.5);
        if (y < 0.67) return green;
        if (y < 0.7) return red;
        if (y < 0.73) return yellow;
        if (y < 0.76) return fract(u * 60) < 0.5 ? red : green;
        if (y < 0.78) return yellow;
        return b;
      };
    }
    default:
      return () => b;
  }
}

/** Raised hem embroidery, studio and mannequin detail only. */
function skirtMotifs(m: Model, name: GarmentName, w: number, bulk: number) {
  const at = (u: number, y: number, out = 0.012): Point => {
    const t = (y - 0.33) / 0.28;
    const width = w + (w * 0.943 - w) * t + out,
      d = 0.55 * bulk + (0.512 * bulk - 0.55 * bulk) * t + out;
    return [width * sin(u * tau), y, d * cos(u * tau)];
  };
  if (name === 'Phulbutta Shawl Set') {
    // Stylised birds and flowering plants around the hem.
    for (let i = 0; i < 14; i++) {
      const u = i / 14;
      const base = at(u, 0.4),
        tip = at(u, 0.58);
      m.stroke('#2f8a3c', [at4(base, 0.012), at4(at(u + 0.006, 0.5), 0.012), at4(tip, 0.01)], 6);
      for (const [du, dy, c] of [[-0.012, 0.5, '#d8232f'], [0.012, 0.47, '#f2c12e'], [0, 0.6, '#d8232f']] as const) {
        const q = at(u + du, dy, 0.02);
        m.ball(c, q[0], q[1], q[2], 0.03, 0.03, 0.03, 0, 8, 0.3);
      }
      const wing = at(u + 0.035, 0.46, 0.015);
      m.ball(i % 2 ? '#d8232f' : '#f08a24', wing[0], wing[1], wing[2], 0.05, 0.028, 0.05, 0.4, 10, 0.3);
      const head = at(u + 0.05, 0.5, 0.018);
      m.ball('#2f8a3c', head[0], head[1], head[2], 0.02, 0.02, 0.02, 0, 8);
    }
  }
  if (name === 'Velvet Coin Set') {
    // Gold paisleys above the woven hem.
    for (let i = 0; i < 18; i++) {
      const u = i / 18;
      const a = at(u, 0.52, 0.012),
        b = at(u + 0.012, 0.6, 0.012),
        c = at(u + 0.02, 0.56, 0.012);
      m.stroke(gold, [at4(a, 0.03), at4(b, 0.022), at4(c, 0.008)], 6, 0.6);
    }
  }
}

/** Headpieces, worn in head-local coordinates after the head is built. */
export function crown(m: Model, l: Look, temple: number, mannequin: boolean) {
  const name = l.special as GarmentName;
  // Width and depth of the head at height y: the smooth display head, or over hair.
  const egg = temple * 0.86 * 0.92;
  const width = (y: number) => (mannequin ? egg * Math.sqrt(max(0, 1 - ((y + 0.06) / 0.8) ** 2)) + 0.012 : temple + 0.11);
  const depth = (y: number) => width(y) + (mannequin ? 0.08 : 0.1);
  if (name === 'Velvet Coin Set' || name === 'Velvet Cholo Set') {
    const y = 0.36;
    m.rings(gold, [[y, width(y), depth(y)], [y + 0.055, width(y + 0.055), depth(y + 0.055)]], 48, 0.55);
    const f = depth(y) + 0.02;
    m.ball(name === 'Velvet Cholo Set' ? '#c0242e' : '#1d7a45', 0, y + 0.13, f - 0.02, 0.07, 0.09, 0.03, 0, 12, 0.5);
    for (let i = 0; i < 9; i++) {
      const a = (i - 4) * 0.13;
      m.ball(gold, width(y) * sin(a) * 1.02, y - 0.04, depth(y) * cos(a) + 0.01, 0.022, 0.035, 0.012, 0, 8, 0.6);
    }
    if (name === 'Velvet Cholo Set')
      for (let i = 0; i < 5; i++) {
        const a = (i - 2) * 0.22, h = y + 0.1 + (2 - abs(i - 2)) * 0.05;
        m.ball(gold, width(h) * sin(a), h, depth(h) * cos(a), 0.04, 0.07, 0.015, 0, 10, 0.6);
      }
  }
  if (name === 'Dhaka Wrap Set') {
    // A dotted headscarf tied at the back, over the crown of the head.
    const rows = m.compact ? 6 : 14;
    m.surface(
      '#1a1a22',
      rows,
      (a, j) => {
        const y = 0.22 + (0.6 * j) / rows;
        const k = mannequin ? 1.02 : 1;
        return [width(y) * k * sin(a), y - 0.06 * max(0, -cos(a)), depth(y) * k * cos(a)];
      },
      m.compact ? 32 : 72,
      0.15,
      (p, a, j) =>
        !m.compact && hash(floor(a * 18), j * 3) > 0.8 ? rgb(['#e8c331', '#d83a3a', '#3aa0d8', '#3ab04a'][floor(hash(j, a) * 4)]) : rgb('#1a1a22'),
    );
    const b = -depth(0.35) - 0.04;
    m.ball('#1a1a22', 0, 0.35, b, 0.1, 0.08, 0.07);
    m.stroke('#1a1a22', [[0, 0.33, b - 0.03, 0.05], [0.06, 0.12, b - 0.08, 0.045], [0.04, -0.05, b - 0.05, 0.02]], 6);
  }
  if (name === 'Black Daura Suruwal' && l.hat === 'Topi') {
    m.ball(gold, 0.1, 1.08, temple + 0.12, 0.05, 0.05, 0.015, 0, 10, 0.7);
    m.ball('#c03030', 0.1, 1.08, temple + 0.135, 0.02, 0.02, 0.008);
  }
}

// ---------------------------------------------------------------- shoes
/** One shoe at x. Replaces the default trainer when Look.shoes is set. */
export function shoe(m: Model, kind: ShoeName, x: number, boot: number, skin: string, side: number) {
  // An empty skin draws the pair on its own, for the shoe table.
  const cz = 0.117;
  const sole = (color: string, top: number, width = 1.03) =>
    m.rings(color, [[0, 0.01, 0.01, cz, x], [0.004, boot * width, 0.37, cz, x], [top, boot * width, 0.372, cz, x], [top + 0.003, 0.01, 0.01, cz, x]], 28, 0.1);
  const heel = () => {
    if (!skin) return;
    m.rings(skin, [[0.06, boot * 0.62, 0.15, -0.02, x], [0.2, boot * 0.66, 0.16, -0.02, x], [0.42, boot * 0.6, 0.14, 0, x]], 16);
    m.ball(skin, x, 0.1, -0.06, boot * 0.6, 0.06, 0.13, 0, 12);
  };
  switch (kind) {
    case 'Velvet Slippers':
    case 'Dhaka Slippers': {
      const velvet = kind === 'Velvet Slippers';
      heel();
      sole(velvet ? '#1d1c1f' : '#c99b62', 0.065);
      m.rings(velvet ? '#efe3c6' : '#a8794a', [[0.062, boot * 1.035, 0.373, cz, x], [0.075, boot * 1.035, 0.373, cz, x]], 28);
      m.rings(velvet ? '#a3101c' : '#c99b62', [[0.075, boot * 0.99, 0.355, cz, x], [0.078, 0.01, 0.01, cz, x]], 28);
      // Toe box over the front of the foot.
      m.surface(
        velvet ? '#c2121f' : '#1c1a20',
        m.compact ? 5 : 10,
        (a, j) => {
          const t = j / (m.compact ? 5 : 10);
          const e = cos(t * PI * 0.5),
            h = 0.135 * sin(t * PI * 0.5);
          const front = cos(a) > 0 ? 1 : 0.35;
          const point = 1 + 0.25 * max(0, cos(a)) ** 6;
          return [x + boot * 0.98 * e * sin(a), 0.075 + h, cz + 0.12 + 0.25 * e * point * cos(a) * front];
        },
        m.compact ? 16 : 32,
        velvet ? 0.32 : 0.12,
        velvet ? undefined : (p, a, j) => (hash(floor(a * 40), j * 7) > 0.86 ? rgb(hash(j, a) > 0.5 ? '#e8e2da' : '#c0303a') : rgb('#1c1a20')),
      );
      break;
    }
    case 'Beaded Sandals': {
      heel();
      if (skin) m.ball(skin, x, 0.11, cz + 0.22, boot * 0.8, 0.07, 0.16, 0, 12);
      sole('#191719', 0.06);
      m.rings(gold, [[0.06, boot * 1.035, 0.373, cz, x], [0.075, boot * 1.035, 0.373, cz, x]], 28, 0.6);
      m.rings('#a3101c', [[0.075, boot * 0.99, 0.355, cz, x], [0.079, 0.01, 0.01, cz, x]], 28, 0.2);
      // Wide velvet strap over the instep.
      const span = m.compact ? 4 : 8;
      m.surface('#b8121f', span, (a, j) => {
        const t = a / 2;
        const z = cz + 0.04 + (j / span) * 0.2;
        return [x + boot * 1.02 * cos(t), 0.075 + 0.17 * sin(t), z];
      }, m.compact ? 16 : 28, 0.3);
      const top: Point = [x, 0.25, cz + 0.14];
      m.ball('#f6c84a', top[0], top[1], top[2], 0.04, 0.02, 0.04, 0, 10, 0.8);
      if (!m.compact)
        for (let i = 0; i < 8; i++) {
          const t = (tau * i) / 8;
          m.ball(i % 2 ? pearl : gold, x + 0.075 * cos(t), 0.245 - 0.01 * abs(cos(t)), cz + 0.14 + 0.075 * sin(t), 0.018, 0.012, 0.018, 0, 6, 0.6);
          m.ball('#e0a83a', x + boot * 0.85 * cos(t * 0.5 + 0.2), 0.075 + 0.16 * sin(t * 0.5 + 0.2), cz + 0.06 + (i % 2) * 0.12, 0.016, 0.016, 0.016, 0, 6, 0.6);
        }
      break;
    }
    case 'Soontara Runner':
    case 'Soontara Dhaka': {
      const runner = kind === 'Soontara Runner';
      const upper = runner ? '#1d2a5a' : '#5a1a2a';
      m.rings(upper, [[0.064, boot, 0.35, cz, x], [0.151, boot, 0.355, 0.125, x], [0.211, boot * 0.95, 0.33, 0.108, x], [0.269, boot * 0.79, 0.237, 0.04, x], [0.358, boot * 0.756, 0.178, 0, x], [0.359, 0.005, 0.005, 0, x]], 24, runner ? 0.12 : 0.06);
      const soleColor = runner ? '#f4f2ee' : '#c98a4a';
      m.rings(soleColor, [[0.018, 0.01, 0.01, 0.119, x], [0.026, boot * 1.02, 0.38, 0.119, x], [0.115, boot * 1.05, 0.385, 0.12, x], [0.118, boot * 0.9, 0.35, 0.12, x]], 24, 0.1);
      // Side panel: a grey stripe or a striped handloom inset, on both sides.
      // Width of the upper at height y, so the panel sits on its surface.
      const across = (y: number, z: number) => {
        const w = y < 0.151 ? boot : y < 0.211 ? boot * (1 - 0.05 * (y - 0.151) / 0.06) : boot * (0.95 - 0.16 * (y - 0.211) / 0.058);
        const along = (z - cz) / 0.35;
        return w * Math.sqrt(max(0.05, 1 - along * along)) + 0.008;
      };
      for (const k of [-1, 1]) {
        const path: Point[] = (runner
          ? [[0.12, 0.3], [0.17, 0.18], [0.22, 0.05], [0.25, -0.05]]
          : [[0.13, 0.26], [0.15, 0.12], [0.17, -0.02], [0.18, -0.12]]
        ).map(([y, z]) => [x + k * across(y, z), y, z] as Point);
        ribbon(m, path, runner ? 0.06 : 0.1, runner
          ? '#b8bcc4'
          : (u) => rgb(['#c0262d', '#f2c418', '#1f4a8a', '#f08a24', '#1b6b44'][floor(u * 40) % 5]), 0.004, 0.15);
      }
      // Laces across the instep, and the tongue above them.
      for (let i = 0; i < 4; i++) {
        const z = 0.06 + i * 0.055,
          y = 0.3 - (z - 0.04) * 0.55;
        m.stroke(runner ? '#e9ecf2' : '#d9b07a', [[x - boot * 0.42, y, z, 0.011], [x, y + 0.012, z, 0.012], [x + boot * 0.42, y, z, 0.011]], 5);
      }
      m.ball(upper, x, 0.33, 0.02, boot * 0.42, 0.04, 0.09, 0.5, 10);
      if (runner) m.ball('#f4f2ee', x + side * boot * 0.98, 0.28, -0.12, 0.012, 0.04, 0.04);
      break;
    }
  }
}

/** A displayed pair for the shoe wall. */
export function shoePair(kind: ShoeName, skin = '') {
  const m = new Model();
  for (const s of [-1, 1]) shoe(m, kind, s * 0.17, 0.213, skin, s);
  return m;
}
