import * as T from "three";
import {
  group,
  mesh,
  box,
  disk,
  ring,
  ell,
  cable,
  graphic,
  pi,
} from "./shapes.js";
import {
  finish,
  silver,
  steel,
  gold,
  light,
  ivory,
  rubber,
  white,
  navy,
  orange,
} from "./materials.js";

const { sin, cos } = Math;
const { smoothstep } = T.MathUtils;
const vermilion = finish(0xff4315, 0.44),
  oxide = finish(0x992111, 0.33);
const lemon = finish(0xffb510, 0.52),
  jade = finish(0x24cf98, 0.5),
  mint = finish(0x84f7bf, 0, "LED");
const cobalt = finish(0x2546ee, 0.41),
  lilac = finish(0xab91ff, 0.53);
const enamel = finish(0xede6d7, 0.52),
  black = finish(0x211f20, 0.27);

// The collection shares tooling, right down to the bolts and serial plates.
function label(
  p,
  text,
  w,
  h,
  x,
  y,
  z,
  ink = "#211f20",
  font = "900 84px sans-serif",
) {
  return graphic(p, w, h, x, y, z, (c) => {
    c.scale(w / 320, h / 100);
    c.font = font;
    c.fillStyle = ink;
    c.textAlign = "center";
    c.fillText(text, 160, 81, 317);
  });
}
function plate(p, n, x, y, z) {
  box(p, black, 1.07, 0.33, 0.07, 0.035, x, y, z);
  label(
    p,
    "RR / 0" + n,
    0.62,
    0.185,
    x - 0.112,
    y,
    z + 0.037,
    "#fff7e7",
    "bold 83px monospace",
  );
  for (let i = 0; i < 6; i++)
    box(
      p,
      ivory,
      i % 3 === 1 ? 0.034 : 0.013,
      0.124,
      0.006,
      0,
      x + 0.241 + i * 0.043,
      y,
      z + 0.037,
    );
}
// The same hand-drawn signature as the masthead, printed on the reverse
// alongside a project-specific workshop marking.
function signature(parent, text, x, y, z, scale = 1) {
  const panel = group(parent, x, y, z);
  panel.rotation.y = pi;
  panel.scale.setScalar(scale);
  box(panel, black, 2.22, 0.716, 0.104, 0.048, 0, 0, 0);
  box(panel, enamel, 2.16, 0.65, 0.048, 0.024, 0, 0, 0.047);
  for (const sign of [-1, 1]) bolt(panel, sign * 0.978, 0, 0.071);
  graphic(panel, 1.72, 0.516, 0, 0, 0.074, (c, w, h) => {
    c.scale(w / 320, h / 96);
    c.save();
    c.translate(6, 22);
    c.strokeStyle = "#211f20";
    c.lineWidth = 6;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke(
      new Path2D(
        "M3 18C20 4 37 1 39 9Q42 18 10 27Q22 24 32 36Q36 41 44 43M22 10L8 43M39 14C60 1 72 3 71 9Q70 18 43 27Q53 24 63 34Q70 42 78 40M54 9L40 42",
      ),
    );
    c.fillStyle = "#ff431b";
    c.beginPath();
    c.arc(77, 24, 4.6, 0, pi * 2);
    c.fill();
    c.restore();
    c.fillStyle = "#17191a";
    c.font = "bold 24px monospace";
    c.fillText(text, 109, 40, 209);
    for (let i = 0; i < 42; i++)
      c.fillRect(109 + i * 5, 51, i % 5 === 0 ? 4 : (i % 3) + 1, 22);
  });
}
function feet(p, w, d, y) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      disk(p, rubber, 0.226, 0.152, i * w, y, j * d);
      disk(p, steel, 0.23, 0.042, i * w, y + 0.048, j * d);
    }
}
function bolt(p, x, y, z) {
  disk(p, steel, 0.059, 0.028, x, y, z, "z", 0.059, 14);
  disk(p, rubber, 0.031, 0.033, x, y, z, "z", 0.031, 6);
}
function beacon(p, x, y, z, material = orange) {
  disk(p, black, 0.199, 0.139, x, y, z);
  disk(p, silver, 0.203, 0.052, x, y + 0.064, z);
  ell(p, material, 0.161, 0.205, 0.161, x, y + 0.199, z, 0.67);
  const on = group(p, x, y + 0.201, z);
  ring(on, light, 0.162, 0.018, 0, 0, 0, "y");
  return on;
}
function dial(p, x, y, z, r) {
  const knob = group(p, x, y, z);
  disk(knob, rubber, r, 0.141, 0, 0, 0, "z");
  disk(knob, silver, 0.874 * r, 0.22, 0, 0, 0.023, "z");
  for (let i = 0; i < 26; i++) {
    const a = (2 * pi * i) / 26;
    disk(
      knob,
      steel,
      0.013,
      0.128,
      0.864 * r * cos(a),
      0.864 * r * sin(a),
      0.056,
      "z",
      0.013,
      6,
    );
  }
  disk(knob, ivory, r * 0.79, 0.025, 0, 0, 0.132, "z");
  box(knob, black, 0.035, r * 0.368, 0.012, 0, 0, r * 0.548, 0.147);
  return knob;
}
function vents(p, n, x, y, z, gap = 0.104) {
  for (let i = 0; i < n; i++)
    box(p, rubber, 0.052, 0.344, 0.024, 0.012, x + gap * i, y, z);
}
function mail(p, x, y, z) {
  const letter = group(p, x, y, z);
  box(letter, white, 2.25, 1.423, 0.069, 0.034, 0, 0, 0);
  graphic(letter, 2.24, 1.41, 0, 0, 0.036, (c, w, h) => {
    c.scale(w / 320, h / 200);
    c.fillStyle = "#fff7de";
    c.fillRect(0, 0, 320, 200);
    for (let i = -1; i < 16; i++) {
      c.fillStyle = i % 2 ? "#2850be" : "#ea3b19";
      c.save();
      c.translate(23 * i, 0);
      c.transform(1, 0, -0.57, 1, 0, 0);
      c.fillRect(0, 1, 13, 9);
      c.fillRect(109, 190, 13, 9);
      c.restore();
    }
    c.beginPath();
    c.moveTo(0, 190);
    c.lineTo(160, 79);
    c.lineTo(320, 190);
    c.strokeStyle = "#dfcbb2";
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.moveTo(0, 12);
    c.lineTo(148, 116);
    c.quadraticCurveTo(160, 126, 172, 116);
    c.lineTo(320, 12);
    c.shadowColor = "#875e3b";
    c.shadowBlur = 8;
    c.shadowOffsetY = 3;
    c.fillStyle = "#fff9e8";
    c.fill();
    c.shadowColor = "transparent";
    c.beginPath();
    c.arc(160, 104, 25, 0, 2 * pi);
    c.fillStyle = "#fc4519";
    c.fill();
    c.fillStyle = "#fff5e5";
    c.font = "italic 900 23px sans-serif";
    c.textAlign = "center";
    c.fillText("RR", 158, 112);
  });
  return letter;
}

