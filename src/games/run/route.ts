import { course } from '../../kathmandu/dallu';
import { squareX, squareZ } from '../../kathmandu/oldTown';

const town = [
  [42, 170],
  [42, 153],
  [61, 153],
  [61, 141],
  [67, 128],
  [78, 124],
  [109, 127],
  [110, 116],
  [111, 110],
  [113, 47],
  [110, 30],
  [110, -54],
  [103, -56],
  [102, -63],
  [-38, -63],
  [-54, -68],
  [-71, -71],
  [-275, -71],
  [-276, -76.55],
  [-280, -76.55],
  [-282, -80],
  [-300, -79.5],
  [-315, -81],
  [-384, -81],
].map(([x, z], i) => ({
  x: x + squareX,
  z: z + squareZ,
  name:
    i < 7
      ? 'Basantapur'
      : i < 10
        ? 'Ganga Path'
        : i < 14
          ? 'New Road'
          : i < 16
            ? 'Sukra Path'
            : i < 17
              ? 'Janbahal'
              : i < 21
                ? 'Ason'
                : 'Jamal',
  width: i < 15 ? 3 : 2.6,
}));
const path = [...course, ...town];
const distance = [0];
for (let i = 1; i < path.length; i++)
  distance.push(distance[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].z - path[i - 1].z));
export const length = distance[distance.length - 1];
export const narrow = distance[course.length + 15];
function point(d: number) {
  let i = 1;
  while (i < distance.length - 1 && distance[i] < d) i++;
  const a = path[i - 1],
    b = path[i],
    t = (d - distance[i - 1]) / (distance[i] - distance[i - 1]);
  return { x: a.x + t * (b.x - a.x), z: a.z + t * (b.z - a.z), name: b.name, width: b.width };
}
export function route(d: number, dir = 1, lane = 0) {
  const a = point(d - 2),
    b = point(d + 2),
    c = point(d);
  const yaw = Math.atan2(dir * (b.x - a.x), dir * (b.z - a.z));
  // Ease inward around the traders at the bend approaching Mayalu.
  const gap = d >= narrow ? 1.46 : Math.min(1.68, c.width * 0.33, 0.68 + 0.02 * Math.abs(d - 540));
  return { x: c.x - Math.cos(yaw) * lane * gap, z: c.z + Math.sin(yaw) * lane * gap, yaw, name: c.name };
}
