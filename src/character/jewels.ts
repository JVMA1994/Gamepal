// Gamepal Jewellery necklaces, after the owner's photos. Each piece is built
// on the avatar's neckline (the same curve the studio necklaces use), so it
// fits every body and outfit. Gems use a high finish (0.9 and above) so the
// shop's shader makes them sparkle; metals sit around 0.7.
import { jewelKind, type BraceletName, type EarringName, type JewelName, type NecklaceName } from '../pasal/catalog';
import type { Look } from './catalog';
import { Model, tau, type Point } from './geometry';

const { sin, cos, abs, max, min, PI, hypot } = Math;
type Fit = { depth: number };
type RGB = [number, number, number];
type Paint = (s: number, a: number, rgb: RGB) => RGB;

const gold = '#e7b54c',
  rose = '#e0a84a',
  whiteGold = '#e3e7ec',
  silver = '#cfd3d8',
  brass = '#9a8048',
  diamond = '#f4f8ff';
const metal = 0.72,
  gem = 0.96;
const hex = (c: string): RGB => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) as RGB;
const shade = (rgb: RGB, k: number): RGB => [min(1, rgb[0] * k), min(1, rgb[1] * k), min(1, rgb[2] * k)];

// ------------------------------------------------------------------ shapes

/** The neckline: u runs from -1 (left side of the neck) through 0 (front) to 1. */
function neck(f: Fit, drop: number, u: number, out = 0, width = 1): Point {
  return [0.27 * width * u, 3.21 - drop * (1 - u * u), f.depth + 0.13 + out - abs(u) ** 5 * (f.depth - 0.12)];
}
/** A dense path along the neckline from the back of one side to the other. */
function strand(f: Fit, drop: number, width = 1, out = 0, from = -1, to = 1, steps = 40): Point[] {
  // Behind the neck the strand follows a ring from the nape round to the sides.
  const nape = (side: number, k: number): Point => {
    const phi = k * 0.6 * PI;
    return [side * 0.262 * sin(phi), 3.205, -0.238 * cos(phi)];
  };
  const pts: Point[] = [];
  if (from === -1) for (let k = 0; k <= 6; k++) pts.push(nape(-1, k / 6));
  for (let i = 0; i <= steps; i++) pts.push(neck(f, drop, from + ((to - from) * i) / steps, out, width));
  if (to === 1) for (let k = 6; k >= 0; k--) pts.push(nape(1, k / 6));
  return pts;
}
/** Length-wise positions on a path, for spacing beads and links. */
function measure(pts: Point[]) {
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  return s;
}
function along(pts: Point[], s: number[], at: number): Point {
  let i = 1;
  while (i < s.length - 1 && s[i] < at) i++;
  const t = (at - s[i - 1]) / max(1e-6, s[i] - s[i - 1]);
  return [0, 1, 2].map((k) => pts[i - 1][k] + (pts[i][k] - pts[i - 1][k]) * t) as Point;
}
/** A tube along a path. Flat squashes it toward the chest; paint varies the colour along it. */
function tube(m: Model, color: string, pts: Point[], r: number | ((t: number) => number), n = 8, finish = metal, paint?: Paint, flat = 1) {
  if (pts.length < 2) return;
  const s = measure(pts),
    total = s[s.length - 1] || 1;
  let axis: Point = [0, 0, 1];
  const frames = pts.map((_, i) => {
    const a = pts[max(0, i - 1)],
      b = pts[min(pts.length - 1, i + 1)];
    let t: Point = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const l = hypot(...t) || 1;
    t = [t[0] / l, t[1] / l, t[2] / l];
    if (i === 0 && abs(t[2]) > 0.95) axis = [1, 0, 0];
    let side: Point = [t[1] * axis[2] - t[2] * axis[1], t[2] * axis[0] - t[0] * axis[2], t[0] * axis[1] - t[1] * axis[0]];
    const k = hypot(...side) || 1;
    side = [side[0] / k, side[1] / k, side[2] / k];
    axis = [side[1] * t[2] - side[2] * t[1], side[2] * t[0] - side[0] * t[2], side[0] * t[1] - side[1] * t[0]];
    return { side, axis };
  });
  const radius = typeof r === 'number' ? () => r : r;
  m.surface(
    color,
    pts.length - 1,
    (a, j) => {
      const { side, axis } = frames[j],
        p = pts[j],
        q = max(0.0004, radius(s[j] / total));
      return [0, 1, 2].map((i) => p[i] + q * (sin(a) * side[i] + flat * cos(a) * axis[i])) as Point;
    },
    n,
    finish,
    paint ? (_, a, j, rgb) => paint(s[j], a, rgb as RGB) : undefined,
  );
}
/** Chains: link highlights painted along a smooth tube. */
const links =
  (size: number, style: 'cable' | 'rope' | 'curb' | 'paperclip' = 'cable'): Paint =>
  (s, a, rgb) => {
    const k = s / size;
    const turn = style === 'rope' ? sin(2 * a + k * tau) : style === 'paperclip' ? (abs(((k % 1) + 1) % 1 - 0.5) < 0.42 ? 1 : -1) * cos(2 * a) : ((k | 0) % 2 ? cos(2 * a) : -cos(2 * a)) * abs(sin(k * PI));
    return shade(rgb, (style === 'curb' ? 0.82 : 0.7) + 0.5 * max(0, turn));
  };
function chain(m: Model, color: string, pts: Point[], r = 0.0065, size = 0.022, style: Parameters<typeof links>[1] = 'cable') {
  tube(m, color, pts, r, 7, metal + 0.06, links(size, style));
}
/**
 * A cut stone facing out from the chest: culet, girdle, crown and table.
 * outline(a) gives the girdle shape; sides sets the facets.
 */
type Frame = [Point, Point, Point];
const facingFront: Frame = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
function stone(m: Model, color: string, [x, y, z]: Point, rx: number, ry = rx, d = rx * 0.7, sides = 10, turn = 0, outline: (a: number) => [number, number] = (a) => [sin(a), cos(a)], finish = gem, [R, U, N]: Frame = facingFront) {
  const rows: [number, number][] = [
    [0.04, -d * 0.85],
    [1, 0],
    [0.82, d * 0.38],
    [0.58, d * 0.58],
    [0.01, d * 0.6],
  ];
  m.surface(
    color,
    rows.length - 1,
    (a, j) => {
      const [ox, oy] = outline(a + turn);
      const [k, dz] = rows[j];
      const lx = ox * rx * k,
        ly = oy * ry * k;
      return [x + lx * R[0] + ly * U[0] + dz * N[0], y + lx * R[1] + ly * U[1] + dz * N[1], z + lx * R[2] + ly * U[2] + dz * N[2]];
    },
    sides,
    finish,
    (_, a, j, rgb) => (j === 3 ? shade(rgb as RGB, 1.35) : j === 1 ? shade(rgb as RGB, 0.82) : shade(rgb as RGB, 1 + 0.18 * cos(5 * a))),
  );
}
const pear = (a: number): [number, number] => {
  const ox = sin(a),
    oy = cos(a);
  return [ox * (oy > 0 ? 1 - 0.72 * oy ** 1.4 : 1), oy > 0 ? oy * 1.15 : oy];
};
const octagon = (a: number): [number, number] => {
  const k = cos(PI / 8) / cos(((a % (tau / 8)) + tau / 8) % (tau / 8) - PI / 8);
  return [sin(a) * k, cos(a) * k];
};
/** A round bead with an optional painted pattern (a = around, t = pole to pole). */
function bead(m: Model, color: string, [x, y, z]: Point, rx: number, ry = rx, rz = rx, finish = 0.5, paint?: (a: number, t: number, rgb: RGB) => RGB, n = 12, tilt = 0) {
  const steps = 8;
  m.surface(
    color,
    steps,
    (a, j) => {
      const t = PI * (j / steps - 0.5) * 0.9999;
      const dx = rx * sin(a) * cos(t),
        dy = ry * sin(t);
      return [x + dx * cos(tilt) - dy * sin(tilt), y + dy * cos(tilt) + dx * sin(tilt), z + rz * cos(a) * cos(t)];
    },
    n,
    finish,
    paint ? (_, a, j, rgb) => paint(a, j / steps, rgb as RGB) : undefined,
  );
}
/** A setting: a metal cup behind a stone. */
function collet(m: Model, color: string, [x, y, z]: Point, r: number) {
  m.ball(color, x, y, z - r * 0.35, r * 1.18, r * 1.18, r * 0.55, 0, 8, metal);
}
function ring(m: Model, color: string, [x, y, z]: Point, R: number, r: number, plane: 'front' | 'side' = 'front', paint?: Paint, n = 7, finish = metal) {
  const pts: Point[] = [];
  for (let i = 0; i <= 28; i++) {
    const a = (i / 28) * tau;
    pts.push(plane === 'front' ? [x + R * sin(a), y + R * cos(a), z] : [x, y + R * cos(a), z + R * sin(a)]);
  }
  tube(m, color, pts, r, n, finish, paint);
}
function leaf(m: Model, color: string, [x, y, z]: Point, length: number, angle: number, finish = metal + 0.08) {
  bead(m, color, [x + cos(angle) * length * 0.5, y + sin(angle) * length * 0.5, z], length * 0.5, length * 0.18, length * 0.1, finish, (a, t, rgb) => shade(rgb, 0.8 + 0.45 * max(0, sin(a))), 10, angle);
}

// ---------------------------------------------------------------- necklaces