// A delivery job enters at the top, then a stamped letter exits the rollers.
function relay() {
  const root = new T.Group(),
    p = group(root, 0, -0.533, 0);
  signature(p, "POST / RETRY", 0, 0.21, -1.181, 1.14);
  for (const x of [-1.38, 1.123])
    vents(group(p, x, -0.48, -1.18), 4, 0, 0, 0, 0.094);
  feet(p, 1.39, 0.812, -1.179);
  box(p, rubber, 3.67, 0.36, 2.22, 0.172, 0, -0.972, 0);
  box(p, oxide, 3.805, 1.97, 2.288, 0.308, 0, -0.054, 0);
  box(p, vermilion, 3.844, 1.765, 2.364, 0.315, 0, 0.134, 0);
  box(p, black, 3.155, 0.098, 0.531, 0.049, -0.054, 1.019, -0.188);
  for (const z of [-0.361, -0.024])
    box(p, steel, 2.86, 0.044, 0.046, 0.021, -0.054, 1.073, z);
  const incoming = mail(p, -0.058, 1.591, -0.182);
  incoming.rotation.x = -0.061;
  const lamp = beacon(p, 1.476, 1.041, 0.486, jade);
  box(p, enamel, 3.552, 0.736, 0.24, 0.12, 0, 0.431, 1.135);
  for (const i of [-1, 1]) bolt(p, i * 1.558, 0.433, 1.251);
  // A pair of embossed delivery chevrons on the cream fascia.
  for (let i = 0; i < 2; i++)
    for (const s of [-1, 1])
      box(
        p,
        vermilion,
        0.137,
        0.295,
        0.046,
        0.017,
        -1.207 + i * 0.267,
        0.43 + s * 0.095,
        1.268,
      ).rotation.z = s * 0.805;
  label(
    p,
    "Relay",
    1.34,
    0.48,
    -0.134,
    0.422,
    1.26,
    "#202026",
    "italic 1000 86px sans-serif",
  );
  const timer = dial(p, 1.072, 0.426, 1.281, 0.264);
  box(p, rubber, 2.89, 0.464, 0.26, 0.128, 0, -0.24, 1.117);
  for (const y of [-0.09, -0.369]) {
    disk(p, steel, 0.091, 2.589, 0, y, 1.239, "x");
    for (const x of [-1.1, -0.793, 0.793, 1.1])
      disk(p, black, 0.115, 0.232, x, y, 1.236, "x");
  }
  for (const i of [-1, 1]) {
    box(
      p,
      oxide,
      0.089,
      0.239,
      0.801,
      0.044,
      1.299 * i,
      -0.469,
      1.437,
    ).rotation.x = 0.142;
    const side = group(p, i * 1.915, 0.043, 0);
    side.rotation.y = (i * pi) / 2;
    vents(side, 10, -0.493, -0.298, 0.009);
    plate(side, 1, 0, 0.19, 0.012);
  }
  box(p, vermilion, 2.677, 0.132, 0.9, 0.066, 0, -0.567, 1.439).rotation.x =
    0.144;
  const outgoing = mail(p, 0, -0.35, 1.782);
  outgoing.rotation.x = -pi / 2 + 0.137;
  plate(p, 1, -0.974, -0.752, 1.151);
  for (let i = 0; i < 3; i++) {
    disk(p, black, 0.092, 0.046, 0.803 + i * 0.245, -0.751, 1.154, "z");
    disk(
      p,
      i === 2 ? mint : lemon,
      0.068,
      0.051,
      0.803 + i * 0.245,
      -0.751,
      1.177,
      "z",
    );
  }
  return {
    root,
    yaw: -0.522,
    animate(t, step) {
      const playing = step !== undefined;
      const f = playing ? step : (t + 0.71) % 4;
      // The letter jams between steps two and four. It can only clear the
      // rollers once the lease has expired and a new worker takes over.
      const feeding = playing
        ? 0.49 * smoothstep(f, 1, 2) + 0.51 * smoothstep(f, 4, 4.56)
        : smoothstep(f, 1.2, 2.18) - smoothstep(f, 2.298, 3.178);
      const sent = playing
        ? smoothstep(f, 4.25, 4.93)
        : smoothstep(f, 1.71, 2.59) - smoothstep(f, 3.318, 3.928);
      const jammed = playing && f > 2 && f <= 4;
      timer.rotation.z = playing
        ? pi * 2 * smoothstep(f, 2.81, 4)
        : 1.75 * (feeding - sent);
      lamp.visible = jammed
        ? false
        : playing || feeding < 0.4 || sin(t * 11) > 0;
      incoming.position.y =
        1.621 - feeding * 1.35 + (jammed ? 0 : 0.033 * sin(t * 3.4));
      incoming.rotation.z =
        0.094 * (1 - feeding) + (jammed ? 0.11 : 0.017 * sin(t * 3.1));
      outgoing.position.z = 0.371 + 1.409 * sent;
      outgoing.position.y = -0.198 - 0.137 * (outgoing.position.z - 0.438);
    },
  };
}

