import {body,type Section} from '../lounge/loft';
import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import type { Model } from './gallery';

const rubber = '#101119',
  chrome = '#b2bbc7',
  glass = '#111e30',
  carbon = '#191b24',
  lamp = '#efffff',
  brass = '#dda75e',
  red = '#ff1834';
const sides = [-1, 1],
  tau = Math.PI * 2;
function wheel(
  m: VillageMesh,
  x: number,
  z: number,
  r: number,
  width: number,
  spokes: number,
  trim: string,
  bike = false,
) {
  const p = (i: number, k: number, d: number): V => [
    x + r * k * Math.cos(i * tau),
    r + r * k * Math.sin(i * tau),
    z + d * width,
  ];
  const profile: [number, number, string][] = [
    [1, 0, rubber],
    [0.99, 0.29, rubber],
    [0.93, 0.46, rubber],
    [0.79, 0.5, rubber],
    [0.76, 0.5, trim],
    [0.71, 0.49, chrome],
    [0.69, 0.43, carbon],
    [0.69, 0, carbon],
  ];
  for (const side of sides) {
    for (let i = 0; i < 40; i++) {
      const a = i / 40,
        b = (i + 1) / 40;
      for (let j = 1; j < profile.length; j++) {
        const [k, d] = profile[j - 1],
          [l, e, c] = profile[j];
        m.quad(p(a, k, d * side), p(b, k, d * side), p(b, l, e * side), p(a, l, e * side), c);
      }
      if (!bike) m.tri(p(a, 0.69, side * 0.35), p(b, 0.69, side * 0.35), p(0, 0, side * 0.35), rubber);
      const disc = bike ? 0.47 : 0.59;
      m.quad(
        p(a, disc, 0.373 * side),
        p(b, disc, 0.373 * side),
        p(b, 0.24, 0.373 * side),
        p(a, 0.24, 0.373 * side),
        '#666b73',
      );
      m.tri(p(a, 0.195, 0.51 * side), p(b, 0.195, 0.51 * side), [x, r, z + 0.56 * side * width], trim);
    }
    for (let i = 0; i < spokes; i++) {
      const t = i / spokes;
      m.quad(
        p(t, 0.14, side * 0.47),
        p(t + 0.024, 0.72, side * 0.46),
        p(t + 0.047, 0.72, side * 0.46),
        p(t + 0.1, 0.14, side * 0.47),
        trim,
      );
      m.branch(p(t, 0.14, side * 0.48), p(t + 0.024, 0.72, side * 0.48), 0.009, 0.006, chrome);
    }
    m.box(x - r * 0.45, r * 0.78, z + width * 0.417 * side, r * 0.19, r * 0.55, 0.035, red);
  }
}

