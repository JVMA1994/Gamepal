// Compressed walking distances, traced by eye from the street sequence.
// +X south, +Z east. Each section owns its approach up to the next junction.
// Widths include the margins for traders, poles and raised footpaths.
// Leave the Mayalu fork and its backdrop beyond the homes on the Bishnumati.
// Yatkha ends one metre inside the square, at the same street width.
export const yatkhaEnd = 872;
// Run straight out of the stair forecourt. Carry the river and the gallis
// east together, then curve Yatkha back behind the palace to its old gate.
export const dalluOffset = 228;
const streets = [
  [
    'Swayambhu Marg',
    'स्वयम्भू मार्ग',
    6,
    [
      [0, 14],
      [31, 30],
      [48, 35],
      [61, 44],
      [69, 57],
      [72, 73],
    ],
  ],
  [
    'Swayambhu Marg · Dallu',
    'डल्लु',
    5.8,
    [
      [79, 85],
      [92, 93],
      [107, 94],
    ],
  ],
  [
    'Dallu Chautara',
    'डल्लु चौतारा',
    5,
    [
      [119, 91],
      [137, 91],
      [147, 93],
      [151, 98],
    ],
  ],
  [
    'Bishnumati bridge',
    'विष्णुमती',
    4.5,
    [
      [151, 106],
      [151, 118],
    ],
  ],
  [
    'Yogbir Singh Marg · Tengal',
    'टेङ्गल',
    3.8,
    [
      [151, 130],
      [157, 143],
      [161, 155],
    ],
  ],
  [
    'Yogbir Singh Marg · Damai Tol',
    'दमाई टोल',
    3.15,
    [
      [158, 166],
      [157, 179],
      [160, 184],
    ],
  ],
  [
    'Damai Tol',
    'दमाई टोल',
    2.35,
    [
      [166, 185],
      [177, 184],
      [186, 186],
      [189, 189],
    ],
  ],
  [
    'Kaytahiti Marg',
    'काय्ताहिटी मार्ग',
    4,
    [
      [189, 197],
      [187, 211],
      [181, 220],
      [174, 224],
    ],
  ],
  [
    'Kankeshwari Marg · Pyaphal',
    'कंकेश्वरी मार्ग · प्याफल',
    4.75,
    [
      [162, 225],
      [149, 229],
      [143, 238],
      [143, 251],
      [146, 258],
    ],
  ],
  [
    'Yatkha Road · Pyaphal',
    'यट्खा सडक · प्याफल',
    3.35,
    [
      [151, 262],
      [164, 262],
      [177, 260],
      [194, 260],
      [212, 260],
      [230, 260],
      [248, 260],
      [266, 260],
      [284, 260],
      [302, 260],
      [320, 260],
      [338, 260],
      [356, 260],
      [374, 260],
      [392, 260],
      [410, 260],
      [428, 260],
      [446, 260],
      [464, 260],
      [482, 260],
      [500, 260],
      [518, 260],
      [536, 260],
      [554, 260],
      [572, 260],
      [590, 260],
      [608, 260],
      [626, 260],
      [644, 260],
      [662, 260],
      [680, 260],
      [698, 260],
      [716, 260],
      [734, 260],
      [752, 260],
      [770, 260],
      [788, 260],
      [806, 260],
      [824, 260],
      [842, 260],
      [860, 260],
      [yatkhaEnd, 260],
    ],
  ],
] as const;
export const course = streets.flatMap(([name, local, width, points], district) => {
  const start = Array.from({ length: 13 }, (_, i) => [0, 14 + i * 18]);
  const path = district === 0 ? [...start, [3, 245], [13, 255], ...points.slice(1)] : points;
  return path.map(([x, z], i) => {
    const t = Math.max(0, Math.min(1, (x - 338) / 342));
    const offset = district === 0 && i < start.length + 2 ? 0 : dalluOffset * (1 - t * t * (3 - 2 * t));
    return { x, z: z + offset, width, name, local, district };
  });
});
let length = 0;
export const runs = course.slice(0, -1).map((a, i) => {
  const b = course[i + 1],
    dx = b.x - a.x,
    dz = b.z - a.z,
    span = Math.hypot(dx, dz),
    start = length;
  length += span;
  return { a, b, start, end: length, span, dx: dx / span, dz: dz / span, yaw: Math.atan2(dx, dz) };
});
export const roadLength = length;
export const trafficEnd = runs.find((r) => r.a.district === 4)!.start;
export const yatkhaTree = { x: yatkhaEnd - 7.22, z: 258.12, radius: 0.58 };
export const yatkhaDog = { x: yatkhaEnd - 13.7, z: 262.16, radius: 0.74 };
const obstacles = [yatkhaDog, yatkhaTree];
export const inset = (i: number, sign: number, margin = 0) => {
  const p = course[i],
    l = runs[Math.max(i - 1, 0)],
    r = runs[Math.min(i, runs.length - 1)];
  // Miter both edges so the paving, kerbs and shop row meet around bends.
  const w = (sign * (p.width - margin)) / (1 + l.dx * r.dx + l.dz * r.dz);
  return { x: p.x + w * (l.dz + r.dz), z: p.z - w * (l.dx + r.dx) };
};
export function along(distance: number, offset = 0) {
  const r = runs.find((s) => s.end >= distance) ?? runs[runs.length - 1];
  const t = Math.max(0, Math.min(1, (distance - r.start) / r.span));
  return {
    x: r.a.x + (r.b.x - r.a.x) * t + offset * r.dz,
    z: r.a.z + (r.b.z - r.a.z) * t - offset * r.dx,
    width: r.a.width * (1 - t) + r.b.width * t,
    yaw: r.yaw,
    district: r.a.district,
  };
}
export const streetStops = streets.map(([name, local], district) => {
  const section = runs.filter((r) => r.a.district === district);
  const d = district === 3 ? section[1].start : (section[0].start + section.at(-1)!.end) / 2;
  const { x, z } = along(d),
    look = along(d + 6);
  return { name, local, x, z, lookX: look.x, lookZ: look.z };
});
export const bridge = streetStops[3];

