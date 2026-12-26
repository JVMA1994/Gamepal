// In courtyard coordinates the stair lip is at z=27 and left on arrival is -X.
// The same footprints drive the masonry, ground shadows and walking clearance.
export const leftRim = -39;
export const rearRim = -37,
  rightRim = 39;
function site(x: number, z: number, w: number, d: number, h: number) {
  return { x, z, w, d, h };
}

export const towers = [-11.5, 11.5].map((x) => site(x, 15.65, 6.7, 6.7, 15));
export const pavilion = site(-2.35, 20.18, 5.7, 4.46, 4.65);
export const vajraSite = { ...site(0, 15.57, 3.44, 2.46, 2.13), size: 0.92 };
export const lions = [-0.5, 5.2].map((x) => site(x, 24.36, 1.18, 1.47, 1.57));
export const pagoda = site(-21.6, 10.48, 6.6, 6.6, 9);
export const redHalls = [
  site(-21.6, -0.55, 7.2, 7.2, 7.3),
  site(20.25, 17.3, 7.2, 7.2, 7.3),
  site(31, -14.6, 7.2, 7.2, 7.3),
  site(30.6, 19.8, 7.2, 7.2, 7.3),
];
export const pagodas = [pagoda, site(-29.45, -12.79, 6.6, 6.6, 9), site(-5.2, -21.1, 6.6, 6.6, 9)];
export const whiteTemples = [site(-21.5, -15.5, 5.5, 5.5, 8.5), site(21.2, -8.9, 5.5, 5.5, 8.5)];
const figures = [
  [-18, -16.1, 1, 'gold'],
  [-15.2, -15.5, 1, 'standing'],
  [-12.5, -16, 1, 'stone'],
  [-10, -16.3, 1, 'gold'],
  [17.4, -7.4, 3, 'gold'],
  [17.5, 3.1, 3, 'stone'],
] as const;
export const sculptures = figures.map(([x, z, side, finish]) => ({
  ...site(x, z, 1.18, 1.18, 2.24),
  yaw: (side * Math.PI) / 2,
  finish,
}));
export const parasols = [
  [7, -24],
  [21, -20],
  [26.55, 14],
  [33.2, 13.1],
].map(([x, z]) => site(x, z, 2.65, 1.72, 2.6));
const stands = [
  ['rack', -0.8, -23.9, 1],
  ['rack', -25.04, -16.91, 1],
  ['rack', 1.1, -20, 1],
  ['lamps', 2.9, -17.2, 0],
  ['bowl', 6, -16, 0],
  ['bowl', 16.2, -3, 0],
  ['masks', 26.4, -1, 3],
  ['bowls', 26.4, 2.65, 3],
  ['beads', 27, 7.4, 3],
  ['prints', 26.88, -15.9, 3],
  ['prints', 26.88, -13.24, 3],
  ['prints', 29.7, 11.4, 0],
  ['grain', 16.2, 6.1, 3],
  ['notice', 8.45, 24.85, 0],
] as const;
export const displays = stands.map(([kind, x, z, side]) => {
  const w = kind === 'bowl' ? 1.44 : kind === 'notice' ? 1.67 : 2.61;
  const d = kind === 'bowl' ? 1.44 : kind === 'notice' ? 0.31 : 0.94;
  const h =
    kind === 'rack'
      ? 1.62
      : kind === 'masks' || kind === 'prints' || kind === 'beads' || kind === 'notice'
        ? 2.18
        : 0.95;
  return { ...site(x, z, side % 2 ? d : w, side % 2 ? w : d, h), kind, yaw: (side * Math.PI) / 2 };
});
const rows = [
  ['spices', -35.9, -17.4, 1],
  ['metal', -35.9, -24.2, 1],
  ['plaster', -35.9, -31, 1],
  ['metal', -27.9, -32.6, 0],
  ['spices', -21.1, -32.6, 0],
  ['brick', -14.3, -32.6, 0],
  ['plaster', -7.5, -32.6, 0],
  ['tea', 0.5, -32.6, 0],
  ['paints', 11.7, -33.1, 0],
  ['flat', 19, -33.1, 0],
  ['kites', 26, -32.6, 0],
  ['flat', 34, -29, 3],
  ['brick', 34, -22.2, 3],
  ['cream', 32, -6.55, 3],
  ['mustard', 32, 0.25, 3],
  ['green', 32, 7.05, 3],
] as const;
export const shopRows = rows.map(([style, x, z, side]) => ({
  ...site(
    x,
    z,
    side ? 5.6 : 6.7,
    side ? 6.7 : 5.6,
    style === 'cream' || style === 'mustard' || style === 'green' ? 10.5 : 7.7,
  ),
  style,
  yaw: (side * Math.PI) / 2,
}));
export const pharmacy = site(-29.6, 11, 5.6, 4.4, 3.42);
export const spiceShop = site(-33.55, 2.95, 6.7, 5.6, 7.2);
export const books = site(-22.5, -9.15, 6, 4.6, 3.5);
export const flowers = site(-22.55, 16.06, 2.95, 1.34, 2.45);
export const lampShelf = site(-25.04, 15.22, 1.36, 0.65, 1.55);
export const lampTable = site(-17.14, 1.72, 0.87, 2.3, 0.92);
export const bells = site(-15.6, 3.36, 0.44, 3.15, 2.65);
export const benches = [
  [-7.3, 25.48],
  [-15.6, 25.58],
  [-28, 24.95],
  [-35.8, 15.2],
  [-33.1, -3.5],
  [-11, -29.15],
  [3.8, -24],
  [17.1, -25],
  [16.6, 10.1],
  [23.6, 25],
  [35.8, 15.25],
].map(([x, z]) => site(x, z, 2.56, 0.48, 0.52));
export const poles = [
  [-3.6, 24.35, 7],
  [6.88, 24.69, 7.5],
  [-17.66, 21.8, 6.55],
  [-30.5, 23.9, 7.2],
  [-37.3, 13, 6.2],
  [-16.14, 12.8, 6.18],
  [-20, -24.8, 6.55],
  [-31, -5.6, 6],
  [-11.1, -26.4, 6.8],
  [8.1, -18.96, 7.4],
  [23, -15, 6.8],
  [21.3, -2.23, 6.2],
  [26, 22.6, 7],
  [35.8, 11, 6.7],
].map(([x, z, h]) => site(x, z, 0.69, 0.69, h));
export const votiveSizes = {
  tower: [2.86, 2.86, 3.8],
  dome: [1.28, 1.28, 1.42],
  trio: [3.9, 1.8, 2.34],
  lime: [3.18, 3.18, 3.12],
  moss: [1.86, 1.86, 2.17],
};
function shrine(kind: keyof typeof votiveSizes, x: number, z: number, size = 1) {
  const [w, d, h] = votiveSizes[kind];
  return { ...site(x, z, w * size, d * size, h * size), kind, size };
}
export const votives = [
  ...[-1, 1].flatMap((s) => [
    shrine('moss', s * 3.66, 15.26, 0.81),
    shrine('moss', s * 4.2, -12.16, 0.52),
    shrine('moss', s * 12.16, 4.2, 0.52),
    shrine('moss', s * 12.16, -4.2, 0.52),
  ]),
  shrine('tower', -8.26, 21.68, 0.87),
  shrine('lime', -12.8, 21.36),
  shrine('trio', -11.56, 25.26, 0.92),
  shrine('tower', -20.85, 24.45),
  shrine('dome', -16.1, 22.66, 0.76),
  shrine('dome', -16.5, 21.1, 0.86),
  shrine('dome', -19.3, 20.1),
  shrine('dome', -15.83, 17.77, 0.8),
  shrine('tower', -17.96, 15.84, 0.68),
  shrine('moss', -21.23, 19.12),
  shrine('trio', -24.75, 22.7, 0.85),
  shrine('dome', -24.95, 19.4, 0.9),
  shrine('trio', -30, 19.26, 1.05),
  shrine('dome', -29.13, 21.05, 0.8),
  shrine('tower', -33.6, 23.8, 0.78),
  shrine('dome', -35.9, 21.2),
  shrine('moss', -16.23, -5.56, 0.91),
  shrine('trio', -28.7, -7.38),
  // The garden has a cross aisle between the paired rows of chaityas.
  shrine('tower', -23, -21.3),
  shrine('trio', -27.5, -23),
  shrine('lime', -29, -18.8),
  shrine('dome', -26.2, -18.4, 0.84),
  shrine('dome', -26.35, -20.1),
  shrine('dome', -24.4, -24.7),
  shrine('dome', -22, -24.7, 0.8),
  shrine('dome', -27.5, -25.3),
  shrine('dome', -31, -23, 0.82),
  shrine('moss', -30, -26),
  shrine('tower', -24, -27.5, 0.84),
  shrine('trio', -19.3, -21.2, 0.89),
  shrine('dome', -17.9, -24.3),
  shrine('dome', -16.2, -24.1, 0.87),
  shrine('dome', -20.4, -25.9, 0.78),
  shrine('dome', -15.4, -21.4),
  shrine('dome', -13.6, -22, 0.87),
  shrine('tower', -11.5, -22.7, 0.94),
  shrine('moss', -8.4, -26.5),
  shrine('dome', -15.1, -26.6),
  shrine('moss', -2, -15.8, 0.88),
  shrine('tower', 1.8, -25.7),
  shrine('dome', 4.5, -26.5, 0.84),
  shrine('trio', 11, -20),
  shrine('dome', 10, -17),
  shrine('dome', 13.3, -17.9, 0.85),
  shrine('moss', 14, -24.3, 1.57),
  shrine('tower', 19.4, -15.8),
  shrine('dome', 22, -13.2, 0.9),
  shrine('dome', 17, -12.8),
  shrine('dome', 18.7, -4.6, 0.86),
  shrine('tower', 22.4, -3.7, 0.7),
  shrine('dome', 21, -1),
  shrine('dome', 19.1, 0.3, 0.8),
  shrine('lime', 20.8, 5),
  shrine('dome', 23.1, 9.2),
  shrine('dome', 17, 8.5, 0.77),
  shrine('tower', 17.1, 22.6, 0.88),
  shrine('trio', 12, 22.1),
  shrine('moss', 21.2, 23.5),
  shrine('dome', 24.58, 19.28),
];
export const precinct = [
  ...towers,
  pavilion,
  vajraSite,
  ...lions,
  ...pagodas,
  ...whiteTemples,
  ...sculptures,
  ...parasols,
  ...displays,
  ...shopRows,
  ...pagodas.slice(1).map((p) => site(p.x + 3.8, p.z, 1.0, 2.5, 0.91)),
  ...shopRows
    .filter((p) => p.style === 'spices' || p.style === 'metal')
    .map((p) => site(p.x + (p.yaw ? 3.22 : 2.56), p.z + (p.yaw ? -2.56 : 3.22), 0.58, 0.58, 0.6)),
  ...redHalls,
  pharmacy,
  spiceShop,
  books,
  flowers,
  lampShelf,
  lampTable,
  bells,
  ...benches,
  ...poles,
  ...votives,
  site(pharmacy.x + 1.68, 13.85, 0.64, 0.69, 1),
  site(spiceShop.x + 2.56, 6.18, 0.55, 0.55, 0.57),
];
// Index by four-metre squares so guided walking only checks nearby footprints.
const cells = new Map<number, typeof precinct>();
const cell = (x: number, z: number) => Math.floor(x / 4) * 100 + Math.floor(z / 4);
for (const b of precinct) {
  for (let x = Math.floor((b.x - b.w / 2 - 0.6) / 4); x <= Math.floor((b.x + b.w / 2 + 0.6) / 4); x++)
    for (let z = Math.floor((b.z - b.d / 2 - 0.6) / 4); z <= Math.floor((b.z + b.d / 2 + 0.6) / 4); z++) {
      const key = cell(x * 4, z * 4);
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key)!.push(b);
    }
}
// These individual meshes can be hidden for a frame when directly in front of the walker.
const cutaways = new Set([vajraSite, ...votives, ...sculptures, ...lions, ...parasols]);
export function precinctBlocked(x: number, z: number, camera = false) {
  return (
    cells.get(cell(x, z))?.some((b) => {
      // Small shrines have individual draw calls and can be cut away when they
      // fall between the camera and walker. Keep the boom clear of buildings.
      if (camera && (b.h < 1.5 || cutaways.has(b))) return false;
      const pad = camera ? (pagodas.includes(b) ? 0.52 : 0.12) : 0.32;
      return Math.abs(x - b.x) < b.w / 2 + pad && Math.abs(z - b.z) < b.d / 2 + pad;
    }) ?? false
  );
}

// Two opposing pairs of racks, with space for a spindle at each end.
export const wheelBanks = [-1, 1].flatMap((s) => [
  ...Array.from({ length: 10 }, (_, i) => ({
    x: pavilion.x + (i - 4.5) * 0.495,
    z: pavilion.z + s * 2.02,
    angle: s > 0 ? 0 : Math.PI,
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    x: pavilion.x + s * 2.64,
    z: pavilion.z + (i - 3) * 0.49,
    angle: (s * Math.PI) / 2,
  })),
]);
