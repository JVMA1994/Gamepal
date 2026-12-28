// Metres in the same space as the street games. The paved spine runs north-south.
export const gate = { x: 5.75, z: -46, foot: -27, steps: 22, tread: 0.42, rise: 0.2, half: 5.1 };
export const spawn = { x: gate.x, z: -38.6 };
export const marketLevel = 3.2;
export const landing = marketLevel + gate.steps * gate.rise;
export const stairTop = gate.foot - gate.steps * gate.tread;
export const terraceView = { x: -10, z: -38 };
export const shepherds = [
  [-14, -38],
  [-28, -44],
] as const;
// Looking downhill along +Z, positive X is on the player's left.
export const homesteads = [
  { x: -13, z: 26, w: 7.6 },
  { x: -22, z: 28, w: 7.3 },
  { x: -31, z: 27, w: 7 },
  { x: -40, z: 29, w: 7.7 },
  { x: -51, z: 27, w: 7.6 },
  { x: -55, z: 9, w: 6.4 },
  { x: -53, z: 38, w: 7 },
  { x: -36, z: 39, w: 8 },
  { x: -25, z: 38, w: 7 },
  { x: -14, z: 40, w: 7.8 },
  { x: -55, z: -3, w: 6.5 },
];
export const roadCenter = gate.x;
export const stopZ = -21;
export const tunnelZ = 58;
export const clinic = { x: 42, z: 24 };
export const teaHouse = { x: 23, z: 10 };
const unit = (t: number) => Math.max(0, Math.min(1, t));
export function pastureLevel(x: number, z: number) {
  const side = unit((Math.abs(x - gate.x) - gate.half) / 6);
  const inland = Math.max(0, gate.foot - z);
  const contour = side * (1.1 * Math.sin(x * 0.19) + 0.48 * Math.sin(0.42 * x + z * 0.11));
  const k = Math.max(0, inland + contour * unit(inland / 4)) / 3.85;
  // Each grass bank rises over a short walkable incline, with a broad level bed above.
  const bench = (Math.floor(k) + unit((k % 1) / 0.34)) * 0.92;
  const path = unit(inland / (gate.steps * gate.tread)) * gate.steps * gate.rise;
  return path + (bench - path) * side;
}
export function mountainFloor(x: number, z: number) {
  if (z > gate.foot) {
    // A steady grade under the bus, four broad fields on either side.
    const side = unit((Math.abs(x - gate.x) - 6) / 5);
    const bend = 1.6 * Math.sin(x * 0.13) + 0.74 * Math.cos(x * 0.28);
    const k = 4 * unit((-8 - z + bend) / 17);
    const bench = (Math.floor(k) + unit((k % 1) / 0.27)) * 0.8;
    const lane = marketLevel * unit((1 - z) / 17);
    return lane + (bench - lane) * side;
  }
  if (Math.abs(x - gate.x) < gate.half)
    return marketLevel + Math.min(gate.steps, Math.ceil((gate.foot - z) / gate.tread)) * gate.rise;
  return marketLevel + pastureLevel(x, z);
}
export function gateObstacle(x: number, z: number, margin: number) {
  const d = Math.abs(x - gate.x);
  return (
    (d < 13.2 + margin && z < gate.z + 0.58 + margin) ||
    (d > gate.half - 0.3 - margin &&
      d < gate.half + 0.29 + margin &&
      z < gate.foot + 0.15 + margin &&
      z > stairTop - 0.15 - margin) ||
    homesteads.some((h) => Math.abs(x - h.x) < h.w / 2 + margin && Math.abs(z - h.z) < 2.25 + margin)
  );
}

// Estimate the next metre on the same slope used by travel and the renderer.
export function gradeFactor(
  x: number,
  z: number,
  dx: number,
  dz: number,
  mode: 'walk' | 'cycle' | 'motor' | 'horse',
) {
  const length = Math.hypot(dx, dz);
  if (!length) return 1;
  const rise = mountainFloor(x + dx / length, z + dz / length) - mountainFloor(x, z);
  return 1 / (1 + Math.max(0, rise) * { walk: 1.1, cycle: 1.6, motor: 0.48, horse: 0.8 }[mode]);
}
