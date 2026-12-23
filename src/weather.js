import { cos, sin, min, max, PI, random, smooth, line, dot } from "./graphics";
import { paper } from "./paper";
import { distant } from "./flock";

export async function water(s) {
  const canvas = document.createElement("canvas");
  if (
    !canvas.transferControlToOffscreen ||
    !window.createImageBitmap ||
    !window.Worker
  )
    return;
  let worker;
  function fallback() {
    worker?.terminate();
    canvas.remove();
    s.shader = null;
  }
  try {
    const image = await createImageBitmap(s.img);
    const surface = canvas.transferControlToOffscreen();
    worker = new Worker("assets/studio/canopy.js");
    canvas.hidden = true;
    s.img.after(canvas);
    let busy = false;
    function render(first = false) {
      if (busy) return;
      busy = true;
      const { w, h, t, dpr, box } = s;
      const data = { w, h, t, dpr, box };
      if (first)
        worker.postMessage({ ...data, canvas: surface, image }, [
          surface,
          image,
        ]);
      else worker.postMessage(data);
    }
    worker.onmessage = ({ data }) => {
      if (!data) return fallback();
      canvas.hidden = false;
      busy = false;
    };
    worker.onerror = fallback;
    render(true);
    s.shader = () => render();
  } catch {
    fallback();
  }
}
const rng = random(170);
const dust = Array.from({ length: 160 }, () => [rng(), rng(), rng(), rng()]);
const leaves = Array.from({ length: 19 }, () => [rng(), rng(), rng(), rng()]);
const leaf = new Path2D(
  "M0 0C-7 -5 -13 5 -5 15 Q-1 20 0 29 Q0 22 5 16 C15 0 4 -2 0 0",
);
export function tree(s) {
  const { c, w, h, t, box, phone, progress } = s;

  c.save();
  if (s.receipt != null) {
    const age = t - s.receipt;
    const power =
      0.12 +
      0.85 * Math.pow(0.5 + 0.5 * cos(age * 4), 3) * smooth((6 - age) * 0.45);
    const x = w * 0.28,
      y = box.y + box.k * 835;
    lamp(c, x, y, 31, power);
    lamp(c, x, y, 9, 1);
    for (let i = 1; i < 22; i++) {
      const a = sin(i * 13 + t * 3) * 2;
      c.globalAlpha = power * (1 - i / 22) * 0.86;
      line(c, x + a - 3, y + i * 2, x - a + 3, y + i * 2, "#fffcd8", 1);
    }
  }
  c.restore();

  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  for (const [v, b, d, offset] of leaves) {
    const u = (v + t * (0.056 + 0.041 * d) + progress * 0.062) % 1;
    const phase = u * 16 + b * 22;
    const x =
      380 + offset * 830 - 245 * u + 52 * sin(phase) + 24 * cos(phase * 1.6);
    const y = 115 + b * 224 + u * 740 - 17 * cos(phase * 1.7);
    c.save();
    c.translate(x, y);
    c.globalAlpha = smooth(u * 10) * smooth((1 - u) * 10) * 0.91;
    c.rotate(0.46 + 1.19 * sin(phase + 0.6) + 0.25 * cos(phase * 2));
    const k = 0.29 + 0.65 * d;
    c.scale(k * cos(phase * 1.48), k);
    c.fillStyle = ["#ba5614", "#b57820", "#81502a", "#a54113"][
      Math.floor(offset * 4)
    ];
    c.fill(leaf);
    line(c, 0, -4, 0, 20, "#6a441a", 0.9);
    c.restore();
  }
}
export function office({ c, t, box, entry, exit }) {
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  c.save();
  // Two query traces fan into the seven groups on the open right page.
  // Their points rise into the observatory as the light changes.
  const reveal = smooth((1 - entry) * 2);
  const zoom = smooth(exit * 1.7);
  for (let j = 0; j < 7; j++) {
    const tx = 1165 + j * 37,
      ty = 810 - 38 * sin((PI * j) / 7) + j * 1.3;
    const x = tx + zoom * (70 * cos(j * 3.5) - 90);
    const y = ty - zoom * (427 + 274 * sin(j * 3.4));
    const u = smooth(t * 1.13 + reveal - j * 0.26);
    c.globalAlpha = 0.72 * u;
    c.beginPath();
    c.moveTo(1164, 826 + (j % 2) * 12);
    c.quadraticCurveTo(tx, 829 + (j % 2) * 10, tx, ty);
    c.strokeStyle = j % 2 ? "#742808" : "#402312";
    c.lineWidth = 2;
    c.stroke();
    c.globalAlpha = u;
    dot(c, x, y, 4 + zoom * 3, zoom > 0.04 ? "#ffe4a8" : "#912d14");
    if (zoom > 0.06) lamp(c, x, y, 26, zoom);
  }
  c.restore();
  c.save();
  c.translate(1175, 0);
  c.beginPath();
  c.rect(0, 150, 405, 147);
  c.clip();
  distant(c, t, 405, 225, 72, 9, true);
  c.restore();
  for (const [a, b, d, q] of dust) {
    const u = (b + t * 0.023 * (0.65 + d)) % 1;
    const x = 684 + a * 416 + sin(t * 0.73 + q * 34) * 15,
      y = 660 - u * 535;
    const beam = 0.4 + 0.55 * cos(x * 0.049 + y * 0.088);
    c.globalAlpha =
      smooth(u * 5) *
      smooth((1 - u) * 5) *
      (0.12 + 0.61 * d) *
      (0.55 + 0.45 * cos(q * 20 + t * 1.5)) *
      max(0.24, beam);
    dot(c, x, y, 0.5 + q * 1.4, "#ffdc9e");
  }
  c.globalAlpha = 0.085 + 0.065 * sin(t * 0.69);
  const g = c.createRadialGradient(918, 304, 0, 918, 304, 390);
  g.addColorStop(0, "#ffb855");
  g.addColorStop(1, "#ff9e4200");
  c.fillStyle = g;
  c.fillRect(520, 0, 800, 780);
}
export function river({ c, t, w, h, px, py, phone, box, exit }) {
  distant(c, t, w, h * (phone ? 0.594 : 0.571), h * 0.095, 15);
  c.save();
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  glints(c, t, 810, 1216, 165, 1);
  c.restore();
}

