import { min, PI, sin, cos, smooth, random, dot, line } from "./graphics";

// Two working sketches. A burst of traffic, and a snippet copied from
// one sheet to the other. They share the same ink and fold as the kite.
const rand = random(45);
const packets = Array.from({ length: 56 }, () => [rand(), rand()]);
export function engraving(s) {
  const { c, t, w, h, entry } = s;
  const k = min(w / 525, h / 318);
  const turn = smooth((s.scroll - s.top) / h);
  c.translate(w * 0.49, h * 0.52);
  c.scale(k, k);
  c.rotate(0.08 * sin(t * 0.37) - entry * 0.3);
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side * (102 - 99 * turn), -side * 15);
    c.rotate(side * (0.145 + turn * 0.61));
    c.scale(1 - turn * 0.56, 1 - turn * 0.56);
    c.globalAlpha = 1 - turn;
    for (let j = 7; j > 0; j--) {
      c.fillStyle = "rgba(91,49,14,.037)";
      c.fillRect(-108 - j, -110 - j, 216 + 2 * j, 227 + 2 * j);
    }
    c.fillStyle = side > 0 ? "#fff8e6" : "#efe0bf";
    c.fillRect(-109, -122, 218, 240);
    for (let i = 0; i < 12; i++)
      line(c, -107, -88 + i * 17, 106, -88 + i * 17, "#a492702e", 1.4);
    if (side < 0) {
      for (const [phase, y] of packets) {
        const u = (phase + 0.17 * t) % 1;
        const near = sin(u * PI);
        const warn = Math.abs(u - 0.5) < 0.09;
        const x = u * 179 - 90;
        dot(
          c,
          x,
          (y - 0.5) * (145 - near ** 5 * 108),
          warn ? 3.4 : 2,
          warn ? "#bf3511" : "#463625",
        );
      }
      line(c, 0, -89, 0, 89, "#aa3218", 1.4);
      c.strokeStyle = "#b14019";
      c.beginPath();
      c.arc(0, 0, 24 + sin(t * 3) * 3, 0, PI * 2);
      c.stroke();
    } else {
      for (let j = 0; j < 7; j++) {
        const start = -78 + (j === 0 || j === 6 ? 0 : 18);
        const end = start + 48 + 65 * (0.5 + 0.5 * sin(j * 7));
        const y = -54 + 17 * j;
        const f = smooth(((t * 0.225) % 1) * 11 - j);
        line(c, start, y, end, y, "#ae906d63", 3);
        line(
          c,
          start,
          y,
          start + (end - start) * f,
          y,
          j === 4 ? "#be3c14" : "#67513e",
          4,
        );
      }
    }
    c.restore();
  }
  s.origin = {
    leave: smooth((s.scroll - s.top) / min(s.viewport * 0.43, s.height * 0.75)),
    x: s.artX + w * 0.49,
    y: s.artY + h * 0.52 + s.top - s.scroll,
    r: k * 1.03,
    angle: -0.5 + 0.08 * sin(t * 0.37),
  };
}
