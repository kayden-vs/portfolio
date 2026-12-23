import {
  sin,
  cos,
  min,
  max,
  PI,
  mix,
  random,
  smooth,
  clamp,
  line,
  label,
  dot,
  stroke,
  surface,
} from "./graphics";

// A printable strip of price levels, tiled at changing depths. Sampling
// the same atlas keeps the moving prices sharply registered at high DPI.
let prices;
function atlas() {
  const c = surface(1728, 1152),
    rng = random();
  c.font = "500 17px Archivo,sans-serif";
  c.fillStyle = "white";
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 48; j++) {
      c.globalAlpha = 0.5 + rng() * 0.5;
      c.fillText(
        (312 + i * 0.08 + j * 0.001).toFixed(4),
        i * 72 + 1,
        j * 24 + 18,
      );
    }
  return c.canvas;
}
export function orders({ c, t, w, h, phone, progress, px, exit, entry }) {
  prices ||= atlas();
  const mid = h * (phone ? 0.718 : 0.6),
    speed = t * 0.24 + progress * 1.5;
  const start = w * (phone ? 0.47 : 0.409);
  const beat = (speed * 1.3) % 1;
  const edge = start + w * (0.024 * sin(speed * 2) + 0.016 * px);
  const n = Math.ceil(w / (phone ? 1.6 : 2.5));
  const rng = random(4901);
  c.strokeStyle = "#fff";
  for (const dir of [-1, 1]) {
    const span = dir < 0 ? edge : w - edge;
    const high =
      dir < 0 ? h * (phone ? 0.18 : 0.51) : h * (phone ? 0.18 : 0.46);
    const count = Math.round(n * (dir < 0 ? 0.41 : 0.59));
    const sign = dir < 0 ? 1 : -1;
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const x = edge + dir * u * span;
      const a = u * u * (3 - 2 * u);
      const wave =
        sin(u * 7 - speed * 3 + dir) * 0.11 + sin(u * 12 - speed * 4) * 0.043;
      const power = powHeight(u);
      const magnitude = high * (0.004 + a * 0.48 + power * (0.5 + wave));
      const extent = magnitude * (0.94 + 0.1 * rng());
      const y = mid + sign * extent;
      const thickness = (0.04 + 0.68 * a + 0.16 * sin(u * 4)) * magnitude;
      c.globalAlpha = 0.3 + rng() * 0.54;
      c.fillStyle = "#c2d2ff";
      const gap = max(1, w / 1300);
      c.fillRect(x, y, gap, -sign * thickness * (0.3 + 0.62 * rng()));
      c.fillStyle = "#fff";
      c.fillRect(x, y, gap, -sign * thickness * 0.091);
      for (let j = 0; j < 4; j++) {
        c.fillRect(
          x,
          y - sign * thickness * rng(),
          gap * 1.12,
          -sign * (1 + rng() * thickness * 0.13),
        );
      }
    }
    // Near columns carry individually legible prices.
    let u = 0.03;
    for (let i = 0; u < 1.05 && i < 160; i++) {
      const a = u * u * (3 - 2 * u);
      const wave =
        sin(u * 7 - speed * 3 + dir) * 0.11 + sin(u * 12 - speed * 4) * 0.043;
      const mag = high * (0.004 + a * 0.48 + powHeight(u) * (0.5 + wave));
      const band = (0.07 + 0.62 * a + 0.16 * sin(u * 4)) * mag;
      const col = max(3, (phone ? 33 : 65) * (0.09 + u * u) * max(1, w / 1500));
      const x = edge + dir * u * span;
      const y = mid + sign * mag;
      const sy = 220 + 218 * sin(speed * 0.9 + i * 237);
      c.globalAlpha = min(0.98, 0.53 + 0.5 * u);
      c.drawImage(
        prices,
        (i % 24) * 72,
        sy,
        70,
        min(700, (band * 72) / col),
        x - col / 2,
        dir < 0 ? y - band : y,
        col,
        band,
      );
      u += (col + 2) / span;
    }
  }
  c.globalAlpha = 1;
  if (exit > 0.36 || entry > 0.32) return;
  const y = mid;
  const x2 = w - (phone ? 30 : w * 0.17);
  line(c, edge, y, x2, y, "#ff5029", max(2, w / 650));
  const contact = mix(x2, edge, smooth(beat * 1.28));
  dot(c, contact, y, 4, "white");
  c.globalAlpha = 1 - clamp((beat - 0.77) * 5);
  if (beat > 0.77) {
    c.beginPath();
    c.arc(edge, y, 4 + (beat - 0.77) * 180, 0, PI * 2);
    c.strokeStyle = "white";
    c.lineWidth = 2;
    c.stroke();
  }
  c.globalAlpha = 1;
  label(
    c,
    phone ? x2 - 114 : x2 + 18,
    phone ? y + 24 : y + 5,
    "Match  ·  163 ns",
    "white",
    max(14, w * 0.012),
  );
}
function powHeight(u) {
  return Math.pow(u, 0.66);
}

export function engraving({ c, t, w, h, progress }) {
  const size = min(w * 0.4, h * 0.45);
  c.translate(w * 0.53, h * 0.5);
  for (let j = 0; j < 65; j++) {
    const f = j / 65,
      a = f * PI + t * 0.11 + progress * 1.2;
    c.beginPath();
    c.ellipse(
      size * 0.56 * cos(a * 2),
      size * 0.31 * sin(a * 2),
      size * 0.58,
      size * (0.2 + 0.14 * sin(4 * a)),
      a * 2 + 0.8,
      0,
      PI * 2,
    );
    c.strokeStyle = j === 35 ? "#fd4312" : "#171616";
    c.lineWidth = max(0.6, w * 0.001) * (j === 35 ? 3 : 1);
    c.stroke();
  }
}