function car(m: VillageMesh, { type, paint }: Model) {
  const classic = type === 'Heritage',
    limo = type === 'Limousine' || type === 'Grand tourer',
    track = type === 'Track',
    spider = type === 'Spider';
  const r = classic ? 0.425 : limo ? 0.395 : 0.365,
    axle = limo ? 1.78 : 1.52,
    trim = classic ? chrome : limo ? brass : '#383d48';
  if (classic) {
    body(
      m,
      [
        [-2.31, 0.48, 1.12, 0.61],
        [-1.86, 0.36, 1.24, 0.85],
        [0.2, 0.34, 1.29, 0.83],
        [0.66, 0.47, 1.26, 0.63],
        [2.15, 0.59, 1.2, 0.5],
      ],
      paint,
      0.36,
    );
    body(
      m,
      [
        [-2.1, 1, 1.39, 0.71],
        [-1.76, 1, 1.81, 0.8],
        [0.13, 1.13, 1.8, 0.77],
        [0.5, 1.15, 1.29, 0.74],
      ],
      glass,
      0.31,
    );
    body(
      m,
      [
        [-1.99, 1.68, 1.73, 0.66],
        [-1.6, 1.72, 1.89, 0.8],
        [0.09, 1.72, 1.86, 0.77],
        [0.23, 1.7, 1.75, 0.66],
      ],
      paint,
    );
    for (const s of sides) {
      m.box(0, 0.245, s * 0.88, 2.07, 0.105, 0.49, chrome, carbon);
      for (const x of [-1.83, -0.93, 0.13])
        m.branch([x, 1.15, s * 0.811], [x, 1.8, s * 0.724], 0.04, 0.037, chrome);
      for (let j = 0; j < 16; j++)
        m.branch(
          [0.69 + j * 0.08, 0.77, s * (0.675 - 0.007 * j)],
          [0.56 + j * 0.08, 1.18, s * (0.632 - 0.006 * j)],
          0.014,
          0.011,
          chrome,
        );
      for (const x of [-axle, axle])
        for (let j = 0; j < 22; j++) {
          const f = (i: number, d: number): V => [
            x + 0.64 * Math.cos(i * 0.15),
            r + 0.56 * Math.sin(i * 0.15),
            s * d,
          ];
          m.quad(f(j, 0.5), f(j + 1, 0.5), f(j + 1, 1.12), f(j, 1.12), paint);
          m.branch(f(j, 1.12), f(j + 1, 1.12), 0.036, 0.036, chrome);
        }
      m.branch([1.95, 1, s * 0.692], [2.2, 1, s * 0.692], 0.13, 0.19, chrome);
      m.branch([2.2, 1, s * 0.692], [2.25, 1, s * 0.692], 0.165, 0.002, lamp);
    }
    m.box(2.27, 0.39, 0, 0.12, 0.078, 2.04, chrome);
  } else {
    const h = limo ? 1.05 : 0.81;
    body(
      m,
      [
        [-2.42, 0.29, h - 0.09, 0.82],
        [-2.21, 0.2, h + 0.03, 1],
        [-1.54, 0.19, h + 0.13, 1.04],
        [-0.47, 0.17, h, 0.92],
        [0.56, 0.17, h - 0.04, 0.92],
        [1.55, 0.18, h + 0.04, 1.01],
        [2.13, 0.2, h - 0.16, 0.95],
        [2.44, 0.19, h - 0.3, 0.73],
      ],
      paint,
      limo ? 0.42 : 0.64,
    );
    const roof = limo ? 1.5 : 1.235;
    body(
      m,
      [
        [-1.85, h - 0.05, h + 0.08, 0.74],
        [-1.16, h - 0.06, roof - 0.1, 0.815],
        [-0.59, h - 0.09, roof, 0.82],
        [0.27, h - 0.09, roof - 0.04, 0.77],
        [1.14, h - 0.14, h - 0.04, 0.71],
      ],
      glass,
      0.68,
    );
    if (!spider)
      body(
        m,
        [
          [-1.31, roof - 0.2, roof - 0.136, 0.59],
          [-0.7, roof - 0.07, roof + 0.034, 0.67],
          [0.19, roof - 0.09, roof + 0.006, 0.643],
          [0.35, roof - 0.085, roof - 0.044, 0.567],
        ],
        limo ? brass : carbon,
      );
    for (const s of sides) {
      const pt = (x: number, y: number, z: number): V => [x, y, s * z];
      m.branch(pt(0.24, roof - 0.036, 0.605), pt(1.11, h - 0.05, 0.706), 0.026, 0.039, limo ? chrome : paint);
      if (limo) m.branch(pt(-0.56, h, 0.82), pt(-0.56, roof, 0.635), 0.034, 0.032, chrome);
      m.branch(pt(0.7, h, 0.84), pt(0.66, h + 0.11, 1.072), 0.035, 0.024, carbon);
      m.box(0.66, h + 0.084, s * 1.071, 0.16, 0.085, 0.19, paint);
      m.box(0, 0.173, s * 0.836, 2.34, 0.101, 0.29, carbon);
      m.branch(pt(-1.12, 0.232, 0.985), pt(1.12, 0.232, 0.985), 0.03, 0.03, trim);
      for (const x of [-axle, axle]) {
        for (let j = 0; j < 24; j++) {
          const arc = (k: number, d: number) =>
            pt(
              x + (r + 0.04) * Math.cos((k * Math.PI) / 24),
              r + (r + 0.04) * Math.sin((k * Math.PI) / 24),
              d,
            );
          m.quad(arc(j, 0.81), arc(j + 1, 0.81), arc(j + 1, 1.084), arc(j, 1.084), paint);
          m.branch(arc(j, 1.084), arc(j + 1, 1.084), 0.014, 0.014, limo ? trim : paint);
        }
      }
      m.branch(pt(-1.11, h - 0.123, 1.003), pt(0.85, h - 0.145, 0.94), 0.013, 0.01, limo ? chrome : paint);
      if (!limo) {
        m.quad(
          pt(-1.04, 0.32, 1.034),
          pt(-1.14, 0.78, 1.04),
          pt(0.51, 0.56, 0.944),
          pt(-0.57, 0.37, 0.99),
          carbon,
        );
        m.branch(pt(-1.05, 0.298, 1.04), pt(0.59, 0.57, 0.947), 0.046, 0.015, paint);
      }
      m.quad(
        pt(2.415, h - 0.326, 0.505),
        pt(2.275, h - 0.254, 0.866),
        pt(1.76, h - 0.037, 0.821),
        pt(2.2, h - 0.19, 0.55),
        carbon,
      );
      for (const k of [0, 0.053])
        m.branch(pt(2.335, h - 0.285 + k, 0.539), pt(1.87, h - 0.084 + k, 0.854), 0.024, 0.012, lamp);
      m.branch(pt(-2.44, h - 0.18, 0.23), pt(-2.38, h - 0.19, 0.87), 0.021, 0.038, red);
      m.branch(pt(-2.45, 0.314, 0.68), pt(-2.27, 0.314, 0.68), 0.078, 0.078, chrome);
      m.branch(pt(-2.455, 0.314, 0.68), pt(-2.46, 0.314, 0.68), 0.061, 0.001, rubber);
      m.branch(pt(-2.38, h - 0.19, 0.87), pt(-2.364, h - 0.19, 0.875), 0.038, 0.002, red);
      if (!limo) m.branch(pt(-1.05, 0.298, 1.04), pt(-1.089, 0.294, 1.036), 0.046, 0.001, paint);
    }
    m.box(-2.43, h - 0.291, 0, 0.034, 0.117, 0.444, carbon);
    m.box(-2.454, h - 0.252, 0, 0.018, 0.029, 0.361, chrome);
    m.box(-2.323, 0.19, 0, 0.196, 0.174, 1.524, carbon);
    for (let j = -3; j <= 3; j++) {
      m.box(-2.314, 0.144, 0.139 * j, 0.241, 0.107, 0.022, rubber);
    }
    body(
      m,
      [
        [1.91, 0.148, 0.296, 0.885],
        [2.262, 0.125, 0.29, 0.895],
        [2.47, 0.116, 0.244, 0.687],
      ],
      carbon,
      0.36,
    );
    for (const s of sides) {
      m.quad(
        [2.48, 0.234, s * 0.49],
        [2.271, 0.288, s * 0.899],
        [2.247, 0.142, s * 0.891],
        [2.477, 0.136, s * 0.649],
        carbon,
      );
      m.branch([2.485, 0.227, s * 0.5], [2.273, 0.289, s * 0.899], 0.036, 0.042, paint);
      m.branch([2.477, 0.136, s * 0.649], [2.247, 0.142, s * 0.891], 0.024, 0.027, chrome);
    }
    if (track) {
      for (const s of sides) m.branch([-1.96, 0.87, s * 0.54], [-2.1, 1.23, s * 0.54], 0.041, 0.036, carbon);
      m.box(-2.12, 1.205, 0, 0.39, 0.065, 2.13, carbon);
    }
  }
  const height = classic ? 0.88 : limo ? 0.51 : 0.21,
    x = classic ? 2.17 : 2.46;
  m.box(x, 0.235, 0, 0.046, height, 1.01, carbon);
  for (let i = -10; i <= 10; i++)
    m.box(x + 0.028, 0.24, i * 0.046, 0.022, height, 0.012, limo || classic ? chrome : '#3d4248');
  for (const s of sides)
    for (const a of sides) wheel(m, axle * a, s * 0.935, r, 0.315, limo || classic ? 19 : 8, trim);
}