const necklaces: Record<NecklaceName, (m: Model, f: Fit) => void> = {
  'Rose Heart Pendant': (m, f) => {
    chain(m, gold, strand(f, 0.4, 1, 0.005), 0.0075, 0.018, 'rope');
    const z = f.depth + 0.15,
      s = 0.0069,
      top = 2.795,
      y0 = top - 5 * s;
    m.ball(gold, 0, top + 0.012, z - 0.002, 0.014, 0.026, 0.012, 0, 10, metal);
    const heart = (t: number): Point => [16 * sin(t) ** 3 * s, y0 + (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) * s, z + 0.006 * cos(t * 2)];
    const outline: Point[] = [];
    for (let i = 0; i <= 90; i++) outline.push(heart((i / 90) * tau));
    tube(m, gold, outline, 0.0115, 9, metal + 0.1, (_, a, rgb) => shade(rgb, 0.85 + 0.4 * max(0, cos(a))), 0.75);
    // Garnets climb the left side and sit low on the right, as in the photo.
    const garnets = [...Array.from({ length: 8 }, (_, i) => 3.75 + i * 0.29), ...[1.95, 2.22, 2.5, 2.78]];
    for (const t of garnets) {
      const p = heart(t);
      collet(m, gold, [p[0], p[1], p[2] + 0.01], 0.0145);
      stone(m, '#9a1426', [p[0], p[1], p[2] + 0.014], 0.0145, 0.0145, 0.011, 8);
    }
    // A red rose of curled petals, with gold leaves either side.
    const cy = y0 - 3.4 * s,
      cz = z + 0.018;
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        r = 0.006 + i * 0.0028;
      bead(m, i % 2 ? '#a3121d' : '#c81b27', [r * cos(a), cy + r * sin(a) * 0.9, cz + 0.016 - i * 0.0014], 0.016 + i * 0.0021, 0.013 + i * 0.0016, 0.012, 0.42, (aa, t, rgb) => shade(rgb, 0.65 + 0.55 * t), 10, a + PI / 2);
    }
    bead(m, '#7d0c14', [0, cy + 0.004, cz + 0.026], 0.011, 0.011, 0.012, 0.5);
    for (const side of [-1, 1]) {
      leaf(m, gold, [side * 0.024, cy - 0.012, cz - 0.004], 0.05, side > 0 ? -0.35 : PI + 0.35);
      leaf(m, gold, [side * 0.02, cy - 0.024, cz - 0.006], 0.036, side > 0 ? -0.9 : PI + 0.9);
    }
  },

  'Emerald Cascade Collar': (m, f) => {
    const drop = 0.3,
      w = 1.04,
      out = 0.012;
    tube(m, whiteGold, strand(f, drop, w, out), 0.005, 6);
    const emerald = '#0fa36b';
    // The collar: diamond trefoils between round emeralds.
    for (let i = 0; i <= 26; i++) {
      const u = -0.93 + (1.86 * i) / 26,
        p = neck(f, drop, u, out + 0.006, w);
      if (i % 2) {
        stone(m, emerald, p, 0.012, 0.012, 0.009, 8);
      } else
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * tau + 0.3;
          stone(m, diamond, [p[0] + 0.011 * sin(a), p[1] + 0.011 * cos(a), p[2]], 0.0085, 0.0085, 0.007, 7);
        }
    }
    // Emerald-cut centres with diamond halos, and the tiered fringe.
    const centres = [-0.72, -0.5, -0.25, 0, 0.25, 0.5, 0.72];
    for (const u of centres) {
      const p = neck(f, drop, u, out + 0.012, w),
        big = u === 0 ? 1.25 : abs(u) < 0.3 ? 1.05 : 0.9,
        c: Point = [p[0], p[1] - 0.03 * big, p[2] + 0.004];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * tau;
        stone(m, diamond, [c[0] + 0.03 * big * sin(a), c[1] + 0.034 * big * cos(a), c[2] - 0.004], 0.009, 0.009, 0.007, 7);
      }
      collet(m, whiteGold, c, 0.024 * big);
      stone(m, emerald, [c[0], c[1], c[2] + 0.006], 0.021 * big, 0.025 * big, 0.016, 8, PI / 8, octagon);
    }
    for (let k = -6; k <= 6; k++) {
      const u = k / 8.2,
        p = neck(f, drop, u, out + 0.01, w),
        tiers = 1 + ((6 - abs(k)) >> 1) + (k === 0 ? 1 : 0);
      let y = p[1] - (k % 2 === 0 ? 0.07 : 0.03) * (abs(k) < 6 ? 1 : 0.6);
      for (let t = 0; t < tiers; t++) {
        tube(m, whiteGold, [[p[0], y + 0.012, p[2]], [p[0], y - 0.006, p[2]]], 0.0025, 5);
        stone(m, diamond, [p[0], y - 0.012, p[2] + 0.002], 0.0075, 0.0075, 0.006, 7);
        const green = (t + k) % 2 === 0;
        const ry = (green ? 0.017 : 0.021) * (k === 0 && t === tiers - 1 ? 1.5 : 1);
        stone(m, green ? emerald : diamond, [p[0], y - 0.026 - ry, p[2] + 0.004], ry * 0.68, ry, ry * 0.6, 8, PI, pear);
        y -= 0.034 + ry * 2;
      }
    }
  },

  'Golden Vine Necklace': (m, f) => {
    const drop = 0.34,
      out = 0.008;
    chain(m, gold, strand(f, drop, 0.98, out, -1, -0.5, 14), 0.0055, 0.016, 'cable');
    chain(m, gold, strand(f, drop, 0.98, out, 0.5, 1, 14), 0.0055, 0.016, 'cable');
    const vine = (v: number, lift: number): Point => {
      const p = neck(f, drop, 0.5 * v, out + 0.008, 0.98);
      return [p[0], p[1] - 0.022 * (1 - v * v) + lift, p[2] + 0.004 * (1 - v * v)];
    };
    const a: Point[] = [],
      b: Point[] = [];
    for (let i = 0; i <= 30; i++) {
      const v = -1 + i / 15;
      a.push(vine(v, 0.006 * sin(v * 5)));
      if (abs(v) < 0.75) b.push(vine(v, -0.012 - 0.006 * sin(v * 5 + 1)));
    }
    tube(m, gold, a, (t) => 0.0055 - 0.0015 * abs(t - 0.5), 8, metal + 0.1);
    tube(m, gold, b, (t) => 0.0045 - 0.0025 * abs(t - 0.5) * 2, 8, metal + 0.1);
    // Leaves along the branch, alternating up and down, and a hanging sprig.
    for (let i = 0; i < 12; i++) {
      const v = -0.92 + (1.84 * i) / 11,
        p = vine(v, 0.006 * sin(v * 5)),
        up = i % 2 ? 1 : -1;
      leaf(m, gold, [p[0], p[1], p[2] + 0.004], 0.058 - 0.012 * abs(v), up * (0.9 - 0.3 * v) + (v < 0 ? PI : 0) * 0 + (up > 0 ? (v < 0 ? 2.1 : 1.0) : v < 0 ? -2.1 : -1.0));
    }
    const sprig: Point[] = [];
    const top = vine(-0.1, -0.014);
    for (let i = 0; i <= 10; i++) sprig.push([top[0] + 0.016 * sin(i * 0.35), top[1] - i * 0.015, top[2] + 0.002]);
    tube(m, gold, sprig, (t) => 0.004 - 0.0025 * t, 7, metal + 0.1);
    [
      [0.25, -2.3],
      [0.45, -0.7],
      [0.7, -2.5],
      [1, -1.7],
    ].forEach(([t, ang]) => {
      const p = sprig[Math.round(t * 10)];
      leaf(m, gold, [p[0], p[1], p[2] + 0.003], 0.05, ang);
    });
    const c = vine(0.14, -0.006);
    collet(m, gold, [c[0], c[1], c[2] + 0.008], 0.015);
    stone(m, '#a6b833', [c[0], c[1], c[2] + 0.012], 0.014, 0.014, 0.01, 8);
  },

  'Pearl Ribbon Pendant': (m, f) => {
    chain(m, whiteGold, strand(f, 0.44, 1, 0.004), 0.0055, 0.014, 'curb');
    const z = f.depth + 0.155,
      top = 2.77;
    ring(m, whiteGold, [0, top + 0.006, z - 0.006], 0.012, 0.0035, 'side');
    // Two ribbons cross under a loop and cradle the pearl, each set with pavé stones.
    const ribbon = (side: number) => {
      const pts: Point[] = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        const loop = t < 0.35;
        const x = loop ? side * 0.028 * sin((t / 0.35) * PI) : side * (0.012 + 0.052 * sin(((t - 0.35) / 0.65) * PI * 0.62));
        const y = loop ? top - 0.008 - 0.05 * t : top - 0.026 - 0.135 * ((t - 0.35) / 0.65) ** 0.9;
        pts.push([loop ? -x : x, y, z + 0.01 + 0.012 * (loop ? sin((t / 0.35) * PI) * side : 0)]);
      }
      tube(m, whiteGold, pts, 0.0095, 8, metal + 0.12, undefined, 0.55);
      for (let i = 3; i < 26; i += 2) {
        const p = pts[i];
        stone(m, diamond, [p[0], p[1], p[2] + 0.006], 0.0052, 0.0052, 0.004, 6);
      }
    };
    ribbon(-1);
    ribbon(1);
    bead(m, '#f5f0ea', [0, top - 0.17, z + 0.008], 0.056, 0.056, 0.05, 0.86, (a, t, rgb) => {
      const glow = 0.88 + 0.14 * sin(a * 2 + t * 6);
      return [min(1, rgb[0] * glow + 0.02), rgb[1] * glow, min(1, rgb[2] * glow + 0.04 * t)];
    }, 18);
  },

  'Sapphire Teardrop': (m, f) => {
    chain(m, gold, strand(f, 0.46, 1, 0.004), 0.0065, 0.034, 'paperclip');
    const z = f.depth + 0.155,
      top = 2.752;
    tube(m, diamond, [[-0.019, top, z], [0.019, top, z]], 0.017, 6, gem, (s, a, rgb) => shade(rgb, 0.8 + 0.35 * abs(sin(a * 2 + s * 160))));
    for (const x of [-0.021, 0.021]) ring(m, gold, [x, top, z], 0.017, 0.0022, 'side');
    ring(m, gold, [0, top - 0.03, z], 0.012, 0.0032);
    const c: Point = [0, top - 0.11, z + 0.006],
      rx = 0.052,
      ry = 0.068;
    const edge: Point[] = [];
    for (let i = 0; i <= 48; i++) {
      const [ox, oy] = pear((i / 48) * tau);
      edge.push([c[0] + ox * (rx + 0.004), c[1] + oy * (ry + 0.004), c[2] + 0.002]);
    }
    for (let i = 0; i < 48; i += 4) {
      const p = edge[i];
      stone(m, diamond, [p[0] * 1.1, c[1] + (p[1] - c[1]) * 1.08, c[2] - 0.008], 0.0075, 0.0075, 0.006, 6);
    }
    tube(m, gold, edge, 0.0065, 8, metal + 0.12);
    stone(m, '#3f82ea', c, rx, ry, 0.032, 14, 0, pear);
  },

  'Vintage Peace Medallion': (m, f) => {
    const bronze = '#a08650';
    chain(m, '#8d7646', strand(f, 0.5, 1, 0.004), 0.006, 0.02, 'curb');
    const z = f.depth + 0.16,
      R = 0.118,
      cy = 3.21 - 0.5 - R - 0.03;
    const antique: Paint = (s, a, rgb) => shade(rgb, 0.7 + 0.4 * max(0, cos(a)) - 0.12 * sin(s * 90) ** 2);
    ring(m, bronze, [0, cy + R + 0.022, z - 0.004], 0.014, 0.004, 'side');
    ring(m, bronze, [0, cy, z], R, 0.015, 'front', antique, 8, 0.55);
    const at = (deg: number, r = R): Point => [r * cos((deg * PI) / 180), cy + r * sin((deg * PI) / 180), z];
    const spokes: [Point, Point][] = [
      [at(90), at(270)],
      [[0, cy, z], at(225)],
      [[0, cy, z], at(315)],
    ];
    for (const [a, b] of spokes) tube(m, bronze, [a, b], 0.012, 7, 0.55, antique);
    // Red pearls along the spokes.
    for (const [a, b] of spokes)
      for (let i = 1; i <= 4; i++) {
        const t = i / 5;
        if (abs(t - 0.5) < 0.12 && a[1] !== cy) continue;
        bead(m, '#c4474c', [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z + 0.014], 0.0115, 0.0115, 0.0115, 0.6, undefined, 10);
      }
    // Turquoise cabochons, beaded flowers, white pearls and brass leaves.
    for (const deg of [90, 198, 18]) {
      const p = at(deg);
      collet(m, bronze, [p[0], p[1], p[2] + 0.008], 0.026);
      stone(m, '#37c6de', [p[0], p[1], p[2] + 0.014], 0.026, 0.022, 0.014, 8, PI / 8, octagon, 0.9);
    }
    const flower = (p: Point) => {
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * tau;
        bead(m, '#b88aa8', [p[0] + 0.019 * sin(a), p[1] + 0.019 * cos(a), p[2] + 0.012], 0.0095, 0.0095, 0.0095, 0.62, undefined, 8);
      }
      bead(m, '#2f86c8', [p[0], p[1], p[2] + 0.016], 0.015, 0.015, 0.013, 0.8, undefined, 12);
    };
    for (const deg of [132, 52, 238, 302]) flower(at(deg));
    flower([0, cy, z + 0.002]);
    for (const deg of [160, 283]) {
      const p = at(deg);
      bead(m, '#f2eee6', [p[0], p[1], p[2] + 0.014], 0.016, 0.016, 0.015, 0.8, undefined, 12);
    }
    for (const [deg, ang] of [
      [212, 2.1],
      [338, -0.6],
      [258, -2.2],
      [175, 1.8],
    ]) {
      const p = at(deg, R + 0.006);
      leaf(m, '#8a7038', [p[0], p[1], p[2] + 0.006], 0.04, ang, 0.5);
    }
  },

  'Wooden Peace Cord': (m, f) => {
    const cord = '#1e1c1b';
    for (const off of [-0.006, 0.006]) tube(m, cord, strand(f, 0.42, 1, 0.004 + off * 0.3, -1, 1, 30).map(([x, y, z]) => [x + off * 0.4, y + off, z]), 0.0055, 6, 0.35);
    const knot = neck(f, 0.42, 0, 0.008);
    for (const u of [-0.32, 0.32]) {
      const p = neck(f, 0.42, u, 0.008);
      bead(m, cord, p, 0.013, 0.016, 0.012, 0.3, undefined, 8);
    }
    bead(m, cord, [knot[0], knot[1] - 0.004, knot[2] + 0.004], 0.016, 0.02, 0.014, 0.3, undefined, 8);
    tube(m, cord, [[0, knot[1] - 0.01, knot[2] + 0.004], [0, knot[1] - 0.035, knot[2] + 0.006]], 0.005, 6, 0.35);
    const z = f.depth + 0.16,
      R = 0.085,
      cy = knot[1] - 0.04 - R;
    const grain: Paint = (s, a, rgb) => shade(rgb, 0.78 + 0.24 * sin(s * 140 + 3 * sin(s * 31)) + 0.18 * max(0, cos(a)));
    ring(m, '#7c3d20', [0, cy, z], R, 0.021, 'front', grain, 8, 0.42);
    const at = (deg: number): Point => [R * cos((deg * PI) / 180), cy + R * sin((deg * PI) / 180), z];
    for (const [a, b] of [
      [at(90), at(270)],
      [[0, cy, z] as Point, at(225)],
      [[0, cy, z] as Point, at(315)],
    ] as [Point, Point][])
      tube(m, '#7c3d20', [a, b], 0.018, 7, 0.42, grain, 0.7);
  },

  'Painted Bead Layers': (m, f) => {
    const layers: { drop: number; w: number; r: number; colors: string[]; paint: 'bands' | 'flowers' | 'dots' }[] = [
      { drop: 0.2, w: 0.96, r: 0.021, colors: ['#c47a3a', '#b5692e'], paint: 'bands' },
      { drop: 0.27, w: 1, r: 0.029, colors: ['#3a9a5a', '#2d8a4c'], paint: 'flowers' },
      { drop: 0.35, w: 1.04, r: 0.027, colors: ['#d23a2e', '#c62f27'], paint: 'dots' },
      { drop: 0.44, w: 1.08, r: 0.029, colors: ['#eea33a', '#e57a2c'], paint: 'flowers' },
      { drop: 0.54, w: 1.12, r: 0.024, colors: ['#2f52bb', '#1e1e26'], paint: 'dots' },
    ];
    for (const [li, l] of layers.entries()) {
      const out = 0.006 + li * 0.012,
        pts = strand(f, l.drop, l.w, out, -1, 1, 60);
      tube(m, '#3a2a1e', pts, 0.003, 5, 0.3);
      const s = measure(pts),
        total = s[s.length - 1],
        start = total * 0.13,
        end = total * 0.87;
      let i = 0;
      for (let at = start; at < end; at += l.r * 2.05, i++) {
        const p = along(pts, s, at),
          color = l.colors[i % l.colors.length];
        const dark = color === '#1e1e26';
        bead(m, color, p, dark ? l.r * 0.72 : l.r, dark ? l.r * 0.72 : l.r, dark ? l.r * 0.72 : l.r * 0.9, 0.55, dark ? undefined : (a, t, rgb) => {
          if (l.paint === 'bands') return shade(rgb, 0.72 + 0.4 * (abs(sin(t * PI * 4)) > 0.85 ? 0 : 1));
          if (l.paint === 'dots') return sin(a * 6) * sin(t * PI * 5) > 0.72 ? [0.97, 0.94, 0.88] : rgb;
          const petal = sin(a * 5) * sin(t * PI * 3);
          return petal > 0.8 ? [0.98, 0.84, 0.22] : petal < -0.82 ? [0.92, 0.24, 0.24] : rgb;
        }, 12);
      }
    }
  },

  'Murano Glass Strand': (m, f) => {
    const pts = strand(f, 0.4, 1.02, 0.008, -1, 1, 60);
    tube(m, '#141418', pts, 0.003, 5, 0.4);
    const s = measure(pts),
      total = s[s.length - 1];
    const glass = ['#2441aa', '#9cc5ef', '#3157c4', '#dfe9f6', '#1b2f86', '#7fa8e0'];
    const leafy = (a: number, t: number, rgb: RGB): RGB => {
      const fleck = sin(a * 9 + t * 17) * sin(a * 4 - t * 23);
      return fleck > 0.62 ? [0.86, 0.64, 0.27] : fleck < -0.75 ? [0.72, 0.42, 0.24] : shade(rgb, 0.82 + 0.3 * sin(a * 2 + t * 5));
    };
    let at = total * 0.14,
      i = 0;
    while (at < total * 0.86) {
      const shape = i % 5,
        r = shape === 0 ? 0.029 : shape === 1 ? 0.033 : shape === 2 ? 0.026 : shape === 3 ? 0.031 : 0.027;
      const p = along(pts, s, at + r);
      const q = along(pts, s, at + r + 0.01);
      const angle = Math.atan2(q[1] - p[1], q[0] - p[0]);
      const [rx, ry, rz] = shape === 1 ? [r, r, r * 0.55] : shape === 2 ? [r * 1.5, r * 0.75, r * 0.7] : shape === 3 ? [r * 1.25, r * 0.85, r * 0.85] : [r, r, r];
      bead(m, glass[i % glass.length], p, rx, ry, rz, 0.92, i % 2 ? leafy : (a, t, rgb) => shade(rgb, 0.8 + 0.35 * max(0, sin(a * 3 + t * 9))), 12, angle);
      at += r * (shape === 2 ? 3 : 2.3) + 0.012;
      bead(m, '#111114', along(pts, s, at - 0.006), 0.0075, 0.0075, 0.0075, 0.6, undefined, 7);
      i++;
    }
  },

  'Turquoise Fringe Bib': (m, f) => {
    const drop = 0.3,
      out = 0.008;
    for (const off of [-0.004, 0.004]) tube(m, '#1d5662', strand(f, drop, 0.98, out).map(([x, y, z]) => [x, y + off, z]), 0.0045, 6, 0.4);
    const carved: Paint = (s, a, rgb) => shade(rgb, 0.68 + 0.45 * max(0, sin(a * 4) * sin(s * 420)));
    for (let k = -6; k <= 6; k++) {
      const u = (k / 6) * 0.62,
        p = neck(f, drop, u, out + 0.004, 0.98),
        q = neck(f, drop, u + 0.04, out + 0.004, 0.98);
      const dx = q[0] - p[0],
        dy = q[1] - p[1],
        l = hypot(dx, dy);
      tube(m, brass, [[p[0] - (dx / l) * 0.017, p[1] - (dy / l) * 0.017, p[2]], [p[0] + (dx / l) * 0.017, p[1] + (dy / l) * 0.017, p[2]]], 0.0135, 8, 0.6, carved);
      // A dangle of beads and links ending in a brass drop, longest at the centre.
      const length = 0.11 + 0.22 * (1 - abs(k) / 6) ** 1.3;
      let y = p[1] - 0.016;
      const end = p[1] - length;
      let j = 0;
      while (y > end + 0.03) {
        const kind = (j + abs(k)) % 4;
        const centre = k === 0 && j === 3;
        const r = centre ? 0.03 : kind === 0 ? 0.011 : kind === 1 ? 0.013 : kind === 2 ? 0.012 : 0.006;
        tube(m, '#b8974e', [[p[0], y, p[2]], [p[0], y - 0.008, p[2]]], 0.0022, 5, metal);
        y -= 0.008 + r;
        const color = centre ? '#0f6f7a' : kind === 0 ? '#41c2b0' : kind === 1 ? '#a07e44' : kind === 2 ? '#127f86' : '#d8b25c';
        bead(m, color, [p[0], y, p[2] + 0.004], r, centre ? r * 1.35 : kind === 1 ? r * 1.25 : r, r * 0.95, kind === 1 ? 0.62 : 0.9, kind === 1 ? (a, t, rgb) => shade(rgb, 0.7 + 0.45 * max(0, cos(a * 8))) : centre ? (a, t, rgb) => (abs(sin(a + t * 9)) > 0.93 ? [0.86, 0.68, 0.3] : rgb) : undefined, 10);
        y -= r;
        j++;
      }
      stone(m, '#a88848', [p[0], end, p[2] + 0.004], 0.011, 0.022, 0.008, 8, PI, pear, 0.62);
    }
  },

  'Tibetan Silver Collar': (m, f) => {
    const drop = 0.36,
      w = 0.86,
      out = 0.012;
    const band = strand(f, drop, w, out, -0.62, 0.62, 30);
    tube(m, silver, band, 0.02, 10, metal, (s, a, rgb) => shade(rgb, 0.75 + 0.35 * max(0, cos(a)) - 0.15 * (sin(s * 240) > 0.6 ? 1 : 0)), 0.5);
    for (const edge of [-1, 1]) tube(m, silver, band.map(([x, y, z]) => [x, y + edge * 0.019, z + 0.004]), 0.0035, 6, metal + 0.1);
    for (let k = 0; k < 9; k++) {
      const u = -0.54 + (1.08 * k) / 8,
        p = neck(f, drop, u, out + 0.016, w);
      ring(m, silver, p, 0.021, 0.0042, 'front', (s, a, rgb) => shade(rgb, 0.8 + 0.3 * max(0, sin(s * 600))));
      bead(m, '#2fb9c8', [p[0], p[1], p[2] + 0.002], 0.018, 0.018, 0.007, 0.75, undefined, 12);
      bead(m, '#d9452f', [p[0], p[1], p[2] + 0.008], 0.008, 0.008, 0.005, 0.75, undefined, 10);
      if (k < 8) {
        const q = neck(f, drop, u + 0.0675, out + 0.018, w);
        bead(m, silver, q, 0.0055, 0.0055, 0.005, metal, undefined, 8);
      }
    }
    // Seed-bead strands up each side, tied with silver bars, then large round beads.
    for (const side of [-1, 1]) {
      for (let k = 0; k < 5; k++) {
        const pts = strand(f, drop, w, out, side < 0 ? -0.95 : 0.62, side < 0 ? -0.62 : 0.95, 12).map(([x, y, z]) => [x, y + (k - 2) * 0.0075, z] as Point);
        tube(m, '#2fb3a8', pts, 0.0034, 5, 0.6, (s, a, rgb) => ((s * 180) | 0) % 3 === 0 ? [0.86, 0.22, 0.24] : rgb);
      }
      for (const u of [0.7, 0.86]) {
        const p = neck(f, drop, side * u, out + 0.002, w);
        tube(m, silver, [[p[0], p[1] - 0.022, p[2] + 0.004], [p[0], p[1] + 0.022, p[2] + 0.004]], 0.006, 6);
      }
      const rounds: [string, number][] = [
        [silver, 0.017],
        ['#2fb9b0', 0.019],
        ['#e2405a', 0.018],
        [silver, 0.014],
        ['#2fb9b0', 0.017],
      ];
      const pts = strand(f, drop, w, out, side < 0 ? -1 : 0.95, side < 0 ? -0.95 : 1, 4);
      const back: Point[] = side < 0 ? [...pts].reverse() : pts;
      const s = measure(back);
      let at = 0;
      for (const [color, r] of rounds) {
        at += r;
        bead(m, color, along(back, s, at), r, r, r, color === silver ? metal : 0.75, color === silver ? (a, t, rgb) => shade(rgb, 0.75 + 0.35 * abs(sin(a * 4))) : undefined, 10);
        at += r + 0.003;
      }
    }
  },

  'Spiked Leather Choker': (m, f) => {
    const leather = '#151417';
    m.rings(
      leather,
      [
        [3.248, 0.236, 0.232],
        [3.256, 0.242, 0.238],
        [3.352, 0.236, 0.232],
        [3.36, 0.228, 0.225],
      ],
      40,
      0.32,
    );
    const onBand = (deg: number, y: number, r = 0.243): Point => [r * sin((deg * PI) / 180), y, 0.234 * cos((deg * PI) / 180) + (r - 0.243)];
    for (let deg = -110; deg <= 110; deg += 12) if (abs(deg) > 14 && abs(abs(deg) - 42) > 6) bead(m, silver, onBand(deg, 3.304), 0.0075, 0.0075, 0.006, metal + 0.15, undefined, 8);
    // An ornate silver cross at the front.
    const c = onBand(0, 3.304, 0.25);
    for (const [dx, dy] of [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
    ]) {
      tube(m, silver, [c, [c[0] + dx * 0.04, c[1] + dy * 0.04, c[2] + 0.002]], (t) => 0.0085 + 0.004 * t, 7, metal + 0.15, undefined, 0.55);
      bead(m, silver, [c[0] + dx * 0.045, c[1] + dy * 0.045, c[2] + 0.002], 0.009, 0.009, 0.006, metal + 0.15, undefined, 8);
    }
    bead(m, silver, [c[0], c[1], c[2] + 0.006], 0.012, 0.012, 0.008, metal + 0.15, undefined, 10);
    // O-rings, spikes and layered chains with beads, spike charms and a padlock.
    const rings: Point[] = [];
    for (const side of [-1, 1]) {
      const p = onBand(side * 42, 3.235, 0.248);
      ring(m, silver, [p[0], p[1], p[2]], 0.026, 0.0045, 'front', undefined, 7, metal + 0.15);
      rings.push([p[0], p[1] - 0.026, p[2]]);
      for (const deg of [70, 90]) {
        const a = onBand(side * deg, 3.304, 0.243),
          b = onBand(side * deg, 3.304, 0.29);
        m.stroke(silver, [[a[0], a[1], a[2], 0.012], [(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2, 0.007], [b[0], b[1], b[2], 0.0006]], 9, metal + 0.2);
      }
    }
    const [l, r] = rings;
    const z0 = f.depth + 0.13;
    const layer = (drop: number, out: number) => {
      const pts: Point[] = [];
      for (let i = 0; i <= 30; i++) {
        const v = -1 + i / 15,
          sag = 1 - v * v;
        pts.push([r[0] * v, l[1] - drop * sag, l[2] + (z0 + out - l[2]) * sag ** 0.6]);
      }
      return pts;
    };
    const first = layer(0.16, 0.02),
      second = layer(0.27, 0.012),
      third = layer(0.4, 0.006);
    chain(m, silver, first, 0.0055, 0.016, 'curb');
    chain(m, silver, second, 0.005, 0.014, 'cable');
    chain(m, silver, third, 0.0045, 0.013, 'curb');
    for (const i of [6, 10, 20, 24]) bead(m, '#101014', first[i], 0.016, 0.016, 0.016, 0.9, undefined, 12);
    for (const i of [8, 15, 22]) {
      const p = first[i];
      m.stroke(silver, [[p[0], p[1] - 0.008, p[2] + 0.004, 0.011], [p[0], p[1] - 0.035, p[2] + 0.006, 0.007], [p[0], p[1] - 0.062, p[2] + 0.006, 0.0006]], 9, metal + 0.2);
    }
    const lock = third[15];
    ring(m, silver, [lock[0], lock[1] - 0.022, lock[2] + 0.004], 0.016, 0.004, 'front', undefined, 7, metal + 0.15);
    bead(m, '#c9cdd2', [lock[0], lock[1] - 0.052, lock[2] + 0.006], 0.026, 0.024, 0.012, metal + 0.18, (a, t, rgb) => shade(rgb, 0.8 + 0.3 * max(0, cos(a))), 12);
    bead(m, '#2a2a2e', [lock[0], lock[1] - 0.056, lock[2] + 0.018], 0.004, 0.007, 0.002, 0.3, undefined, 6);
  },
};

