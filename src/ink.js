import { min, sin, cos, tau, smooth } from "./graphics";

// Red-crowned cranes painted in dilute carbon ink. The neck stays extended
// while the wing bones articulate, the primary feathers open on the downbeat.
function crane(c, x, y, size, a, roll, amount, highlight) {
  c.save();
  c.translate(x, y);
  c.rotate(roll);
  c.scale(size, size);
  const wash = amount > 0.01 ? "#a94322" : "#32302c";
  function wing(back) {
    const u = a + (back ? 0.32 : 0),
      stretch = sin(u);
    const lift = stretch * 0.51 + (back ? -0.22 : 0.235);
    const wrist = 0.055 + 0.105 * cos(u);
    const bend = 0.14 * cos(u);
    const shadow = highlight ? "#9c351d" : "#807668";
    const light = highlight ? "#da5629" : "#afa797";
    c.fillStyle = back ? shadow : light;
    c.beginPath();
    c.moveTo(0.07, 0);
    c.quadraticCurveTo(0.16, -lift * 0.42, wrist, -lift * 0.77);
    c.lineTo(-0.11 + bend, -lift);
    c.quadraticCurveTo(-0.16, -lift * 0.67, -0.17, 0);
    c.fill();
    c.fillStyle = back ? "#46443b" : "#29261f";
    for (let i = 0; i < 10; i++) {
      const k = i / 10;
      const endX = wrist - 0.415 + 0.395 * k + bend;
      const endY = -lift * (0.82 + 0.36 * sin(k * 2.5) + 0.06 * k);
      c.beginPath();
      c.moveTo(wrist - 0.22 + 0.2 * k, -lift * 0.64);
      c.quadraticCurveTo(endX - 0.027, endY * 0.94, endX, endY);
      c.quadraticCurveTo(
        endX + 0.06,
        endY * 0.97,
        wrist - 0.166 + 0.22 * k,
        -lift * 0.65,
      );
      c.fill();
    }
  }
  wing(true);
  c.strokeStyle = "#26241f";
  c.lineWidth = 0.011;
  for (const d of [0, 0.033]) {
    c.beginPath();
    c.moveTo(-0.11, 0);
    c.lineTo(-0.665, 0.044 + d);
    c.stroke();
  }
  c.fillStyle = "#f4e3c2";
  c.strokeStyle = "#504b41";
  c.beginPath();
  c.moveTo(-0.27, 0);
  c.quadraticCurveTo(-0.055, -0.098, 0.136, -0.016);
  c.quadraticCurveTo(0.11, 0.104, -0.27, 0);
  c.stroke();
  c.fill();
  c.strokeStyle = "#27201a";
  c.lineWidth = 0.032;
  c.beginPath();
  c.moveTo(0.094, 0);
  c.bezierCurveTo(0.222, 0.046, 0.35, -0.07, 0.441, -0.047);
  c.stroke();
  c.fillStyle = wash;
  c.beginPath();
  c.ellipse(0.45, -0.04, 0.048, 0.028, 0, 0, tau);
  c.fill();
  c.beginPath();
  c.moveTo(0.479, -0.059);
  c.lineTo(0.614, -0.03);
  c.lineTo(0.476, -0.034);
  c.fill();
  c.fillStyle = "#bf3511";
  c.beginPath();
  c.ellipse(0.457, -0.063, 0.032, 0.018, 0, 0, tau);
  c.fill();
  wing(false);
  if (amount > 0) {
    c.globalAlpha *= amount;
    c.fillStyle = "#bf3615";
    c.beginPath();
    c.ellipse(0.02, 0.013, 0.078, 0.036, 0, 0, tau);
    c.fill();
  }
  c.restore();
}

export function ink(s) {
  const { c, w, h, t, phone, progress, entry, focus, px, py } = s;
  // A single travelling group, one bird for each merged pull request.
  // Both the hand-painted ridge and the flock are anchored to the paper.
  const scale = phone ? min(w * 0.52, 300) : min(w * 0.38, h * 0.72);
  const baseX = phone ? w * 0.775 : w * 0.76;
  const baseY = phone ? h * 0.39 : h * 0.405;
  const flight = progress * 0.91 - entry * 0.72;
  const count = s.highlights.length;
  // Keep a small selection in formation, clear of the text on the left.
  const spread = Math.max(6, count - 1);
  const f = focus / spread;
  const tx = baseX + scale * (0.17 * sin(flight * 4.6 - 1) - 0.08 + px * 0.025);
  const ty = baseY + scale * (0.09 * cos(flight * 5) - f * 0.12 + py * 0.024);
  for (let i = count - 1; i >= 0; i--) {
    const n = i / spread,
      d = Math.abs(i - focus);
    const leader = 1 - smooth(d);
    const merged = smooth(progress * (count + 1) - i + 0.5);
    const depth = 1 - n * 0.53;
    const size = scale * (0.068 * depth + 0.071 * leader);
    const x =
      tx +
      scale *
        (0.43 -
          n * 0.77 +
          (0.055 - 0.04 * merged) * sin(t * 0.31 + i * 2) +
          0.034 * cos(n * 17 + t * 0.46));
    const y =
      ty +
      scale *
        ((i % 2 ? 1 : -1) * (0.034 + 0.14 * n) +
          (0.086 - 0.062 * merged) * sin(n * 6 + t * 0.26) +
          0.018 * cos(t * 0.87 + i * 0.56));
    if (i === 0) s.lead = { x, y, size };
    c.globalAlpha =
      (0.48 + 0.08 * merged + 0.27 * depth + 0.18 * leader) *
      smooth((1 - entry) * 3);
    crane(
      c,
      x,
      y,
      size,
      t * (2.5 + n * 0.41) + i * 4.3 + sin(t * 0.7 + i * 0.52) * 1.1,
      -0.23 + sin(t * 0.66 + i) * 0.13,
      leader,
      s.highlights[i],
    );
  }
  c.globalAlpha = 1;
}
