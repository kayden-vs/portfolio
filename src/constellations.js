import {
  sin,
  cos,
  min,
  max,
  tau,
  random,
  clamp,
  smooth,
  line,
  dot,
  mix,
} from "./graphics";
import { keycaps } from "./keyboard";
export const skills = keycaps.concat([
  { label: "microservices", category: 1 },
  { label: "concurrency", category: 1 },
  { label: "distributed systems", category: 1 },
  { label: "GORM", category: 2 },
  { label: "unit and integration testing", category: 3 },
  { label: "benchmarking", category: 3 },
  { label: "CI/CD", category: 4 },
  { label: "Make", category: 4 },
]);

// Normalized chart coordinates, in skill-list order. Clusters trace a
// swan, arrow, cup, kite and bow, each with a different navigation star.
export const stars = [
  [12, 38],
  [22, 29],
  [30, 17],
  [43, 11],
  [15, 18],
  [35, 37],
  [56, 18],
  [71, 26],
  [78, 18],
  [74, 11],
  [9, 59],
  [24, 53],
  [34, 64],
  [31, 76],
  [18, 71],
  [46, 43],
  [59, 38],
  [67, 53],
  [54, 63],
  [42, 79],
  [81, 41],
  [92, 57],
  [82, 71],
  [63, 82],
  [54, 27],
  [67, 8],
  [87, 30],
  [24, 84],
  [49, 54],
  [61, 66],
  [72, 76],
  [88, 49],
];
const paths = [
  [0, 1, 2, 3, 2, 4, 2, 5],
  [24, 6, 25, 9, 6, 7, 8, 9, 8, 26],
  [10, 11, 12, 13, 27, 14, 10],
  [15, 16, 17, 29, 18, 28, 15, 28, 18, 19],
  [20, 31, 21, 22, 30, 23],
];
const rng = random(919);
const field = Array.from({ length: 385 }, () => [rng(), rng(), rng(), rng()]);

function spark(c, x, y, k, amt, warm) {
  c.save();
  c.translate(x, y);
  c.globalAlpha = amt;
  const r = 14 * k;
  const aura = c.createRadialGradient(0, 0, 0, 0, 0, r);
  aura.addColorStop(0, warm ? "#ffce76ed" : "#b0e5ffca");
  aura.addColorStop(0.24, warm ? "#efac5533" : "#a5dbff33");
  aura.addColorStop(1, "#bbcaff00");
  dot(c, 0, 0, r, aura);
  c.fillStyle = "#fff7ce";
  c.beginPath();
  for (let j = 0; j < 4; j++) {
    c.moveTo(0, -k * 7);
    c.quadraticCurveTo(k * 0.52, -k * 0.34, k * 4, 0);
    c.lineTo(0, 0);
    c.lineTo(-k * 1.15, 0);
    c.closePath();
    c.rotate(tau / 4);
  }
  c.fill();
  dot(c, 0, 0, k * 1.4, "#fff");
  c.restore();
}
export function night(s) {
  const { c, w, h, px, py, t, chart, entry, selected, group, dt, frozen } = s;
  if (!chart) return;
  const { left, top, width, height } = chart;
  const x = (u) => left + (width * u) / 100,
    y = (v) => top + (height * v) / 100;
  const unit = min(width, height) / 520;
  const tick = clamp(1 - entry);
  const chosen = group ?? Math.min(4, Math.floor(s.progress * 5));
  s.power ??= Array(5).fill(0);
  for (const [a, b, size, phase] of field) {
    const u = a * w + px * size * 5;
    const v = b * h * 0.72 + py * size * 6;
    c.globalAlpha =
      0.13 + 0.56 * (0.5 + 0.5 * cos(t * (0.7 + size) + phase * 19));
    dot(c, u, v, size * 1.3, "#e3f6ff");
  }
  c.globalAlpha = 1;
  // Celestial equator, angular subdivisions and the moving ecliptic.
  c.save();
  c.translate(x(50), y(46));
  c.rotate(-0.39);
  for (const r of [226, 257, 263]) {
    c.beginPath();
    c.arc(0, 0, unit * r, 0, tau);
    c.strokeStyle = "#efe4b944";
    c.lineWidth = 0.75;
    c.stroke();
  }
  c.beginPath();
  c.ellipse(0, 0, unit * 321, unit * 96, 0, 0, tau);
  c.strokeStyle = "#ffdb9d61";
  c.stroke();
  c.rotate(t * 0.012 + tick * 0.31);
  for (let i = 0; i < 180; i++) {
    c.rotate(tau / 180);
    const len = i % 15 === 0 ? 20 : i % 5 === 0 ? 9 : 4;
    line(
      c,
      unit * 257,
      0,
      unit * (257 - len),
      0,
      "#ffe8ae85",
      i % 15 === 0 ? 1.15 : 0.65,
    );
  }
  c.restore();
  for (let g = 0; g < paths.length; g++) {
    const power = (s.power[g] = mix(
      s.power[g],
      chosen === g ? 1 : 0,
      frozen ? 1 : 1 - Math.exp(-dt * 6),
    ));
    const nodes = paths[g];
    const drawn = smooth((tick - 0.16) * 1.5) * (nodes.length - 1);
    for (let j = 0; j < drawn; j++) {
      const [a, b] = stars[nodes[j]],
        [d, e] = stars[nodes[j + 1]];
      const u = clamp(drawn - j);
      line(
        c,
        x(a),
        y(b),
        x(mix(a, d, u)),
        y(mix(b, e, u)),
        power > 0.25
          ? "rgba(255,212,145," + (0.48 + 0.42 * power) + ")"
          : "#c6e9fa80",
        0.88 + power * 0.5,
      );
    }
  }
  for (let i = 0; i < stars.length; i++) {
    const [a, b] = stars[i],
      cat = skills[i].category;
    const strength = s.power[cat];
    const k =
      0.68 +
      0.28 * sin(i * 21.35) +
      strength * 0.48 +
      (selected === i ? 0.69 : 0);
    const glow = sin(t * 1.7 + i * 87) * 0.14;
    spark(c, x(a), y(b), k * max(0.76, unit), 0.83 + glow, strength > 0.5);
    if (selected === i || (selected < 0 && paths[chosen][0] === i)) {
      c.strokeStyle = "#ffca81a6";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(x(a), y(b), max(9, 14 * unit) + glow * 8, 0, tau);
      c.stroke();
    }
  }
  const comet = (t * 0.098 + 0.13) % 1;
  if (comet < 0.25) {
    const p = comet * 4;
    c.globalAlpha = sin(p * Math.PI) * 0.76;
    const u = w * (0.78 - p * 0.37),
      v = h * (0.03 + p * 0.34);
    const trail = c.createLinearGradient(u, v, u + w * 0.08, v - h * 0.075);
    trail.addColorStop(0, "#fff5ce");
    trail.addColorStop(1, "#fff7d300");
    line(c, u, v, u + w * 0.08, v - h * 0.075, trail, 1.3);
    dot(c, u, v, 1.4, "#ffe7b9");
  }
}