function motorcycle(m: VillageMesh, { type, paint }: Model) {
  const sport = type === 'Superbike',
    cafe = type === 'Café racer',
    custom = type === 'Custom',
    cruiser = type === 'Cruiser';
  const axle = sport ? 0.735 : cruiser ? 0.97 : 0.865,
    trim = custom ? brass : cafe ? chrome : '#535b68',
    leather = cafe ? '#87432b' : custom ? '#c89754' : rubber;
  wheel(m, -axle, 0, 0.352, 0.258, sport ? 6 : 14, trim, true);
  wheel(m, axle, 0, 0.352, 0.17, sport ? 6 : 14, trim, true);
  body(
    m,
    [
      [-0.409, 0.57, 0.66, 0.118],
      [-0.11, 0.608, 0.916, 0.24],
      [0.27, 0.654, 0.993, 0.246],
      [0.44, 0.75, 0.91, 0.14],
    ],
    paint,
  );
  const seat = sport ? 0.91 : cruiser ? 0.63 : 0.776;
  body(
    m,
    [
      [-axle - 0.089, seat + 0.04, seat + 0.1, 0.08],
      [-axle + 0.12, seat, seat + 0.13, 0.15],
      [-0.412, 0.639, 0.745, 0.17],
      [-0.225, 0.65, 0.711, 0.128],
    ],
    leather,
  );
  for (const s of sides) {
    const p = (x: number, y: number, z: number): V => [x, y, s * z];
    const tube = (a: V, b: V, r: number, c = chrome) => m.branch(a, b, r, r, c);
    tube(p(-axle, 0.352, 0.162), p(0.236, 0.233, 0.158), 0.042, trim);
    tube(p(-axle, 0.352, 0.16), p(-0.527, seat, 0.14), 0.033, chrome);
    tube(p(-0.527, seat, 0.14), p(0.372, 0.81, 0.14), 0.04, carbon);
    tube(p(0.382, 0.85, 0.122), p(0.19, 0.231, 0.158), 0.036, trim);
    tube(p(axle, 0.352, 0.111), p(0.441, 1.04, 0.121), 0.032, chrome);
    tube(p(axle, 0.352, 0.111), p(axle * 0.81 + 0.078, 0.607, 0.12), 0.047, carbon);
    tube(p(0.46, 1, 0.114), p(0.356, cruiser ? 1.32 : 1.041, 0.324), 0.022, trim);
    tube(p(0.356, cruiser ? 1.32 : 1.041, 0.324), p(0.292, cruiser ? 1.32 : 1.041, 0.441), 0.031, rubber);
    const grip = cruiser ? 1.32 : 1.041;
    tube(p(0.354, grip, 0.33), p(0.419, grip - 0.031, 0.43), 0.009, chrome);
    tube(p(0.296, grip, 0.439), p(0.29, grip, 0.456), 0.028, trim);
    tube(p(0.365, grip, 0.315), p(0.39, grip + 0.114, 0.435), 0.009, carbon);
    m.branch(p(0.405, grip + 0.13, 0.46), p(0.373, grip + 0.13, 0.46), 0.047, 0.059, trim);
    m.branch(p(0.372, grip + 0.13, 0.46), p(0.368, grip + 0.13, 0.46), 0.051, 0.001, chrome);
    for (const t of [0.58, 0.87]) {
      const fork = (k: number) => p(axle + (0.441 - axle) * k, 0.352 + 0.688 * k, 0.111 + 0.01 * k);
      tube(fork(t), fork(t + 0.03), 0.043, sport ? brass : trim);
    }
    // Wrap a five-turn spring around each rear damper.
    const shock = (t: number) => p(-axle + 0.118 + 0.204 * t, 0.357 + (seat - 0.416) * t, 0.167);
    tube(shock(0), shock(1), 0.021, chrome);
    const coil = (i: number): V => {
      const [x, y, z] = shock(i / 40);
      return [
        x + 0.035 * Math.sin((tau * i) / 8),
        y - 0.019 * Math.sin((tau * i) / 8),
        z + s * 0.034 * Math.cos((tau * i) / 8),
      ];
    };
    for (let j = 0; j < 40; j++) tube(coil(j), coil(j + 1), 0.008, sport ? red : custom ? brass : trim);
    tube(p(-0.193, 0.354, 0.148), p(-0.193, 0.354, 0.314), 0.022, rubber);
    for (let i = 0; i < 7; i++) {
      const a = (i * tau) / 7,
        x = 0.035 + 0.097 * Math.cos(a),
        y = 0.338 + 0.097 * Math.sin(a);
      tube(p(x, y, 0.234), p(x, y, 0.246), 0.011, chrome);
    }
    tube(p(0.035, 0.338, 0.11), p(0.035, 0.338, 0.23), 0.15, carbon);
    m.branch(p(0.035, 0.338, 0.23), p(0.035, 0.338, 0.256), 0.128, 0.002, trim);
    for (let i = 0; i < 9; i++) {
      const a = p(s * (0.046 + i * 0.019), 0.411 + i * 0.026, 0.01);
      tube(a, [a[0], a[1], s * 0.194], 0.091, i % 2 ? chrome : carbon);
    }
    const pipe = [
      p(0.28, 0.643, 0.194),
      p(0.349, 0.433, 0.199),
      p(0.25, 0.259, 0.212),
      p(-0.19, 0.211, 0.223),
      p(-0.51, 0.22, 0.235),
    ];
    pipe.slice(1).forEach((v, i) => tube(pipe[i], v, 0.032, chrome));
    const outlet = p(-axle - 0.081, sport ? 0.47 : 0.298, 0.25);
    tube(pipe[4], outlet, 0.064, trim);
    tube(outlet, p(outlet[0] - 0.021, outlet[1], 0.25), 0.067, chrome);
    tube(p(outlet[0] - 0.021, outlet[1], 0.25), p(outlet[0] - 0.025, outlet[1], 0.25), 0.05, rubber);
    tube(p(-axle + 0.028, seat + 0.061, 0.059), p(-axle + 0.028, seat + 0.061, 0.194), 0.012, trim);
    m.crown(...p(-axle + 0.028, seat + 0.061, 0.194), 0.033, '#ff8e25');
    if (sport) {
      m.quad(
        p(-0.286, 0.19, 0.239),
        p(0.299, 0.183, 0.24),
        p(0.575, 0.968, 0.217),
        p(-0.115, 0.72, 0.27),
        paint,
      );
      tube(p(-0.28, 0.217, 0.246), p(0.403, 0.503, 0.26), 0.018, red);
    }
  }
  m.box(-axle - 0.076, seat + 0.018, 0, 0.048, 0.049, 0.16, red);
  m.branch([0.176, 0.969, 0], [0.176, 0.991, 0], 0.056, 0.047, chrome);
  for (const x of [axle, -axle])
    for (let j = 0; j < 14; j++) {
      const p = (i: number, s: number): V => [
        x + 0.396 * Math.cos(0.68 + i * 0.14),
        0.352 + 0.395 * Math.sin(0.68 + i * 0.14),
        s * (x > 0 ? 0.095 : 0.146),
      ];
      m.quad(p(j, 1), p(j, -1), p(j + 1, -1), p(j + 1, 1), paint);
    }
  if (sport)
    body(
      m,
      [
        [0.3, 0.931, 1.17, 0.14],
        [0.56, 0.784, 1.12, 0.232],
        [0.78, 0.847, 0.952, 0.178],
      ],
      glass,
    );
  for (const z of sport || custom ? [-0.096, 0.096] : [0]) {
    const x = sport ? 0.79 : 0.608,
      r = z ? 0.077 : 0.112;
    m.branch([x - 0.15, 0.923, z], [x, 0.923, z], r * 0.73, r, chrome);
    m.branch([x, 0.923, z], [x + 0.03, 0.923, z], r * 0.87, 0.001, lamp);
  }
}
export function vehicle(model: Model, bike: boolean) {
  const m = villageMesh(true);
  if (bike) motorcycle(m, model);
  else car(m, model);
  // Smooth adjacent facets of the same material but preserve sharp panel seams.
  const data = m.vertices();
  const groups = new Map<string, number[]>();
  for (let i = 0; i < data.length; i += 11) {
    const key = [0, 1, 2, 6, 7, 8].map((j) => Math.round(data[i + j] * 10000)).join('/');
    const group = groups.get(key);
    if (group) group.push(i + 3);
    else groups.set(key, [i + 3]);
  }
  const normals = new Float32Array(data);
  for (const group of groups.values())
    for (const i of group) {
      let x = 0,
        y = 0,
        z = 0;
      for (const j of group) {
        if (
          normals[i] * normals[j] + normals[i + 1] * normals[j + 1] + normals[i + 2] * normals[j + 2] <
          0.65
        )
          continue;
        x += normals[j];
        y += normals[j + 1];
        z += normals[j + 2];
      }
      const length = Math.hypot(x, y, z) || 1;
      data[i] = x / length;
      data[i + 1] = y / length;
      data[i + 2] = z / length;
    }
  return data;
}