// ---------------------------------------------------------------- flat parts

type Outline = (a: number) => [number, number];
const circle: Outline = (a) => [sin(a), cos(a)];
const diamondShape: Outline = (a) => {
  const k = 1 / (abs(sin(a)) + abs(cos(a)));
  return [sin(a) * k, cos(a) * k];
};
/** A flat piece facing out: a disc, or a ring when it has an inner outline. Paint gets (angle, 0 inner to 1 outer). */
function plate(m: Model, color: string, [x, y, z]: Point, outer: Outline, sx: number, sy: number, thick: number, finish = metal, paint?: (a: number, r: number, rgb: RGB) => RGB, inner?: Outline, n = 40, [R, U, N]: Frame = facingFront) {
  const rows: [number, number][] = inner
    ? [
        [0, 1],
        [1, 1],
        [1, -1],
        [0, -1],
        [0, 1],
      ]
    : [
        [0, 1],
        [1, 1],
        [1, -1],
        [0, -1],
      ];
  m.surface(
    color,
    rows.length - 1,
    (a, j) => {
      const [k, face] = rows[j];
      const [ox, oy] = k ? outer(a) : inner ? inner(a) : [0, 0];
      const lx = ox * sx,
        ly = oy * sy,
        lz = (face * thick) / 2;
      return [x + lx * R[0] + ly * U[0] + lz * N[0], y + lx * R[1] + ly * U[1] + lz * N[1], z + lx * R[2] + ly * U[2] + lz * N[2]];
    },
    n,
    finish,
    paint ? (_, a, j, rgb) => paint(a, rows[j][0], rgb as RGB) : undefined,
  );
}
/** Points around a closed outline, for rims and bezels. */
function loop(outline: Outline, [x, y, z]: Point, sx: number, sy = sx, steps = 48): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const [ox, oy] = outline((i / steps) * tau);
    pts.push([x + ox * sx, y + oy * sy, z]);
  }
  return pts;
}
const rope: Paint = (s, a, rgb) => shade(rgb, 0.7 + 0.5 * max(0, sin(2 * a + s * 700)));
function prongs(m: Model, color: string, [x, y, z]: Point, r: number, count = 4, turn = PI / 4) {
  for (let k = 0; k < count; k++) {
    const a = turn + (k / count) * tau;
    m.ball(color, x + r * sin(a), y + r * cos(a), z + r * 0.35, r * 0.2, r * 0.2, r * 0.2, 0, 6, metal + 0.1);
  }
}

