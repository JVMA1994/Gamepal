import type { WalkPoint } from './courtWalk';

// Coordinates in metres from the same origin as Maru. North is decreasing X.
export const northBounds = [-36, 95, 33, 155];
export const bhairav = { name: 'Kal Bhairav', local: 'काल भैरव', x: -4, z: 115, lookX: 4, lookZ: 115 };
export const kastha = { name: 'Kasthamandap', local: 'काष्ठमण्डप', x: 92, z: 171, lookX: 92, lookZ: 162 };
export const bell = { name: 'Great Bell', local: 'ठूलो घण्टा', x: 25.6, z: 125, lookX: 25.6, lookZ: 133.5 };
export const octagon = {
  name: 'Octagonal temple',
  local: 'अष्टकोण मन्दिर',
  x: 1,
  z: 127,
  lookX: 1,
  lookZ: 135,
};
export const garuda = { name: 'Garuda', local: 'गरुड', x: 88, z: 125, lookX: 92, lookZ: 130 };
export const binayak = { name: 'Ashok Binayak', local: 'अशोक विनायक', x: 95, z: 185, lookX: 95, lookZ: 180 };
export const pillar = { x: 16, z: 118 };
export const votive = { x: 11, z: 117 };
export const notice = { x: 14, z: 121 };
const solids = [
  [bhairav.lookX - 0.43, bhairav.lookZ, 3.15, 7.04, 1],
  [bell.lookX, bell.lookZ, 7.8, 4.2, 1],
  [binayak.lookX, binayak.lookZ, 3.6, 3, 1],
];
export const shrineFootprints = [
  ...solids,
  [kastha.lookX, kastha.lookZ, 14, 14, 3],
  [octagon.lookX, octagon.lookZ, 12, 12, 3],
];
export const lampPosts = [
  [58, 114],
  [69, 114],
  [80, 114],
  [94, 114],
  [103, 114],
  [37, 122],
  [23, 122],
];
export const bollards = Array.from({ length: 17 }, (_, i) => 56 + 3 * i).filter((x) =>
  lampPosts.every(([u]) => Math.abs(x - u) >= 1),
);
export const bikes = Array.from({ length: 6 }, (_, i) => [84.1, 136 + i * 1.16]);
const obstacles = [
  [kastha.lookX, kastha.lookZ, 1.55, 1.55],
  [garuda.lookX, garuda.lookZ, 1.24, 1.28],
  ...[-1, 1].flatMap((s) => [
    [92 + s * 5.03, kastha.lookZ + 7.41, 2.29, 0.335],
    [92 + s * 2.02, kastha.lookZ + 7.51, 0.57, 0.57],
    [92 + s * 2.3, garuda.lookZ, 0.61, 0.61],
    [bhairav.lookX - 2.31, bhairav.lookZ + s * 3.22, 1, 1],
    [bhairav.lookX - 2.88, bhairav.lookZ + s * 4.25, 0.57, 0.57],
    [bhairav.lookX - 4.38, bhairav.lookZ + s * 2.29, 0.72, 1.62],
    [bhairav.lookX - 1.7, bhairav.lookZ + s * 6.61, 1.58, 1.65],
    [octagon.lookX + s * 3.65, octagon.lookZ - 5.95, 1.22, 0.68],
    [binayak.lookX + s * 1.47, binayak.lookZ + 2.27, 0.62, 0.62],
  ]),
  [bhairav.lookX - 1.4, bhairav.lookZ - 4.51, 0.64, 0.64],
  [pillar.x, pillar.z, 1.95, 1.95],
  [bell.lookX, bell.lookZ + 2.72, 3.36, 0.68],
  [35, 129.45, 3.19, 0.81],
  [63, 114, 1.77, 0.58],
  [23, 105.48, 1.99, 0.74],
  [votive.x, votive.z, 1.1, 1.1],
  [notice.x, notice.z, 0.65, 1.33],
  ...bollards.map((x) => [x, 113.594, 0.31, 0.31]),
  ...lampPosts.map(([x, z]) => [x, z, 0.49, 0.49]),
  ...bikes.map(([x, z]) => [x, z, 1.24, 0.55]),
  [101, 157, 1.39, 2.12],
  [88.3, 173, 1.68, 1.22],
  [96.5, 173, 1.68, 1.22],
];
export function northLevel(x: number, z: number) {
  if (obstacles.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)) return -1;
  const a = Math.abs(x - kastha.lookX),
    b = Math.abs(z - kastha.lookZ);
  const radiusHall = Math.max(a, b);
  if (radiusHall <= 7) {
    const across = Math.min(a, b);
    if (
      (Math.abs(radiusHall - 5.61) < 0.36 && across > 1.49) ||
      (Math.abs(radiusHall - 2.61) < 0.39 && Math.abs(across - 2.61) < 0.39)
    )
      return -1;
    return Math.min(3, Math.floor((7 - radiusHall) / 0.3) + 1) * 0.18;
  }
  const dx = Math.abs(x - octagon.lookX),
    dz = octagon.lookZ - z;
  const radius = Math.max(dx, Math.abs(dz), (dx + Math.abs(dz)) / Math.SQRT2);
  if (radius < 6.24) {
    if (dx < 0.94 && dz > 4.18) return 0.19 * Math.min(9, Math.max(0, Math.floor((6 - dz) / 0.2) + 1));
    if (radius <= 4.2 && radius > 2.63) {
      const a = Math.atan2(dx, dz);
      if (Math.hypot(dx, dz) > 3.42 && Math.hypot(dx, dz) < 4.1 && Math.cos(8 * a) < -0.65) return -1;
      return 1.71;
    }
    return -1;
  }
  for (const [a, b, w, d] of solids)
    if (Math.abs(x - a) < w / 2 + 0.28 && Math.abs(z - b) < d / 2 + 0.28) return -1;
}
// Follow the gap between the pagodas, then round the puppet temple.
// See the slab from behind before passing the stalls and turning to the relief.
export function bhairavWalk(originX: number, originZ: number): WalkPoint[] {
  return [
    [45, 170, 56, 161, 0.24],
    [53, 170, 56, 161, 0.29],
    [60, 166, 50, 145, 0.18],
    [60, 155, 46, 141, 0.23],
    [59, 145, 55, 120, 0.14],
    [58, 137, 73, 113, 0.18],
    [56, 130, 78, 113, 0.23],
    [50, 125, 33, 125, 0.13],
    [39, 125, 20, 129, 0.12],
    [31, 125, 16, 131, 0.17],
    [bell.x, bell.z, bell.lookX, bell.lookZ, 0.41],
    [21, 125, 13, 134, 0.24],
    [17, 125, 2, 123, 0.16],
    [11, 125, 4, 115, 0.21],
    [6, 125, 1, 135, 0.34],
    [1, 126, 1, 135, 0.44],
    [-5, 125, 2, 116, 0.2],
    [-8, 123, 4, 115, 0.24],
    [-7, 118, 4, 115, 0.26],
    [bhairav.x, bhairav.z, bhairav.lookX, bhairav.lookZ, 0.31],
  ].map(([x, z, a, b, tilt]) => ({
    x: x + originX,
    z: z + originZ,
    view: Math.atan2(x - a, z - b),
    pitch: -tilt,
  }));
}
