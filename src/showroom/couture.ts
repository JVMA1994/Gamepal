import type { Look } from '../character/catalog';
import { Model, tone, tau, type Point, type Ring } from '../character/geometry';
import { head } from '../character/head';
import { faceProfile } from '../character/face';
import { fashion } from './gallery';

// Material IDs in the studio gloss channel are read only by the boutique shader.
const satin = 1,
  lace = 2,
  crystals = 3,
  brocade = 4,
  velvet = 5,
  wool = 6,
  jacquard = 7,
  bead = 8;
const gold = '#e8b563',
  pearl = '#fff2d0',
  ink = '#110f1b';
const { cos, sin } = Math;
export function couture(id: number, look?: Look) {
  const m = new Model();
  const gown = id < 5;
  const { paint } = fashion[id];
  const skin = look?.skin ?? '#ebd6b9';
  const gem = (x: number, y: number, z: number, r: number, c = pearl) =>
    m.ball(c, x, y, z, r, r, r, 0, 7, bead);
  const cord = (color: string, r: number, ...points: Point[]) =>
    m.stroke(
      color,
      points.map(([x, y, z]) => [x, y, z, r]),
      7,
      bead,
    );
  const fabric = [satin, lace, crystals, brocade, velvet, wool, wool, wool, jacquard, velvet][id];
  const width = gown ? 0.51 : 0.58;
  // The fitted torso, sleeves and skirts use the same local tailoring coordinates.
  const neck: Ring[] = [
    [2.75, width, 0.35],
    [3.08, width + 0.02, 0.32],
    [3.19, 0.39, 0.24],
    [3.24, 0.175, 0.166],
    [3.58, 0.16, 0.155],
  ];
  m.rings(skin, neck);
  const bodice: Ring[] = [
    [1.77, 0.5, 0.36],
    [1.96, 0.463, 0.34],
    [2.16, 0.387, 0.29],
    [2.31, 0.38, 0.295],
    [2.48, 0.421, 0.34],
    [2.69, 0.49, 0.396],
    [2.83, 0.513, 0.394],
    [2.95, 0.51, 0.366],
  ];
  if (gown) {
    const low = id === 2 || id === 4;
    if (!low)
      bodice.push([3.07, 0.548, 0.34], [3.145, 0.53, 0.316], [3.225, 0.235, 0.197], [3.24, 0.18, 0.173]);
    else bodice.push([2.98, 0.5, 0.356], [2.985, 0.46, 0.326]);
    m.surface(
      paint,
      bodice.length - 1,
      (a, j) => {
        const [y, w, d] = bodice[j];
        const fold = id === 0 ? 0.014 * sin(23 * y + 4 * sin(a)) : 0;
        return [
          (w + fold) * sin(a),
          y - (id === 4 ? 0.2 * Math.pow(Math.max(0, cos(a)), 10) * Math.max(0, (j - 6) / 3) : 0),
          (d + fold) * cos(a),
        ];
      },
      64,
      fabric,
    );
    const hem = [0.055, 0.32, 1.27, 0.045, 0.034][id];
    const flare = [0.81, 0.7, 0.579, 0.89, 1.033][id];
    m.surface(
      paint,
      34,
      (a, j) => {
        const t = j / 34,
          y = hem + (2.18 - hem) * t;
        const skirt = Math.max(0, 1 - t * 2.1);
        const hip = Math.exp(-(((y - 1.78) / 0.32) ** 2));
        const pleat =
          (0.011 + 0.049 * skirt) * sin(13 * a + 0.71 * t + sin(a * 4)) + 0.016 * sin(7 * a - 4 * t);
        const w = 0.454 + 0.073 * hip + (flare - 0.454) * skirt ** 1.6 + pleat - 0.092 * t ** 9;
        const d = 0.326 + 0.062 * hip + (flare - 0.326) * skirt ** 1.7 + pleat - 0.048 * t ** 9;
        const train = id === 4 || id === 0 || id === 3 ? 0.37 * skirt ** 2 : 0;
        return [w * sin(a), y + 0.018 * (1 - t) * sin(13 * a), d * cos(a) - train];
      },
      96,
      fabric,
    );
    m.rings(
      id === 1 ? '#231828' : paint,
      [
        [2.11, 0.419, 0.318],
        [2.135, 0.42, 0.32],
        [2.25, 0.404, 0.311],
        [2.27, 0.397, 0.304],
      ],
      48,
      satin,
    );
    for (const s of [-1, 1]) {
      if (low)
        m.stroke(
          paint,
          [
            [s * 0.345, 2.935, 0.276, 0.059],
            [s * 0.392, 3.135, 0.175, 0.06],
            [s * 0.4, 3.185, 0, 0.06],
            [s * 0.377, 3.12, -0.201, 0.058],
            [s * 0.34, 2.94, -0.263, 0.06],
          ],
          12,
          fabric,
        );
      if (id === 4 || (s === 1 && id === 0)) {
        // Gathered shoulder train, narrow at the clasp and pleated at the hem.
        m.surface(
          id === 0 ? '#ac0759' : '#2b183a',
          25,
          (a, j) => {
            const t = 1 - j / 25;
            return [
              s * (0.425 + 0.45 * t + (0.073 + 0.46 * t) * sin(a)),
              0.048 + (3.14 * j) / 25,
              -0.122 - 0.79 * t + 0.096 * cos(a) + 0.064 * sin(11 * a) * t,
            ];
          },
          64,
          id === 0 ? satin : velvet,
        );
        gem(s * 0.44, 3.14, 0.138, 0.061, gold);
      }
      if (id === 4) {
        for (let i = 0; i < 6; i++) {
          const a = 0.12 + i * 0.235;
          const line: Point[] = [];
          for (let k = 0; k <= 28; k++) {
            const t = k / 28,
              y = 0.06 + t * 2.06,
              f = Math.max(0, 1 - 2.1 * t);
            const theta = a + 0.15 * sin(t * 5);
            const hip = Math.exp(-(((y - 1.78) / 0.32) ** 2));
            const w = 0.47 + 0.075 * hip + 0.58 * f ** 1.6 - 0.085 * t ** 9;
            const point: Point = [
              s * w * sin(theta),
              y,
              (0.35 + 0.06 * hip + 0.71 * f ** 1.7 - 0.046 * t ** 9) * cos(theta) - 0.37 * f * f,
            ];
            line.push(point);
            if (k % 2 === 0) gem(...point, 0.012);
          }
          cord('#c6afa9', 0.006, ...line);
          cord(
            '#e5d3cf',
            0.009,
            [s * 0.035, 2.2, 0.317],
            [s * (0.18 + i * 0.028), 2.52, 0.34 - i * 0.018],
            [s * (0.17 + i * 0.054), 2.84, 0.388 - i * 0.034],
            [s * 0.365, 2.98, 0.27],
          );
        }
      }
    }
    if (id === 0 || id === 3) {
      for (let k = 0; k < 4; k++)
        cord(
          tone(paint, 0.86),
          0.019,
          [-0.47, 2.75 + k * 0.075, 0.17],
          [-0.19, 2.82 + k * 0.067, 0.38],
          [0.19, 2.94 + k * 0.047, 0.34],
          [0.448, 3.12, 0.185],
        );
    }
    if (id === 3)
      m.surface(
        '#edd2aa',
        10,
        (a, j) => {
          const t = j / 10;
          return [
            sin(a) * (0.64 - 0.24 * t),
            1.88 + 0.32 * t + 0.18 * Math.abs(cos(a)) ** 8 * (1 - t),
            (0.45 - 0.14 * t) * cos(a),
          ];
        },
        60,
        brocade,
      );
    if (id === 1 || id === 3) {
      for (const s of [-1, 1])
        m.ball(paint, 0.25 + s * 0.093, 2.18, 0.295, 0.135, 0.067, 0.056, s * 0.37, 15, satin);
      gem(0.25, 2.18, 0.354, 0.044, gold);
      cord(paint, 0.049, [0.27, 2.18, 0.32], [0.439, 1.95, 0.245], [0.49, 1.62, 0.176]);
    }
  } else {
    const polo = id === 7,
      trench = id === 5;
    const shirt = trench ? '#883d4f' : id === 6 ? '#505b69' : polo ? paint : '#11111c';
    m.rings(
      shirt,
      [
        [1.83, 0.471, 0.329],
        [2.24, 0.437, 0.321],
        [2.82, 0.574, 0.368],
        [3.1, 0.58, 0.329],
        [3.22, 0.27, 0.214],
        [3.26, 0.192, 0.19],
      ],
      40,
      wool,
    );
    if (!polo) {
      const base = trench ? 0.93 : id === 6 ? 1.74 : 1.51;
      const rows: Ring[] = [
        [base, trench ? 0.68 : 0.576, 0.425],
        [1.84, 0.538, 0.407],
        [2.1, 0.489, 0.376],
        [2.35, 0.472, 0.363],
        [2.76, 0.56, 0.393],
        [3.06, 0.64, 0.368],
        [3.175, 0.55, 0.283],
        [3.24, 0.239, 0.207],
      ];
      // Opening at the front, with a roll line and contrasting satin lapels.
      m.surface(
        paint,
        rows.length - 1,
        (a, j) => {
          const [y, w, d] = rows[j],
            gap = [trench ? 0.62 : 0.028, 0.034, 0.027, 0.035, 0.32, 0.51, 0.64, 0.76][j];
          const angle = gap + (tau - 2 * gap) * (0.5 + 0.5 * sin(a));
          return [w * sin(angle), y, d * cos(angle)];
        },
        88,
        fabric,
      );
      const lapel = id === 9 ? '#333244' : tone(paint, 1.19);
      for (const s of [-1, 1]) {
        cord(
          lapel,
          0.071,
          [s * 0.18, 3.23, 0.168],
          [s * 0.367, 3.09, 0.301],
          [s * 0.25, 2.86, 0.381],
          [s * 0.065, 2.4, 0.38],
        );
        cord(lapel, 0.047, [s * 0.33, 3.056, 0.313], [s * 0.411, 3.026, 0.29], [s * 0.123, 2.54, 0.389]);
        cord(tone(paint, 0.78), 0.026, [s * 0.202, 1.96, 0.401], [s * 0.459, 2.01, 0.223]);
        if (id === 6 || trench) gem(s * 0.34, 1.942, 0.326, 0.021, gold);
      }
      for (let k = 0; k < 3; k++)
        for (const s of trench ? [-1, 1] : [0])
          gem(s * 0.162, 2.35 - k * 0.166, 0.396, 0.035, trench ? gold : ink);
      if (id === 6) {
        m.rings(
          '#495569',
          [
            [2.15, 0.5, 0.391],
            [2.278, 0.497, 0.386],
          ],
          48,
          wool,
        );
        for (const s of [-1, 1]) {
          cord(gold, 0.012, [s * 0.094, 2.16, 0.401], [s * 0.094, 2.27, 0.401]);
          cord(gold, 0.012, [-0.094, 2.215 + s * 0.056, 0.401], [0.094, 2.215 + s * 0.056, 0.401]);
        }
      }
    } else {
      for (const s of [-1, 1]) {
        m.stroke(
          '#f7ecd5',
          [
            [s * 0.18, 3.19, -0.27, 0.177],
            [s * 0.477, 3.165, -0.02, 0.155],
            [s * 0.415, 3.084, 0.272, 0.122],
            [s * 0.056, 2.81, 0.427, 0.121],
            [s * 0.076, 2.363, 0.41, 0.105],
          ],
          18,
          wool,
        );
      }
      m.ball('#eedfc8', 0, 2.82, 0.467, 0.158, 0.114, 0.1);
      m.rings('#5a3925', [
        [1.93, 0.484, 0.348],
        [2.013, 0.484, 0.347],
      ]);
      gem(0, 1.97, 0.361, 0.049, gold);
    }
    if (id === 9 || id === 8)
      for (let i = -10; i <= 10; i++)
        gem(0.023 * i, 3.01 + 0.133 * (i / 10) ** 2, 0.387 - 0.0012 * i * i, 0.018, id === 9 ? gold : pearl);
  }
  for (const s of [-1, 1]) {
    const x = s * (gown ? 0.234 : 0.264);
    const pants = ['#bba995', '#6d7e8c', '#eddfc4', '#141823', '#1b2439'][id - 5];
    if (!gown || id === 2 || id === 1) {
      const r = gown ? 0.145 : id > 7 ? 0.277 : 0.208;
      m.rings(
        gown ? skin : pants,
        [
          [0.109, r * 0.87, r * 0.87, 0, x],
          [0.229, r, r, 0, x],
          [0.65, r * 1.04, r * 1.07, 0, x],
          [0.95, r, r, 0, x],
          [1.43, r * 1.09, r * 1.13, 0, x],
          [1.93, gown ? 0.18 : 0.261, 0.29, 0, x],
        ],
        26,
        gown ? 0 : wool,
      );
      const shoe = id === 8 ? '#3028bf' : id === 6 ? '#352420' : id === 5 ? '#ecdfc0' : ink;
      m.ball(shoe, x, 0.128, 0.101, 0.178, 0.116, 0.309, 0, 20, satin);
      m.ball(ink, x, 0.051, 0.103, 0.186, 0.05, 0.315);
      if (!gown) cord(tone(pants, 0.85), 0.009, [x, 0.26, r], [x, 0.99, r], [x, 1.77, 0.29]);
    }
    const sleeve = id === 1 || id === 3 || id >= 5 || (id === 0 && s < 0);
    const long = sleeve && id !== 3 && id !== 0 && id !== 7;
    const shoulder = s * (width + 0.046);
    const arm = s * (width + 0.178);
    m.stroke(
      skin,
      [
        [shoulder, 3.022, 0, 0.13],
        [arm, 2.494, 0.025, 0.115],
        [arm, 2.227, 0.06, 0.11],
        [arm, 1.843, 0.119, 0.079],
      ],
      20,
      0,
    );
    m.ball(skin, shoulder, 3.002, 0, 0.15, 0.148, 0.152);
    m.ball(skin, arm, 1.755, 0.123, 0.087, 0.142, 0.083);
    m.ball(skin, arm - s * 0.067, 1.758, 0.178, 0.043, 0.072, 0.041, 0.15 * s);
    if (sleeve) {
      const end = long ? 1.89 : id === 0 ? 2.47 : 2.74;
      const r = id === 0 ? 0.232 : id === 1 ? 0.203 : 0.153;
      m.rings(
        paint,
        [
          [end, r, 0.181, 0.1, arm],
          [end + 0.034, r + 0.008, 0.191, 0.1, arm],
          [long ? 2.32 : 2.86, 0.177, 0.182, 0.045, arm],
          [2.965, 0.196, 0.217, 0, shoulder],
          [3.115, 0.169, 0.166, 0, shoulder],
          [3.16, 0.027, 0.025, 0, shoulder],
        ],
        32,
        fabric,
      );
      if (long) for (let j = 0; j < 3; j++) gem(arm + s * r, 1.95 + j * 0.055, 0.133, 0.019, gold);
    } else
      m.rings(
        gold,
        [
          [1.822, 0.092, 0.092, 0.12, arm],
          [1.869, 0.092, 0.092, 0.12, arm],
        ],
        20,
        bead,
      );
  }
  // Apply the player's build to the whole tailored shell, preserving seams.
  if (look) {
    const [breadth, waist] = {
      Petite: [0.88, 0.91],
      Regular: [1, 1],
      Athletic: [1.09, 0.93],
      Muscular: [1.17, 1],
      Full: [1.14, 1.26],
      Hourglass: [1.08, 0.87],
      Powerhouse: [1.28, 1.11],
    }[look.build];
    for (let i = 0; i < m.vertices.length; i += 11) {
      const y = m.vertices[i + 1];
      m.vertices[i] *= breadth * (1 + (waist - 1) * Math.exp(-(((y - 2.17) / 0.45) ** 2)));
      m.vertices[i + 1] *= look.height / 170;
    }
  } else {
    m.ball('#ebd6b9', 0, 3.91, 0, 0.412, 0.553, 0.437, 0, 24);
  }
  return m;
}
export function fittingHead(look: Look) {
  const m = new Model();
  const profile = faceProfile(look);
  m.scale = look.headSize / 100;
  m.offset = (3.345 * look.height) / 170 + (0.84 + Math.max(0, profile.chin - 0.84) * 0.82) * m.scale;
  head(m, look, profile);
  return m;
}
