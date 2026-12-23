import { sin, cos, PI, min, mix, smooth, random, line } from "./graphics";
import { bird } from "./flock";
import { land, paper } from "./paper";
import { kite } from "./weather";

// Paper folds around a central spine. Project the two wings, keel and
// underside from model coordinates, sorting by depth as the glider banks.
function glider(c, x, y, r, heading, roll, fold) {
  c.save();
  c.translate(x, y);
  c.rotate(heading);
  c.scale(r, r);
  const project = (a, b, z) => {
    const depth = b * sin(roll) + z * cos(roll);
    const k = 4 / (4 - depth);
    return [k * a, k * (b * cos(roll) - z * sin(roll)), depth];
  };
  const tip = project(1 + 0.33 * fold, 0, 0);
  const keel = project(-1 + 0.45 * fold, 0, -0.34 * fold);
  const faces = [];
  for (const side of [-1, 1]) {
    const wing = project(-0.87 * fold, side * (1 - 0.14 * fold), 0.18 * fold);
    const root = project(-1 + 0.46 * fold, side * 0.09 * fold, 0);
    const ridge = project(-0.28 * fold, side * 0.26, 0.11 * fold);
    const dark = side === 1 ? "#972308" : "#b2290c";
    const bright = side === 1 ? "#ed3d14" : "#ff6029";
    faces.push(
      [tip, root, keel, dark],
      [tip, wing, ridge, bright],
      [ridge, wing, root, side === 1 ? "#ce2c0d" : "#ed3c12"],
      [tip, ridge, root, side === 1 ? "#e4330e" : "#f94e21"],
    );
  }
  const depth = ([a, b, d]) => a[2] + b[2] + d[2];
  for (const [a, b, d, tint] of faces.sort((a, b) => depth(a) - depth(b))) {
    c.fillStyle = tint;
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.lineTo(d[0], d[1]);
    c.closePath();
    c.fill();
    c.strokeStyle = tint;
    c.lineWidth = 0.68 / r;
    c.stroke();
  }
  c.restore();
}

const rand = random(255);
const migration = Array.from({ length: 104 }, () => [
  rand(),
  rand(),
  rand(),
  rand(),
]);
// Reflected birds peel away from the ripples. Nearer birds bank
// later and pass in front of the incoming sky, in both scroll directions.
function lift(c, w, h, u, t, phone) {
  for (const [phase, d, lag, k] of migration) {
    const p = smooth((u - lag * 0.31) * 1.55);
    const x = w * (0.43 + phase * 0.54 + p * (0.42 - k * 0.83));
    const y =
      h *
      (mix(
        (phone ? 0.757 : 0.62) + 0.072 * sin(phase * 7),
        0.87 - 0.73 * phase,
        p,
      ) +
        p * ((d - 0.5) * 0.28 + 0.09 * sin(phase * 10 + t * 0.43)));
    const size = (2 + 14 * k ** 5) * min(1.6, w / 800 + 0.45);
    c.globalAlpha = sin(p * PI) * (0.5 + 0.48 * k);
    if (p < 0.37) {
      const r = size * (1 - p);
      line(c, x - r, y, x + r, y + 0.45, "#ffdba3", 1.2);
    }
    c.globalAlpha *= smooth(p * 5);
    bird(c, x, y, size, t * 7 + lag * 23, -0.32);
    if (p < 0.3) {
      c.save();
      c.translate(x, y + 2 * p * h * 0.25);
      c.scale(1, -0.48);
      c.globalAlpha *= 0.5 * (1 - p / 0.3);
      bird(c, 0, 0, size, t * 7 + lag * 23, -0.32);
      c.restore();
    }
  }
}
const paths = {
  coast: [
    [0.85, 0.26],
    [0.55, 0.08],
    [0.45, 0.69],
    [0.25, 0.59],
  ],
  orders: [
    [0.155, 0.63],
    [0.31, 0.28],
    [0.69, 0.26],
    [0.77, 0.54],
  ],
};
function cubic(points, u) {
  const b = 1 - u;
  return [0, 1].map(
    (i) =>
      points[0][i] * b ** 3 +
      3 * points[1][i] * b * b * u +
      3 * points[2][i] * b * u * u +
      points[3][i] * u ** 3,
  );
}
function cross(s, c, w, h, t, origin, shots) {
  const u = 1 - s.entry;
  const v = smooth(u);
  const { phone, name } = s;
  if (name === "sky") return lift(c, w, h, u, t, phone);
  if (name === "ink") {
    const prev = shots.find((scene) => scene.name === "sky");
    if (!prev.carrier || !s.lead) return;
    const a = prev.carrier,
      b = s.lead;
    const x = mix(a.x, b.x, v) + w * 0.09 * sin(v * PI);
    const y = mix(a.y, b.y, v) - h * 0.2 * sin(v * PI);
    const r = mix(a.size, b.size, v);
    c.globalAlpha = sin(v * PI);
    bird(c, x, y, r, t * 6, -0.18);
    line(
      c,
      x - r * 0.1,
      y + r * 0.03,
      x + r * 0.08,
      y + r * 0.02,
      "#c93013",
      r * 0.064,
    );
    return;
  }
  if (!paths[name]) return;
  const points = paths[name].map(([x, y]) => [x, y]);
  const start = name === "coast";
  if (start) {
    points[0] = [origin.x / w, origin.y / h];
    if (phone) points[1] = [0.61, 0.25];
  } else {
    if (phone) {
      points[0] = [0.67, 0.56];
      points[1] = [0.18, 0.26];
      points[2] = [0.52, 0.61];
    }
    points[3] = [s.boat.x / w, s.boat.y / h];
  }
  const approach = start ? v : smooth(u * 1.18);
  const [a, b] = cubic(points, approach),
    [a1, b1] = cubic(points, approach + 0.001);
  const fold = smooth(u * 3.25);
  const angle = Math.atan2((b1 - b) * h, (a1 - a) * w);
  const heading = start
    ? origin.angle -
      PI / 2 +
      Math.atan2(
        sin(angle - origin.angle + PI / 2),
        cos(angle - origin.angle + PI / 2),
      ) *
        fold
    : angle;
  const size = min(w, h) * 0.083;
  const near = sin(PI * v) ** 2;
  const r = start
    ? 30 * origin.k * (1 - v) + size * near + 7 * v
    : size * near + 24 * s.boat.size * v;
  c.globalAlpha = start
    ? smooth((1 - u) * 8) * smooth(u * 5)
    : smooth(u * 6) * smooth((0.97 - u) * 7.2);
  glider(
    c,
    a * w,
    b * h,
    r,
    start ? heading : heading * (1 - smooth((u - 0.68) * 6)),
    (0.59 + 0.83 * sin(7 * v + t * 0.3)) * fold,
    start ? fold : 1,
  );
}

