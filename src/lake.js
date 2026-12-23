import {
  min,
  tau,
  sin,
  cos,
  smooth,
  mix,
  random,
  surface,
  line,
} from "./graphics";

// Each station gives the waterline of a raft in the 1586 × 992 composition.
// The arcs recede to opposite banks. A fill advances each queue one place.
const sides = [
  [
    [1109, 542, 62],
    [1033, 502, 45],
    [963, 486, 38],
    [901, 472, 32],
    [855, 460, 29],
    [820, 453, 25],
    [791, 445, 21],
    [768, 439, 18],
    [751, 433, 16],
    [741, 426, 14],
    [741, 420, 12],
  ],
  [
    [1164, 542, 62],
    [1241, 502, 45],
    [1296, 492, 39],
    [1346, 482, 36],
    [1395, 471, 32],
    [1437, 463, 28],
    [1473, 452, 24],
    [1497, 444, 21],
    [1510, 437, 19],
    [1517, 430, 16],
    [1516, 424, 14],
  ],
];
for (const [side, stations] of sides.entries()) {
  for (let i = 1; i <= 34; i++) {
    const u = i / 34;
    stations.push([
      side ? 1516 - 337 * u ** 1.42 : 741 + 385 * u ** 1.45,
      385 + (side ? 39 : 35) * (1 - u) ** 2.8,
      3 + 9 * (1 - u) ** 2,
    ]);
  }
}

const paper = new Image();
paper.fetchPriority = "low";
paper.src = "assets/scenes/lantern.webp";
// Keep the two full-resolution lanterns in one resident texture. Drawing
// crops straight from the WebP can force two decodes during a frame commit,
// even if the browser previously resolved HTMLImageElement.decode().
let texture;
export const ready = paper
  .decode()
  .then(async () => {
    const bitmap = window.createImageBitmap
      ? await createImageBitmap(paper).catch(() => paper)
      : paper;
    const atlas = document.createElement("canvas");
    atlas.width = paper.naturalWidth;
    atlas.height = paper.naturalHeight;
    atlas
      .getContext("2d", { willReadFrequently: true })
      .drawImage(bitmap, 0, 0);
    if (bitmap !== paper) bitmap.close();
    texture = atlas;
  })
  .catch(() => {});
const glow = surface(128, 128);
const light = glow.createRadialGradient(64, 64, 0, 64, 64, 64);
light.addColorStop(0, "#fff7ce");
light.addColorStop(0.28, "#ffb03965");
light.addColorStop(1, "#ff612000");
glow.fillStyle = light;
glow.fillRect(0, 0, 128, 128);

const rng = random(86);
const fragments = Array.from({ length: 158 }, () => [rng(), rng(), rng()]);
// Reflected columns break up as wave normals tilt towards and away from
// the viewer. Near the horizon, a pixel covers many more ripples.
function reflection(c, x, y, r, side, t, power) {
  const length = min(338, r * 3.48);
  const n = Math.min(158, Math.ceil(r * 2.2));
  c.fillStyle = side ? "#ff971e" : "#ffe5b8";
  c.globalAlpha = 0.19 * power;
  c.drawImage(
    glow.canvas,
    x - r * 0.6,
    y - length * 0.38,
    r * 1.2,
    length * 1.26,
  );
  for (let i = 0; i < n; i++) {
    const [a, b, k] = fragments[i];
    const q = i / n,
      v = q * length;
    const wave =
      sin((v + y) * 0.32 + t * 2.1 + sin(x * 0.13 + v * 0.12)) * 0.5 +
      cos(x * 0.051 + v * 0.58 - t * 2.7) * 0.5;
    const width = r * (0.65 - 0.45 * q) * (0.52 + 0.71 * a);
    const xx = x + wave * (1 + q * 6) + r * (b - 0.5) * (0.09 + q * 0.46);
    c.globalAlpha =
      power *
      (1 - smooth((q - 0.04) * 1.21)) *
      (0.16 + 0.79 * (0.5 + 0.5 * sin(k * 34 + t * 2 + wave * 2)));
    c.fillStyle =
      a + wave * 0.3 > 0.78
        ? side
          ? "#fff197"
          : "#fffced"
        : side
          ? "#ff9718"
          : "#ffd9a4";
    const thickness = (0.48 + k * 1.86) * min(1.44, r * 0.095);
    const dy = wave * 1.14;
    c.beginPath();
    c.moveTo(xx - width * 0.56, y + v + dy);
    c.quadraticCurveTo(
      xx - width * 0.29,
      y + v - thickness * 1.5,
      xx + width * 0.6,
      y + v - dy,
    );
    c.quadraticCurveTo(
      xx + width * 0.21,
      y + v + thickness * 1.5,
      xx - width * 0.56,
      y + v + dy,
    );
    c.fill();
  }
}

