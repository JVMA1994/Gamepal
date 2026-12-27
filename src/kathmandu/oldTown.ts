import {
  gangaBounds,
  wallBlocks,
  durbar,
  kumari,
  crafts,
  tower,
  pathBlocked,
  terraceLevel,
} from './gangaPath';
import {
  northBounds,
  northLevel,
  kastha,
  bhairav,
  bell,
  octagon,
  binayak,
  garuda,
  shrineFootprints,
} from './northCourt';
import { courtLevel, templeFootprints } from './maruCourt';
import { bridge, streetAt, onStreet, yatkhaEnd } from './dallu';
import type { Point } from './hill';

// +X is south, +Z east. Distances are compressed for the existing Durbar Marg block.
const yatkhaGate = {
  name: 'Basantapur Durbar Square',
  local: 'वसन्तपुर दरबार क्षेत्र',
  x: 40,
  z: 170,
  lookX: 74,
  lookZ: 168,
};
const sites = [
  yatkhaGate,
  { name: 'Maju Dega', local: 'माजु देगः', x: 74, z: 145, lookX: 74, lookZ: 168 },
  kastha,
  kumari,
  { name: 'Jagannath Temple', local: 'जगन्नाथ मन्दिर', x: 12, z: 114, lookX: 12, lookZ: 103 },
  { name: 'Hanuman Dhoka', local: 'हनुमानढोका', x: 23, z: 109, lookX: 23, lookZ: 105 },
  { name: 'Taleju Temple', local: 'तलेजु भवानी', x: -14, z: 110, lookX: -26, lookZ: 114 },
  tower,
  { name: 'Yatkha pagoda', local: 'यट्खा मन्दिर', x: 52, z: 172, lookX: 52, lookZ: 161 },
  { name: 'Shiva Parvati Temple', local: 'शिव पार्वती मन्दिर', x: 60, z: 141, lookX: 46, lookZ: 141 },
  { name: 'White shikhara', local: 'सेतो शिखर', x: 80, z: 146, lookX: 79.3, lookZ: 155.2 },
  { name: 'Ganesh shrine', local: 'गणेश मन्दिर', x: 84, z: 149, lookX: 83.55, lookZ: 154 },
  bhairav,
  bell,
  octagon,
  garuda,
  binayak,
  durbar,
  crafts,
];
// The existing square keeps its own coordinates for its models and steps.
export const squareX = yatkhaEnd - 34,
  squareZ = 90;
export const plaza = [33, 113, 109, 192];
const courts = [plaza, northBounds, ...gangaBounds];
export const inSquare = ({ x, z }: Point) =>
  courts.some(([a, b, c, d]) => x >= squareX + a && x <= squareX + c && z >= squareZ + b && z <= squareZ + d);
// The western approach shares Z values with the roundabout but lies beyond its side streets.
export const inOldTown = (x: number, z: number) =>
  x > 13.35 && z >= 14 && (z < 225 || (x > 50 && z <= squareZ + plaza[3]));
export const alleys = [
  [13, 85, 50, 95],
  [40, 94, 50, 174],
  [13, 166, 158, 174],
];
export const streetBlocks = [
  ...alleys,
  ...courts.map(([a, b, c, d]) => [a + squareX, b + squareZ, c + squareX, d + squareZ]),
];
export const heritageStops = sites.map((s) => ({
  ...s,
  x: s.x + squareX,
  z: s.z + squareZ,
  lookX: s.lookX + squareX,
  lookZ: s.lookZ + squareZ,
}));
export const maru = heritageStops[0];
export const whiteDurbar = heritageStops.find((s) => s.name === durbar.name)!;
export const market = heritageStops.find((s) => s.name === crafts.name)!;
export const kalBhairav = heritageStops.find((s) => s.name === bhairav.name)!;
heritageStops.splice(1, 0, bridge);

export const otherMonuments = [
  // centre, width and depth of the plinth, roof count, plinth count, height of one rise
  [-26, 114, 18, 18, 3, 12, 0.67],
];
export const monuments = [...templeFootprints, ...otherMonuments, ...shrineFootprints];
export const buildings = [
  // Keep the older brick range and its roof inside the white return wall.
  [89, 106, 26, 10],
  [98, 64, 12, 12],
  [29, 100, 20, 10],
  [35, 158.75, 4, 7.5],
  [106, 162, 6, 16],
  [35, 134, 9, 8],
  [35, 146.5, 9, 17],
];
export const palaceWings = [
  [65, 106, 22, 14],
  [90, 112, 28, 2],
  [31, 117, 24, 8],
];
export const stalls = [
  [70, 190],
  [75, 190],
  [80, 190],
  [46, 190],
  [51, 190],
  [56, 190],
  [61, 190],
];

const solidWalls = [...buildings, ...palaceWings, ...wallBlocks];
export function oldTownWalk(x: number, z: number) {
  if (alleys.some(([l, b, r, t]) => x >= l && x <= r && z >= b + 0.5 && z <= t - 0.5)) {
    if (z > 109 && z < 127 && Math.abs(x - 45) > 4.15) return false;
    return true;
  }
  if (onStreet(x, z)) return true;
  if (!inSquare({ x, z })) return false;
  x -= squareX;
  z -= squareZ;
  for (const [u, v, w, d] of solidWalls)
    if (Math.abs(x - u) < w / 2 + 0.42 && Math.abs(z - v) < d / 2 + 0.42) return false;
  if (pathBlocked(x, z)) return false;
  if (courtLevel(x, z) === -1 || northLevel(x, z) === -1) return false;
  for (const [u, v, w, d] of otherMonuments) {
    if (Math.abs(x - u) >= w / 2 + 0.35 || Math.abs(z - v) >= d / 2 + 0.35) continue;
    return false;
  }

  return !stalls.some(([u, v]) => Math.abs(x - u) < 1.97 && Math.abs(z - v) < 1.51);
}
export function oldTownGround(x: number, z: number) {
  if (!inSquare({ x, z })) {
    const q = streetAt(x, z);
    if (q) return q.district < 3 && q.width - q.lateral < 1.91 ? 0.175 : 0.075;
  }
  x -= squareX;
  z -= squareZ;
  const level = courtLevel(x, z) ?? northLevel(x, z);
  if (level !== undefined && level >= 0) return 0.075 + level;
  return 0.075 + terraceLevel(x, z);
}
export function oldTownLabel(p: Point) {
  if (!inSquare(p)) return streetAt(p.x, p.z)?.name ?? (Math.abs(p.z - 118) < 9 ? 'Bishnumati' : 'Maru lane');
  const x = p.x - squareX,
    z = p.z - squareZ;
  if (terraceLevel(x, z) > 0) return crafts.name;
  let best = x >= 104 && z <= 113 ? 'Ganga Path' : 'Basantapur Durbar Square',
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