export function kite(c, t, w, h, phone, px, py, exit) {
  // A red patang rides the crosswind. Integrate the curved tail from
  // the spine so each segment inherits a delayed gust from the one above.
  const x = w * ((phone ? 0.856 : 0.85) + 0.042 * sin(t * 0.54) + px * 0.033);
  const y = h * ((phone ? 0.402 : 0.263) + 0.032 * cos(t * 0.72) + py * 0.038);
  const k = max(0.59, min(w / 1200, h / 760));
  const angle = 0.4 + 0.19 * sin(t * 1.31) + px * 0.13;
  c.save();
  c.globalAlpha = 1 - smooth(exit * 5);
  c.translate(x, y);
  c.rotate(angle);
  c.scale(k, k);
  const path = new Path2D();
  path.moveTo(0, 26);
  for (let i = 1; i < 84; i++) {
    const f = i / 84;
    const xx = -f * 115 + sin(f * 9 - 2 * t) * 15 * f + f * 21 * cos(t * 0.8);
    const yy = 26 + f * 119 + 14 * sin(f * 7 - t) * f;
    path.lineTo(xx, yy);
    if (i % 18 === 0) {
      c.save();
      c.translate(xx, yy);
      c.rotate(0.58 * sin(t * 2 - f * 9));
      c.fillStyle = "#b8290b";
      c.fill(new Path2D("M-5 -4L5 3V-3L-5 4Z"));
      c.restore();
    }
  }
  c.strokeStyle = "#bf401a";
  c.lineWidth = 1.3;
  c.stroke(path);
  paper(c);
  c.restore();
  c.globalAlpha = 1 - smooth(exit * 7);
  c.beginPath();
  c.moveTo(x, y);
  c.bezierCurveTo(
    x - w * 0.05,
    y + h * 0.16,
    w * 0.71,
    h * 0.62,
    w * (phone ? 0.56 : 0.46),
    h * 0.766,
  );
  c.strokeStyle = "#39261c73";
  c.lineWidth = 0.7;
  c.stroke();

  c.globalAlpha = 1;
  return { x, y, k, angle };
}

