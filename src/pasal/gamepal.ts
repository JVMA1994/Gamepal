// Gamepal Clothing, the boutique on Durbar Marg by the statue. One floor after
// the owner's reference: wine walls with gold mouldings, framed paintings,
// crystal chandeliers over a red rug, terracotta urns, and stepped platforms
// with women's sets on the left and men's on the right.
import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { garments, type GarmentName } from './catalog';
import { letters, type Display, type Store } from './room';

const bounds = { left: -8, right: 8, back: -16, front: 2, height: 4.6 };
const door = { half: 1.3 };
const spawn = { x: 0, z: 0.2, yaw: Math.PI };
const keeper = { x: 0.9, z: -14.9, yaw: 0 };
const counter = { x: 0, z: -14, w: 3.8, d: 0.9, h: 1.0 };
const ottoman = { x: 0, z: -7.4, r: 0.85 };
const urns = [
  { x: -6.9, z: 0.9 },
  { x: 6.9, z: 0.9 },
];
// Platforms run along each side wall: a low step by the aisle, a high step behind.
const edge = 4.6,
  split = 5.95,
  low = 0.24,
  high = 0.52;
const platforms = [
  { from: -0.9, to: -4.9 },
  { from: -5.5, to: -9.5 },
  { from: -10.1, to: -13.9 },
];

function place(who: 'Women' | 'Men', counts: number[]) {
  const side = who === 'Women' ? -1 : 1;
  const sets = garments.filter((g) => g.store === 'Gamepal' && g.who === who);
  const out: Display[] = [];
  let k = 0;
  platforms.forEach((p, i) => {
    const n = counts[i];
    for (let j = 0; j < n; j++) {
      const upper = j % 2 === 1;
      const z = p.from + ((p.to - p.from) * (j + 0.5)) / n;
      out.push({
        kind: 'garment',
        name: sets[k++].name as GarmentName,
        x: side * (upper ? 6.85 : 5.25),
        z,
        yaw: -side * (Math.PI / 2 - 0.3),
        y: upper ? high : low,
      });
    }
  });
  return out;
}
const displays = [...place('Women', [4, 3, 3]), ...place('Men', [3, 3, 2])];

function nearest(x: number, z: number) {
  let best = -1,
    dist = Infinity;
  displays.forEach((d, i) => {
    if (Math.sign(d.x) !== Math.sign(x) || Math.abs(d.x - x) > 4.2) return;
    // Along the platform the browse spot is mostly set by z, so the high row is reachable from the aisle.
    const r = Math.hypot((d.x - x) * 0.15, d.z - z);
    if (r < 1.1 && r < dist) {
      best = i;
      dist = r;
    }
  });
  return best;
}

function clear(x: number, z: number) {
  return (
    x > bounds.left + 0.45 &&
    x < bounds.right - 0.45 &&
    z < bounds.front - 0.3 &&
    z > bounds.back + 0.75 &&
    !(Math.abs(x) > edge - 0.3 && z < -0.6 && z > -14.2) &&
    !(Math.abs(x - counter.x) < counter.w / 2 + 0.32 && Math.abs(z - counter.z) < counter.d / 2 + 0.32) &&
    Math.hypot(x - ottoman.x, z - ottoman.z) > ottoman.r + 0.3 &&
    urns.every((u) => Math.hypot(x - u.x, z - u.z) > 0.75) &&
    Math.hypot(x - keeper.x, z - keeper.z) > 0.6
  );
}

const wine = '#5e1f27',
  wallDark = '#4a171e',
  gold = '#c99a45',
  walnut = '#3e2418',
  ivory = '#d9ccb4';

/** Wall, ceiling and furniture colours that set one boutique apart from another. */
export type Palette = { wall: string; wallDark: string; ceiling: string };
export const boutique = { bounds, door, spawn, keeper, counter, urns };

export function round(m: VillageMesh) {
  const { quad, tri } = m;
  const disc = (x: number, y: number, z: number, r: number, h: number, c: string, top = c, n = 28) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2,
        b = ((i + 1) / n) * Math.PI * 2;
      const p: V = [x + r * Math.sin(a), y, z + r * Math.cos(a)],
        q: V = [x + r * Math.sin(b), y, z + r * Math.cos(b)];
      quad(p, q, [q[0], y + h, q[2]], [p[0], y + h, p[2]], c);
      tri([x, y + h, z], [p[0], y + h, p[2]], [q[0], y + h, q[2]], top);
    }
  };
  return disc;
}

