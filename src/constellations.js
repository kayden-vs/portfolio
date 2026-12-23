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
  { label: "Templ", category: 1 },
]);

// The same star can carry through several drawings. A point with no label
// is a fold or a corner, not a claim about a technology.
export const maps = [
  {
    name: "Relay",
    points: [
      [50, 15, "Go"],
      [40, 24],
      [60, 24],
      [60, 35, "Docker"],
      [40, 35],
      [36, 35],
      [64, 35],
      [57, 35],
      [65, 67, "Prometheus", 1],
      [35, 67, "PostgreSQL", 1],
      [43, 35],
      [50, 30],
      [16, 41, "OpenTelemetry", 1],
      [19, 24],
      [50, 50],
      [46, 67],
      [46, 56],
      [54, 56],
      [54, 67],
    ],
    strokes: [
      [0, 1, 2, 0],
      [1, 4, 3, 2],
      [5, 6],
      [7, 8, 9, 10],
      [12, 11, 13],
      [15, 16, 17, 18],
      [11, 14],
    ],
  },
  {
    name: "Zaraba",
    points: [
      [50, 15, "Go"],
      [12, 35, "gRPC"],
      [88, 35, "Protobuf"],
      [73, 62, "Templ", 1],
      [27, 62],
      [50, 49],
      [34, 43],
      [66, 43],
    ],
    strokes: [
      [1, 4, 3, 2, 5, 1],
      [6, 0, 7],
      [0, 5, 3],
      [5, 4],
    ],
  },
  {
    name: "JobRadar",
    points: [
      [50, 15, "Python"],
      [23, 25],
      [39, 49],
      [15, 63, "SQLite", 1],
      [45, 58],
      [62, 49],
      [74, 36],
      [86, 37, "AWS (EC2)"],
      [75, 32],
      [59, 38],
      [68, 18],
      [53, 31],
      [36, 36],
    ],
    strokes: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0],
      [2, 5],
      [12, 11, 9],
    ],
  },
  {
    name: "Journalyst",
    points: [
      [50, 23],
      [31, 17, "TypeScript"],
      [13, 20],
      [13, 61, "Drizzle", 1],
      [31, 58],
      [50, 66],
      [69, 58],
      [87, 61, "Vitest", 1],
      [87, 20],
      [69, 17, "PostgreSQL"],
      [23, 45],
      [30, 39],
      [36, 42],
      [43, 31],
      [59, 47],
      [68, 34],
      [76, 41],
    ],
    strokes: [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 5],
      [10, 11, 12, 13],
      [14, 15, 16],
    ],
  },
  {
    name: "",
    points: [
      [50, 13],
      [76, 35],
      [50, 64],
      [24, 35],
      [46, 71],
      [36, 73],
      [30, 79],
      [21, 78],
      [40, 25],
      [60, 25],
    ],
    strokes: [
      [0, 1, 2, 3, 0, 2, 4, 5, 6, 7],
      [3, 8, 9, 1],
    ],
  },
];
const uses = maps.flatMap((m) =>
  m.points.filter((p) => p[2]).map(([, , label]) => [label, m.name]),
);
export function projectsFor(index) {
  return [
    ...uses,
    ["SQL", "Journalyst"],
    ["unit and integration testing", "Journalyst"],
    ["concurrency", "Relay"],
    ["benchmarking", "Zaraba"],
    ["Go", "Sentinel-Proxy"],
    ["gRPC", "Sentinel-Proxy"],
    ["Redis", "Sentinel-Proxy"],
    ["Go", "CipherBin"],
    ["Templ", "CipherBin"],
    ["PostgreSQL", "CipherBin"],
  ]
    .filter(([label]) => label === skills[index]?.label)
    .map(([, name]) => name);
}
export function chartState(s) {
  const current = clamp(s.progress) * 4;
  const linked = maps.findIndex((m) =>
    m.points.some(
      ([, , label]) => label && label === skills[s.selected]?.label,
    ),
  );
  const f = s.reduced && linked >= 0 ? linked : current;
  const index = Math.round(f);
  const project = maps[index];
  const shown = project.points.filter((p) => p[2]).map((p) => p[2]);
  const coords = skills.map((skill, i) => {
    const point = project.points.find((p) => p[2] === skill.label);
    return point ? point.slice(0, 2) : [NaN, NaN];
  });
  return {
    project,
    shown,
    coords,
    f,
    fade: 1 - smooth((Math.abs(f - index) - 0.25) * 4),
    index,
  };
}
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
  const { c, w, h, px, py, t, chart, entry, selected } = s;
  if (!chart) return;
  const { left, top, width, height } = chart;
  const x = (u) => left + (width * u) / 100,
    y = (v) => top + (height * v) / 100;
  const unit = min(width, height) / 520;
  const tick = clamp(1 - entry);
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
  const { project, fade, index, f } = s.map || chartState(s);
  const enter = smooth((tick - 0.21) * 1.7) * (1 - smooth((s.exit || 0) * 5));
  const adjacent = maps[index + (f > index ? 1 : -1)];
  const shared = (i) =>
    project.points[i][2] === "Go" && adjacent?.points[0][2] === "Go";
  const strength = enter * fade;
  // Exchange the nodes in pairs, keeping shared tools on the same star.
  // Only one pair of shapes is in motion for a given scroll position.
  if (adjacent && fade < 1) {
    const n = max(project.points.length, adjacent.points.length);
    const u = (1 - fade) * 0.5;
    for (let i = 0; i < n; i++) {
      const [a, b] = project.points[i % project.points.length];
      const [d, e] = adjacent.points[i % adjacent.points.length];
      spark(
        c,
        x(mix(a, d, u)),
        y(mix(b, e, u)),
        max(0.85, unit) * 1.3,
        1 - fade,
        true,
      );
    }
  }
  for (const stroke of project.strokes) {
    for (let j = 1; j < stroke.length; j++) {
      const [ax, ay] = project.points[stroke[j - 1]],
        [bx, by] = project.points[stroke[j]];
      const u = clamp(strength * 1.25 - j * 0.025);
      c.globalAlpha = strength;
      line(
        c,
        x(ax),
        y(ay),
        x(mix(ax, bx, u)),
        y(mix(ay, by, u)),
        "#fdd99ade",
        max(0.85, unit),
      );
    }
  }
  c.font =
    "480 " +
    max(13, Math.min(width / 24, 19 * unit)) +
    "px Archivo, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (const [i, [a, b, label, under]] of project.points.entries()) {
    const active = label && skills[selected]?.label === label;
    const glow = sin(t * 1.7 + i * 87) * 0.12;
    const size = (label ? 1.52 : 1.02) + (active ? 0.85 : 0) + glow;
    spark(
      c,
      x(a),
      y(b),
      size * max(0.75, unit),
      (shared(i) ? enter : strength) * (0.93 + glow),
      true,
    );
    if (label) {
      c.globalAlpha = shared(i) ? enter : enter * fade;
      c.fillStyle = active ? "#ffc361" : "#fff1cf";
      let dx = max(c.measureText(label).width * 0.53, 5);
      c.fillText(
        label,
        max(left + dx, min(left + width - dx, x(a))),
        y(b) + (under ? 1 : -1) * max(21, height * 0.058),
      );
    }
  }
  c.globalAlpha = 1;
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
