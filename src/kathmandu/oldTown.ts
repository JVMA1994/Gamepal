import type { Point } from './hill';

// +X is south, +Z east. Distances are compressed for the existing Durbar Marg block.
export const maru = {
  name: 'Basantapur Durbar Square',
  local: 'वसन्तपुर दरबार क्षेत्र',
  x: 64,
  z: 151,
  lookX: 74,
  lookZ: 168,
};
export const heritageStops = [
  maru,
  { name: 'Bishnumati bridge', local: 'विष्णुमती', x: 45, z: 118, lookX: 45, lookZ: 140 },
  { name: 'Maju Dega', local: 'माजु देगः', x: 74, z: 153, lookX: 74, lookZ: 168 },
  { name: 'Kasthamandap', local: 'काष्ठमण्डप', x: 89, z: 168, lookX: 92, lookZ: 155 },
  { name: 'Kumari Ghar', local: 'कुमारी घर', x: 87, z: 181, lookX: 102, lookZ: 181 },
  { name: 'Jagannath Temple', local: 'जगन्नाथ मन्दिर', x: 61, z: 172, lookX: 49, lookZ: 176 },
  { name: 'Hanuman Dhoka', local: 'हनुमानढोका', x: 65, z: 183, lookX: 65, lookZ: 201 },
  { name: 'Taleju Temple', local: 'तलेजु भवानी', x: 46, z: 185, lookX: 42, lookZ: 202 },
  { name: 'Basantapur Tower', local: 'नौतले दरबार', x: 84, z: 189, lookX: 80, lookZ: 207 },
];
export const alleys = [
  [13, 85, 50, 95],
  [40, 95, 50, 141],
  [50, 131, 71, 141],
  [61, 141, 71, 146],
  [13, 165, 33, 175],
];
export const plaza = [33, 146, 109, 220];
export const monuments = [
  // centre, width and depth of the plinth, roof count, plinth count, height of one rise
  [74, 168, 18, 18, 3, 9, 0.58],
  [92, 155, 14, 14, 3, 3, 0.18],
  [49, 176, 12, 12, 2, 3, 0.23],
  [42, 202, 18, 18, 3, 12, 0.67],
];
export const buildings = [
  [102, 181, 14, 22],
  [66, 207, 28, 26],
  [80, 207, 10, 12],
  [97, 216, 24, 8],
  [35, 155, 4, 17],
  [106, 154, 6, 16],
  [36, 184, 6, 11],
];
export const stalls = [
  [55, 150],
  [50, 150],
  [45, 150],
  [104, 200],
  [104, 205],
  [89, 209],
  [94, 209],
];
export const pillar = { x: 54, z: 187 };
export function oldTownWalk(x: number, z: number) {
  if (alleys.some(([l, b, r, t]) => x >= l && x <= r && z >= b + 0.5 && z <= t - 0.5)) {
    if (z > 109 && z < 127 && Math.abs(x - 45) > 4.15) return false;
    return true;
  }
  // Join the ends of adjacent streets through the kerbs.
  if ((x >= 40 && x <= 50 && z >= 94 && z <= 96) || (x >= 61 && x <= 71 && z >= 140 && z <= 146)) return true;
  if (x < plaza[0] || x > plaza[2] || z < plaza[1] || z > plaza[3]) return false;
  for (const [u, v, w, d] of buildings)
    if (Math.abs(x - u) < w / 2 + 0.42 && Math.abs(z - v) < d / 2 + 0.42) return false;
  for (const [u, v, w, d] of monuments) {
    if (Math.abs(x - u) >= w / 2 + 0.35 || Math.abs(z - v) >= d / 2 + 0.35) continue;
    if (u === 74 && Math.abs(x - u) < 1.9 && z < v - 4.12) continue;
    if (u === 92 && (Math.abs(x - u) < 1.34 || Math.abs(z - v) < 1.34) && Math.hypot(x - u, z - v) > 1.79)
      continue;
    return false;
  }
  if (Math.hypot(x - pillar.x, z - pillar.z) < 1.36) return false;
  return !stalls.some(([u, v]) => Math.abs(x - u) < 1.97 && Math.abs(z - v) < 1.51);
}
export function oldTownGround(x: number, z: number) {
  if (Math.abs(x - 74) < 1.9 && z >= 159 && z < 168)
    return 0.075 + (Math.min(27, Math.floor((z - 159) / 0.16) + 1) * 0.58) / 3;
  if (Math.abs(x - 92) < 7 && Math.abs(z - 155) < 7)
    return 0.075 + Math.min(3, Math.floor((7 - Math.max(Math.abs(x - 92), Math.abs(z - 155))) / 0.3) + 1) * 0.18;
  return 0.075;
}
export function oldTownLabel(p: Point) {
  let best = p.z < 146 ? 'Maru lane' : 'Basantapur Durbar Square',
    distance = 10;
  for (const s of heritageStops.slice(1)) {
    const d = Math.min(Math.hypot(p.x - s.x, p.z - s.z), Math.hypot(p.x - s.lookX, p.z - s.lookZ));
    if (d < distance) {
      distance = d;
      best = s.name;
    }
  }
  return best;
}