/** The shared boutique: walls, ceiling, paintings, urns, counter, sign and chandeliers at (x, z). */
export function shell(m: VillageMesh, p: Palette, chandeliers: [number, number][]) {
  const { box, quad, branch, crown } = m;
  const { left, right, back, front, height } = bounds;
  const disc = round(m);

  // Dark coffered ceiling with gold lines.
  quad([left, height, front], [right, height, front], [right, height, back], [left, height, back], p.ceiling);
  for (let x = -6; x <= 6; x += 3) box(x, height - 0.06, (front + back) / 2, 0.08, 0.06, front - back, '#8a6a3a');
  for (let z = 0; z > back; z -= 3) box(0, height - 0.06, z, right - left, 0.06, 0.08, '#8a6a3a');

  // Wine walls with a walnut wainscot, gold rails and moulded panels.
  for (const [x, w, d, z] of [
    [left + 0.05, 0.1, front - back, (front + back) / 2],
    [right - 0.05, 0.1, front - back, (front + back) / 2],
    [0, right - left, 0.1, back + 0.05],
  ] as const) {
    box(x, 0, z, w, height, d, p.wall);
    box(x, 0, z, w + 0.04, 1.0, d + 0.04, walnut);
    box(x, 1.0, z, w + 0.06, 0.05, d + 0.06, gold);
    box(x, height - 0.25, z, w + 0.06, 0.08, d + 0.06, gold);
  }
  for (const side of [-1, 1]) {
    const w = (right - left) / 2 - door.half;
    box(side * (door.half + w / 2), 0, front - 0.05, w, height, 0.1, p.wall);
    box(side * (door.half + w / 2), 0, front - 0.05, w, 1.0, 0.14, walnut);
    box(side * (door.half + 0.07), 0, front - 0.06, 0.14, 3.0, 0.2, gold);
  }
  box(0, 3.0, front - 0.05, door.half * 2, height - 3.0, 0.1, p.wall);
  box(0, 2.96, front - 0.06, door.half * 2 + 0.28, 0.1, 0.2, gold);
  quad([-door.half, 0, front + 0.3], [door.half, 0, front + 0.3], [door.half, 2.96, front + 0.3], [-door.half, 2.96, front + 0.3], '#cfe6f5');

  // Framed paintings above the platforms, and moulded panels between them.
  const art = ['#2b3a4a', '#4a3a2a', '#2a3a2e', '#3a2a3e', '#4a2a22', '#22303e'];
  for (const side of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const z = -1.6 - i * 2.2,
        x = side * (right - 0.12);
      const big = i % 2 === 0;
      const h = big ? 1.05 : 0.75,
        w = big ? 0.85 : 0.62,
        y = big ? 2.05 : 2.35;
      box(x, y, z, 0.06, h + 0.12, w + 0.12, gold);
      box(x - side * 0.035, y + 0.06, z, 0.02, h, w, art[(i + (side > 0 ? 3 : 0)) % art.length]);
      // A portrait suggested by a face and shoulders.
      box(x - side * 0.05, y + h * 0.55, z, 0.01, h * 0.2, w * 0.26, '#c9a080');
      box(x - side * 0.05, y + 0.06, z, 0.01, h * 0.42, w * 0.6, art[(i + 2) % art.length]);
      box(x, 1.2, z, 0.04, 0.5, 1.6, p.wallDark);
      box(x, 1.2, z, 0.05, 0.02, 1.6, gold);
      box(x, 1.68, z, 0.05, 0.02, 1.6, gold);
    }
  for (let i = 0; i < 5; i++) {
    const x = -5 + i * 2.5;
    box(x, 2.1, back + 0.12, 1.3, 1.2, 0.04, gold);
    box(x, 2.16, back + 0.15, 1.18, 1.08, 0.02, art[i % art.length]);
  }

  // Terracotta urns by the door.
  for (const u of urns) {
    disc(u.x, 0, u.z, 0.32, 0.2, '#9a4a2a', '#9a4a2a', 20);
    disc(u.x, 0.2, u.z, 0.5, 0.7, '#b25a34', '#b25a34', 20);
    disc(u.x, 0.9, u.z, 0.38, 0.25, '#a8522f', '#a8522f', 20);
    disc(u.x, 1.15, u.z, 0.26, 0.12, '#9a4a2a', '#3a1a10', 20);
  }

  // Walnut counter with a brass top edge, and a tall mirror behind.
  box(counter.x, 0, counter.z, counter.w, counter.h - 0.05, counter.d, walnut);
  box(counter.x, counter.h - 0.05, counter.z, counter.w + 0.1, 0.05, counter.d + 0.1, '#d8b46a');
  for (let i = 0; i < 6; i++) box(counter.x - 1.5 + i * 0.6, 0.15, counter.z + counter.d / 2 + 0.01, 0.4, 0.6, 0.02, '#5a3424');
  box(counter.x - 1.1, counter.h, counter.z - 0.1, 0.5, 0.07, 0.35, '#e8e2d6');
  box(counter.x + 1.1, counter.h, counter.z, 0.22, 0.22, 0.22, '#d8c8a8');
  crown(counter.x + 1.1, counter.h + 0.42, counter.z, 0.2, '#f4c4d0');
  box(-2.6, 0.2, back + 0.14, 1.1, 2.8, 0.06, gold);
  box(-2.6, 0.26, back + 0.18, 0.98, 2.68, 0.02, '#a8b8c0');
  box(0, 3.35, back + 0.14, 4.6, 0.6, 0.06, '#1d1416');
  box(0, 3.33, back + 0.12, 4.7, 0.64, 0.04, gold);
  letters(m, 'GAMEPAL', 0, 3.43, back + 0.19, 0.055, '#e8c27a');

  // Three crystal chandeliers down the aisle: brass frame, small shades, drops.
  for (const [cx, z] of chandeliers) {
    const y = height - 1.25;
    branch([cx, height, z], [cx, y + 0.35, z], 0.02, 0.02, '#a8823a');
    disc(cx, y, z, 0.12, 0.4, '#c99a45', '#c99a45', 12);
    for (const [r, h, n] of [
      [0.7, 0.05, 8],
      [0.45, 0.42, 6],
    ] as const)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + h;
        const x = cx + r * Math.sin(a),
          dz = r * Math.cos(a);
        branch([cx, y + 0.12 + h, z], [x, y + h, z + dz], 0.012, 0.012, '#c99a45');
        disc(x, y + h, z + dz, 0.035, 0.06, '#d8b060', '#d8b060', 8);
        disc(x, y + h + 0.06, z + dz, 0.11, 0.13, '#f6e2b2', '#fff3cf', 10);
        for (let k = 0; k < 2; k++) box(x + (k - 0.5) * 0.08, y + h - 0.12 - k * 0.04, z + dz, 0.025, 0.08, 0.025, '#fff4d8');
      }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      box(cx + 0.5 * Math.sin(a), y - 0.18 - 0.05 * (i % 3), z + 0.5 * Math.cos(a), 0.02, 0.12, 0.02, '#fff4d8');
    }
  }
}