// ----------------------------------------------------------------- earrings

/** Earrings hang from the lobe (or a display bar) at a, mirrored by side. */
const earringBuilders: Record<EarringName, (m: Model, a: Point, side: number) => void> = {
  'Turquoise Clover Studs': (m, [x, y, z]) => {
    const clover: Outline = (a) => {
      const k = 0.56 + 0.44 * abs(cos(2 * a)) ** 0.55;
      return [sin(a) * k, cos(a) * k];
    };
    plate(m, gold, [x, y, z], clover, 0.07, 0.07, 0.016, metal + 0.12, (a, r, rgb) => shade(rgb, 0.8 + 0.4 * r));
    plate(m, '#111113', [x, y, z + 0.009], clover, 0.054, 0.054, 0.004, 0.55);
    tube(m, gold, loop(clover, [x, y, z + 0.011], 0.054), 0.0035, 6, metal + 0.12);
    plate(m, gold, [x, y, z + 0.012], diamondShape, 0.04, 0.04, 0.006, metal + 0.12);
    stone(m, '#45c7c2', [x, y, z + 0.015], 0.032, 0.032, 0.014, 4, 0, circle, 0.82);
  },

  'Pearl Huggie Drops': (m, [x, y, z]) => {
    const R = 0.036,
      cy = y - R;
    const arc: Point[] = [];
    for (let i = 0; i <= 16; i++) {
      const phi = PI / 2 - (i / 16) * PI;
      arc.push([x, cy + R * sin(phi), z + R * cos(phi)]);
    }
    tube(m, gold, arc, (t) => 0.012 + 0.006 * sin(t * PI), 10, metal + 0.14);
    ring(m, gold, [x, cy - R - 0.008, z + 0.006], 0.009, 0.0035, 'side');
    bead(m, '#f6f1ea', [x, cy - R - 0.064, z + 0.008], 0.05, 0.05, 0.048, 0.86, (a, t, rgb) => shade(rgb, 0.9 + 0.12 * sin(a * 2 + t * 6)), 16);
  },

  'Pink Petal Drops': (m, [x, y, z]) => {
    const R = 0.03,
      cy = y - R;
    const arc: Point[] = [];
    for (let i = 0; i <= 14; i++) {
      const phi = PI / 2 - (i / 14) * PI;
      arc.push([x, cy + R * sin(phi), z + R * cos(phi)]);
    }
    tube(m, gold, arc, 0.009, 8, metal + 0.12);
    for (let i = 2; i < 14; i += 2) stone(m, diamond, [arc[i][0], arc[i][1], arc[i][2] + 0.008], 0.0045, 0.0045, 0.004, 6);
    const c: Point = [x, cy - R - 0.09, z + 0.01];
    const petal: Outline = (a) => {
      const k = 0.26 + 0.74 * abs(cos(2 * (a + PI / 4))) ** 2.2;
      return [sin(a) * k, cos(a) * k];
    };
    plate(m, '#d8578a', c, petal, 0.092, 0.092, 0.012, 0.62, (a, r, rgb) => shade(rgb, 0.78 + 0.35 * r));
    tube(m, gold, loop(petal, [c[0], c[1], c[2] + 0.004], 0.094, 0.094, 72), 0.0055, 6, metal + 0.14, rope);
    ring(m, gold, [x, cy - R - 0.004, z + 0.006], 0.008, 0.003, 'side');
    // Pavé petals point up, down and to each side.
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * tau;
      for (const [d, w] of [
        [0.016, 0],
        [0.03, 0.009],
        [0.03, -0.009],
        [0.044, 0],
        [0.056, 0],
      ]) {
        const px = d * sin(a) + w * cos(a),
          py = d * cos(a) - w * sin(a);
        stone(m, diamond, [c[0] + px, c[1] + py, c[2] + 0.009], 0.0068, 0.0068, 0.005, 6);
      }
    }
    stone(m, diamond, [c[0], c[1], c[2] + 0.011], 0.009, 0.009, 0.007, 8);
  },

  'Emerald Line Drops': (m, [x, y, z], side) => {
    let py = y;
    for (let k = 0; k < 4; k++) {
      const px = x + side * (k % 2 ? 0.004 : -0.003);
      collet(m, whiteGold, [px, py, z], 0.014);
      prongs(m, whiteGold, [px, py, z + 0.004], 0.015);
      stone(m, diamond, [px, py, z + 0.006], 0.013, 0.013, 0.01, 8);
      tube(m, whiteGold, [[px, py - 0.013, z], [px, py - 0.024, z]], 0.0025, 5);
      py -= 0.034;
    }
    const c: Point = [x, py - 0.032, z + 0.006];
    collet(m, gold, c, 0.03);
    stone(m, '#13a36a', c, 0.028, 0.042, 0.022, 12, 0, pear);
    for (const [ox, oy] of [
      [0, 1.12],
      [-0.95, -0.4],
      [0.95, -0.4],
    ])
      m.ball(gold, c[0] + ox * 0.028, c[1] + oy * 0.04, c[2] + 0.012, 0.005, 0.006, 0.005, 0, 6, metal + 0.1);
  },

  'Enamel Swirl Hoops': (m, [x, y, z], side) => {
    const enamel = ['#2c4fc8', '#f08a24', '#e23a3a', '#1f9a5a', '#3fc0e0', '#f2c230', '#c33a8a', '#141414'];
    const paint = (a: number, r: number, rgb: RGB): RGB => {
      const k = ((a / tau) * 9 + r * 2.4 + sin(a * 3) * 0.6 + 20) | 0;
      return shade(hex(enamel[k % enamel.length]), 0.9 + 0.15 * r);
    };
    const drop: Outline = (a) => {
      const [ox, oy] = pear(a + PI);
      return [ox, -oy];
    };
    plate(m, silver, [x, y - 0.03, z], drop, 0.032, 0.03, 0.01, 0.7, paint);
    tube(m, silver, loop(drop, [x, y - 0.03, z + 0.004], 0.033, 0.031), 0.003, 6, metal + 0.12);
    ring(m, silver, [x, y - 0.07, z], 0.01, 0.0035, 'side');
    const c: Point = [x, y - 0.16, z],
      hole: Outline = (a) => [0.42 * sin(a), 0.18 + 0.4 * cos(a)];
    const big: Outline = (a) => pear(a);
    plate(m, silver, c, big, 0.075, 0.085, 0.014, 0.72, (a, r, rgb) => paint(a * side, r, rgb), (a) => {
      const [hx, hy] = hole(a);
      return [hx, hy];
    }, 56);
    tube(m, silver, loop(big, [c[0], c[1], c[2] + 0.005], 0.076, 0.086, 64), 0.003, 6, metal + 0.12);
    tube(m, silver, loop(hole, [c[0], c[1], c[2] + 0.005], 0.075, 0.085, 48), 0.0028, 6, metal + 0.12);
    for (let i = 0; i < 9; i++) {
      const t = i / 9,
        a = PI * 0.9 + t * 5.5,
        r = 0.006 + t * 0.03;
      stone(m, diamond, [c[0] + side * r * sin(a), c[1] - 0.035 + r * cos(a), c[2] + 0.01], 0.0045, 0.0045, 0.004, 6);
    }
  },

  'Briolette Cascade': (m, [x, y, z], side) => {
    tube(m, gold, [[x, y + 0.02, z - 0.03], [x, y + 0.035, z - 0.005], [x, y + 0.02, z + 0.012], [x, y - 0.01, z + 0.008]], 0.0028, 5, metal + 0.1);
    bead(m, '#d0284c', [x, y - 0.02, z + 0.006], 0.008, 0.008, 0.008, 0.95, undefined, 8);
    const rings: [number, number][] = [
      [0, -0.05],
      [-0.021, -0.085],
      [0.021, -0.085],
      [0, -0.12],
      [-0.022, -0.155],
      [0.02, -0.16],
    ];
    for (const [rx, ry] of rings) ring(m, gold, [x + side * rx, y + ry, z], 0.02, 0.0022, 'front', undefined, 5, metal + 0.12);
    const drops: [number, number, number, number, string][] = [
      [-0.04, -0.09, 0.008, 0.011, '#7a4fb8'],
      [0.012, -0.1, 0.007, 0.01, '#3fd0d8'],
      [0.004, -0.138, 0.008, 0.011, '#d0284c'],
      [-0.034, -0.175, 0.018, 0.026, '#2e8fbf'],
      [0.03, -0.18, 0.017, 0.025, '#7a1628'],
      [0.006, -0.215, 0.017, 0.025, '#8cc63e'],
      [-0.004, -0.27, 0.025, 0.037, '#f2a6c6'],
    ];
    for (const [dx, dy, rx, ry, color] of drops) {
      tube(m, gold, [[x + side * dx, y + dy + ry + 0.012, z], [x + side * dx, y + dy + ry * 0.8, z + 0.002]], 0.0018, 4, metal);
      stone(m, color, [x + side * dx, y + dy, z + 0.004], rx, ry, rx * 0.8, 10, 0, pear);
    }
  },

  'Carved Leaf Drops': (m, [x, y, z], side) => {
    const carved = (a: number, t: number, rgb: RGB) => shade(rgb, 0.7 + 0.5 * max(0, sin(a)) - 0.2 * (abs(sin(t * PI * 5)) > 0.85 ? 1 : 0));
    const ruby = '#b3203f',
      sapphire = '#23389e',
      emerald = '#1a8c50';
    bead(m, sapphire, [x, y, z + 0.004], 0.014, 0.014, 0.012, 0.92, undefined, 10);
    const hoop: Point = [x, y - 0.042, z];
    ring(m, whiteGold, hoop, 0.024, 0.006, 'front', undefined, 6, metal + 0.12);
    for (let i = 0; i < 10; i++) {
      const a = PI * 0.25 + (i / 9) * PI * 1.5;
      stone(m, diamond, [hoop[0] + 0.024 * sin(a), hoop[1] + 0.024 * cos(a), hoop[2] + 0.006], 0.0042, 0.0042, 0.004, 6);
    }
    const leaves: [number, number, number, number, string][] = [
      [0.012, -0.08, 0.04, -1.2, emerald],
      [-0.026, -0.1, 0.045, -2.1, ruby],
      [0.03, -0.11, 0.038, -0.8, sapphire],
      [-0.028, -0.17, 0.05, -2.0, ruby],
      [0.026, -0.2, 0.046, -1.0, ruby],
      [-0.02, -0.235, 0.042, -2.3, sapphire],
      [0.03, -0.25, 0.034, -0.9, emerald],
      [-0.006, -0.29, 0.05, -1.65, ruby],
    ];
    for (const [dx, dy, size, angle, color] of leaves) {
      const a = side > 0 ? angle : PI - angle;
      bead(m, color, [x + side * dx + (cos(a) * size) / 2, y + dy + (sin(a) * size) / 2, z + 0.006], size / 2, size * 0.24, size * 0.14, 0.9, carved, 10, a);
    }
    bead(m, emerald, [x, y - 0.13, z + 0.008], 0.014, 0.014, 0.012, 0.9, undefined, 10);
    // A pavé spray down the middle.
    const spray: Point[] = [];
    for (let i = 0; i <= 8; i++) spray.push([x + side * 0.006 * sin(i * 0.8), y - 0.15 - i * 0.012, z + 0.008]);
    tube(m, whiteGold, spray, (t) => 0.006 - 0.003 * t, 6, metal + 0.12);
    for (let i = 1; i <= 8; i++) {
      const p = spray[i];
      for (const k of [-1, 1]) stone(m, diamond, [p[0] + k * 0.008, p[1] + 0.004, p[2] + 0.003], 0.0045, 0.0045, 0.004, 6);
    }
  },

  'Rainbow Gem Line': (m, [x, y, z]) => {
    const cushion: Outline = (a) => {
      const k = 1 / (abs(sin(a)) ** 4 + abs(cos(a)) ** 4) ** 0.25;
      return [sin(a) * k, cos(a) * k];
    };
    const gems: [string, number, number, Outline, number][] = [
      ['#8fd0ee', 0.019, 0.019, cushion, 0.9],
      ['#3e9fe0', 0.017, 0.017, circle, 0.96],
      ['#2f3d1c', 0.017, 0.017, circle, 0.96],
      ['#d9d77a', 0.015, 0.02, circle, 0.8],
      ['#e9a12c', 0.021, 0.025, circle, 0.96],
      ['#e2661a', 0.018, 0.018, circle, 0.96],
      ['#a51d2c', 0.017, 0.017, circle, 0.96],
      ['#de3d6c', 0.016, 0.016, cushion, 0.96],
      ['#e7a9d6', 0.017, 0.017, circle, 0.96],
      ['#8344b6', 0.017, 0.017, circle, 0.96],
    ];
    let py = y;
    for (const [color, rx, ry, outline, finish] of gems) {
      py -= ry + 0.004;
      tube(m, gold, loop(outline, [x, py, z + 0.002], rx + 0.004, ry + 0.004, 40), 0.0035, 6, metal + 0.12, rope);
      plate(m, gold, [x, py, z - 0.004], outline, rx + 0.004, ry + 0.004, 0.006, metal);
      stone(m, color, [x, py, z + 0.004], rx, ry, rx * 0.8, 12, 0, outline, finish);
      py -= ry + 0.008;
    }
    bead(m, gold, [x, py - 0.004, z + 0.004], 0.006, 0.009, 0.006, metal + 0.1, undefined, 8);
    bead(m, '#f5f0e8', [x, py - 0.03, z + 0.005], 0.018, 0.024, 0.017, 0.86, undefined, 12);
  },

  'Silver Rain Tassels': (m, [x, y, z]) => {
    tube(m, silver, [[x - 0.014, y + 0.008, z - 0.004], [x - 0.006, y - 0.02, z + 0.004], [x, y - 0.046, z + 0.008], [x + 0.006, y - 0.02, z + 0.004], [x + 0.014, y + 0.008, z - 0.004]], 0.0045, 7, metal + 0.15);
    for (let k = 0; k < 7; k++) {
      const dx = (k - 3) * 0.01,
        length = 0.26 + 0.12 * (1 - abs(k - 3) / 3) - (k % 2) * 0.03;
      const pts: Point[] = [];
      for (let i = 0; i <= 12; i++) pts.push([x + dx * (0.3 + (i / 12) * 0.7), y - 0.046 - (length * i) / 12, z + 0.006 - 0.004 * (k % 2)]);
      chain(m, silver, pts, 0.0026, 0.008, 'cable');
      for (let i = 2; i <= 12; i += 2) bead(m, silver, pts[i], 0.0055, 0.0055, 0.0055, metal + 0.18, undefined, 6);
    }
  },

  'Amethyst Moon Chandeliers': (m, [x, y, z], side) => {
    const bronze = '#8d6f3a',
      lilac = '#c7aee8',
      navy = '#1b2152',
      ab = '#e8e2f4';
    tube(m, bronze, [[x, y + 0.02, z - 0.03], [x, y + 0.035, z - 0.004], [x, y + 0.018, z + 0.012], [x, y - 0.006, z + 0.006]], 0.0028, 5, metal);
    bead(m, lilac, [x, y - 0.022, z + 0.006], 0.014, 0.012, 0.012, 0.95, undefined, 8);
    const c: Point = [x, y - 0.1, z];
    const filigree = (a: number, r: number, rgb: RGB) => shade(rgb, sin(a * 18) * sin(r * 14) > 0.35 ? 0.38 : 0.95 + 0.2 * r);
    plate(m, bronze, c, circle, 0.064, 0.064, 0.007, 0.62, filigree, (a) => [0.66 * sin(a), 0.2 + 0.66 * cos(a)], 56);
    for (let i = 0; i < 24; i++) {
      const a = PI / 2 + (i / 23) * PI * 1.0 + PI / 2;
      m.ball(bronze, c[0] + 0.068 * sin(a), c[1] + 0.068 * cos(a), c[2] + 0.002, 0.004, 0.004, 0.004, 0, 6, metal);
    }
    m.ball(bronze, c[0], c[1] + 0.038, c[2] + 0.004, 0.007, 0.006, 0.006, 0, 8, metal);
    stone(m, ab, [c[0], c[1] + 0.008, c[2] + 0.004], 0.016, 0.024, 0.014, 10, 0, pear);
    for (let k = 0; k < 7; k++) {
      const a = PI * 0.62 + (k / 6) * PI * 0.76,
        px = c[0] + 0.062 * sin(a),
        top = c[1] + 0.062 * cos(a) - 0.006;
      const long = k === 2 || k === 4;
      let py = top;
      for (const [color, r] of [
        [lilac, 0.007],
        [navy, 0.008],
        [lilac, 0.006],
      ] as const) {
        tube(m, bronze, [[px, py, z], [px, py - 0.006, z]], 0.0018, 4, metal);
        py -= 0.006 + r;
        bead(m, color, [px, py, z + 0.003], r, r, r, 0.95, undefined, 8);
        py -= r;
      }
      if (long) {
        m.ball(bronze, px, py - 0.008, z + 0.002, 0.008, 0.007, 0.007, 0, 8, metal);
        stone(m, '#6c42a4', [px, py - 0.05, z + 0.004], 0.013, 0.042, 0.012, 6, PI, (a) => {
          const [ox, oy] = circle(a);
          return [ox, oy > 0 ? oy : oy * (1 + 0.6 * (-oy) ** 6)];
        });
        tube(m, bronze, Array.from({ length: 12 }, (_, i) => [px + 0.014 * sin(i * 1.4), py - 0.012 - i * 0.003, z + 0.006 + 0.004 * cos(i * 1.4)] as Point), 0.0018, 4, metal);
      } else {
        m.ball(bronze, px, py - 0.006, z + 0.002, 0.007, 0.006, 0.006, 0, 8, metal);
        stone(m, ab, [px, py - 0.026, z + 0.004], 0.012, 0.018, 0.011, 10, PI, pear);
      }
    }
  },

  'Mandala Fringe Hoops': (m, [x, y, z]) => {
    const g = '#d2a246';
    tube(m, g, Array.from({ length: 13 }, (_, i) => {
      const a = -PI * 0.55 + (i / 12) * PI * 1.1;
      return [x + 0.03 * sin(a), y + 0.01 + 0.03 * cos(a), z - 0.006] as Point;
    }), 0.0035, 6, metal + 0.1);
    const c: Point = [x, y - 0.1, z];
    const lace = (a: number, r: number, rgb: RGB) => shade(rgb, sin(a * 16 + r * 6) * sin(r * 20) > 0.3 ? 0.34 : 0.95 + 0.15 * r);
    plate(m, g, c, circle, 0.085, 0.085, 0.006, 0.66, lace, (a) => [0.28 * sin(a), 0.28 * cos(a)], 64);
    for (const r of [0.024, 0.05, 0.085]) ring(m, g, [c[0], c[1], c[2] + 0.004], r, 0.0028, 'front', undefined, 5, metal + 0.1);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * tau;
      m.ball(g, c[0] + 0.068 * sin(a), c[1] + 0.068 * cos(a), c[2] + 0.005, 0.004, 0.004, 0.003, 0, 6, metal + 0.1);
    }
    // A lower crescent with a beaded fringe and a centre point.
    const low: Point[] = Array.from({ length: 21 }, (_, i) => {
      const a = PI / 2 + (i / 20) * PI;
      return [c[0] + 0.104 * sin(a), c[1] - 0.012 + 0.1 * cos(a), c[2]] as Point;
    });
    tube(m, g, low, 0.0042, 6, metal + 0.1, rope);
    for (let i = 1; i < 20; i++) {
      const p = low[i];
      const len = i === 10 ? 0 : 0.018;
      if (!len) continue;
      tube(m, g, [p, [p[0], p[1] - len, p[2]]], 0.0016, 4, metal);
      m.ball(g, p[0], p[1] - len - 0.004, p[2], 0.0045, 0.006, 0.0045, 0, 6, metal + 0.1);
    }
    const tip = low[10];
    stone(m, g, [tip[0], tip[1] - 0.018, tip[2] + 0.002], 0.016, 0.02, 0.006, 3, PI, circle, metal + 0.1);
  },
};

