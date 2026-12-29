// Gamepal Jewellery necklaces, after the owner's photos. Each piece is built
// on the avatar's neckline (the same curve the studio necklaces use), so it
// fits every body and outfit. Gems use a high finish (0.9 and above) so the
// shop's shader makes them sparkle; metals sit around 0.7.
import type { JewelName } from '../pasal/catalog';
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
function stone(m: Model, color: string, [x, y, z]: Point, rx: number, ry = rx, d = rx * 0.7, sides = 10, turn = 0, outline: (a: number) => [number, number] = (a) => [sin(a), cos(a)], finish = gem) {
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
      return [x + ox * rx * k, y + oy * ry * k, z + dz];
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

const builders: Record<JewelName, (m: Model, f: Fit) => void> = {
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

/** Draw the worn jewellery piece, if any, on the avatar's neckline. */
export function jewel(m: Model, l: Look, fit: Fit) {
  const name = l.jewel;
  if (!name || name === 'None') return;
  builders[name as JewelName]?.(m, fit);
}

/** A velvet display bust wearing one piece, for the shop's cases and close-ups. */
export function jewelBust(name: JewelName) {
  const m = new Model();
  const velvet = '#17161a';
  m.rings(
    velvet,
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
  builders[name](m, { depth: 0.3 });
  return m;
}
