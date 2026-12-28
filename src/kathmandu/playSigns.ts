import { court, skateStop } from '../games/skate/park';
import { villageMesh, type V } from '../lounge/mesh';
import { casinoDoor, hotelZ, mallDoor, margX } from './avenue';
import { rosieDoorstep } from './oldTown';
import { letters } from './shops';

// Anchor each badge just in front of its entrance, on the approach side.
export const playSigns = [
  { x: mallDoor.x + 0.7, y: 2.58, z: mallDoor.z, reach: 38, visit: true },
  { x: court.left - 0.75, y: 2.82, z: skateStop.z, reach: 39 },
  { x: rosieDoorstep.x, y: 3.34, z: rosieDoorstep.z + 1.55, reach: 36 },
  { x: margX + 12.8, y: 2.51, z: hotelZ + 9.62, reach: 34 },
  { x: casinoDoor.x - 0.7, y: 2.5, z: casinoDoor.z, reach: 17 },
];

export function playSignMesh(visit = false) {
  const m = villageMesh(true);
  const ink = '#201931';
  function pill(radius: number, depth: number, color: string) {
    const point = (i: number): V => {
      const angle = (i * Math.PI) / 16;
      return [(i < 16 ? -0.58 : 0.58) - radius * Math.sin(angle), radius * Math.cos(angle), depth];
    };
    for (let i = 0; i < 32; i++) m.tri([0, 0, depth], point(i), point((i + 1) % 32), color);
  }
  pill(0.37, 0, ink);
  pill(0.32, 0.006, visit ? '#63edce' : '#ffca52');
  m.tri([-0.71, 0.17, 0.015], [-0.71, -0.17, 0.015], [-0.42, 0, 0.015], ink);
  letters(m, visit ? 'VISIT' : 'PLAY', -0.14, 0.018, visit ? 0.246 : 0.28, ink, 0.21);
  return m.vertices();
}