// ---------------------------------------------------------------- bracelets

/** Bracelets ring a vertical wrist: centre c, radius R; the front faces +z. */
type Wrist = { c: Point; R: number };
const around = ({ c, R }: Wrist, a: number, dy = 0, dr = 0): Point => [c[0] + (R + dr) * cos(a), c[1] + dy, c[2] + (R + dr) * sin(a)];
const facing = (a: number): Frame => [
  [sin(a), 0, -cos(a)],
  [0, 1, 0],
  [cos(a), 0, sin(a)],
];
function inFrame(p: Point, [R, U, N]: Frame, [lx, ly, lz]: Point): Point {
  return [p[0] + lx * R[0] + ly * U[0] + lz * N[0], p[1] + lx * R[1] + ly * U[1] + lz * N[1], p[2] + lx * R[2] + ly * U[2] + lz * N[2]];
}
/**
 * A strand of beads as one tube whose radius swells for each bead: cheap enough
 * for stacks. profile 'round' or 'disc'; colour(i) picks each bead's colour.
 */
function strandRing(m: Model, w: Wrist, dy: number, r: number, count: number, colour: (i: number) => string, profile: 'round' | 'disc' = 'round', finish = 0.6, dr = 0, from = 0, to = tau, sides = 8) {
  const rows = Math.round(count * ((to - from) / tau)) * 4;
  const pts: Point[] = [];
  for (let i = 0; i <= rows; i++) pts.push(around(w, from + ((to - from) * i) / rows, dy, dr));
  const per = rows / max(1, Math.round(count * ((to - from) / tau)));
  const colours = Array.from({ length: count + 1 }, (_, i) => hex(colour(i)));
  let row = 0;
  tube(
    m,
    '#ffffff',
    pts,
    (t) => {
      const u = (t * rows) / per;
      const f = u - Math.floor(u);
      return profile === 'round' ? r * (0.32 + 0.68 * Math.sqrt(max(0, 1 - (2 * f - 1) ** 2))) : r * (f < 0.12 || f > 0.88 ? 0.7 : 1);
    },
    sides,
    finish,
    (s, a) => {
      void s;
      const i = Math.floor(row++ / sides / per);
      const k = ((i % count) + count) % count;
      return shade(colours[k], 0.82 + 0.3 * max(0, cos(a)));
    },
  );
}

