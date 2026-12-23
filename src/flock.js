import {
  cos,
  sin,
  min,
  max,
  PI,
  tau,
  random,
  mix,
  smooth,
  line,
  label,
} from "./graphics";

// Side view of a starling. The wrist lags the shoulder on the upstroke
// and each primary opens independently. Both wings pass behind the head.
function starling(c, phase, bank, shade) {
  function wing(back) {
    const a = phase + (back ? 0.22 : 0);
    const lift = sin(a),
      fold = 0.5 - 0.5 * cos(a);
    const elbow = -0.025 + fold * 0.11;
    const wrist = elbow - 0.14 + 0.24 * cos(a);
    const high = -(lift * (back ? 0.32 : 0.44) + (back ? -0.15 : 0.14));
    const tip = -0.22 + 0.22 * cos(a);
    c.fillStyle = back ? "#48362d" : shade;
    c.beginPath();
    c.moveTo(-0.12, 0.03);
    c.quadraticCurveTo(elbow - 0.22, high * 0.32, wrist - 0.16, high * 0.78);
    c.lineTo(tip - 0.14, high * 1.42);
    c.lineTo(wrist + 0.11, high * 0.78);
    c.quadraticCurveTo(elbow + 0.2, high * 0.32, 0.13, -0.04);
    c.closePath();
    c.fill();
    for (let i = 0; i < 9; i++) {
      const f = i / 8,
        root = wrist - 0.18 + f * 0.28;
      const x = tip - 0.34 + f * 0.5;
      const y = high * (1.52 + 0.13 * sin(f * PI) - f * 0.38) - 0.05 * cos(a);
      c.beginPath();
      c.moveTo(root - 0.041, high * 0.68);
      c.quadraticCurveTo(x - 0.015, y * 0.95, x, y);
      c.quadraticCurveTo(x + 0.045, y * 0.88, root + 0.04, high * 0.69);
      c.fill();
    }
  }
  c.rotate(bank);
  wing(true);
  c.fillStyle = shade;
  c.beginPath();
  c.moveTo(-0.53, 0.16);
  c.lineTo(-0.32, 0.04);
  c.quadraticCurveTo(-0.12, -0.15, 0.16, -0.09);
  c.quadraticCurveTo(0.29, -0.23, 0.4, -0.12);
  c.lineTo(0.54, -0.1);
  c.lineTo(0.39, -0.069);
  c.quadraticCurveTo(0.29, 0.062, -0.09, 0.074);
  c.lineTo(-0.54, 0.21);
  c.fill();
  wing(false);
}
const sprites = new Map();
// A GPU canvas used as a source can promote a software destination
// mid-animation. The office window only needs twelve 48px silhouettes.
const windowSprites = new Map();
const clusters = [];
function cluster(index) {
  const g = document.createElement("canvas");
  g.width = g.height = 96;
  const ctx = g.getContext("2d"),
    r = random(65);
  for (let i = 0; i < 13; i++) {
    const x = 10 + 76 * r(),
      y = 12 + 72 * r();
    bird(ctx, x, y, 6 + r() * 5, (index * tau) / 8 + 5 * r(), 0);
  }
  return g;
}
export function bird(c, x, y, size, phase, bank, cache = sprites) {
  if (size > 13) {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    starling(c, phase, bank, "#19171a");
    c.restore();
    return;
  }
  const frame = ((Math.floor(phase * 2) % 12) + 12) % 12;
  if (!cache.has(frame)) {
    const g = document.createElement("canvas");
    g.width = g.height = 48;
    const b = g.getContext("2d", {
      willReadFrequently: cache === windowSprites,
    });
    b.translate(24, 24);
    b.scale(28, 28);
    starling(b, (frame * tau) / 12, 0, "#161415");
    cache.set(frame, g);
  }
  c.drawImage(
    cache.get(frame),
    x - size * 0.86,
    y - size * 0.86,
    size * 1.72,
    size * 1.72,
  );
}
const rng = random(204);
const flock = Array.from({ length: 4400 }, () => ({
  phase: rng() * 20,
  f: rng(),
  offset: rng() + rng() + rng() - 1.5,
  depth: rng(),
  beat: rng() * 8 + 7,
  drift: rng() - 0.5,
}));
export function distant(c, t, w, base, range, count, throughWindow = false) {
  for (const b of flock.slice(0, count)) {
    const f = (b.f + t * (0.032 + b.depth * 0.009)) % 1;
    const x = (f * 1.3 - 0.15) * w;
    const y =
      base +
      range *
        (sin(f * 6 + b.drift * 0.6) * 0.4 +
          b.offset * 0.4 +
          sin(t * 0.7 + b.phase) * 0.05);
    c.globalAlpha = 0.42 + b.depth * 0.41;
    bird(
      c,
      x,
      y,
      max(4, w * 0.005) * (1 + b.depth),
      b.phase + sin(t * 2 + b.phase) + t * 7,
      0.1,
      throughWindow ? windowSprites : sprites,
    );
  }
  c.globalAlpha = 1;
}
function tracking(c, x, y, r, a, w, h) {
  const col = "#e13910";
  c.strokeStyle = col;
  c.lineWidth = max(1.6, w * 0.0016);
  c.globalAlpha = smooth(a * 9) * smooth((1 - a) * 6);
  const fraction = smooth(a * 5);
  const s = r * (1.64 - fraction * 0.6);
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      c.beginPath();
      c.moveTo(x + i * s, y + j * s * 0.55);
      c.lineTo(x + i * s, y + j * s * 0.86);
      c.lineTo(x + i * s * 0.7, y + j * s * 0.86);
      c.stroke();
    }
  const k = max(14, w * 0.014);
  const end = x > w * 0.62 ? -1 : 1;
  const x0 = x + end * s,
    y0 = y - s * 0.86;
  const x1 = x0 + end * k * 0.9,
    y1 = y0 - k * 1.5;
  line(c, x0, y0, x1, y1, col, 1.3);
  line(c, x1, y1, x1 + end * k * 5.8, y1, col, 1.3);
  c.textAlign = end < 0 ? "right" : "left";
  c.shadowColor = "#fce4cc";
  c.shadowBlur = 6;
  label(
    c,
    x1,
    y1 - 6,
    fraction > 0.96 ? "Match found" : "Scanning…",
    "#ae2a09",
    k,
  );
}
export function sky(s) {
  const { c, t, w, h, phone, progress, py, entry, exit } = s;
  // Advect the group along a winding spine. Correlated waves in density,
  // altitude and turn angle keep the back of the flock following the front.
  const n = phone ? 1450 : min(3750, Math.round(w * 2.3));
  const drift = t * 0.48 + progress * 1.7;
  const sweep = w * (0.74 + 0.12 * sin(t * 0.42));
  c.globalAlpha = 0.4;
  c.beginPath();
  c.arc(w * 1.15, h * 0.87, sweep, 0, tau);
  c.strokeStyle = "#ed6124";
  c.lineWidth = 0.9;
  c.stroke();
  for (let i = 0; i < n; i++) {
    const b = flock[i];
    if (b.depth < progress * 0.39 + exit * 0.58) continue;
    const u =
      (b.f + t * 0.062 + progress * 0.15 + 0.01 * sin(drift + b.phase)) % 1;
    const d = sin(u * 10 - drift);
    const p = sin(u * 7 + drift * 0.8);
    const x =
      (1.48 * u - 0.24 + 0.086 * d + 0.012 * b.offset + 0.09 * b.drift) * w;
    const flow = phone
      ? 0.92 - 0.4 * u
      : 0.95 - 0.87 * smooth((u - 0.275) * 1.41);
    const y =
      (flow +
        (0.073 * p +
          0.039 * d +
          b.offset * (0.032 + 0.087 * (0.5 + 0.5 * sin(u * 16 - drift))) +
          0.018 * sin(u * 29 + b.phase + drift * 3) +
          0.03 * py) *
          (phone ? 0.57 : 1)) *
      h;
    if (x < 0 || x > w || y < 0 || y > h) continue;
    const size =
      (1.35 + pow3(b.depth) * 3.6) *
      max(0.84, w / 1550) *
      (1.2 + b.drift * 0.74);
    c.globalAlpha =
      (0.46 + b.depth * 0.53) *
      smooth((b.depth - progress * 0.39 - exit * 0.58) * 12);
    const phase = t * b.beat + b.phase;
    if (b.depth > 0.55) bird(c, x, y, size * 1.36, phase, 0);
    else {
      // Distant clusters share a heading. Articulate each sprite and
      // project its neighbours from the same depth to keep draw calls low.
      const f = Math.floor(phase * 1.4) % 8;
      if (!clusters[f]) clusters[f] = cluster(f);
      const z = size * 14;
      c.drawImage(clusters[f], x - z / 2, y - z / 2, z, z);
    }
  }
  c.globalAlpha = 1;
  for (let i = 0; i < (phone ? 11 : 23); i++) {
    const b = flock[i];
    const u = (b.f + t * (0.067 + 0.047 * b.depth) + progress * 0.24) % 1;
    const x = (u * 1.25 - 0.12) * w;
    const y =
      (phone
        ? 0.75 + b.offset * 0.113 - u * 0.09
        : 0.91 + b.offset * 0.24 - u * u * 0.53) *
        h +
      sin(t + b.phase) * h * 0.04;
    const k = (0.009 + b.depth ** 4 * 0.043) * max(720, w);
    const f = (0.525 + t * 0.081 + progress * 0.18) % 1;
    const proximity = Math.hypot(
      (x - w * (f * 1.28 - 0.14)) / max(w * 0.115, 86),
      (y - h * (phone ? 0.71 : 0.646)) / max(75, h * 0.16),
    );
    c.globalAlpha = 0.15 + 0.85 * smooth(proximity - 1);
    bird(
      c,
      x,
      y,
      k,
      t * (6 + b.drift) + b.phase + sin(t * 3),
      -0.23 * sin(t * 0.98 + b.phase),
    );
  }
  c.globalAlpha = 1;
  // A complete flight goes beyond both edges before the next acquisition.
  const u = mix(
    (0.525 + t * 0.081 + progress * 0.18) % 1,
    0.73,
    smooth(exit * 3.8),
  );
  const x = mix(w * -0.14, w * 1.14, u);
  const y =
    h *
    ((phone ? 0.77 : 0.75) -
      u * (phone ? 0.12 : 0.22) +
      0.046 * sin(u * 13.4) +
      0.024 * py);
  const size = max(43, min(w * 0.057, h * 0.1)) * (0.93 + 0.1 * sin(u * 9));
  bird(
    c,
    x,
    y,
    size,
    7.8 * t + 1.16 + sin(t * 2.8),
    -0.16 + 0.15 * cos(u * 12),
  );
  // The folded paper under the tracked wing carries into the ink scene.
  s.carrier = { x, y, size };
  c.fillStyle = "#cf3214";
  c.beginPath();
  c.moveTo(x - size * 0.25, y);
  c.lineTo(x - size * 0.05, y + size * 0.13);
  c.lineTo(x + size * 0.13, y + size * 0.018);
  c.fill();
  const from = phone ? 0.27 : 0.43,
    to = phone ? 0.78 : 0.84;
  if (u > from && u < to && entry < 0.24 && exit < 0.28)
    tracking(c, x, y, size * 0.89, (u - from) / (to - from), w, h);
}
function pow3(x) {
  return x * x * x;
}
