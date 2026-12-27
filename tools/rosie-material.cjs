// Bake the two shared surfaces at 2.5 pixels per cloth unit. The SVG handles moving parts and pocket sizes.
const Jimp = require('jimp-compact');
const { writeFileSync } = require('node:fs');
const image = { width: 2750, height: 1500, data: Buffer.alloc(2750 * 1500 * 4) };
let seed = 314;
const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296 - 0.5;
const { sin, cos, exp, abs, min, max } = Math;
function pixel(x, y) {
  const u = min(x, 1000 - x),
    v = min(y, 500 - y),
    inside = min(u, v);
  if (inside >= -22) {
    // Flecks in the nap, three overlapping pools of light and soft shadows below the cushion.
    const light =
      0.72 + 0.22 * cos((y - 250) * 0.005) + 0.085 * cos((x - 500) * 0.017) * cos((y - 250) * 0.005);
    const shadow = 1 - 0.38 * exp(-max(0, inside) * 0.23) - 0.1 * exp(-max(0, inside) * 0.04);
    const grain = (random() + random()) * 12 + 2 * sin(x * 6 + y * 3) + sin(x * 1.7 - y * 5);
    return [19 * light + grain, 139 * light * shadow + grain, 91 * light * shadow + grain, 255];
  }
  const d = 48 - Math.hypot(min(0, u), min(0, v));
  if (d <= 0) return [21, 23, 29, 255];
  const across = u < v ? x : y,
    along = u < v ? y : x;
  const w =
    across +
    0.97 * sin(along * 0.023 + sin(across * 0.51)) +
    0.42 * sin(along * 0.054 + across * 0.34) +
    1.6 * sin(along * 0.012 + across * 0.27);
  const grain = sin(w * 5.08) + 0.75 * sin(w * 11.3) + 1.5 * sin(w * 1.68) + 0.6 * sin(w * 16.7);
  const l = 0.82 + 0.18 * cos(along * 0.017) + 0.1 * sin(along * 0.043) + 0.06 * grain + random() * 0.13;
  const bevel =
    d < 1.4 ? 0.25 : d < 2.3 ? 1.6 : d < 4.3 ? 0.48 : d < 5 ? 1.38 : d < 21 ? 1 : d < 22 ? 1.42 : 0.5;
  const gleam = 29 * exp(-((d - 7) ** 2) / 15) + 17 * exp(-((d - 18) ** 2) / 10);
  if (abs(d - 4.3) < 0.52 || abs(d - 21.8) < 0.58) return [218 * l, 164 * l, 90 * l, 255];
  return [132 * l * bevel + gleam, 57 * l * bevel + gleam, 29 * l * bevel + gleam, 255];
}
for (let j = 0; j < image.height; j++)
  for (let i = 0; i < image.width; i++) {
    const rgba = pixel((i + 0.5) / 2.5 - 50, (j + 0.5) / 2.5 - 50);
    for (let k = 0; k < 4; k++)
      image.data[(j * image.width + i) * 4 + k] = min(255, max(0, Math.round(rgba[k])));
  }
Jimp.read(image).then(async (texture) =>
  writeFileSync('assets/boards/rosie.jpg', await texture.quality(94).getBufferAsync(Jimp.MIME_JPEG)),
);