const braceletBuilders: Record<BraceletName, (m: Model, w: Wrist) => void> = {
  'Lapis Heishi Bracelet': (m, w) => {
    const lapis: Paint = (s, a, rgb) => (sin(s * 900 + a * 7) > 0.93 ? [0.86, 0.68, 0.3] : shade(rgb, 0.8 + 0.3 * sin(s * 300 + a * 3)));
    const count = 46;
    for (let i = 0; i < count; i++) {
      const a = PI / 2 + 0.38 + (i / count) * (tau - 0.76),
        p = around(w, a),
        t: Point = [-sin(a), 0, cos(a)];
      const spacer = i % 7 === 3;
      const half = spacer ? 0.0035 : 0.011;
      tube(m, spacer ? silver : '#22398f', [[p[0] - t[0] * half, p[1], p[2] - t[2] * half], [p[0] + t[0] * half, p[1], p[2] + t[2] * half]], spacer ? 0.03 : 0.026, 10, spacer ? metal + 0.1 : 0.75, spacer ? undefined : lapis);
    }
    const a0 = PI / 2 - 0.36,
      a1 = PI / 2 + 0.36;
    const clasp: Point[] = Array.from({ length: 9 }, (_, i) => around(w, a0 + ((a1 - a0) * i) / 8, 0, 0.004));
    tube(m, silver, clasp, 0.029, 12, metal + 0.12, (s, a, rgb) => shade(rgb, 0.72 + 0.42 * max(0, cos(a)) - 0.25 * (abs(sin(s * 260)) > 0.9 ? 1 : 0)));
    for (const a of [a0, a1]) {
      const p = around(w, a, 0, 0.004),
        t: Point = [-sin(a), 0, cos(a)];
      tube(m, silver, [[p[0] - t[0] * 0.004, p[1], p[2] - t[2] * 0.004], [p[0] + t[0] * 0.004, p[1], p[2] + t[2] * 0.004]], 0.033, 12, metal + 0.15);
    }
  },

  'Garden Charm Stack': (m, w) => {
    const strands: [string[], number][] = [
      [['#ec6f92', '#f08aa6', '#e65c84'], 0.0125],
      [['#7a2340', '#9a2c4e', '#d6aa4c'], 0.012],
      [['#f08aa6', '#d6aa4c', '#ec6f92'], 0.012],
      [['#7cc89c', '#5fb184', '#8a8a5a'], 0.0125],
      [['#8a7a5a', '#c6a07a', '#d6aa4c'], 0.012],
    ];
    strands.forEach(([colours, r], k) => {
      strandRing(m, w, -0.06 + k * 0.03, r, 52, (i) => colours[i % 3 === 2 && k % 2 ? 2 : i % 2], 'round', colours.includes('#d6aa4c') ? 0.7 : 0.9, 0.002 * k);
    });
    // Gold charms on the front: a dragonfly, a bee and a flower.
    const fly = around(w, PI / 2 - 0.42, 0, 0.032),
      bee = around(w, PI / 2 + 0.05, 0.02, 0.034),
      flower = around(w, PI / 2 + 0.48, -0.025, 0.032);
    tube(m, gold, [[fly[0], fly[1] + 0.03, fly[2]], [fly[0], fly[1] - 0.034, fly[2] + 0.002]], (t) => 0.005 - 0.003 * t, 7, metal + 0.12);
    m.ball(gold, fly[0], fly[1] + 0.034, fly[2] + 0.002, 0.007, 0.007, 0.006, 0, 8, metal + 0.12);
    for (const [dx, dy, ang] of [
      [-1, 0.016, 2.9],
      [-1, 0.004, 3.4],
      [1, 0.016, 0.24],
      [1, 0.004, -0.26],
    ])
      leaf(m, gold, [fly[0], fly[1] + dy, fly[2] + 0.002], 0.034, dx < 0 ? ang : ang);
    bead(m, gold, bee, 0.011, 0.016, 0.01, metal + 0.12, (a, t, rgb) => shade(rgb, abs(sin(t * PI * 4)) > 0.8 ? 0.55 : 1.05), 10);
    for (const s of [-1, 1]) leaf(m, gold, [bee[0], bee[1] + 0.004, bee[2] + 0.004], 0.022, s > 0 ? 0.5 : PI - 0.5);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * tau;
      m.ball(gold, flower[0] + 0.011 * sin(a), flower[1] + 0.011 * cos(a), flower[2], 0.008, 0.008, 0.004, 0, 8, metal + 0.12);
    }
    m.ball('#ec6f92', flower[0], flower[1], flower[2] + 0.004, 0.005, 0.005, 0.004, 0, 8, 0.9);
  },

  'Love Letter Stack': (m, w) => {
    strandRing(m, w, -0.075, 0.016, 34, () => '#d8ad4e', 'round', metal + 0.12, 0.004);
    strandRing(m, w, -0.04, 0.017, 60, (i) => (i % 9 === 4 ? '#d8ad4e' : i % 9 === 5 ? '#f2f2ee' : '#93a7b9'), 'disc', 0.4, 0.004);
    strandRing(m, w, -0.006, 0.013, 44, (i) => (i % 2 ? '#eef2f5' : '#e4eaee'), 'round', 0.92, 0.002);
    strandRing(m, w, 0.026, 0.017, 60, (i) => (i % 11 === 5 ? '#d8ad4e' : i % 3 === 0 ? '#f2f2ee' : '#c2c4c4'), 'disc', 0.4, 0.004);
    strandRing(m, w, 0.06, 0.016, 60, (i) => (i % 2 ? '#93a7b9' : '#dfe6ec'), 'disc', 0.4, 0.004);
    // LOVE letter beads and a heart across the front of the lower strands, and a gold cross.
    const letters: string[] = ['L', 'O', 'V', 'E'];
    letters.forEach((ch, i) => {
      const a = PI / 2 - 0.27 + i * 0.18,
        p = around(w, a, 0.06, 0.012),
        f = facing(a);
      bead(m, '#f4f4f0', p, 0.02, 0.02, 0.014, 0.4, undefined, 12);
      const at = (lx: number, ly: number) => inFrame(p, f, [lx, ly, 0.0145]);
      const strokes: [number, number][][] =
        ch === 'L'
          ? [
              [
                [-0.006, 0.01],
                [-0.006, -0.009],
                [0.007, -0.009],
              ],
            ]
          : ch === 'V'
            ? [
                [
                  [-0.008, 0.01],
                  [0, -0.01],
                  [0.008, 0.01],
                ],
              ]
            : ch === 'E'
              ? [
                  [
                    [0.007, 0.01],
                    [-0.006, 0.01],
                    [-0.006, -0.01],
                    [0.007, -0.01],
                  ],
                  [
                    [-0.006, 0],
                    [0.005, 0],
                  ],
                ]
              : [Array.from({ length: 13 }, (_, k) => [0.008 * sin((k / 12) * tau), 0.01 * cos((k / 12) * tau)] as [number, number])];
      for (const path of strokes) tube(m, gold, path.map(([lx, ly]) => at(lx, ly)), 0.0022, 5, metal + 0.12);
    });
    const hp = around(w, PI / 2 + 0.5, -0.04, 0.014),
      hf = facing(PI / 2 + 0.5);
    bead(m, '#f4f4f0', hp, 0.019, 0.019, 0.013, 0.4, undefined, 12);
    tube(m, gold, Array.from({ length: 17 }, (_, k) => {
      const t = (k / 16) * tau;
      return inFrame(hp, hf, [16 * sin(t) ** 3 * 0.0006, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) * 0.0006, 0.014]);
    }), 0.0018, 5, metal + 0.12);
    const cp = around(w, PI / 2 + 0.6, 0.03, 0.028),
      cf = facing(PI / 2 + 0.6);
    tube(m, gold, [inFrame(cp, cf, [0, 0.014, 0]), inFrame(cp, cf, [0, -0.03, 0])], 0.0045, 6, metal + 0.15);
    tube(m, gold, [inFrame(cp, cf, [-0.012, -0.002, 0]), inFrame(cp, cf, [0.012, -0.002, 0])], 0.0045, 6, metal + 0.15);
  },

  'Big Bead Stack': (m, w) => {
    const strands: [string, number, number?][] = [
      ['#a9432d', 0.6],
      ['#d6aa4c', metal + 0.15],
      ['#5c3424', 0.5],
      ['#62c7d8', 0.7],
      ['#1f7a4c', 0.75],
      ['#ece6e8', 0.85],
      ['#d4d7dc', metal + 0.18],
    ];
    strands.forEach(([colour, finish], k) => {
      const r = 0.026;
      strandRing(m, w, -0.17 + k * 0.054, r, 24, (i) => (colour === '#1f7a4c' && i % 2 ? '#26905a' : colour === '#5c3424' && i % 3 === 0 ? '#6e4030' : colour), 'round', finish, 0.016 + k * 0.004, 0, tau, 10);
    });
  },

  'Diamond Tennis Bracelet': (m, w) => {
    const count = 38;
    tube(m, gold, Array.from({ length: 65 }, (_, i) => around(w, (i / 64) * tau, 0, -0.004)), 0.007, 6, metal);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * tau;
      if (abs(((a - (3 * PI) / 2 + tau) % tau) - 0) < 0.12) continue;
      const p = around(w, a, 0, 0.006),
        f = facing(a);
      plate(m, gold, p, circle, 0.017, 0.017, 0.01, metal + 0.1, undefined, undefined, 12, f);
      stone(m, diamond, inFrame(p, f, [0, 0, 0.005]), 0.0155, 0.0155, 0.012, 8, 0, circle, gem, f);
      for (let k = 0; k < 4; k++) {
        const b = PI / 4 + (k / 4) * tau;
        const q = inFrame(p, f, [0.016 * sin(b), 0.016 * cos(b), 0.01]);
        m.ball(gold, q[0], q[1], q[2], 0.0035, 0.0035, 0.0035, 0, 6, metal + 0.12);
      }
    }
    const back = around(w, (3 * PI) / 2, 0, 0.004);
    m.ball(gold, back[0], back[1], back[2], 0.028, 0.02, 0.012, 0, 10, metal + 0.12);
  },

  'Amethyst Leaf Cuff': (m, w) => {
    const from = -PI / 2 + 0.55,
      to = (3 * PI) / 2 - 0.55,
      rows = 48;
    m.surface(
      silver,
      rows,
      (t, j) => {
        const a = from + ((to - from) * j) / rows,
          p = around(w, a, 0, 0.006),
          n: Point = [cos(a), 0, sin(a)];
        const h = 0.046 - 0.012 * abs(sin(((j / rows) * PI - PI / 2) * 0.5)) * 0;
        return [p[0] + n[0] * 0.007 * cos(t), p[1] + h * sin(t), p[2] + n[2] * 0.007 * cos(t)];
      },
      14,
      metal,
      (_, t, j, rgb) => shade(rgb as RGB, 0.72 + 0.35 * max(0, cos(t)) - 0.28 * (sin(j * 2.3) * sin(t * 6) > 0.55 ? 1 : 0)),
    );
    for (const dy of [-0.045, 0.045]) tube(m, silver, Array.from({ length: rows + 1 }, (_, j) => around(w, from + ((to - from) * j) / rows, dy, 0.008)), 0.004, 6, metal + 0.1, (s, a, rgb) => shade(rgb, 0.7 + 0.5 * max(0, sin(s * 600))));
    const leafShape: Outline = (a) => {
      const [ox, oy] = circle(a);
      return [ox * 0.36 * (1 - 0.3 * oy * oy), oy];
    };
    for (let k = -5; k <= 5; k++) {
      if (abs(k) < 1) continue;
      const a = PI / 2 + k * 0.16,
        p = around(w, a, (k % 2 ? 0.014 : -0.014) * 1, 0.013),
        f = facing(a);
      const tilt = (k > 0 ? -1 : 1) * (0.9 + 0.2 * (k % 2));
      const rot: Frame = [
        [f[0][0] * cos(tilt) + f[1][0] * sin(tilt), f[1][1] * sin(tilt), f[0][2] * cos(tilt) + f[1][2] * sin(tilt)],
        [-f[0][0] * sin(tilt) + f[1][0] * cos(tilt), f[1][1] * cos(tilt), -f[0][2] * sin(tilt) + f[1][2] * cos(tilt)],
        f[2],
      ];
      stone(m, gold, p, 0.026, 0.026, 0.006, 10, 0, leafShape, metal + 0.12, rot);
    }
    const c = around(w, PI / 2, 0, 0.022),
      f = facing(PI / 2);
    plate(m, gold, c, circle, 0.05, 0.042, 0.014, metal + 0.12, undefined, undefined, 28, f);
    for (let k = 0; k < 8; k++) {
      const b = (k / 8) * tau + PI / 8;
      const q = inFrame(c, f, [0.046 * sin(b), 0.039 * cos(b), 0.012]);
      m.ball(gold, q[0], q[1], q[2], 0.006, 0.006, 0.006, 0, 6, metal + 0.12);
    }
    stone(m, '#6b2fb2', inFrame(c, f, [0, 0, 0.008]), 0.042, 0.035, 0.026, 14, 0, circle, gem, f);
    for (const [da, colour] of [
      [0.42, '#c41f46'],
      [-0.42, '#c41f46'],
      [0.3, '#18a35a'],
      [-0.3, '#18a35a'],
    ] as const) {
      const a = PI / 2 + da,
        p = around(w, a, da > 0 === colour.startsWith('#c') ? 0.02 : -0.02, 0.016),
        g = facing(a);
      plate(m, gold, p, circle, 0.01, 0.01, 0.006, metal + 0.1, undefined, undefined, 10, g);
      stone(m, colour, inFrame(p, g, [0, 0, 0.004]), 0.008, 0.008, 0.007, 8, 0, circle, gem, g);
    }
  },

  'Peace Wood Wrap': (m, w) => {
    const wood = (i: number) => (i % 4 === 0 ? '#8f4f26' : i % 3 === 0 ? '#a86234' : '#9a5a2e');
    strandRing(m, w, -0.042, 0.017, 34, wood, 'round', 0.45, 0.012);
    strandRing(m, w, 0.042, 0.017, 34, wood, 'round', 0.45, 0.012);
    strandRing(m, w, 0, 0.017, 34, wood, 'round', 0.45, 0.014, PI / 2 + 0.62, PI / 2 + tau - 0.62);
    // The front: coloured rondelles either side of a turquoise peace sign, and a sun charm.
    const front = ['#f0e6c8', '#c83a2a', '#2f5f86', '#3aa34a', '#f0e6c8'];
    front.forEach((colour, i) => {
      for (const s of [-1, 1]) {
        const a = PI / 2 + s * (0.2 + i * 0.09),
          p = around(w, a, 0, 0.016);
        const t: Point = [-sin(a), 0, cos(a)];
        tube(m, colour, [[p[0] - t[0] * 0.008, p[1], p[2] - t[2] * 0.008], [p[0] + t[0] * 0.008, p[1], p[2] + t[2] * 0.008]], 0.021, 10, 0.45);
      }
    });
    const c = around(w, PI / 2, 0, 0.026),
      f = facing(PI / 2);
    const turq = '#3fc0c8',
      R = 0.036;
    const stoneTex: Paint = (s, a, rgb) => shade(rgb, 0.8 + 0.3 * max(0, cos(a)) - 0.12 * (sin(s * 500) > 0.8 ? 1 : 0));
    tube(m, turq, Array.from({ length: 29 }, (_, i) => inFrame(c, f, [R * sin((i / 28) * tau), R * cos((i / 28) * tau), 0])), 0.009, 8, 0.6, stoneTex, 0.6);
    const pt = (deg: number): Point => inFrame(c, f, [R * cos((deg * PI) / 180), R * sin((deg * PI) / 180), 0]);
    for (const [a, b] of [
      [pt(90), pt(270)],
      [c, pt(225)],
      [c, pt(315)],
    ] as [Point, Point][])
      tube(m, turq, [a, b], 0.0075, 8, 0.6, stoneTex, 0.6);
    const sun = around(w, PI / 2, -0.075, 0.03);
    tube(m, silver, [around(w, PI / 2, -0.022, 0.03), [sun[0], sun[1] + 0.024, sun[2]]], 0.0025, 5, metal);
    const star: Outline = (a) => {
      const k = 0.62 + 0.38 * (abs(cos(4 * a)) ** 3 > 0.5 ? 1 : abs(cos(4 * a)) ** 3 * 2);
      return [sin(a) * k, cos(a) * k];
    };
    plate(m, silver, sun, star, 0.024, 0.024, 0.005, metal + 0.12, (a, r, rgb) => (r < 0.5 && abs(sin(a * 2)) < 0.4 ? [0.25, 0.25, 0.28] : rgb), undefined, 48);
    const button = around(w, (3 * PI) / 2, 0, 0.012);
    m.ball('#a8803c', button[0], button[1], button[2], 0.016, 0.016, 0.006, 0, 10, metal);
  },

  'Ember Seed Coil': (m, w) => {
    const turns = 3.3,
      rows = 600;
    const pts: Point[] = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows,
        a = PI / 2 + t * turns * tau;
      pts.push(around(w, a, -0.07 + t * 0.16, 0.012 + 0.004 * sin(t * 9)));
    }
    const seeds = ['#d8382a', '#ef6a2a', '#d8382a', '#5a2414', '#6e6430', '#ef6a2a'];
    let row = 0;
    const sides = 6,
      perBead = 2;
    tube(
      m,
      '#ffffff',
      pts,
      (t) => 0.0105 * (0.55 + 0.45 * abs(sin(t * rows * (PI / perBead)))),
      sides,
      0.7,
      (s, a) => {
        void s;
        const bead = Math.floor(row++ / sides / perBead);
        return shade(hex(seeds[Math.floor(bead / 7) % seeds.length]), 0.8 + 0.3 * max(0, cos(a)));
      },
    );
    const glass: [string, number, number, number][] = [
      ['#c98a1a', 0.016, 0.012, 0.95],
      ['#c06a72', 0.015, 0.015, 0.7],
      ['#c8202a', 0.017, 0.007, 0.92],
      ['#5a2414', 0.014, 0.014, 0.9],
    ];
    for (let k = 0; k < 16; k++) {
      const p = pts[Math.round(((k + 0.5) / 16) * rows)],
        [colour, rx, rz, finish] = glass[k % glass.length];
      bead(m, colour, p, rx, rx * (colour === '#c06a72' ? 1.25 : 1), rz, finish, undefined, 10);
    }
  },
};

