import {
  sin,
  cos,
  PI,
  min,
  max,
  line,
  mix,
  smooth,
  random,
  surface,
} from "./graphics";

// The same creases catch sunlight above the bridge, on the desk and
// finally on the bank. Bake the paper fibres once at print resolution.
const sheet = surface(384, 384);
const grain = random(827);
sheet.translate(192, 192);
sheet.scale(6, 6);
const edge = new Path2D("M0 -30L30 0L0 30L-30 0Z");
sheet.save();
sheet.clip(edge);
const tint = sheet.createLinearGradient(-25, -24, 24, 24);
tint.addColorStop(0, "#ff8436");
tint.addColorStop(0.58, "#ea3811");
tint.addColorStop(1, "#9b2709");
sheet.fillStyle = tint;
sheet.fillRect(-30, -30, 60, 60);
sheet.fillStyle = "#81100787";
sheet.fill(new Path2D("M0 -30L0 30L-30 0Z"));
sheet.fillStyle = "#ffbe7036";
sheet.fill(new Path2D("M-30 0L0 0 20 10L0 30Z"));
for (let i = 0; i < 2300; i++) {
  const x = 60 * grain() - 30,
    y = 60 * grain() - 30;
  line(
    sheet,
    x,
    y,
    x + grain() * 2,
    y + grain() * 1.5 - 1,
    i % 2 ? "#fff1cf34" : "#761b1433",
    grain() * 0.22,
  );
}
for (let i = 0; i < 3; i++) {
  sheet.beginPath();
  for (let j = 0; j < 60; j++)
    sheet.lineTo(-13 + j * 0.4, 3 + i * 2 + grain() + sin(j * 1.9));
  sheet.strokeStyle = "#64190063";
  sheet.lineWidth = 0.22;
  sheet.stroke();
}
sheet.restore();
sheet.strokeStyle = "#6e1d09";
sheet.lineWidth = 0.53;
sheet.stroke(edge);
sheet.beginPath();
sheet.moveTo(-30, 0);
sheet.quadraticCurveTo(0, -27, 30, 0);
sheet.stroke();
sheet.strokeStyle = "#ffbe7b";
sheet.lineWidth = 0.29;
sheet.stroke();
line(sheet, 0, -30, 0, 30, "#641f0e", 0.9);
line(sheet, 0.15, -30, 0.15, 30, "#ffc580", 0.43);
export function paper(c) {
  c.drawImage(sheet.canvas, -32, -32, 64, 64);
}

// A landing has a scroll-controlled approach and a time-dependent last
// flutter. Each bow loses lift a little later than the paper above it.
export function land(s, c, origin, dy) {
  const { w, h, t, entry, phone, box } = s;
  const target = smooth((1 - entry - 0.3) / 0.7);
  const dt = s.dt;
  s.down = s.frozen ? 1 : min(target, (s.down ?? 0) + dt * 0.385);
  const takeoff = s.launch == null ? 0 : smooth((t - s.launch) * 2.35);
  const p = max(0, s.down - takeoff);
  if (entry > 0.94) s.launch = null;
  const u = smooth(p * 1.13),
    air = 1 - u;
  const r = min(phone ? w / 340 : w / 598, h / 332);
  const floorX = min(w * 0.84, box.x + box.k * 1274);
  const floorY = min(h * 0.83, box.y + box.k * 793);
  const leave = origin?.leave ?? 1;
  const x =
    mix(
      origin?.x ?? 0,
      floorX - w * (0.14 + 0.089 * sin(8 * p) + 0.046 * sin(2 * t)) * air,
      leave,
    ) +
    w * 0.159 * sin(PI * leave);
  const y = mix(
    (origin?.y ?? 0) - dy,
    floorY - h * (phone ? 0.49 : 0.59) * air + sin(7 * p + t) * air * 21,
    leave,
  );
  const angle = mix(
    origin?.angle ?? 0,
    0.4 + air * (0.68 * cos(9 * p) + 0.2 * sin(t * 3)),
    leave,
  );
  const size = mix(origin?.r ?? 0, r * (0.62 + 0.38 * u), leave);
  c.save();
  c.globalAlpha = 0.36 * smooth((p - 0.65) * 4);
  c.fillStyle = "#371800";
  c.beginPath();
  c.ellipse(floorX, floorY + 21 * r, 32 * r, 4.6 * r, -0.18, 0, 2 * PI);
  c.fill();
  c.restore();
  const ax = x - sin(angle) * size * 29,
    ay = y + cos(angle) * size * 25;
  c.save();
  c.globalAlpha = smooth((leave - 0.45) * 2);
  let bx = ax,
    by = ay;
  for (let i = 1; i <= 96; i++) {
    const f = i / 96;
    const d = smooth((p - 0.17 * f) * 1.22);
    const tx =
      ax -
      size * (f * mix(109, 95, d) + sin(10 * f - 2 * t) * f * 13 * (1 - d));
    const ty =
      ay +
      size *
        (mix(76, 5, d) * f +
          sin(8 * f - t * 2) * f * 15 * (1 - d) +
          d * (5 * sin(f * 6) + 12 * f * f));
    line(c, bx, by, tx, ty, "#7b321c", max(1, size * 0.48));
    if (i % 22 === 0) {
      c.save();
      c.translate(tx, ty);
      c.rotate(-0.23 + 0.47 * sin(f * 7) + 0.66 * (1 - d) * sin(t * 3 - f));
      c.scale(size * 0.81, size * 0.81);
      c.fillStyle = "#bf3014";
      c.fill(new Path2D("M-5 -3L5 2V-3L-5 3Z"));
      c.restore();
    }
    bx = tx;
    by = ty;
  }
  c.restore();
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size * (1 - 0.17 * u));
  paper(c);
  c.restore();
  // Grass crosses the lower edge as the frame comes to rest.
  if (u > 0.84) {
    c.save();
    c.globalAlpha = smooth((u - 0.84) * 6);
    for (let i = 0; i < 39; i++) {
      const xx = floorX + (sin(i * 9.7) * 26 - 2) * r;
      const yy = floorY + (26 + 3 * cos(i * 7)) * r - 0.18 * (xx - floorX);
      c.beginPath();
      c.moveTo(xx, yy);
      c.quadraticCurveTo(
        xx - 1,
        yy - r * 5,
        xx + sin(i * 3) * 6 * r,
        yy - r * (7 + 6 * sin(i * 4)),
      );
      c.strokeStyle = i % 2 ? "#97501f" : "#f4b85f";
      c.lineWidth = 0.37 * r;
      c.stroke();
    }
    c.restore();
  }
}