function zaraba() {
  const root = new T.Group(),
    p = group(root, 0, -1.214);
  signature(p, "163 ns / op", 0, 0.1, -1.137, 0.728);
  feet(p, 1.455, 0.75, -0.464);
  box(p, black, 3.913, 0.618, 2.24, 0.213, 0, -0.089, 0);
  box(p, jade, 3.967, 0.635, 2.276, 0.212, 0, 0.088, 0);
  box(p, navy, 3.547, 0.49, 0.162, 0.08, 0, 0.092, 1.132);
  plate(p, 2, -1.111, 0.092, 1.23);
  const knob = dial(p, 1.384, 0.093, 1.22, 0.219);
  const bars = [];
  for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 0.389;
    box(p, black, 0.372, 0.105, 0.629, 0.044, x, 0.419, -0.47);
    const g = group(p, x, 0.43, -0.47);
    box(g, i % 3 === 1 ? vermilion : jade, 0.277, 1, 0.416, 0.071, 0, 0.495, 0);
    box(g, mint, 0.284, 0.046, 0.39, 0.02, 0, 0.93, 0);
    bars.push(g);
  }
  for (let i = 0; i < 12; i++) {
    box(
      p,
      i < 6 ? jade : vermilion,
      0.087,
      0.224,
      0.037,
      0.016,
      -0.356 + i * 0.115,
      0.087,
      1.222,
    );
  }
  // A machined coin, suspended between the two sides of the order book.
  const coin = group(p, 0, 2.197, 0.407);
  disk(coin, gold, 1.019, 0.274, 0, 0, 0, "z", 1.019, 64);
  const brass = finish(0xffbe37, 0.56);
  for (const s of [-1, 1]) {
    const face = group(coin, 0, 0, 0.143 * s);
    face.rotation.y = s === 1 ? 0 : pi;
    ring(face, brass, 0.942, 0.063, 0, 0, 0, "z", 56);
    disk(face, brass, 0.879, 0.036, 0, 0, 0.008, "z", 0.879, 56);
    ring(face, gold, 0.799, 0.021, 0, 0, 0.036, "z", 56);
    for (const y of [-0.394, 0.394])
      box(face, gold, 0.924, 0.186, 0.085, 0.041, 0, y, 0.081);
    box(face, gold, 0.227, 1.05, 0.085, 0.041, 0, 0, 0.081).rotation.z = -0.792;
    for (const x of [-0.146, 0.146])
      box(face, gold, 0.062, 1.228, 0.026, 0.013, x, 0, 0.045);
  }
  for (let i = 0; i < 60; i++) {
    const a = (i * pi) / 30;
    box(
      coin,
      brass,
      0.029,
      0.033,
      0.227,
      0,
      1.019 * cos(a),
      1.019 * sin(a),
      0,
    ).rotation.z = a;
  }
  for (let i = 0; i < 3; i++) {
    disk(p, black, 0.461, 0.057, i * 1.084 - 1.084, 0.438, 0.483);
    const count = [4, 2, 6][i];
    for (let k = 0; k < count; k++) {
      const x = i * 1.084 - 1.084 + sin(k) * 0.033;
      disk(p, gold, 0.4, 0.086, x, 0.49 + 0.089 * k, 0.483);
      ring(p, brass, 0.386, 0.019, x, 0.524 + 0.089 * k, 0.483, "y");
    }
  }
  return {
    root,
    yaw: 0.36,
    animate(t, step) {
      bars.forEach(
        (g, i) =>
          (g.scale.y =
            1.378 +
            0.644 * sin(i * 1.419 + t * 2.3) +
            0.493 * cos(t * 2 - i * 0.67) +
            0.082 * i),
      );
      coin.rotation.set(
        -0.136,
        0.264 * sin(t * 2.3) +
          pi * smoothstep(step ?? t % 4, 2, step === undefined ? 3.6 : 2.98),
        0.117,
        "ZXY",
      );
      coin.position.y = 2.199 + 0.12 * sin(t * 2.82);
      if (step !== undefined) {
        const settle = smoothstep(step, 3, 3.9);
        coin.position.y -= 0.83 * settle;
        coin.rotation.x -= 1.4 * settle;
      }
      knob.rotation.z = sin(t * 1.83) * 1.2;
    },
  };
}