const sparkles = Array.from({ length: 420 }, () => [
  rng() + rng() - 1,
  rng(),
  rng(),
  rng(),
]);
function glints(c, t, surface, sun, width, power) {
  c.save();
  for (const [a, b, v, s] of sparkles) {
    const delay = s * 42 - t * (0.9 + 1.7 * v);
    const d = b * b;
    const x = sun + a * (0.3 + d) * width + sin(delay * 0.52) * 6;
    const y = surface + d * (992 - surface) + cos(delay) * d * 2;
    const alpha =
      (0.5 + 0.5 * sin(delay * 2.2)) ** 4 * (1 - Math.abs(a)) * 0.74;
    c.globalAlpha = alpha * power;
    c.fillStyle = "#ffefac";
    c.fillRect(x, y, (4 + v * 18) * (0.22 + d), 0.6 + v * d * 1.3);
  }
  c.restore();
}
function lamp(c, x, y, r, brightness) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "#fffef3");
  g.addColorStop(0.06, "#ffebacde");
  g.addColorStop(0.28, "#ffb44d55");
  g.addColorStop(1, "#ffad2a00");
  c.globalAlpha = brightness;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

export function coast({ c, t, w, h, box, progress, entry, exit }) {
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  distant(c, t, 1230, 485, 122, 15);
  c.save();
  c.beginPath();
  c.moveTo(0, 700);
  c.lineTo(930, 671);
  c.lineTo(436, 902);
  c.lineTo(0, 856);
  c.clip();
  glints(c, t, 681, 711, 397, 0.62);
  // Foam breaks at the visible crest in successive sets.
  for (const [a, b, v, s] of sparkles) {
    const u = (s + t * 0.242) % 1;
    const x = 432 + a * 245 - u * 17;
    const y =
      774 + (x - 240) * 0.041 + u * (14 + b * 12) + sin(x * 0.067 + t) * 4;
    c.globalAlpha = 0.44 * sin(PI * u) ** 2;
    c.fillStyle = "#f2fcff";
    c.fillRect(x, y, 1 + b * 7, 1.2 + v);
  }
  c.restore();
  // The first pulse disappears in the fog. Only the retry earns a reply.
  const cycle = (t + progress * 3.5) % 8.8;
  const q = cycle * 1.43 + 1.06;
  const direction = cos(q),
    intensity = 0.09 + 0.84 * (0.5 + 0.5 * sin(q)) ** 2;
  const sweep = direction * 1530;
  const focus = sin(q);
  c.save();
  c.globalCompositeOperation = "screen";
  c.translate(1225, 272);
  // The rotating Fresnel lens fans into the fog. Overlapping angular
  // samples feather both edges where the beam meets the cloud layer.
  if (Math.abs(sweep) > 6) {
    const beam = c.createLinearGradient(0, 0, sweep, 0);
    beam.addColorStop(0, "#ffdc8f");
    beam.addColorStop(0.5, "#ffe5bd97");
    beam.addColorStop(1, "#fff8db00");
    c.fillStyle = beam;
    c.globalAlpha = (0.014 + 0.012 * intensity) * smooth(Math.abs(sweep) / 330);
    const drop = 108 + focus * 199;
    for (let j = 0; j < 26; j++) {
      const spread = (84 + j * 5.6) * (0.8 + 0.35 * focus);
      c.beginPath();
      c.moveTo(0, -7);
      c.lineTo(sweep, drop - spread);
      c.lineTo(sweep, drop + spread);
      c.lineTo(0, 7);
      c.fill();
    }
  }
  lamp(c, 0, 0, 126 + intensity * 103, intensity);
  lamp(c, 0, 0, 57, 0.93);
  const answer = max(
    smooth((cycle - 5.27) * 2) * smooth((8.8 - cycle) * 0.75),
    smooth((exit - 0.04) * 4),
  );
  lamp(c, -981, 353, 47, answer);
  lamp(c, -981, 353, 13, answer);
  c.restore();
}
