// Square-local metres. The apron under the scenery is continuous, but the
// player and camera should stay outside the display racks and temple fence.
export const janbahalPagoda = { x: -156.3, z: -64.51 };
export const shopHouse = { x: -167, z: -64.14 };
export const janbahalStop = {
  name: 'Janbahal · Machindranath Temple',
  local: 'जनबहाल मच्छिन्द्रनाथ मन्दिर',
  x: -149,
  z: -72,
  lookX: janbahalPagoda.x,
  lookZ: janbahalPagoda.z,
};
export const tailorStop = {
  name: 'Daura Suruwal & brass shops',
  local: 'दौरा सुरुवाल र भाँडा पसल',
  x: -163,
  z: -65,
  lookX: shopHouse.x,
  lookZ: shopHouse.z,
};

// [minX, minZ, maxX, maxZ]. Keep the full width through the old seam at -101.
export const janbahalBounds = [
  [-166, -73, -101, -68.4],
  [-184, -73, -166, -69.25],
  [-141.6, -68.4, -130.5, -65.3], // recessed gateway
  [-151.7, -68.4, -141.6, -66.65], // corner dresses
  [-159.5, -78.6, -138.5, -73], // open court opposite the pagoda
  [-165.1, -68.4, -160.7, -59.6], // passage between the pagoda and the shops
];

// Half extents include clearance for the rider.
const fixtures = [
  [janbahalPagoda.x, janbahalPagoda.z, 4.22, 4.21],
  [janbahalPagoda.x - 1.65, janbahalPagoda.z - 4.14, 0.72, 0.68], // offerings box
  [-143.057, -66.79, 0.66, 0.66],
  [-151.41, -66.59, 0.39, 0.39],
  [-144.93, -76.05, 3.4, 1.75], // lion plinths
  [-149.25, -76.21, 1.28, 1.28],
  [-151.5, -76.46, 1.38, 0.55],
  [-160.81, -69.48, 0.37, 0.37],
  [-161.79, -68.37, 1.04, 1.55], // rickshaw
  [-164.98, -66.84, 0.73, 1.16],
  [-147.29, -77.91, 1.12, 0.55],
  [-112.94, -72.8, 1.12, 0.55],
];
export function janbahalBlocked(x: number, z: number) {
  return fixtures.some(([u, v, w, d]) => Math.abs(x - u) < w && Math.abs(z - v) < d);
}