// As the sky gives way to the desk, the last four stars turn into
// the corners of the paper and lead the eye to the handwritten line.
function unfold(c, s, w, h) {
  const { chart, frameH, note, exit } = s;
  const u = smooth(exit * 1.51);
  if (!u || u === 1) return;
  const x0 = chart.left + chart.width * 0.5;
  const y0 = chart.top + chart.height * 0.36 + Math.min(0, h - frameH);
  const y = mix(y0 - exit * h, note.y - scrollY, u);
  const x = mix(x0, note.x, u) + w * 0.055 * sin(PI * u);
  const size = min(chart.width, chart.height) * (0.39 - 0.35 * u);
  c.save();
  c.translate(x, y);
  c.rotate(u * 1.7);
  c.scale(size / 60, (size * (1 - u * 0.65)) / 60);
  c.globalAlpha = smooth(u * 4) * smooth((1 - u) * 3);
  paper(c);
  c.restore();
}

export function flightLayer() {
  const el = document.createElement("canvas");
  el.setAttribute("aria-hidden", "true");
  el.className = "flight";
  document.querySelector("main").append(el);
  const c = el.getContext("2d");
  let prev = false;
  return (shots, still) => {
    const home = shots[0];
    const incoming = shots.find(
      (s) =>
        s.visible &&
        s.entry > 0 &&
        s.entry < 1 &&
        ["coast", "orders", "sky", "ink"].includes(s.name),
    );
    const archive = shots.find((s) => s.name === "engraving");
    const bank = shots.find((s) => s.name === "tree");
    const skyChart = shots.find((s) => s.name === "night");
    const writing =
      !still && skyChart.visible && skyChart.exit > 0 && skyChart.exit < 0.67;
    if (
      !home.visible &&
      !incoming &&
      !archive.visible &&
      !bank.visible &&
      !writing
    ) {
      if (prev) {
        el.width = 1;
        el.hidden = true;
        prev = false;
      }
      return;
    }
    const w = innerWidth,
      h = innerHeight,
      k = min(devicePixelRatio, 2);
    prev = true;
    el.hidden = false;
    if (el.width !== Math.round(w * k) || el.height !== Math.round(h * k)) {
      el.width = Math.round(w * k);
      el.height = Math.round(h * k);
    }
    c.setTransform(k, 0, 0, k, 0, 0);
    c.clearRect(0, 0, w, h);
    c.save();
    if (writing) unfold(c, skyChart, w, h);
    if (bank.visible) {
      // Share the kite between chapters. The frame itself still moves as
      // the bank enters, so work in viewport coordinates for the flight.
      const dist = bank.top - scrollY;
      const dy = still ? dist : dist * (1 - (1 - bank.entry) * 0.64);
      c.save();
      c.translate(0, dy);
      land(bank, c, archive.visible && !still ? archive.origin : null, dy);
      c.restore();
    }
    if (archive.visible && (!bank.visible || still) && archive.origin) {
      const { x, y, r, angle } = archive.origin;
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.scale(r, r);
      paper(c);
      c.restore();
    }
    if (still) c.translate(0, home.top - scrollY);
    const origin = home.visible
      ? kite(
          c,
          home.t,
          w,
          home.h,
          home.phone,
          home.px,
          home.py,
          still ? 0 : home.exit,
        )
      : { angle: 0, k: 1, x: w * 0.85, y: h * 0.26 };
    if (!still && incoming) cross(incoming, c, w, h, incoming.t, origin, shots);
    c.restore();
  };
}