// ------------------------------------------------------------------ public

/** Draw the worn necklace, if any, on the avatar's neckline. */
export function jewel(m: Model, l: Look, fit: Fit) {
  const name = l.jewel;
  if (!name || name === 'None') return;
  necklaces[name as NecklaceName]?.(m, fit);
}
/** True when a Gamepal earring replaces the studio earrings; draws it at the lobe. */
export function earJewel(m: Model, l: Look, ex: number) {
  const name = l.earJewel;
  if (!name || name === 'None') return false;
  const start = m.vertices.length;
  earringBuilders[name as EarringName]?.(m, [ex, -0.3, 0.112], Math.sign(ex) || 1);
  // The cartoon head is large, so earrings are drawn bigger to read at its scale.
  const k = 1.75,
    s = m.scale,
    ax = ex * s,
    ay = m.offset + -0.3 * s,
    az = 0.112 * s,
    v = m.vertices;
  for (let i = start; i < v.length; i += 11) {
    v[i] = ax + (v[i] - ax) * k;
    v[i + 1] = ay + (v[i + 1] - ay) * k;
    v[i + 2] = az + (v[i + 2] - az) * k;
  }
  return true;
}
/** Gamepal bracelets go on one wrist (d > 0). True when drawn there. */
export function wristJewel(m: Model, l: Look, x: number, r: number, d: number) {
  const name = l.wristJewel;
  if (!name || name === 'None' || d < 0) return false;
  braceletBuilders[name as BraceletName]?.(m, { c: [x, 1.87, 0.082], R: r * 1.12 });
  return true;
}

