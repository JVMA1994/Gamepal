// Looking away from the east steps (+Z), the bus park is right of the tree (-X).
export const stairApproach = { x: 1.48, z: 7.6 };
export const busPark = { name: 'Swayambhu bus park', local: 'स्वयम्भू बसपार्क', x: -26, z: 19 };
export const banyan = { x: -18.7, z: 17.4 };
export const bays = [
  { x: -34, z: 21 },
  { x: -34, z: 26 },
];
export const jamalShelter = { x: -384.5, z: -77.74 };
export const gateX = -26;
export const parkAngle = Math.atan2(busPark.x - bays[0].x, busPark.z - (bays[0].z + bays[1].z) / 2);
export function parkWalk(x: number, z: number) {
  if (x < -42.3 || z > 32.4) return false;
  if (Math.hypot(x + 38, z - 11) < .85) return false;
  if (z < 13.6) return z >= 8.35;
  if (Math.hypot(x - banyan.x, z - banyan.z) < 3.05) return false;
  // The shop row borders the east side. Keep the foot gate and driveway open.
  if (x > -22.9 && z > 14.9) return false;
  if (Math.abs(z - 14.25) < 0.65 && x <= -22 && Math.abs(x - gateX) > 2.26 && Math.abs(x + 38) > 3.35)
    return false;
  if (bays.some((b) => Math.abs(z - b.z) < 1.68 && Math.abs(x - b.x) < 4.04)) return false;
  if (Math.hypot(x + 29.61, z - 19.42) < 0.5) return false;
  if (Math.abs(z - 15.06) < 0.65 && (Math.abs(x + 31.55) < 1 || Math.abs(x + 23.35) < 1)) return false;
  if (z > 30 && x > -39.5 && x < -25.5) return false;
  return true;
}
export const atPark = (x: number, z: number) =>
  Math.hypot(x - busPark.x, z - busPark.z) < 4.4 ||
  bays.some((b) => Math.abs(x - b.x) < 6.3 && Math.abs(z - b.z) < 3.65);