function lantern(c, x, y, r, side, t, power = 1) {
  const flicker = 0.67 + 0.12 * sin(4 * t + x) + 0.13 * sin(8 * t + y);
  if (r > 7) reflection(c, x, y, r, side, t, power);
  c.globalAlpha = power;
  c.save();
  c.translate(x, y);
  c.rotate(0.011 * sin(t * 1.5 + x));
  const size = texture?.height;
  if (size && r > 5) {
    c.drawImage(
      texture,
      (side + 0.14) * size,
      0.157 * size,
      0.7 * size,
      0.706 * size,
      -r * 0.5,
      -r * 1.08,
      r,
      r * 1.08,
    );
  } else {
    c.fillStyle = side ? "#ffb452" : "#fff1d0";
    c.fillRect(-r * 0.36, -r, r * 0.72, r);
  }
  c.globalAlpha = power * flicker * (side ? 0.52 : 0.8);
  c.drawImage(glow.canvas, -r * 0.77, -r * 1.1, r * 1.5, r * 1.46);
  c.restore();
}

function ring(c, x, y, r, p, alpha) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < 3; i++) {
    const k = p - i * 0.075;
    if (k < 0) continue;
    c.globalAlpha = alpha * (1 - p) * smooth(k * 9) * 0.75;
    c.strokeStyle = i === 1 ? "#4f3231" : "#ffcf89";
    c.lineWidth = 1.3;
    c.beginPath();
    c.ellipse(x, y, r * k, r * k * 0.133, 0, 0, tau);
    c.stroke();
  }
}
function boat(c, x, y, k, t, alpha) {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  c.rotate(0.045 * sin(2 * t) - 0.035);
  c.globalAlpha = alpha * 0.5;
  c.fillStyle = "#1c0d13";
  c.beginPath();
  c.ellipse(0, 0, 34, 5, 0, 0, tau);
  c.fill();
  function fold(points, from, to) {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    const g = c.createLinearGradient(-18, -17, 12, -3);
    g.addColorStop(0, from);
    g.addColorStop(1, to);
    c.fillStyle = g;
    c.fill();
  }
  c.globalAlpha = alpha;
  fold(
    [
      [-16, -8],
      [1, -34],
      [9, -7],
    ],
    "#ff9233",
    "#881c0b",
  );
  fold(
    [
      [1, -34],
      [16, -6],
      [1, -7],
    ],
    "#cf3609",
    "#512221",
  );
  fold(
    [
      [-34, -23],
      [2, -11],
      [-1, 0],
      [-23, -3],
    ],
    "#eb4b14",
    "#78200e",
  );
  fold(
    [
      [2, -11],
      [35, -17],
      [22, -3],
      [-1, 0],
    ],
    "#af2906",
    "#56100a",
  );
  line(c, -34, -23, 2, -11, "#ffa33c", 1.5);
  line(c, 2, -11, 35, -17, "#ff6625", 1.2);
  c.restore();
}

function waterline({ phone, w, h }) {
  const wide = w / 1586;
  // Leave the upper half free for the copy on portrait screens.
  const scale = phone ? min(w / 870, h / 1330) : min(wide, h / 872);
  const x = phone ? w * 0.52 - 1137 * scale : 0;
  const y = phone ? h * 0.69 - 542 * scale : h * 0.546 - 542 * scale;
  return { x, y, k: scale, sx: phone ? scale : wide };
}