function jobradar() {
  const root = new T.Group(),
    p = group(root, 0, -1.618);
  signature(p, "EC2 / 10+ FEEDS", 0, 0.286, -1.193, 0.793);
  feet(p, 1.044, 0.73, -0.188);
  box(p, black, 2.874, 0.385, 2.31, 0.183, 0, -0.005, 0);
  box(p, cobalt, 2.975, 0.703, 2.392, 0.274, 0, 0.29, 0);
  plate(p, 3, -0.64, 0.292, 1.211);
  vents(p, 7, 0.397, 0.291, 1.196);
  disk(p, rubber, 1.064, 0.139, 0, 0.679, 0);
  disk(p, silver, 0.976, 0.133, 0, 0.76, 0);
  const pivot = group(p, 0, 0.791);
  disk(p, enamel, 0.943, 0.24, 0, 0, 0);
  for (const s of [-1, 1]) {
    box(pivot, cobalt, 0.294, 1.592, 0.59, 0.143, 0.532 * s, 0.782, -0.047);
    disk(pivot, steel, 0.321, 0.204, s * 0.654, 1.364, -0.047, "x");
    disk(pivot, lemon, 0.24, 0.216, s * 0.694, 1.364, -0.047, "x");
    disk(pivot, black, 0.104, 0.233, s * 0.697, 1.364, -0.047, "x", 0.104, 6);
  }
  cable(pivot, orange, 0.049, [
    [0.44, 1.361, -0.198],
    [0.664, 0.68, -0.648],
    [0.449, 0.269, -0.856],
    [0.3, 0.134, -0.644],
  ]);
  const dish = group(pivot, 0, 1.364, -0.047);
  disk(dish, black, 0.426, 0.856, 0, 0, 0, "x");
  disk(dish, lemon, 0.48, 0.383, 0, 0, 0.281, "z");
  // Revolve a parabola around its focal axis, then add the back shell.
  const bowl = group(dish, 0, 0, 0.422);
  bowl.rotation.x = pi / 2;
  const profile = [];
  for (let i = 0; i <= 26; i++)
    profile.push(new T.Vector2(i / 15, 0.691 * (i / 26) ** 2));
  mesh(bowl, white, new T.LatheGeometry(profile.slice().reverse(), 64));
  mesh(
    bowl,
    cobalt,
    new T.LatheGeometry(
      profile.map((v) => new T.Vector2(v.x, v.y - 0.092)),
      64,
    ),
  );
  ring(bowl, cobalt, 1.727, 0.077, 0, 0.64, 0, "y", 72);
  ring(bowl, enamel, 1.723, 0.042, 0, 0.712, 0, "y", 72);
  disk(bowl, silver, 0.369, 0.141, 0, 0.061, 0);
  disk(bowl, cobalt, 0.248, 0.157, 0, 0.154, 0);
  for (let i = 0; i < 12; i++) {
    const arm = group(bowl);
    arm.rotation.y = (i * pi) / 6;
    cable(
      arm,
      ivory,
      0.021,
      profile.filter((_, i) => i % 2 === 0).map((v) => [v.x, v.y - 0.004, 0]),
      16,
    );
    cable(
      arm,
      cobalt,
      0.046,
      profile
        .slice(5)
        .filter((_, i) => i % 2 === 0)
        .map((v) => [v.x, v.y - 0.106, 0]),
      12,
    );
    if (i % 3) continue;
    disk(arm, steel, 0.093, 0.076, 1.553, 0.569, 0);
    cable(
      arm,
      silver,
      0.033,
      [
        [1.558, 0.59, 0],
        [1.502, 0.696, 0],
        [0.868, 1.181, 0],
        [0.148, 1.68, 0],
      ],
      14,
    );
  }
  disk(bowl, black, 0.191, 0.327, 0, 1.707, 0);
  disk(bowl, lemon, 0.237, 0.194, 0, 1.881, 0);
  disk(bowl, silver, 0.206, 0.039, 0, 1.98, 0);
  const led = group(bowl, 0, 2.006, 0);
  ell(led, orange, 0.15, 0.118, 0.15);
  const lamp = beacon(p, -1.11, 0.663, 0.656, lemon);
  return {
    root,
    yaw: -0.44,
    animate(t, step) {
      pivot.rotation.y = -0.204 + 0.667 * sin(t * 1.026);
      dish.rotation.x = -0.724 + 0.149 * cos(1.7 * t);
      lamp.visible = sin(7 * t) > 0.13;
      if (step !== undefined) {
        pivot.rotation.y += 0.8 * smoothstep(step, 3.5, 4.5);
        lamp.visible = step >= 4;
      }
      led.scale.setScalar(1 + 0.104 * sin(7 * t));
    },
  };
}

