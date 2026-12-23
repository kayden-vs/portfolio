import { tradePreview } from "./lake";
import { mix, smooth, random, line, dot } from "./graphics";

// Each state is a pure function of the demo playhead, so scrubbing,
// replaying and selecting individual steps all show the same outcome.
export function demo() {
  const ink = "#eee9df",
    red = "#ff6539",
    rule = "#857e74";
  addEventListener("projectdemo", ({ detail: { id, p, waiting } }) => {
    const el = document.querySelector("#sim-view");
    if (!el) return;
    const c = el.getContext("2d");
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.clearRect(0, 0, 560, 80);
    const rng = random();
    if (id === "relay") {
      // Two independent workers claim the same pending job in sequence.
      for (const y of [17, 62]) {
        c.beginPath();
        c.moveTo(20, 40);
        c.bezierCurveTo(134, 40, 143, y, 179, y);
        c.lineTo(373, y);
        c.bezierCurveTo(437, y, 446, 40, 539, 40);
        c.strokeStyle = rule;
        c.lineWidth = 1.3;
        c.stroke();
      }
      for (const [x, y] of [
        [20, 40],
        [280, 17],
        [280, 62],
        [539, 40],
      ]) {
        c.fillStyle = "#1b1917";
        c.fillRect(x - 10, y - 10, 20, 20);
        c.strokeStyle = ink;
        c.strokeRect(x - 10, y - 10, 20, 20);
      }
      const x = 20 + 260 * smooth(p - 1);
      dot(c, x, mix(40, 17, smooth((x - 47) / 115)), 6, red);
      if (p >= 2) {
        for (const sign of [-1, 1])
          line(c, 268, 17 - sign * 12, 292, 17 + sign * 12, red, 3);
      }
      if (p >= 3) {
        const next = 20 + 260 * smooth(p - 3) + 259 * smooth(p - 4);
        dot(
          c,
          next,
          40 + 22 * smooth((next - 47) / 115) * smooth((502 - next) / 115),
          6,
          ink,
        );
      }
    } else if (id === "zaraba") {
      tradePreview(c, p, waiting);
    } else if (id === "jobradar") {
      for (let i = 0; i < 100; i++) {
        const score = (i * 37) % 100;
        const keep = score < 10;
        const fade = score >= 70 ? 1 : keep ? (score ? 4 : 6) : 2;
        c.globalAlpha = smooth(p * 2 - i / 100) * (1 - smooth(p - fade));
        const target = smooth(p - 3 - score * 0.036);
        const x = mix(12 + (i % 20) * 24, score === 0 ? 545 : 500, target);
        const y = mix(12 + Math.floor(i / 20) * 14, 40, target);
        dot(c, x, y, score === 0 ? 5 : 3.4, keep && p > 2 ? red : ink);
      }
    } else {
      for (let row = 0; row < 6; row++) {
        const y = row * 12 + 8;
        for (let i = 0; i < 8; i++) {
          const x = 12 + i * 50 + 8 * rng();
          const fill = rng();
          c.globalAlpha = smooth(p * 2 - i * 0.16);
          const target = smooth(p - 2.5 - row * 0.07);
          if (fill < 0.18) {
            c.globalAlpha *= 1 - smooth(p - 1);
            c.fillStyle = red;
          } else c.fillStyle = ink;
          c.fillRect(mix(x, 445, target), y, mix(fill * 37, 96, target), 5);
        }
      }
    }
    c.globalAlpha = 1;
  });
}
