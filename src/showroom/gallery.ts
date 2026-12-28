export const cars = [
  { name: 'Surya GT', type: 'Berlinetta', paint: '#ff890b', price: 1000000 },
  { name: 'Neel RS', type: 'Spider', paint: '#0c98e5', price: 1250000 },
  { name: 'Regent 38', type: 'Heritage', paint: '#252445', price: 2850000 },
  { name: 'Aruna V12', type: 'Track', paint: '#e30b21', price: 3400000 },
  { name: 'Maharaja S', type: 'Limousine', paint: '#161927', price: 1800000 },
  { name: 'Himal 6', type: 'Grand tourer', paint: '#e8dfd1', price: 2200000 },
] as const;
export const bikes = [
  { name: 'Kalo 900', type: 'Cruiser', paint: '#202333', price: 110000 },
  { name: 'Bajra R', type: 'Superbike', paint: '#363b47', price: 310000 },
  { name: 'Patan 77', type: 'Café racer', paint: '#cbc5b7', price: 180000 },
  { name: 'Agni RR', type: 'Superbike', paint: '#cd142a', price: 650000 },
  { name: 'Malla Twin', type: 'Custom', paint: '#e3b264', price: 920000 },
  { name: 'Indra V', type: 'Bobber', paint: '#485564', price: 240000 },
] as const;
export type Model = (typeof cars)[number] | (typeof bikes)[number];
export const fashion = [
  { name: 'Rani', type: 'Silk satin cape gown', paint: '#d51287', price: 1450 },
  { name: 'Nocturne', type: 'Velvet and lace maxi', paint: '#181321', price: 1950 },
  { name: 'Stardust', type: 'Crystal shift mini', paint: '#c0c3cd', price: 1250 },
  { name: 'Champagne', type: 'Brocade peplum gown', paint: '#e2c69e', price: 2400 },
  { name: 'Eclipse', type: 'Beaded evening gown', paint: '#180f27', price: 3250 },
  { name: 'Spring', type: 'Ivory trench coat', paint: '#f1e4cf', price: 1150 },
  { name: 'Autumn', type: 'Belted wool suit', paint: '#677888', price: 920 },
  { name: 'Riviera', type: 'Polo and cashmere knit', paint: '#445555', price: 500 },
  { name: 'Cobalt', type: 'Jacquard runway suit', paint: '#585966', price: 1650 },
  { name: 'Midnight', type: 'Wide-leg tuxedo', paint: '#162038', price: 1850 },
] as const;
export const watches = [
  { name: 'Prism', type: 'Rainbow chronograph', price: 148000, paint: '#edb695' },
  { name: 'Yantra', type: 'Openwork tonneau', price: 88000, paint: '#f2bd4f' },
  { name: 'Moti', type: 'Pearl bracelet', price: 192000, paint: '#f7d4a3' },
  { name: 'Sunrise', type: 'Gold dress watch', price: 24000, paint: '#ffcf73' },
  { name: 'Raat', type: 'Midnight open heart', price: 42000, paint: '#e8ab82' },
  { name: 'Lagoon', type: 'Twin time chronograph', price: 28000, paint: '#c6d4e2' },
  { name: 'Depth', type: 'Steel diver', price: 16500, paint: '#dbdfe5' },
  { name: 'Carbon', type: 'Skeleton tourbillon', price: 112000, paint: '#555360' },
] as const;
export type Level = 0 | 1 | 2 | 3;
export const levels = ['G · Fashion', '1 · Cars', '2 · Motorcycles', '3 · Watches'] as const;
const motors = [...cars, ...bikes].map((model, i) => {
  const bike = i >= cars.length;
  const slot = bike ? i - cars.length : i;
  const right = slot % 2 === 1;
  return {
    ...model,
    bike,
    level: bike ? (2 as const) : (1 as const),
    x: right ? 5.4 : -5.4,
    z: -7 - 8 * Math.floor(slot / 2),
    yaw: right ? -2.59 : -0.55,
  };
});
export const lineup = [
  ...fashion.map((model, i) => ({
    ...model,
    level: 0 as const,
    bike: false,
    x: i < 5 ? -3.6 : 3.6,
    z: -6 - (i % 5) * 4.5,
    yaw: i < 5 ? 0.67 : -0.67,
  })),
  ...motors,
  ...watches.map((model, watchId) => ({
    ...model,
    watchId,
    level: 3 as const,
    bike: false,
    x: watchId < 4 ? -3 : 3,
    z: -6 - 5 * (watchId % 4),
    yaw: watchId < 4 ? 0.99 : -0.99,
  })),
];
export const staff = [
  { x: -5, z: -1.45, yaw: 0, cast: 1 },
  { x: 3, z: -3.6, yaw: -0.85, cast: 3 },
  { x: -5.96, z: -19, yaw: 1, cast: 5 },
  { x: 5.96, z: -11, yaw: -1, cast: 0 },
];
export function assistantAt(x: number, z: number) {
  return staff.findIndex((person, i) => Math.hypot(person.x - x, person.z - z) < (i === 0 ? 2.56 : 1.73));
}

export function atLift(x: number, z: number) {
  return Math.abs(x) < 2 && z > 2.5;
}

export function nearby(x: number, z: number, level: Level) {
  let best = -1,
    distance = level === 0 || level === 3 ? 2.96 : level === 2 ? 4 : 5.1;
  lineup.forEach((item, i) => {
    const d = Math.hypot(item.x - x, item.z - z);
    if (item.level === level && d < distance) {
      best = i;
      distance = d;
    }
  });
  return best;
}

export function clear(x: number, z: number, level: Level) {
  return (
    Math.abs(x) < (level === 0 || level === 3 ? 8.32 : 9.4) &&
    z < 3.4 &&
    z > -27.4 &&
    !(x < -2.3 && x > -7.7 && z > -2.25 && z < 0.18) &&
    staff.every((p) => Math.hypot(x - p.x, z - p.z) > 0.63) &&
    lineup.every(
      (p) =>
        p.level !== level ||
        (level === 3
          ? Math.abs(x - p.x) > 1.07 || Math.abs(z - p.z) > 2.23
          : Math.hypot(x - p.x, z - p.z) > (level === 0 ? 1.32 : p.bike ? 2.15 : 3.24)),
    )
  );
}