function sentinel() {
  const root = new T.Group(),
    p = group(root, 0, -0.759);
  feet(p, 1.914, 0.811, -0.582);
  box(p, rubber, 4.473, 0.673, 2.291, 0.224, 0, -0.203, 0);
  box(p, enamel, 4.524, 0.548, 2.36, 0.174, 0, -0.077, 0);
  for (let i = 0; i < 17; i++) {
    const x = (i - 8) * 0.248;
    disk(p, silver, 0.115, 2.226, x, 0.17, 0, "z");
    disk(p, steel, 0.062, 2.368, x, 0.17, 0, "z");
  }
  for (const s of [-1, 1]) {
    box(p, black, 4.382, 0.116, 0.067, 0.029, 0, 0.21, s * 1.114);
    for (const i of [-1, 1]) bolt(p, i * 2.033, -0.094, s * 1.18);
    // Raised scanner housing straddling the belt.
    box(p, black, 1.304, 2.384, 0.649, 0.212, 0, 1.158, s * 0.993);
    box(p, lemon, 1.247, 2.588, 0.554, 0.215, 0, 1.185, s * 1.081);
    box(p, black, 1.248, 0.489, 0.64, 0.12, 0, 0.079, s * 1.125);
    for (let j = 0; j < 5; j++)
      box(
        p,
        lemon,
        0.117,
        0.349,
        0.019,
        0.009,
        j * 0.201 - 0.404,
        0.078,
        s * 1.447,
      ).rotation.z = -0.449;
  }
  box(p, lemon, 1.243, 0.571, 2.715, 0.209, 0, 2.304, 0);
  box(p, black, 1.286, 0.234, 1.713, 0.083, 0, 2.069, 0);
  for (const i of [-1, 1]) {
    box(p, mint, 0.039, 1.804, 0.052, 0.019, 0.652 * i, 1.119, 0.706);
    box(p, mint, 0.043, 0.053, 1.403, 0.019, 0.652 * i, 2.005, 0);
  }
  signature(p, "gRPC / REDIS", 0, 1.542, -1.36, 0.514);
  plate(p, 4, 0, 1.992, 1.369);
  const lamp = beacon(p, 0, 2.643, 0.647);
  disk(p, black, 0.319, 0.107, 0, 1.221, 1.37, "z");
  const lens = group(p, 0, 1.221, 1.386);
  const indicator = disk(lens, mint, 0.231, 0.132, 0, 0, 0, "z");
  const alert = finish(0xff571d, 0, "LED");
  ring(p, silver, 0.26, 0.033, 0, 1.221, 1.42);
  vents(p, 6, -0.261, 0.654, 1.353);
  const packets = [cobalt, jade, vermilion].map((m, i) => {
    const g = group(p, (i - 1) * 1.462, 0.669, 0);
    const parcel = box(g, m, 0.788, 0.763, 0.851, 0.078, 0, 0, 0);
    box(g, ivory, 0.177, 0.773, 0.857, 0.023, 0, 0, 0);
    label(g, "0" + (i + 1), 0.314, 0.21, -0.2, 0.158, 0.43, "#fff");
    return { g, parcel, m };
  });
  return {
    root,
    yaw: -0.808,
    animate(t, rate) {
      let warning = false;
      packets.forEach(({ g, parcel, m }, i) => {
        const a =
          (i + 1.5 + (rate === undefined ? t * 0.852 : 0.18 + rate * 0.326)) %
          3;
        parcel.material =
          rate === undefined ? m : rate > [0.27, 0.54, 0][i] ? vermilion : jade;
        if (parcel.material === vermilion && Math.abs(a - 1.5) < 0.5)
          warning = true;
        g.position.x = (a - 1.5) * 1.595;
        g.scale.setScalar(
          0.01 + 0.99 * (smoothstep(a, 0, 0.4) - smoothstep(a, 2.6, 3)),
        );
      });
      lamp.visible = warning;
      indicator.material = warning ? alert : mint;
      lens.scale.setScalar(0.832 + 0.156 * sin(t * 5.36));
    },
  };
}