export function orders(s) {
  const { c, t, entry, exit, progress } = s;
  const { x, y, k, sx } = waterline(s);
  c.translate(x, y);
  c.scale(k, k);
  const X = (u) => (u * sx) / k;
  const step =
    s.trade == null
      ? ((t + progress * 4.1 + (s.phase || 0) + 20) % 10) / 10
      : s.trade;
  const depart = smooth((step - 0.37) * 1.64);
  const advance = smooth((step - 0.51) * 2.08);
  const join = smooth((step - 0.18) * 5.4);
  const swell = (x, y) =>
    sin(x * 0.07 + y * 0.2 + t * 1.6) + 0.41 * sin(t * 2.28 + x * 0.12);
  for (let i = sides[0].length - 1; i > 0; i--) {
    for (const [side, queue] of sides.entries()) {
      const [x, y, r] = queue[i],
        next = queue[i - 1];
      const u = advance;
      const cx = mix(x, next[0], u),
        cy = mix(y, next[1], u),
        size = mix(r, next[2], u);
      const approach = i === 1 ? (side ? 3 : -3) * advance : 0;
      lantern(
        c,
        X(cx) + size * 0.05 * sin(t * 0.47 + y) + approach,
        cy + swell(cx, cy) * size * 0.021,
        size,
        side,
        t,
        min(0.96, 0.36 + size * 0.012),
      );
    }
  }
  const center = X(1137) - depart * 127;
  const cy = 542 + depart * 137;
  const r = 62 + depart * 39;
  for (const side of [0, 1]) {
    const cx =
      center +
      (side ? 1 : -1) * (r * (0.51 - 0.06 * join) + sin(t * 0.65) * 0.9);
    lantern(
      c,
      cx,
      cy + swell(cx, cy) * 1.42,
      r,
      side,
      t,
      1 - smooth((depart - 0.6) * 2.5),
    );
  }
  ring(c, X(1137), 546, 280, (step - 0.34) * 1.76, 1);
  const bx = X(1219) + 7 * sin(t * 0.7) - join * 12 + depart * 12;
  const by = 548 + 1.5 * swell(1219, 548) + sin(t * 0.9) * 3;
  s.boat = { x: x + k * bx, y: y + k * (by - 14), size: k };
  const alpha = smooth(1 - entry * 5.9);
  ring(c, bx, by, 72, (t * 0.44) % 1, 0.49 * alpha);
  boat(c, bx, by, 1, t, alpha);
  for (const [x, y, r] of [
    [1301, 610, 93],
    [1374, 674, 119],
    [1445, 805, 216],
  ]) {
    lantern(
      c,
      X(x) + sin(t * 0.25 + x) * r * 0.027,
      y + swell(x, y) * r * 0.013,
      r,
      1,
      t,
    );
  }
  if (exit > 0) ring(c, X(1137), 540, 1030, exit * 1.4, 1);
  c.globalAlpha = 1;
}

export function tradePreview(c, p, waiting) {
  const approach = smooth(p * 0.5);
  const drift = waiting ? 0 : smooth((p - 2) * 0.53);
  const gap = 215 - approach * (waiting ? 152 : 188) - 5 * smooth(p - 2);
  c.fillStyle = "#2c1f28";
  c.fillRect(0, 0, 560, 80);
  if (!waiting) ring(c, 280, 52, 237, (p - 1.8) / 2.4, 1);
  for (let side = 0; side <= 1; side++) {
    const dir = side ? 1 : -1;
    for (let i = 0; i < 8; i++)
      lantern(c, 280 + dir * (46 + 25 * i), 26 - i, 16 - i, side, p, 0.52);
    const back = waiting && !side ? smooth((p - 2) * 0.5) : 0;
    lantern(
      c,
      280 + dir * gap - 100 * drift - 37 * back,
      52 + drift * 12 - 17 * back,
      43 + 9 * drift - 24 * back,
      side,
      p,
    );
  }
  c.globalAlpha = 1;
}
