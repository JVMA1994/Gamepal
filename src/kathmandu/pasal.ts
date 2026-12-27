import { villageMesh, type V, type VillageMesh } from '../lounge/mesh';
import { paintings } from './courtStalls';
import { lettering } from './lettering';
import { letters, mannequin } from './shops';

const timber = '#542f23',
  dark = '#302025',
  brass = '#cb9044',
  milk = '#f7e5c6',
  steel = '#b5c1c3',
  red = '#b92f21',
  green = '#12605a',
  blue = '#295389',
  saffron = '#f79312',
  ink = '#22222b';
const dyes = ['#d82d28', '#f9cf24', '#247da3', '#4ea343', '#923883', '#ed7058', milk, '#db7229'];
const signs = {
  kirana: ['किराना पसल', 'TARA KIRANA', red],
  clay: ['पसल', 'MATKA', timber],
  spices: ['किराना पसल', 'MASALA', green],
  tea: ['चिया खाजा', 'CHIYA', green],
  sweet: ['मिठाई घर', 'MITHAI GHAR', '#9c2551'],
  flower: ['फूल माला', 'SAYAPATRI', red],
  fabric: ['कपडा', 'MAKHAMALI FABRICS', '#643256'],
  medicine: ['औषधि', 'PHARMACY', '#18665b'],
  cycle: ['साइकल', 'PAILA CYCLES', '#1b4361'],
  lokta: ['कागज कला', 'LOKTA PAPER', green],
  mobile: ['मोबाइल', 'MOBILE CARE', blue],
  fruit: ['फलफूल', 'FRESH FRUIT', '#853522'],
  barber: ['सैलुन', 'DALLU SALON', red],
  gold: ['सुन चाँदी', 'SUNAKHARI GOLD', '#853631'],
  momo: ['मःमः', 'BHAI MOMO', red],
  bakery: ['बेकरी', 'BREAD AND CAKES', '#87442c'],
  dress: ['सिलाइ', 'TAILORS', '#924464'],
  dental: ['दाँत', 'DENTAL', green],
  paint: ['रङ पसल', 'PHULBARI PAINTS', blue],
  optics: ['चस्मा', 'OPTICALS', ink],
  hardware: ['हार्डवेयर', 'DHOKA HARDWARE', '#a33619'],
  book: ['पुस्तक', 'BOOK HOUSE', timber],
  lodge: ['लज', 'LODGE', '#3a486c'],
  art: ['थाङ्का', 'THANGKA', timber],
  phone: ['टेलिफोन', 'PCO', '#d68f12'],
  metal: ['पसल', 'DHATUKALA METAL CRAFT', '#492d28'],
  bowls: ['पसल', 'HOUSE OF SINGING BOWLS', '#59274e'],
  photo: ['पसल', 'AINA PHOTO STUDIO', blue],
  travel: ['पसल', 'CHARA TRAVELS', '#ca6225'],
  shoes: ['पसल', 'EVEREST VIEW SHOES', '#a82d34'],
};
export type ShopKind = keyof typeof signs | 'gate' | 'home' | 'shutter';