// Nearby segments only. The route planner also samples this on a metre grid.
const cells = new Map<number, typeof runs>();
for (const r of runs) {
  for (
    let x = Math.floor((Math.min(r.a.x, r.b.x) - 7) / 16);
    x <= Math.floor((Math.max(r.a.x, r.b.x) + 7) / 16);
    x++
  )
    for (
      let z = Math.floor((Math.min(r.a.z, r.b.z) - 7) / 16);
      z <= Math.floor((Math.max(r.a.z, r.b.z) + 7) / 16);
      z++
    ) {
      const k = x * 64 + z;
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k)!.push(r);
    }
}
export function streetAt(x: number, z: number) {
  let distance = 0,
    best = Infinity,
    width = 0,
    district = 0;
  const candidates = cells.get(Math.floor(x / 16) * 64 + Math.floor(z / 16));
  if (!candidates) return;
  for (const r of candidates) {
    const u = x - r.a.x,
      v = z - r.a.z,
      t = Math.max(0, Math.min(r.span, u * r.dx + v * r.dz));
    const d = (u - t * r.dx) ** 2 + (v - t * r.dz) ** 2;
    if (d >= best) continue;
    best = d;
    distance = r.start + t;
    width = r.a.width + ((r.b.width - r.a.width) * t) / r.span;
    district = r.a.district;
  }
  const lateral = Math.sqrt(best);
  if (lateral > width) return;
  return { distance, lateral, width, district, name: streets[district][0] };
}
export function onStreet(x: number, z: number) {
  const q = streetAt(x, z);
  // The flowering tree and dog share the final stretch with pedestrians.
  if (q?.district === 9 && obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.radius)) return false;
  return !!q && q.lateral < q.width - (q.district === 3 ? 0.56 : 1.24);
}

// A short look ahead through each bend keeps guides and vehicles off the kerbs.
export function roadRoute(a: number, b: number) {
  const forward = b > a;
  const points = runs
    .filter((r) => r.start > Math.min(a, b) + 0.1 && r.start < Math.max(a, b) - 0.1)
    .map((r) => ({ x: r.a.x, z: r.a.z }));
  if (!forward) points.reverse();
  return points;
}
export function roadPose(distance: number, side: number) {
  const a = along(distance - 2.4),
    b = along(distance + 2.4),
    p = along(distance);
  const yaw = Math.atan2(b.x - a.x, b.z - a.z);
  return { ...p, x: p.x + Math.cos(yaw) * side, z: p.z - Math.sin(yaw) * side, yaw };
}

// One continuous circuit. Distance zero is the inbound mouth of Swayambhu Marg.
const lane = 1.49;
const islandRadius = 1.95;
const nearTurn = ((3 - lane) * Math.PI) / 2;
const farTurn = ((3 + lane) * Math.PI) / 2;
const islandTurn = islandRadius * Math.PI;
const turnaround = trafficEnd - 5; // straight section beyond the bridge
export const trafficLength = nearTurn + 70 + islandTurn + farTurn + 2 * turnaround + Math.PI * lane;

export function trafficAt(distance: number) {
  let t = ((distance % trafficLength) + trafficLength) % trafficLength;
  if (t < nearTurn) {
    const a = t / (3 - lane);
    return { x: -3 + (3 - lane) * Math.cos(a), z: 14 - (3 - lane) * Math.sin(a), yaw: a - Math.PI };
  }
  t -= nearTurn;
  if (t < 70 + islandTurn) {
    if (t >= 35 && t < 35 + islandTurn) {
      const a = (t - 35) / islandRadius;
      return {
        x: -38 - islandRadius * Math.sin(a),
        z: 11 + islandRadius * Math.cos(a),
        yaw: -Math.PI / 2 - a,
      };
    }
    const dir = t < 35 ? -1 : 1;
    const x = dir < 0 ? -3 - t : -38 + t - 35 - islandTurn;
    const u = Math.max(0, (-33 - x) / 5);
    const spread = lane + (islandRadius - lane) * u * u * (3 - 2 * u);
    return {
      x,
      z: 11 - dir * spread,
      yaw: (dir * Math.PI) / 2 - dir * Math.atan((6 * u * (1 - u) * (islandRadius - lane)) / 5),
    };
  }
  t -= 70 + islandTurn;
  if (t < farTurn) {
    const a = t / (3 + lane);
    return { x: -3 + (3 + lane) * Math.sin(a), z: 14 - (3 + lane) * Math.cos(a), yaw: Math.PI / 2 - a };
  }
  t -= farTurn;
  if (t < turnaround) return roadPose(t, lane);
  t -= turnaround;
  if (t < Math.PI * lane) {
    const center = along(turnaround);
    const a = t / lane;
    return { x: center.x + lane * Math.cos(a), z: center.z + lane * Math.sin(a), yaw: -a };
  }
  const q = roadPose(turnaround - (t - Math.PI * lane), -lane);
  return { ...q, yaw: q.yaw + Math.PI };
}
