// Run with node on Node 24+ or npx tsx. The artwork and hit test share the same wire centres.
const { rings, step } = require('../src/games/darts/board.ts');
const Jimp = require('jimp-compact');
const { writeFileSync } = require('node:fs');
const size = 1840;
const image = { width: size, height: size, data: Buffer.alloc(size * size * 4) };
let seed = 279;
const rand = () => (seed = Math.imul(48271, seed) >>> 0) / 4294967296 - 0.5;
const { abs, cos, sin, atan2, sqrt, round, min, max } = Math;
const red = [208, 37, 50],
  green = [5, 145, 106],
  white = [246, 219, 173],
  black = [29, 29, 32];
const palette = [red, green, black, red, black, red];
for (let j = 0; j < size; j++)
  for (let i = 0; i < size; i++) {
    const x = (i + 0.5) / 4 - 230,
      y = 230 - (j + 0.5) / 4,
      r = sqrt(x * x + y * y),
      a = atan2(x, y);
    const n = round(a / step),
      edge = (a - step * n) * r;
    let tint,
      light = 1 + y * 0.0007,
      grain = (rand() + rand() + rand()) * 10;
    const shine = cos(2 * a + 0.83);
    if (r < 171) {
      let ring = 0,
        wire = Infinity;
      for (const q of rings) {
        if (r > q) ring++;
        wire = min(wire, abs(q - r));
      }
      tint = palette[ring] || black;
      if (abs(n) % 2 && ring > 1) tint = tint === red ? green : white;
      if (r > 15.9) wire = min(wire, abs(r * step * 0.5 - abs(edge)));
      grain += rand() * 27 + 4 * sin(14 * x + sin(y * 7)) + rand() * 11 * sin(7 * y);
      if (rand() > 0.488) light *= 0.52;
      if (wire < 2.3) light *= 0.7 + wire * 0.13;
      if (wire < 0.68) {
        tint = [230, 218, 193];
        light = (1.1 - 0.75 * wire) * (0.92 + 0.1 * shine);
        grain *= 0.15;
      }
    } else {
      tint = [22, 24, 27];
      grain *= 0.72;
      light += shine * 0.24;
      if (r > 209) tint = [40, 32, 29];
      if (r > 213) tint = [13, 13, 15];
      if (r > 218) tint = [53, 29, 25];
      if (r > 224) tint = [13, 11, 12];
      if (abs(r - 211) < 1.13 || abs(r - 219) < 1.4 || abs(r - 224) < 0.68) {
        tint = [218, 159, 86];
        light *= 0.82 + 0.33 * shine + 0.21 * sin(r * 2.2);
        grain *= 0.25;
      }
      if (abs(r - 177) < 0.34 || (r < 180 && abs(edge) < 0.5)) tint = [109, 96, 76];
      const bolt = sqrt(edge * edge + (r - 211) ** 2);
      if (bolt < 1.6) tint = bolt < 1 ? [255, 225, 169] : [74, 56, 36];
    }
    const idx = 4 * (j * size + i);
    for (let k = 0; k < 3; k++) image.data[idx + k] = max(0, min(255, round(light * tint[k] + grain)));
    image.data[idx + 3] = 255;
  }
Jimp.read(image).then(async (texture) =>
  writeFileSync('assets/boards/darts.jpg', await texture.quality(94).getBufferAsync(Jimp.MIME_JPEG)),
);
