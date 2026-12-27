// Local metres from the Durbar Square origin. The centre of Yogbir Singh
// Marg stays clear from the pink house right through the two temple courts.
export const annapurna = { x: -266, z: -77.5 };
export const smallTemple = { x: -272, z: -64 };
export const balkumari = { x: -213, z: -74.5 };
export const balkumariStop = {
  name: 'Balkumari Shrine',
  local: 'बालकुमारी मन्दिर',
  x: -210,
  z: -69.8,
  lookX: balkumari.x,
  lookZ: balkumari.z,
};
export const asonStop = {
  name: 'Ason Chowk',
  local: 'असन चोक',
  x: -255,
  z: -70.5,
  lookX: -268,
  lookZ: -71.8,
};
export const annapurnaStop = {
  name: 'Annapurna Temple',
  local: 'अन्नपूर्णा मन्दिर',
  x: annapurna.x,
  z: -64,
  lookX: annapurna.x,
  lookZ: annapurna.z,
};

// Limit the lane to the clear space between the displays. At the end
// of the timber braces the full width of the square becomes available.
export const asonBounds = [
  [-254.5, -72.95, -184, -69.25],
  [-282, -83, -254.5, -59],
];

export const waterCart = { x: -273, z: -74.7 };
export const planters = [
  [-260, -66.7],
  [-262.3, -66.7],
];
export const parasols = [
  [-260, -74.8],
  [-272, -79.1],
  [-279, -65.8],
];
export const marketBikes = [
  [-203, -72.78, 1.6],
  [-237, -69.36, -1.42],
  [-256, -73.45, 1.12],
  [-257.8, -73.9, 1.09],
  [-259, -68.14, -1.22],
  [-277, -79, 0.48],
  [-278, -78.25, 0.54],
];
const fixtures = [
  [annapurna.x, annapurna.z, 3.72, 3.82],
  [smallTemple.x, smallTemple.z, 2.63, 2.63],
  [balkumari.x, balkumari.z, 2.19, 2.37],
  [-247, -74.5, 6.26, 2.31], // diagonal timbers
  [waterCart.x, waterCart.z, 1.36, 1.89],
  [-261.1, -65.7, 2.02, 0.82],
  ...planters.map(([x, z]) => [x, z, 0.61, 0.61]),
  ...parasols.map(([x, z]) => [x, z, 0.8, 0.8]),
  ...marketBikes.map(([x, z, yaw]) => [
    x,
    z,
    0.51 + 0.61 * Math.abs(Math.sin(yaw)),
    0.51 + 0.61 * Math.abs(Math.cos(yaw)),
  ]),
];
export function asonBlocked(x: number, z: number) {
  return fixtures.some(([u, v, w, d]) => Math.abs(x - u) < w && Math.abs(z - v) < d);
}