export function label(
  m: VillageMesh,
  word: string,
  x: number,
  y: number,
  z: number,
  h: number,
  c: string,
  at: (x: number, y: number, z: number) => V = (u, v, d) => [u, v, d],
) {
  const dots = lettering[word].match(/....../g)!.map((hex) => parseInt(hex, 16));
  const w = Math.max(...dots.map((v) => (v >> 16) + (v & 255))),
    s = h / 24;
  for (const bits of dots) {
    const u = x + ((bits >> 16) - w * 0.5) * s,
      v = y + (((bits >> 8) & 255) - 6) * s,
      r = u + (bits & 255) * s;
    m.quad(at(u, v, z), at(r, v, z), at(r, v + s, z), at(u, v + s, z), c);
  }
}
function sign(m: VillageMesh, kind: keyof typeof signs) {
  const [word, english, c] = signs[kind];
  const traditional = kind === 'clay' || kind === 'kirana' || kind === 'spices';
  const w = traditional ? 2.65 : 4.98;
  m.box(0, 2.91, 0.36, w, 0.79, 0.4, c);
  for (const y of [2.94, 3.665]) m.box(0, y, 0.57, w, 0.025, 0.028, brass);
  label(m, word, 0, 3.21, 0.588, 0.356, '#fff4bf');
  letters(m, english, 3.002, 0.588, Math.min(0.167, w / (english.length + 1)), milk);
  if (kind === 'medicine' || kind === 'dental' || kind === 'phone' || kind === 'tea' || kind === 'lodge') {
    const x = -2.14;
    m.box(x, 3.85, 0.72, 0.06, 0.07, 1.56, ink);
    m.box(x, 2.68, 1.15, 0.105, 1.17, 0.72, c);
    for (const s of [-1, 1]) {
      const u = x + 0.061 * s;
      if (kind === 'medicine') {
        m.box(u, 3.03, 1.15, 0.026, 0.58, 0.19, milk);
        m.box(u, 3.23, 1.15, 0.026, 0.18, 0.55, milk);
      } else if (kind === 'tea') {
        m.box(u, 3.08, 1.14, 0.03, 0.26, 0.39, milk);
        m.box(u, 2.99, 1.16, 0.03, 0.035, 0.53, milk);
        for (const d of [-0.09, 0.07]) m.box(u, 3.4, 1.14 + d, 0.03, 0.14, 0.027, milk);
      } else if (kind === 'dental') {
        for (const d of [-0.1, 0.1]) {
          m.crown(u, 3.46, 1.15 + d, 0.142, milk);
          m.branch([u, 3.42, 1.15 + d], [u, 3.04, 1.15 + d], 0.13, 0.033, milk);
        }
      } else if (kind === 'phone') {
        m.box(u, 3.18, 1.15, 0.04, 0.22, 0.34, red);
        m.box(u, 3.45, 1.15, 0.04, 0.083, 0.52, red);
      } else {
        m.box(u, 3.18, 1.15, 0.03, 0.12, 0.52, milk);
        m.box(u, 3.08, 1.36, 0.03, 0.36, 0.04, milk);
      }
    }
  }
}
function vessel(m: VillageMesh, x: number, y: number, z: number, r: number, c: string) {
  const profile = [0.65, 1, 0.76, 0.47, 0.61, 0.38];
  const heights = [0, 0.76, 1.22, 1.47, 1.62, 1.62];
  for (let i = 1; i < profile.length; i++)
    m.branch(
      [x, y + heights[i - 1] * r, z],
      [x, y + (heights[i] + 0.001) * r, z],
      profile[i - 1] * r,
      profile[i] * r,
      i === 5 ? '#e08856' : c,
    );
  m.branch([x, y + 1.6 * r, z], [x, y + 1.601 * r, z], 0.41 * r, 0.001, dark);
}
export function bouquet(m: VillageMesh, x: number, y: number, z: number, c: string) {
  vessel(m, x, y, z, 0.19, '#a74e29');
  for (let i = 0; i < 14; i++) {
    const a = i * 2.41,
      r = Math.sqrt(i) * 0.078,
      v = y + 0.87 - r * 1.2;
    const u = x + r * Math.sin(a),
      w = z + r * Math.cos(a);
    m.tri([x - 0.04, y + 0.28, z], [u, v + 0.05, w], [x + 0.04, y + 0.3, z], i % 2 ? '#41733b' : '#658635');
    m.crown(u, v, w, 0.087, i % 4 ? c : '#ffd33d');
  }
}
function packets(m: VillageMesh, x: number, z: number, id: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a = x + 0.019 * Math.sin(i + id),
      y = 2.69 - 0.203 * i,
      c = dyes[(id + Math.floor(i / 3)) % 8];
    m.box(a, y, z, 0.151, 0.198, 0.026, c);
    m.box(a, y, z + 0.017, 0.153, 0.017, 0.008, milk);
    m.quad(
      [a - 0.07, y + 0.106, z + 0.019],
      [a, y + 0.185, z + 0.019],
      [a + 0.072, y + 0.106, z + 0.019],
      [a, y + 0.028, z + 0.019],
      milk,
    );
    m.box(a, y + 0.083, z + 0.024, 0.081, 0.052, 0.007, dyes[(id + 3) % 6]);
  }
}
export function garland(m: VillageMesh, x: number, y: number, z: number, w: number) {
  for (let i = 0; i < 48; i++) {
    const v = y - 0.23 * Math.abs(Math.sin((i * Math.PI) / 16));
    const u = x - w / 2 + (w * i) / 48;
    m.crown(u, v, z, 0.112, i % 3 ? saffron : '#ffbc1a');
    m.crown(u, v - 0.071, z + 0.05, 0.092, i % 2 ? '#e65012' : '#ff8713');
  }
}
function crate(m: VillageMesh, x: number, y: number, z: number, c: string) {
  m.box(x, y, z, 0.64, 0.35, 0.52, c);
  for (let i = -3; i <= 3; i++)
    for (const j of [0.1, 0.21]) m.box(x + i * 0.078, y + j, z + 0.264, 0.046, 0.079, 0.012, '#632d1d');
  m.box(x, y + 0.32, z, 0.68, 0.052, 0.55, c);
}
function jars(m: VillageMesh, x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const u = x + i * 0.265,
      c = dyes[(i + 1) % 8];
    m.branch([u, y, z], [u, y + 0.34, z], 0.113, 0.12, c);
    m.box(u, y + 0.092, z + 0.11, 0.159, 0.113, 0.023, milk);
    m.box(u, y + 0.13, z + 0.125, 0.093, 0.024, 0.012, red);
    m.branch([u, y + 0.34, z], [u, y + 0.39, z], 0.127, 0.127, i % 2 ? red : brass);
    m.branch([u, y + 0.39, z], [u, y + 0.391, z], 0.127, 0.001, i % 2 ? red : brass);
  }
}
function basket(m: VillageMesh, x: number, y: number, z: number, c: string, sack = false) {
  const w = sack ? 0.29 : 0.33,
    h = sack ? 0.72 : 0.29;
  m.branch([x, y, z], [x, y + h, z], 0.224, w, sack ? '#d8bd90' : '#98602c');
  for (let i = 0; i < 4; i++) {
    const r = 0.23 + ((w - 0.224) * i) / 3;
    m.branch(
      [x, y + (i * h) / 3, z],
      [x, y + (i * h) / 3 + 0.034, z],
      r,
      r,
      sack ? (i === 2 ? red : milk) : '#d49b4c',
    );
  }
  m.branch([x, y + h, z], [x, y + h + 0.165, z], w, 0.02, c);
  if (!sack)
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4,
        r = 0.062 * Math.sqrt(i);
      m.crown(x + r * Math.sin(a), y + h + 0.171 - r * 0.47, z + r * Math.cos(a), 0.082, c);
    }
}
function counter(m: VillageMesh, kind: ShopKind) {
  const old = kind === 'clay' || kind === 'spices' || kind === 'kirana';
  const fruit = kind === 'fruit',
    sweets = kind === 'sweet' || kind === 'bakery';
  m.box(0, 0.18, -0.16, 5.5, 0.54, 1.04, old ? '#9e4933' : timber);
  m.box(0, 0.71, -0.13, 5.54, 0.081, 1.15, '#c5aa89');
  if (kind === 'book' || kind === 'mobile' || kind === 'phone' || kind === 'medicine' || kind === 'dental') {
    for (let j = 0; j < 4; j++) {
      const u = -2.12 + j * 1.3;
      for (let i = 0; i < 4; i++)
        m.box(
          u,
          0.796 + i * 0.085,
          0.038,
          0.61,
          0.08,
          0.35,
          kind === 'book' ? dyes[(j + i) % 7] : i === 3 ? green : milk,
        );
    }
    if (kind === 'medicine' || kind === 'dental') {
      m.box(0, 0.225, 0.392, 4.98, 0.411, 0.045, green);
      m.box(0, 0.268, 0.422, 0.1, 0.322, 0.022, milk);
      m.box(0, 0.379, 0.422, 0.321, 0.104, 0.022, milk);
    }
  } else if (old) {
    m.box(0, 2.879, 0.289, 5.47, 0.053, 0.086, timber);
    for (let i = 0; i < 7; i++)
      vessel(m, -2.23 + i * 0.69, 0.79, 0.21, 0.116 + 0.045 * ((i + 2) % 4), i % 2 ? '#9e4122' : '#bf5c31');
    if (kind !== 'clay')
      for (let i = 0; i < 3; i++)
        basket(m, -1.9 + i * 0.64, 0.08, 0.708, [saffron, '#a3312b', '#889743'][i], true);
    if (kind === 'clay') {
      for (const t of [-1, 1]) vessel(m, t * 1.92, 0.08, 0.69, 0.314, '#a5492b');
      bouquet(m, 0.79, 0.08, 0.71, '#d8293b');
    } else for (let i = 0; i < 3; i++) crate(m, 2.08, 0.09 + i * 0.373, 0.73, dyes[(i + 1) % 3]);
    for (let i = 0; i < 13; i++)
      packets(m, (i - 6) * 0.396, 0.292, i + Number(kind === 'spices'), 3 + ((i * 7) % 6));
    if (kind !== 'spices') garland(m, 0, 2.93, 0.345, 5.54);
    jars(m, -0.18, 0.798, -0.21, 7);
  } else if (fruit) {
    for (let i = 0; i < 7; i++)
      basket(
        m,
        -2.25 + i * 0.735,
        0.79,
        0.04,
        ['#b03628', '#eb921c', '#9bbf33', '#f8c427', '#932840'][i % 5],
      );
    for (let i = 0; i < 4; i++) crate(m, -2 + i * 0.706, 0.19, 0.68, dyes[i]);
  } else if (sweets) {
    for (const x of [-2.48, 0, 2.48]) m.box(x, 0.79, 0.324, 0.054, 1.042, 0.06, brass);
    for (let j = 0; j < 3; j++) {
      const y = 0.79 + j * 0.45;
      m.box(0, y, 0.05, 5.08, 0.049, 0.71, steel);
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * 0.693;
        m.box(x, y + 0.052, 0.114, 0.626, 0.051, 0.48, milk);
        for (let t = -1; t <= 1; t++)
          for (let k = 0; k < 2; k++) {
            const c = [saffron, milk, '#84411f', '#fbcc6a', '#c77737'][(i + j) % 5];
            if ((i + j) % 2) m.crown(x + t * 0.18, y + 0.18, 0.208 - k * 0.19, 0.104, c);
            else m.box(x + t * 0.18, y + 0.096, 0.212 - k * 0.196, 0.162, 0.137, 0.156, c);
          }
      }
    }
    jars(m, -2.35, 1.75, 0.02, 4);
  } else if (kind === 'flower') {
    for (let i = 0; i < 7; i++) bouquet(m, (i - 3) * 0.723, 0.79, 0.19, i % 2 ? '#df2249' : saffron);
    garland(m, 0, 2.71, 0.42, 5.54);
    for (const x of [-2, 2]) bouquet(m, x, 0.17, 0.72, '#dc3865');
  } else if (kind === 'tea' || kind === 'momo') {
    kettle(m, -0.9, 0.805, 0.12, kind === 'momo');
    jars(m, 0.74, 0.8, 0, 5);
    for (let i = 0; i < 6; i++)
      m.branch([-0.42 + i * 0.164, 0.8, 0.182], [-0.42 + i * 0.164, 0.979, 0.182], 0.051, 0.074, '#ad522b');
    for (const x of [-1.79, 1.47]) {
      m.box(x, 0.598, 0.836, 0.45, 0.06, 0.43, red);
      for (const s of [-1, 1])
        for (const t of [-1, 1]) m.box(x + s * 0.167, 0.14, 0.836 + t * 0.16, 0.05, 0.46, 0.05, red);
    }
  } else if (kind === 'optics' || kind === 'gold') {
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.62;
      m.box(x, 0.81, 0, 0.49, 0.35, 0.256, '#741f30');
      for (const s of [-1, 1]) m.branch([x + s * 0.194, 1.14, 0.151], [x, 0.87, 0.151], 0.023, 0.022, brass);
    }
  } else jars(m, -2.29, 0.79, 0.1, 8);
}
export function kettle(m: VillageMesh, x: number, y: number, z: number, steamer = false) {
  if (steamer) {
    for (let j = 0; j < 4; j++) {
      const v = y + 0.185 * j;
      m.branch([x, v, z], [x, v + 0.184, z], 0.314, 0.319, steel);
      m.branch([x, v + 0.155, z], [x, v + 0.185, z], 0.334, 0.334, '#64727b');
      for (const s of [-1, 1]) m.box(x + s * 0.339, v + 0.126, z, 0.108, 0.043, 0.108, ink);
    }
    m.branch([x, y + 0.74, z], [x, y + 0.845, z], 0.32, 0.016, milk);
  } else {
    m.branch([x, y, z], [x, y + 0.31, z], 0.239, 0.176, steel);
    m.branch([x, y + 0.31, z], [x, y + 0.36, z], 0.18, 0.018, ink);
    m.branch([x + 0.16, y + 0.152, z], [x + 0.39, y + 0.358, z], 0.084, 0.042, steel);
    for (const s of [-1, 1]) m.branch([x + s * 0.2, y + 0.24, z], [x, y + 0.58, z], 0.024, 0.024, ink);
  }
}
export function pasal(kind: ShopKind) {
  const m = villageMesh(true);
  m.box(0, 0, -0.58, 5.83, 0.19, 1.86, '#9e8a7b');
  m.box(0, 0.19, -1.48, 5.8, 3.38, 0.18, '#321e19');
  for (const s of [-1, 1]) {
    m.box(s * 2.81, 0.19, -0.64, 0.19, 3.44, 1.77, timber);
    m.box(s * 2.78, 0.19, 0.088, 0.319, 0.28, 0.316, '#734427');
    m.box(s * 2.78, 2.57, 0.088, 0.429, 0.24, 0.366, '#744329');
  }
  if (kind === 'home' || kind === 'shutter' || kind === 'gate') {
    const shutter = kind === 'shutter',
      gate = kind === 'gate';
    m.box(0, 0.19, -0.26, 5.54, 3.44, 0.46, gate ? '#963a33' : shutter ? '#5c7884' : '#bf986e');
    if (shutter)
      for (let i = 0; i < 29; i++) m.box(0, 0.246 + i * 0.102, 0.011, 5.5, 0.019, 0.037, '#394959');
    else {
      for (const s of [-1, 1]) {
        const w = gate ? 2.58 : 1.17,
          x = s * (w * 0.5 + 0.019);
        m.box(x, 0.19, 0.021, w, 2.77, 0.127, gate ? '#7a2925' : '#2e5750');
        for (const a of [-1, 1])
          m.branch(
            [x + a * w * 0.4, 0.53, 0.097],
            [x - a * w * 0.4, 2.06, 0.097],
            0.038,
            0.038,
            gate ? '#4c2021' : '#57766b',
          );
        m.box(0.11 * s, 1.26, 0.123, 0.073, 0.27, 0.067, brass);
        for (let i = 0; i < 9; i++)
          m.box(x + (w * (i - 4)) / 10, 2.24, 0.091, 0.045, gate ? 1.17 : 0.59, 0.04, ink);
      }
      if (!gate) {
        garland(m, 0, 3.08, 0.21, 2.52);
        bouquet(m, 1.81, 0.192, 0.39, '#f64441');
        m.box(-1.96, 1.53, 0.06, 0.39, 0.47, 0.27, steel);
        m.box(-1.96, 1.69, 0.211, 0.26, 0.2, 0.04, ink);
      }
    }
    m.box(0, shutter ? 0.28 : 1.04, 0.176, 0.17, 0.189, 0.09, brass);
    return m.vertices();
  }
  sign(m, kind);
  const artwork = kind === 'art' || kind === 'lokta';
  const cloth = kind === 'dress' || kind === 'fabric';
  if (kind === 'metal') {
    for (let j = 0; j < 2; j++) {
      const y = 0.23 + j * 0.91;
      m.box(0, y, -0.73, 5.39, 0.11, 1.22, timber);
      for (let i = -3; i <= 3; i++) {
        const c = (i + j) % 2 ? brass : steel,
          x = i * 0.74;
        vessel(m, x, y + 0.12, -0.51, 0.255, c);
        m.branch([x, y + 0.51, -0.51], [x, y + 0.69, -0.51], 0.105, 0.184, c);
        m.branch([x, y + 0.69, -0.51], [x, y + 0.71, -0.51], 0.19, 0.193, milk);
      }
    }
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.576,
        y = 2.12 + Math.sin(i * 4) * 0.233;
      m.box(x, y, 0.08, 0.018, 2.94 - y, 0.018, brass);
      m.branch([x, y, 0.08], [x, y - 0.25, 0.08], 0.052, 0.179, i % 2 ? steel : brass);
      m.crown(x, y - 0.27, 0.08, 0.048, brass);
    }
  } else if (kind === 'bowls') {
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.54,
        y = 1.55 + 0.31 * Math.cos(i * 2.4);
      m.box(x, y, -0.14, 0.021, 2.85 - y, 0.022, brass);
      m.branch([x, y, -0.14], [x, y - 0.31, -0.14], 0.056, 0.206, brass);
      m.crown(x, y - 0.33, -0.14, 0.05, milk);
      for (const h of [0.31, 0.86]) {
        m.branch([x, h, 0.08], [x, h + 0.19, 0.08], 0.131, 0.24, brass);
        m.branch([x, h + 0.19, 0.08], [x, h + 0.22, 0.08], 0.24, 0.243, milk);
      }
    }
    for (const h of [0.2, 0.75]) m.box(0, h, 0, 5.34, 0.11, 0.63, timber);
  } else if (kind === 'photo') {
    for (const s of [-1, 1]) {
      m.box(1.77 * s, 0.19, -0.13, 1.41, 2.59, 0.12, milk);
      for (let i = -3; i <= 3; i++) m.box(1.77 * s + i * 0.15, 2.18, -0.054, 0.094, 0.43, 0.04, ink);
      m.box(1.39 * s, 1.18, 0, 0.08, 0.22, 0.1, brass);
    }
    paintings(m, 0, 1.49, -0.48, 2);
  } else if (kind === 'lodge' || kind === 'cycle' || kind === 'travel') {
    for (const s of [-1, 1]) {
      m.box(s * 1.32, 0.23, -1.31, 2.51, 2.51, 0.071, '#385567');
      for (const i of [0, 1, 2, 3]) m.box(s * (0.24 + i * 0.73), 0.23, -1.252, 0.062, 2.54, 0.06, steel);
      m.box(s * 0.16, 1.23, -1.18, 0.062, 0.36, 0.064, brass);
    }
  } else if (kind === 'paint') {
    m.box(0, 0.19, -0.86, 5.46, 2.62, 0.16, milk);
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.61;
      m.quad(
        [x - 0.63, 0.35, -0.74],
        [x - 0.046, 0.35, -0.74],
        [x + 0.56, 2.74, -0.74],
        [x, 2.74, -0.74],
        dyes[i],
      );
    }
    counter(m, kind);
  } else if (artwork) {
    for (const s of [-1, 1]) paintings(m, 1.32 * s, 1.18, -0.85, s + 2);
    for (let i = 0; i < 18; i++) m.box((i - 8.5) * 0.3, 2.55, 0.48, 0.263, 0.293, 0.033, dyes[i % 5]);
  } else if (kind === 'barber') {
    for (const s of [-1, 1]) {
      const x = s * 1.24;
      m.box(x, 0.91, -1.26, 1.62, 1.68, 0.134, timber);
      m.box(x, 1, -1.16, 1.49, 1.51, 0.061, '#a5bdc2');
      m.box(x, 0.91, -1, 1.76, 0.079, 0.56, steel);
      m.branch([x, 0.19, -0.34], [x, 0.666, -0.34], 0.17, 0.09, steel);
      m.box(x, 0.652, -0.34, 0.71, 0.156, 0.68, red);
      m.box(x, 0.799, -0.024, 0.68, 0.612, 0.13, '#773531');
      for (let j = 0; j < 13; j++)
        m.box(x + s * 0.93, 1.09 + j * 0.12, 0.1, 0.102, 0.12, 0.124, dyes[[0, 6, 2, 6][j % 4]]);
    }
  } else {
    const pharmacy = kind === 'medicine' || kind === 'dental';
    const phone = kind === 'mobile' || kind === 'phone';
    const books = kind === 'book';
    if (phone) m.box(0, 0.21, -1.33, 5.38, 2.62, 0.17, '#857565');
    for (let j = 0; j < 3; j++) {
      const v = 0.47 + j * 0.736;
      m.box(0, v, -1.12, 5.45, 0.08, 0.586, '#895231');
      for (let i = 0; i < 19; i++) {
        const x = (i - 9) * 0.28,
          c = dyes[(i * 7 + j * 3 + kind.length) % 8];
        if (kind === 'clay' || kind === 'spices') {
          if (i % 2 === 0)
            vessel(m, x, v + 0.09, -1.08, 0.156 + 0.032 * ((i + j) % 3), j % 2 ? '#a2442a' : '#bf6339');
        } else if (kind === 'shoes') {
          if (i % 2) {
            m.box(x, v + 0.09, -1, 0.437, 0.047, 0.19, milk);
            m.box(x, v + 0.137, -1, 0.433, 0.092, 0.19, c);
            m.box(x - 0.085, v + 0.21, -1, 0.251, 0.097, 0.18, c);
          }
        } else if (books || cloth) {
          for (const s of [-1, 1])
            m.box(
              x + 0.066 * s,
              v + 0.084,
              -1.13,
              0.121,
              cloth ? 0.657 : 0.45 + 0.061 * ((i + j) % 4),
              0.34,
              s === 1 ? c : dyes[(i + j) % 7],
            );
          if (books) m.box(x, v + 0.172, -0.95, 0.261, 0.024, 0.022, brass);
        } else if (phone) {
          for (const t of [0, 1]) {
            m.box(x, v + 0.102 + 0.326 * t, -1.18, 0.192, 0.293, 0.051, t ? c : dyes[(i + j) % 8]);
            m.box(x - 0.053, v + 0.313 + 0.326 * t, -1.142, 0.042, 0.057, 0.027, ink);
          }
        } else if (pharmacy) {
          for (let i = 0; i < 3; i++)
            m.box(x, v + 0.088 + 0.187 * i, -1.13, 0.256, 0.173, 0.25, i === 1 ? milk : steel);
          m.box(x, v + 0.294, -0.99, 0.231, 0.054, 0.03, c);
        } else if (
          kind === 'flower' ||
          kind === 'sweet' ||
          kind === 'bakery' ||
          kind === 'momo' ||
          kind === 'tea'
        ) {
          if (i % 3 === 0) jars(m, x, v + 0.08, -1.04, 2);
        } else if (kind === 'gold' || kind === 'optics') {
          m.box(x, v + 0.093, -1.21, 0.277, 0.619, 0.12, '#612137');
          m.box(x, v + 0.37, -1.133, 0.189, 0.055, 0.076, brass);
        } else {
          m.box(x, v + 0.084, -1.13, 0.244, 0.364 + 0.066 * (i % 4), 0.28, c);
          m.box(x, v + 0.194, -0.98, 0.172, 0.108, 0.028, milk);
        }
      }
    }
    if (cloth) {
      mannequin(m, -1.35, -0.35, red, true);
      mannequin(m, 0.85, -0.35, '#117763', true);
    } else counter(m, kind);
  }
  if (
    [
      'fruit',
      'tea',
      'cycle',
      'bowls',
      'fabric',
      'bakery',
      'momo',
      'mobile',
      'paint',
      'flower',
      'dress',
    ].includes(kind)
  ) {
    const c =
      kind === 'bowls' ? green : kind === 'cycle' ? '#efad24' : kind === 'tea' ? blue : signs[kind][2];
    for (let i = 0; i < 18; i++) {
      const x = -2.88 + i * 0.32,
        d = i % 2 ? c : kind === 'cycle' ? ink : milk;
      m.quad([x, 2.91, 0.192], [x + 0.32, 2.91, 0.192], [x + 0.32, 2.586, 1.015], [x, 2.586, 1.015], d);
      m.box(x + 0.16, 2.422, 1.01, 0.319, 0.165, 0.04, d);
    }
  }
  return m.vertices();
}