function clothingRoom() {
  const m = villageMesh();
  const { box, crown, branch } = m;
  const { right, height } = bounds;
  const disc = round(m);
  shell(m, { wall: wine, wallDark, ceiling: '#2a1a16' }, [
    [0, -2.6],
    [0, -7.4],
    [0, -12.2],
  ]);
  // Stepped platforms: ivory tops with gold nosing over walnut risers.
  for (const side of [-1, 1])
    for (const p of platforms) {
      const z = (p.from + p.to) / 2,
        d = p.from - p.to;
      const lowX = side * ((edge + split) / 2),
        highX = side * ((split + right) / 2);
      box(lowX, 0, z, split - edge, low - 0.03, d, walnut);
      box(lowX, low - 0.03, z, split - edge, 0.03, d, ivory);
      box(side * (edge + 0.02), low - 0.04, z, 0.05, 0.05, d, gold);
      box(highX, 0, z, right - split, high - 0.03, d, walnut);
      box(highX, high - 0.03, z, right - split, 0.03, d, ivory);
      box(side * (split + 0.02), high - 0.04, z, 0.05, 0.05, d, gold);
      // A small brass lamp over each platform.
      branch([side * 6.2, height, z], [side * 6.2, height - 0.6, z], 0.012, 0.012, '#8a6a3a');
      disc(side * 6.2, height - 0.82, z, 0.22, 0.22, '#e9d3a2', '#fff1c8', 16);
    }

  // Red rug with a patterned border down the aisle.
  box(0, 0.003, -7, 6.2, 0.012, 12.4, '#7a1e22');
  box(0, 0.016, -7, 5.6, 0.004, 11.8, '#c8a060');
  box(0, 0.021, -7, 5.2, 0.004, 11.4, '#8a2428');
  for (let i = 0; i < 9; i++) {
    const z = -2 - i * 1.25;
    box(0, 0.026, z, 0.5, 0.003, 0.5, '#d8b46a');
    box(0, 0.029, z, 0.28, 0.003, 0.28, '#2a3a5a');
  }
  for (let i = 0; i < 26; i++) {
    const z = -1.1 - i * 0.46;
    for (const s of [-1, 1]) box(s * 2.7, 0.026, z, 0.16, 0.003, 0.16, i % 2 ? '#2a3a5a' : '#e2c27a');
  }

  // Round tufted ottoman with a vase of flowers.
  disc(ottoman.x, 0, ottoman.z, ottoman.r, 0.42, '#6a2230', '#7a2a38', 32);
  disc(ottoman.x, 0.42, ottoman.z, ottoman.r - 0.08, 0.06, '#7a2a38', '#7a2a38', 32);
  disc(ottoman.x, 0.48, ottoman.z, 0.16, 0.38, '#d8c8a8', '#d8c8a8', 16);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    crown(ottoman.x + 0.16 * Math.sin(a), 1.02 + 0.08 * (i % 3), ottoman.z + 0.16 * Math.cos(a), 0.12, i % 2 ? '#f4c4d0' : '#fff6ee');
  }

  return m.vertices();
}

export const gamepalStore: Store = {
  key: 'gamepal',
  title: 'Gamepal Clothing',
  kicker: 'DURBAR MARG · WOMEN LEFT · MEN RIGHT',
  style: 1,
  bounds,
  spawn,
  keeper,
  displays,
  nearest,
  clear,
  mesh: clothingRoom,
  hint: "Women's sets on the left platforms, men's on the right",
  greeting: 'Welcome to Gamepal Clothing. Every set here can be tried on.',
};
