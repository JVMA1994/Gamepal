import type { WalkPoint } from './courtWalk';

// Square-local metres. The path runs towards +X, then turns towards -Z.
export const junction = { x: 110, z: -63, radius: 5.12 };
export const polePositions = [7, -5, -17, -29, -41, -52];
export const cornerTrees = [
  [100, -55],
  [101, -70],
];
// Each rectangle is [minX, minZ, maxX, maxZ] and meets the previous paving flush.
export const gangaBounds = [
  [109, 113, 145, 154],
  [104, 38, 145, 113],
  [104, -52.4, 115.8, 38],
  [96, -73, 124, -52.4],
  // Sukra Path carriageway, then the stone court and the two lane entrances.
  [-40, -68, 96, -58],
  [-63, -73, -40, -55.5],
  [-101, -73, -63, -68.4],
  [-101, -58, -63, -53.2],
];
// The two temple terraces form the island between the lanes.
export const pavilion = { x: -68, z: -62.5 };
export const stoneTemple = { x: -76.5, z: -64.5 };
export const indra = {
  name: 'Indra Chowk',
  local: 'इन्द्रचोक',
  x: -50,
  z: -63,
  lookX: pavilion.x,
  lookZ: pavilion.z,
};
export const copperware = {
  name: 'Copperware shops',
  local: 'तामाका भाँडा पसल',
  x: -78,
  z: -71,
  lookX: -88,
  lookZ: -71,
};
export const durbar = { name: 'White Durbar', local: 'सेतो दरबार', x: 68, z: 126, lookX: 91, lookZ: 113 };
export const kumari = { name: 'Kumari Ghar', local: 'कुमारी घर', x: 102, z: 128, lookX: 122, lookZ: 129 };
export const crafts = {
  name: 'Handicraft market',
  local: 'हस्तकला बजार',
  x: 125,
  z: 93,
  lookX: 122,
  lookZ: 92.65,
};
export const tower = { name: 'Basantapur Tower', local: 'नौतले दरबार', x: 114, z: 64, lookX: 98, lookZ: 64 };
export const terrace = { left: 120, right: 138, start: 48, end: 97, height: 0.27, lip: 0.32 };
export const returnWing = [96, 92.5, 16, 39];
export const towerWings = [
  [98, 71.5, 12, 3],
  [98, 48, 12, 20],
];
export const ticketHouse = [131.4, 43.1, 4.12, 3.32];
export const endShops = [
  [119, 'tea'],
  [125, 'fruit'],
  [137, 'shutter'],
  [143, 'fabric'],
] as const;
export const wallBlocks = [
  ticketHouse,
  [kumari.lookX, kumari.lookZ, 16, 26],
  returnWing,
  [tower.lookX, tower.lookZ, 12, 12],
  ...towerWings,
  [117, 144.5, 6, 5],
  [132.5, 132, 5, 36],
];
export const wares = ['bowls', 'jewellery', 'masks', 'khukuri', 'paintings'] as const;
export type Ware = (typeof wares)[number];

// Display fronts face the palace along the outer row, and the browsing aisles inside.
export const displays = [122, 129, 136].flatMap((x, row) =>
  Array.from({ length: 8 }, (_, i) => ({
    x,
    z: 94 - i * 6 + (row === 1 ? -1.3 : 0),
    kind: wares[(i + row * 2) % wares.length],
    yaw: row === 1 ? Math.PI / 2 : -Math.PI / 2,
    shade: (i + row) % 3 === 0 ? ((row + i / 3) % 2 < 1 ? 1 : 2) : 0,
  })),
);
export const carriageRow = [
  [118.2, 104],
  [118.4, 107.3],
];
export const cornerPosts = [
  [105, 115],
  [105, 118],
  [105, 121],
  [105, 124],
];
export const pathShops = [
  'clay',
  'spices',
  'fabric',
  'art',
  'kirana',
  'flower',
  'clay',
  'fabric',
  'spices',
  'art',
  'kirana',
  'lokta',
  'fruit',
  'tea',
  'fabric',
  'clay',
  'spices',
  'art',
  'flower',
] as const;
const fixtures = [
  [ticketHouse[0] - 2.78, ticketHouse[1] - 0.69, 0.52, 0.52],
  [105, 92, 1.2, 15.4],
  [105, 110, 1, 2.5],
  [105, 76, 1, 3.2],
  [113.5, 129, 1.08, 1.58],
  ...[-1, 1].flatMap((s) => [
    [113.25, 129 + s * 2.4, 0.88, 0.9],
    [113.15, 129 + s * 4.1, 0.55, 0.55],
  ]),
  ...cornerTrees.map(([x, z]) => [x, z, 0.55, 0.55]),
  ...polePositions.map((z) => [105.7, z, 0.42, 0.42]),
  ...cornerPosts.map(([x, z]) => [x, z, 0.34, 0.34]),
  ...carriageRow.map(([x, z]) => [x, z, 1.49, 1.16]),
  [118.8, 99, 0.61, 0.61],
  [118.8, 67, 0.61, 0.61],
  ...displays.map((d) => [d.x, d.z, 0.97, 1.98]),
];
export function pathBlocked(x: number, z: number) {
  // Sukra Path rails leave gaps at the three crossings and the taxi entrance.
  if (
    Math.abs(Math.abs(z + 63) - 5.14) < 0.42 &&
    x >= -37.9 &&
    x <= 80.4 &&
    ![-40, -10, 50].some((start) => x > start + 0.4 && x < start + 2.1) &&
    !(z < -63 && x > 20.4 && x < 24.6)
  )
    return true;
  if (x < -60 && x >= -63 && z > -66.5 && z < -58.4) return true; // rickshaw rank
  if (Math.hypot(x - junction.x, z - junction.z) < junction.radius + 0.32) return true;
  return (
    x > 99 && (x >= 144.1 || fixtures.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d))
  );
}
export function terraceLevel(x: number, z: number) {
  const { left, right, start, end, height, lip } = terrace;
  const edge = Math.min(x - left, right - x, z - start, end - z);
  return edge >= 0 ? height : edge >= -lip ? height / 2 : 0;
}
export function marketWalk(originX: number, originZ: number): WalkPoint[] {
  return [
    [68, 126, 91, 113, 0.18],
    [75, 124, 111, 128, 0.18],
    [82, 124, 92, 139, 0.28],
    [90, 123, 112, 130, 0.17],
    [99, 125, 114, 129, 0.18],
    [103, 122.5, 114, 129, 0.26],
    [107, 122.5, 114, 123, 0.19],
    [108, 117, 101, 92, 0.19],
    [110, 109, 104, 84, 0.23],
    [112, 101, 103, 91, 0.3],
    [113, 96, 100, 69, 0.23],
    [114, 91, 130, 72, 0.14],
    [117, 91, 123, 94, 0.05],
    [123.5, 91, 122, 94, -0.06],
    [crafts.x, crafts.z, crafts.lookX, crafts.lookZ, -0.24],
  ].map(([x, z, a, b, tilt]) => ({
    x: x + originX,
    z: z + originZ,
    view: Math.atan2(x - a, z - b),
    pitch: -tilt,
  }));
}