const velvetBlack = '#17161a';
function base(m: Model) {
  m.rings(velvetBlack, [
    [2.3, 0.001, 0.001],
    [2.3, 0.26, 0.2],
    [2.34, 0.25, 0.19],
    [2.345, 0.001, 0.001],
  ], 32, 0.06);
  m.rings('#c99a45', [
    [2.29, 0.265, 0.205],
    [2.31, 0.265, 0.205],
  ], 32, 0.7);
}
/** The display for one piece: a velvet bust, an earring bar or a wrist form. */
export function jewelDisplay(name: JewelName) {
  const kind = jewelKind(name);
  const m = new Model();
  if (kind === 'Earrings') {
    base(m);
    m.rings(velvetBlack, [
      [2.34, 0.028, 0.028, -0.04],
      [2.95, 0.024, 0.024, -0.04],
    ], 16, 0.08);
    m.stroke(velvetBlack, [
      [-0.2, 2.95, -0.04, 0.024],
      [0.2, 2.95, -0.04, 0.024],
    ], 12, 0.08);
    for (const s of [-1, 1]) earringBuilders[name as EarringName](m, [s * 0.12, 2.92, 0.0], s);
  } else if (kind === 'Bracelet') {
    base(m);
    m.rings(velvetBlack, [
      [2.34, 0.17, 0.17],
      [2.62, 0.158, 0.158],
      [2.86, 0.15, 0.15],
      [2.88, 0.12, 0.12],
      [2.885, 0.001, 0.001],
    ], 36, 0.08);
    braceletBuilders[name as BraceletName](m, { c: [0, 2.62, 0], R: 0.188 });
  } else {
    m.rings(
      velvetBlack,
      [
        [2.3, 0.001, 0.001],
        [2.3, 0.52, 0.28],
        [2.42, 0.58, 0.31],
        [2.62, 0.62, 0.34],
        [2.84, 0.62, 0.36],
        [2.98, 0.56, 0.33],
        [3.08, 0.44, 0.29],
        [3.15, 0.3, 0.25],
        [3.22, 0.215, 0.205],
        [3.5, 0.195, 0.19],
        [3.6, 0.2, 0.195],
        [3.62, 0.17, 0.17],
        [3.625, 0.001, 0.001],
      ],
      40,
      0.06,
    );
    m.rings('#c99a45', [
      [2.29, 0.525, 0.285],
      [2.31, 0.525, 0.285],
    ], 40, 0.7);
    necklaces[name as NecklaceName](m, { depth: 0.3 });
  }
  return m;
}