function cipherbin() {
  const root = new T.Group(),
    p = group(root);
  signature(p, "CHI / TEMPL", 0, 0.291, -1.387, 1.174);
  for (const x of [-1.146, 0.511]) vents(p, 7, x, -0.694, -1.386);
  feet(p, 1.123, 0.872, -1.728);
  box(p, lilac, 3.395, 3.32, 2.395, 0.304, 0, 0, -0.191);
  box(p, black, 3.078, 3.08, 0.244, 0.12, 0, 0, 0.936);
  box(p, steel, 2.814, 2.819, 0.163, 0.076, 0, 0, 1.001);
  box(p, navy, 2.583, 2.602, 0.113, 0.056, 0, 0, 1.087);
  for (const s of [-1, 1]) {
    const side = group(p, 1.692 * s, -0.88, -0.156);
    side.rotation.y = (s * pi) / 2;
    plate(side, 5, 0, 0.642, 0.029);
    vents(side, 12, -0.579, 0, 0);
  }
  const slips = [];
  for (let j = 0; j < 3; j++) {
    const note = group(p, 0, -0.017, 0.574 + j * 0.261);
    slips.push(note);
    note.rotation.z = (j - 1) * 0.183;
    box(
      note,
      [vermilion, lemon, enamel][j],
      1.578,
      1.993,
      0.078,
      0.039,
      0,
      0,
      0.177,
    );
    if (j === 2) {
      label(
        note,
        "</>",
        1.188,
        0.57,
        0,
        0.336,
        0.219,
        "#252023",
        "900 84px monospace",
      );
      for (let i = 0; i < 3; i++)
        box(
          note,
          lilac,
          i === 2 ? 0.627 : 1.044,
          0.069,
          0.019,
          0.009,
          i === 2 ? -0.206 : 0,
          -0.179 - i * 0.182,
          0.218,
        );
    }
  }
  for (const y of [-0.889, 0.889]) {
    disk(p, steel, 0.157, 0.898, -1.422, y, 1.26);
    disk(p, silver, 0.17, 0.536, -1.422, y, 1.26);
  }
  const hinge = group(p, -1.422, 0, 1.26);
  const door = group(hinge, 1.422);
  box(door, lilac, 2.724, 2.827, 0.443, 0.179, 0, 0, 0.132);
  box(door, ivory, 2.438, 2.538, 0.152, 0.076, 0, 0, 0.298);
  for (const s of [-1, 1]) {
    for (const j of [-1, 1]) bolt(door, 1.027 * s, 1.069 * j, 0.375);
    box(door, silver, 0.441, 0.381, 0.314, 0.063, -1.243, s * 0.889, 0.034);
  }
  disk(door, black, 0.921, 0.134, 0, 0.13, 0.392, "z", 0.921, 64);
  for (let i = 0; i < 40; i++) {
    const a = (i * pi) / 20;
    box(
      door,
      i === 0 ? orange : ivory,
      0.03,
      i % 5 ? 0.068 : 0.119,
      0.013,
      0,
      0.831 * sin(a),
      0.13 + 0.831 * cos(a),
      0.463,
    ).rotation.z = -a;
  }
  disk(door, gold, 0.742, 0.135, 0, 0.13, 0.449, "z", 0.742, 64);
  disk(door, navy, 0.682, 0.131, 0, 0.13, 0.516, "z", 0.682, 64);
  const wheel = group(door, 0, 0.13, 0.668);
  ring(wheel, lemon, 0.56, 0.064, 0, 0, 0, "z", 48);
  for (let i = 0; i < 3; i++) {
    const spoke = group(wheel);
    spoke.rotation.z = (2 * i * pi) / 3;
    box(spoke, gold, 0.115, 0.562, 0.124, 0.049, 0, 0.282, 0);
    disk(spoke, gold, 0.108, 0.238, 0, 0.557, 0.053, "z");
  }
  disk(wheel, gold, 0.243, 0.261, 0, 0, 0, "z");
  disk(wheel, lemon, 0.18, 0.275, 0, 0, 0, "z");
  plate(door, 5, 0, -0.999, 0.389);
  // A shut door would bake its shadow across the code even while open.
  hinge.traverse((o) => (o.userData.noCast = true));
  return {
    root,
    yaw: -0.392,
    animate(t, step) {
      const f = step === undefined ? t % 6 : step * 0.94;
      wheel.rotation.z =
        0.496 + pi * (smoothstep(f, 0, 1.71) - smoothstep(f, 4.98, 6));
      const open = smoothstep(f, 1.8, 2.947) - smoothstep(f, 3.953, 4.933);
      hinge.rotation.y = -1.679 * open;
      const lift = smoothstep(f, 2.8, 3.62) - smoothstep(f, 3.95, 4.565);
      slips.forEach((note, i) => {
        note.position.set(
          (i - 1) * lift * 0.24,
          -0.017 + lift * (0.175 + i * 0.135),
          0.574 + i * 0.261 + lift * (0.385 + 0.172 * i),
        );
        note.rotation.z = (i - 1) * (0.183 + lift * 0.107);
      });
      // Track the middle of the open vault and make room for the arc of the door.
      const turn = root.rotation.y;
      const side = Math.abs(sin(turn + 0.392));
      root.scale.multiplyScalar(1 - open * (0.255 + 0.192 * side));
      root.position.x += open * (0.46 * cos(turn) - 0.95 * sin(turn + 0.392));
      root.position.y += 0.438 * open;
    },
  };
}

export const machines = { relay, zaraba, jobradar, sentinel, cipherbin };
