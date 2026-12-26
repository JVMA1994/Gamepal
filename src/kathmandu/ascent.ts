// Stations measure horizontal distance uphill from the bus plaza. The east stair
// changes direction across the wooded slope and straightens at the summit.
export const rise = 0.165;
export const steps = 365;
export const top = steps * rise;

// Riser count, tread depth, length of the level landing above, lateral shift
// through the flight, and half width. The landings flare around the shrines.
const layout = [
  [3, 0.44, 1.65, 0, 4.9],
  [5, 0.43, 1.45, 0, 4.6],
  [6, 0.43, 2.55, 0, 4.4],
  [4, 0.43, 1.65, 0.32, 4.3],
  [6, 0.42, 1.9, 0.78, 4.1],
  [8, 0.4, 1.9, 1.6, 3.9],
  [9, 0.4, 2.2, 1.6, 3.9],
  [7, 0.4, 1.8, 0.84, 3.9],
  [10, 0.4, 2, 0.54, 3.85],
  [8, 0.4, 1.9, 0, 3.85],
  [9, 0.4, 2.25, 0, 3.85],
  [10, 0.4, 2, 0, 3.85],
  [8, 0.4, 2, 0, 3.85],
  [9, 0.4, 2.1, 0, 3.85],
  [8, 0.4, 2.2, 0, 3.85],
  [10, 0.4, 2, 0.48, 3.85],
  [10, 0.4, 2.2, 1.35, 3.9],
  [11, 0.4, 2.15, 1.96, 4],
  [10, 0.4, 2.15, 1.12, 4.2],
  [11, 0.4, 2.6, 0, 4.65],
  [11, 0.39, 2.9, 0, 4.85],
  [9, 0.39, 4.1, 0, 4.85],
  [12, 0.39, 2.4, -2.15, 4.25],
  [11, 0.39, 2.1, -2.68, 4],
  [14, 0.39, 2.1, -3.2, 4],
  [12, 0.39, 1.9, -1.98, 4],
  [12, 0.38, 2.35, -0.58, 4],
  [18, 0.36, 2.1, 0, 4],
  [23, 0.34, 2, 0, 4],
  [23, 0.33, 2.2, 0, 4],
  [23, 0.32, 2, 0, 4],
  [18, 0.32, 1.8, 0, 3.9],
  [17, 0.32, 0, 0, 3.9],
];

function buildFlights() {
  let start = 0,
    first = 0,
    x = 0;
  return layout.map(([count, tread, landing, shift, width], index) => {
    const end = start + count * tread;
    const next = end + landing;
    const flight = {
      index,
      start,
      end,
      next,
      first,
      x,
      count,
      tread,
      shift,
      width,
      nextWidth: layout[index + 1]?.[4] ?? width,
      divider: index < 4 ? 0 : index === 20 || index === 21 ? 1.8 : 0.44,
    };
    start = next;
    first += count;
    x += shift;
    return flight;
  });
}
export const flights = buildFlights();
export const run = flights[flights.length - 1].end;
export const center = -run - 27;

export function stairAt(distance: number) {
  const d = Math.max(0, Math.min(distance, run));
  const f = flights.find((f) => d <= f.next) ?? flights[flights.length - 1];
  const t = Math.min(1, (d - f.start) / (f.end - f.start));
  const landing = d > f.end ? (d - f.end) / (f.next - f.end) : 0;
  const step = f.first + Math.ceil(t * f.count);
  return {
    x: f.x + t * f.shift,
    width: f.width + landing * (f.nextWidth - f.width),
    divider: d > f.end ? 0 : f.divider,
    step,
  };
}

export const stepAt = (z: number) => stairAt(-z).step;

export function stairPath(z: number, side: number, climbing: boolean) {
  const points = flights
    .flatMap((f) => [f.start, f.end])
    .filter((d) => (climbing ? d > -z : d < -z))
    .map((d) => ({ x: stairAt(d).x + side * 2.52, z: -d }));
  return climbing ? points : points.reverse();
}
