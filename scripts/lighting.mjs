// Static alpha ramps for scroll masks and exposure. During a transition
// only the size and position change, without creating new gradient shaders.
import sharp from "sharp";
const n = 384;
const clamp = (x) => Math.max(0, Math.min(x, 1));
const fade = (x, a, b) => clamp((x - a) / (b - a));
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const over = ([r, g, b, a], t) => [r, g, b, a * t];
const ink = [0, 0, 0, 1];
const { sin, cos, hypot } = Math;
// Quietly break up the edge of the ink wash at several scales.
const bleed = (x, y) =>
  sin(15 * x + 3 * cos(8 * y)) * cos(23 * y + sin(11 * x)) * 0.024 +
  sin(50 * x + sin(62 * y)) * cos(49 * y) * 0.012 +
  sin(283 * x + 169 * y) * 0.003;
const layers = {
  wash: (x, y) =>
    over(ink, 1 - fade(hypot(x - 0.5, y - 0.5) + bleed(x, y), 0.275, 0.456)),
  surface: (x, y) =>
    over(
      ink,
      fade(
        y +
          0.021 * sin(x * 6) +
          0.007 * cos(23 * x + 64 * y) +
          0.004 * sin(y * 521 + 4 * x),
        0.38,
        0.62,
      ),
    ),
  page: (x, y) => over(ink, fade(x + 0.17 * (y - 0.5), 0.412, 0.588)),
  foot: (x, y) => [20, 12, 19, 0.78 * fade(y, 0.84, 1)],
  desk: (x, y) => [
    8,
    5,
    2,
    0.77 - 0.17 * fade(x, 0, 0.33) - 0.6 * fade(x, 0.33, 0.6),
  ],
  bank: (x, y) => [
    255,
    224,
    190,
    1 - (1 - 0.86 * fade(x, 0.55, 0)) * (1 - 0.67 * fade(y, 0.85, 1)),
  ],
  dusk: (x, y) =>
    mix(
      [34, 36, 65, 1],
      [209, 115, 56, 0],
      fade(y * 0.7 + x * 0.3, 0.08, 0.78),
    ),
  feather: (x, y) => over(ink, fade(y, 0, 0.2)),

  aperture: (x, y) =>
    over(ink, 1 - fade(Math.hypot(x - 0.5, y - 0.5), 0.255, 0.5)),
  shade: (x, y) => [
    6,
    26,
    44,
    1 -
      (1 - 0.66 * fade(x + 0.04 * y, 0.65, 0)) * (1 - 0.67 * fade(y, 0.81, 1)),
  ],
  stars: (x, y) => [
    1,
    14,
    26,
    1 -
      (1 - 0.5 * fade(x, 0.52, 0)) *
        (1 -
          0.55 * fade(Math.hypot((x - 0.18) / 0.46, (y - 0.68) / 0.76), 1, 0)),
  ],
  dawn: (x, y) =>
    mix(
      [
        255,
        190 + 55 * fade(y, 0.58, 1),
        121 + 78 * fade(y, 0.58, 1),
        fade(y, 0.15, 1),
      ],
      [255, 239, 186, 1],
      fade(Math.hypot((x - 0.77) / 0.78, (y - 0.85) / 0.38), 0.94, 0) ** 2,
    ),
};
for (const [name, fn] of Object.entries(layers)) {
  const data = Buffer.alloc(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const [r, g, b, a] = fn(((i % n) + 0.5) / n, (Math.floor(i / n) + 0.5) / n);
    data.set([r, g, b, Math.round(255 * a)], 4 * i);
  }
  await sharp(data, { raw: { width: n, height: n, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile("assets/studio/" + name + ".png");
}
