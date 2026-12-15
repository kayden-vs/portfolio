import * as T from "three";
import {
  finish,
  silver,
  steel,
  white,
  navy,
  orange,
  ivory,
  rubber,
  light,
} from "./materials.js";
import {
  group,
  sweep,
  ell,
  disk,
  box,
  ring,
  cable,
  graphic,
  pi,
} from "./shapes.js";

const face = finish(0xda915d, 0.1, "FACE"),
  skin = finish(0xd48d58, 0.13, "SKIN"),
  nose = finish(0xd88050, 0.11, "SKIN");
const strands = [0x211921, 0x251a1a, 0x21191b, 0x1c1818, 0x241b1e].map((c) =>
  finish(c, 0.08, "HAIR"),
);
const black = finish(0x141018, 0.075),
  pupil = finish(0x0a0607, 0.32),
  lips = finish(0x4a1712, 0.025),
  rosy = finish(0xd67243, 0.05, "SKIN");
const cotton = finish(0x1e1e26, 0.07, "FABRIC"),
  coal = finish(0x17171c, 0.09, "FABRIC");
const pads = finish(0x13121a, 0.32),
  tomato = finish(0xdf2309, 0.6),
  red = finish(0xff3a13, 0.48);
function hair(head) {
  const t = group(head);
  ell(t, strands[0], 1.184, 1.118, 1.014, 0, 0.369, -0.166, 0.94, 32);
  ell(t, strands[3], 1.12, 0.78, 0.887, -0.006, 0.918, 0.108, 0.93, 28);
  let n = 0;
  // Long clumps with rolled tips, swept up at the crown and forward at the fringe.
  function lock(path, d = 1) {
    sweep(t, strands[n++ % 5], path, d, 17, 10);
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const z = 0.51 - j * 0.28;
      lock([
        [s * 0.61, 1.08, z, 0.05],
        [s * 0.94, 0.88, z, 0.21],
        [s * 1.063, 0.54, z, 0.196],
        [s * 1.1, 0.19, z + 0.05, 0.12],
        [s * 1.069, -0.168 + j * 0.024, z + 0.127, 0.003],
      ]);
    }
  }
  lock(
    [
      [0.2, 1.03, 0.43, 0.15],
      [-0.35, 1.21, 0.73, 0.31],
      [-0.94, 1.129, 0.69, 0.254],
      [-1.29, 0.86, 0.47, 0.113],
      [-1.43, 0.94, 0.34, 0.001],
    ],
    1.2,
  );
  lock([
    [0.53, 0.98, 0.43, 0.1],
    [0.92, 1.14, 0.52, 0.31],
    [1.178, 0.93, 0.436, 0.226],
    [1.32, 0.711, 0.34, 0.099],
    [1.411, 0.689, 0.32, 0],
  ]);
  lock([
    [-0.63, 1.01, 0.41, 0.163],
    [-0.31, 1.43, 0.45, 0.21],
    [0.21, 1.502, 0.43, 0.19],
    [0.61, 1.673, 0.37, 0.082],
    [0.69, 1.88, 0.31, 0],
  ]);
  lock([
    [-0.46, 1.22, 0.3, 0.092],
    [-0.8, 1.41, 0.42, 0.192],
    [-1.135, 1.385, 0.541, 0.111],
    [-1.31, 1.501, 0.504, 0],
  ]);
  lock([
    [-0.59, 1.05, 0.45, 0.1],
    [-0.155, 1.32, 0.614, 0.31],
    [0.392, 1.39, 0.642, 0.24],
    [0.838, 1.49, 0.416, 0.13],
    [1.146, 1.636, 0.18, 0.002],
  ]);
  lock([
    [0.87, 1.225, 0.47, 0.03],
    [0.544, 1.436, 0.729, 0.19],
    [0.163, 1.515, 0.618, 0.222],
    [-0.208, 1.69, 0.46, 0.09],
    [-0.266, 1.83, 0.38, 0.001],
  ]);
  lock([
    [0.19, 1.1, 0.71, 0.05],
    [-0.131, 1.363, 0.85, 0.21],
    [-0.671, 1.312, 0.872, 0.29],
    [-0.99, 0.972, 0.93, 0.205],
    [-1.246, 0.85, 0.822, 0.011],
  ]);
  lock([
    [-0.25, 1.334, 0.7, 0.081],
    [0.167, 1.203, 0.88, 0.295],
    [0.67, 1.135, 0.85, 0.3],
    [1.09, 0.899, 0.61, 0.237],
    [1.318, 0.938, 0.47, 0.003],
  ]);
  lock([
    [-0.73, 1.31, 0.61, 0.18],
    [-0.93, 1.02, 0.81, 0.19],
    [-1.04, 0.737, 0.725, 0.17],
    [-1.043, 0.457, 0.656, 0.12],
    [-1.132, 0.279, 0.538, 0.001],
  ]);
  lock([
    [0.91, 1.11, 0.61, 0.08],
    [1.058, 0.858, 0.65, 0.19],
    [1.102, 0.58, 0.626, 0.116],
    [1.227, 0.437, 0.57, 0.01],
  ]);
  lock([
    [0.062, 1.38, 0.799, 0.08],
    [0.552, 1.196, 1.037, 0.211],
    [0.853, 0.931, 0.98, 0.22],
    [0.974, 0.573, 0.787, 0.128],
    [1.074, 0.488, 0.76, 0.004],
  ]);
  lock([
    [0.066, 1.3, 0.85, 0.06],
    [-0.28, 1.188, 1.035, 0.212],
    [-0.613, 0.95, 1.102, 0.22],
    [-0.858, 0.713, 0.873, 0.165],
    [-1.073, 0.538, 0.777, 0.105],
    [-1.233, 0.584, 0.677, 0.002],
  ]);
  lock(
    [
      [0.38, 1.37, 0.868, 0.07],
      [0.021, 1.193, 1.102, 0.212],
      [-0.518, 0.963, 1.117, 0.233],
      [-0.748, 0.709, 1.05, 0.131],
      [-0.748, 0.427, 0.966, 0.003],
    ],
    0.83,
  );
  lock(
    [
      [-0.334, 1.27, 0.931, 0.117],
      [-0.019, 0.995, 1.138, 0.177],
      [0.368, 0.856, 1.14, 0.132],
      [0.616, 0.664, 1.023, 0.087],
      [0.66, 0.421, 0.977, 0.002],
    ],
    1.1,
  );
  lock(
    [
      [0.649, 1.267, 0.883, 0.073],
      [0.36, 1.082, 1.119, 0.196],
      [0.11, 0.891, 1.212, 0.153],
      [-0.298, 0.737, 1.16, 0.086],
      [-0.549, 0.493, 1.066, 0.001],
    ],
    0.95,
  );
  lock([
    [-0.051, 1.257, 1.051, 0.06],
    [-0.069, 0.975, 1.186, 0.138],
    [0.089, 0.751, 1.241, 0.107],
    [0.198, 0.579, 1.201, 0.073],
    [0.16, 0.381, 1.133, 0.004],
  ]);
  lock([
    [0.33, 1.37, 0.993, 0.09],
    [0.5, 1.14, 1.112, 0.115],
    [0.813, 0.954, 1.063, 0.078],
    [1.009, 0.782, 0.894, 0.003],
  ]);
  lock([
    [-0.93, 0.941, 0.867, 0.043],
    [-1.21, 0.74, 0.79, 0.053],
    [-1.32, 0.76, 0.63, 0.001],
  ]);
  lock([
    [-0.34, 1.43, 0.65, 0.051],
    [-0.502, 1.658, 0.584, 0.044],
    [-0.471, 1.796, 0.5, 0.002],
  ]);
  lock([
    [0.61, 1.23, 0.881, 0.16],
    [0.117, 1.38, 0.974, 0.117],
    [-0.374, 1.235, 1.208, 0.105],
    [-0.716, 0.96, 1.14, 0.075],
    [-0.756, 0.813, 1.104, 0.006],
  ]);
  lock([
    [0.62, 1.238, 0.808, 0.103],
    [0.297, 1.18, 1.207, 0.093],
    [-0.207, 1.082, 1.302, 0.058],
    [-0.411, 0.902, 1.29, 0.009],
  ]);
  lock([
    [0.282, 1.244, 0.89, 0.062],
    [0.413, 1.03, 1.185, 0.079],
    [0.639, 0.85, 1.129, 0.049],
    [0.751, 0.744, 1.095, 0.004],
  ]);
  lock([
    [-0.292, 1.48, 0.676, 0.078],
    [-0.632, 1.513, 0.802, 0.082],
    [-0.959, 1.347, 0.92, 0.071],
    [-1.142, 1.142, 0.931, 0.004],
  ]);
  lock([
    [-0.308, 1.13, 1.179, 0.117],
    [-0.537, 0.96, 1.197, 0.099],
    [-0.717, 0.839, 1.114, 0.054],
    [-0.94, 0.761, 1.013, 0.001],
  ]);
  lock([
    [0.16, 1.495, 0.639, 0.069],
    [0.723, 1.504, 0.793, 0.088],
    [0.958, 1.298, 0.885, 0.024],
    [1.031, 1.102, 0.934, 0.001],
  ]);
  lock([
    [0.249, 0.862, 1.121, 0.034],
    [0.344, 0.659, 1.16, 0.046],
    [0.33, 0.481, 1.093, 0.022],
    [0.251, 0.31, 1.089, 0.001],
  ]);
  return t;
}
export function cans(head) {
  const set = group(head);
  const arc = [];
  for (let i = 0; i <= 32; i++) {
    const a = (pi * i) / 32;
    arc.push([
      1.416 * Math.cos(a),
      0.057 + 1.683 * Math.sin(a),
      -0.168,
      i <= 1 || i >= 31 ? 0.05 : 0.095,
    ]);
  }
  sweep(set, rubber, arc, 2.25, 44, 10);
  sweep(
    set,
    red,
    arc.map(([x, y, z, w]) => [x * 1.04, y * 1.062, z, w * 0.7]),
    3.3,
    44,
    10,
  );
  for (const s of [-1, 1]) {
    const pod = group(set, s * 1.243, -0.09, 0.006);
    pod.rotation.set(0.086, s * 0.11, s * 0.099);
    ell(pod, pads, 0.251, 0.563, 0.518, 0, 0, 0, 0.7, 28);
    ring(pod, navy, 0.443, 0.015, s * 0.176, 0, 0, "x", 40).scale.y = 1.1;
    const cup = group(pod, s * 0.33, 0.025, 0.0);
    ell(cup, tomato, 0.218, 0.542, 0.509, -s * 0.01, 0.004, 0.0, 0.65, 28);
    ell(cup, red, 0.225, 0.522, 0.488, s * 0.035, 0.006, 0.0, 0.732, 32);
    disk(cup, silver, 0.352, 0.051, s * 0.214, 0.01, 0, "x", 0.352, 40);
    disk(cup, tomato, 0.34, 0.058, s * 0.224, 0.01, 0, "x", 0.34, 40);
    disk(cup, red, 0.315, 0.065, s * 0.237, 0.01, 0, "x", 0.315, 40);
    for (let k = -1; k < 2; k++)
      box(
        cup,
        ivory,
        0.019,
        0.128 + 0.101 * (k === 0),
        0.041,
        0.008,
        s * 0.27,
        0,
        0.084 * k,
      ).rotation.x = -0.19;
    disk(cup, steel, 0.084, 0.29, s * 0.019, 0.561, 0);
    box(cup, red, 0.204, 0.274, 0.327, 0.072, s * -0.044, 0.748, -0.042);
    disk(cup, steel, 0.054, 0.024, s * 0.071, 0.713, -0.044, "x");
    ell(cup, light, 0.031, 0.046, 0.049, s * 0.171, -0.27, 0.303, 1, 10);
    for (let i = 0; i < 4; i++)
      ell(
        cup,
        rubber,
        0.016,
        0.019,
        0.019,
        s * 0.148,
        -0.032 - i * 0.05,
        0.433 - i * 0.01,
        0.79,
        8,
      );
  }
  return set;
}
function features(head) {
  const cranium = ell(head, face, 1.169, 1.24, 1.09, 0, 0.02, 0, 0.894, 64);
  const geo = cranium.geometry,
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    p.setX(i, x * (1 - 0.094 * Math.max(0, -y - 0.25)));
    p.setZ(i, p.getZ(i) * (1 + 0.028 * Math.exp(-Math.pow((y + 0.35) * 4, 2))));
  }
  geo.computeVertexNormals();
  const eyes = [],
    brows = [];
  for (let s of [-1, 1]) {
    const socket = group(head, s * 0.422, -0.103, 1.054);
    socket.rotation.y = s * 0.28;
    const eye = group(socket);
    ell(eye, pupil, 0.105, 0.169, 0.064, 0, 0, 0.0, 1, 22);
    ell(eye, light, 0.029, 0.038, 0.012, -0.033, 0.074, 0.055, 1, 14);
    ell(eye, white, 0.012, 0.013, 0.006, 0.034, -0.07, 0.058, 1, 12);
    eyes.push(eye);
    const brow = group(head, s * 0.482, 0.243, 1.02);
    brow.rotation.set(-0.1, s * 0.337, 0);
    sweep(
      brow,
      strands[0],
      [
        [-s * 0.279, -0.014, 0.0, 0.015],
        [-s * 0.22, 0.012, 0.013, 0.08],
        [-s * 0.07, 0.049, 0.031, 0.089],
        [s * 0.125, 0.071, 0.042, 0.071],
        [s * 0.246, 0.026, 0.016, 0.043],
        [s * 0.315, -0.04, -0.022, 0.005],
      ],
      0.71,
      24,
    );
    brows.push(brow);
    // upper lip and a short pair of moustache wings
    sweep(
      head,
      strands[1],
      [
        [s * 0.008, -0.51, 1.02, 0.002],
        [s * 0.09, -0.526, 1.043, 0.039],
        [s * 0.2, -0.534, 1.025, 0.047],
        [s * 0.306, -0.565, 0.983, 0.029],
        [s * 0.382, -0.624, 0.916, 0.001],
      ],
      0.79,
    );
  }
  ell(head, nose, 0.166, 0.142, 0.158, 0, -0.309, 1.101, 0.92, 26);
  sweep(
    head,
    lips,
    [
      [-0.308, -0.636, 0.955, 0.004],
      [-0.215, -0.685, 0.949, 0.019],
      [-0.03, -0.718, 0.945, 0.025],
      [0.152, -0.696, 0.953, 0.024],
      [0.319, -0.618, 0.941, 0.003],
    ],
    1.22,
    32,
  );
  return { eyes, brows };
}
function jacket(root) {
  ell(root, skin, 0.506, 0.634, 0.49, 0, -1.278, -0.057, 0.85);
  const t = group(root, 0, -2.15, -0.122);
  ell(t, cotton, 1.835, 1.182, 0.74, 0, -0.52, 0.0, 0.8, 36);
  ell(t, coal, 1.445, 0.793, 1.097, 0.0, 0.54, -0.401, 0.82, 32);
  for (const s of [-1, 1]) {
    ell(
      t,
      cotton,
      0.556,
      1.026,
      0.66,
      s * 1.554,
      -0.671,
      0.05,
      0.9,
      26,
    ).rotation.z = s * 0.33;
    sweep(
      t,
      cotton,
      [
        [s * 0.08, 0.222, 0.33, 0.185],
        [s * 0.598, 0.502, 0.519, 0.401],
        [s * 0.948, 0.644, 0.116, 0.415],
        [s * 0.757, 0.68, -0.56, 0.46],
        [s * 0.12, 0.573, -0.62, 0.464],
      ],
      0.86,
      28,
      18,
    );
    sweep(t, coal, [
      [s * 0.03, 0.132, 0.719, 0.024],
      [s * 0.49, 0.401, 0.83, 0.065],
      [s * 0.962, 0.704, 0.49, 0.049],
      [s * 1.21, 0.731, -0.084, 0.004],
    ]);
    sweep(t, coal, [
      [s * 0.955, 0.129, 0.557, 0],
      [s * 1.212, 0.031, 0.439, 0.066],
      [s * 1.359, -0.294, 0.47, 0.115],
      [s * 1.637, -0.59, 0.477, 0.004],
    ]);
    sweep(t, cotton, [
      [s * 1.177, -0.024, 0.569, 0],
      [s * 1.25, -0.241, 0.537, 0.068],
      [s * 1.452, -0.48, 0.55, 0.1],
      [s * 1.647, -0.754, 0.62, 0],
    ]);
    ring(t, steel, 0.069, 0.015, s * 0.5, 0.355, 0.854);
    cable(t, rubber, 0.038, [
      [s * 0.51, 0.357, 0.833],
      [s * 0.47, 0.29, 0.962],
      [s * 0.483, -0.197, 0.911],
      [s * 0.538, -1.014, 0.793],
    ]);
  }
  return cable(t, red, 0.025, [
    [1.49, 1.62, 0.0],
    [1.58, 1.07, 0.04],
    [1.5, 0.527, 0.404],
    [1.21, 0.073, 0.71],
    [1.096, -0.5, 0.776],
    [1.195, -1.267, 0.79],
  ]);
}
function laptop(root) {
  const laptop = group(root, -0.038, -2.975, 1.094);
  laptop.rotation.set(-0.138, 0.116, -0.044);
  box(laptop, steel, 3.44, 2.09, 0.102, 0.051, 0, 0, 0);
  box(laptop, finish(0xb7b8c1, 0.24), 3.42, 2.075, 0.105, 0.052, 0, 0, 0.009);
  function sticker(x, y, size, angle, draw) {
    const o = graphic(laptop, size, size, x, y, 0.068, (c, w) => {
      c.translate(w / 2, w / 2);
      c.scale(w / 200, w / 200);
      c.fillStyle = "#fffdf5";
      c.strokeStyle = "#161218";
      c.lineWidth = 9;
      draw(c);
    });
    o.rotation.z = angle;
  }
  sticker(-1.169, 0.602, 0.68, 0.245, (c) => {
    c.beginPath();
    c.arc(0, 0, 96, 0, pi * 2);
    c.fill();
    c.fillStyle = "#ffcc27";
    c.beginPath();
    c.arc(0, 0, 85, 0, pi * 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#161218";
    for (let s of [-1, 1]) {
      c.beginPath();
      c.ellipse(s * 25, -22, 9, 26, 0, 0, 2 * pi);
      c.fill();
    }
    c.beginPath();
    c.arc(0, 1, 51, 0.3, pi - 0.3);
    c.stroke();
  });
  sticker(1.092, 0.64, 1.033, -0.186, (c) => {
    c.beginPath();
    c.roundRect(-97, -43, 194, 86, 19);
    c.fill();
    c.fillStyle = "#141214";
    c.beginPath();
    c.roundRect(-90, -36, 180, 72, 13);
    c.fill();
    c.fillStyle = "#fff";
    c.font = "bold 35px monospace";
    c.textAlign = "center";
    c.fillText("@kayden-vs", 0, 12, 164);
  });
  sticker(-0.62, 0.406, 0.672, -0.19, (c) => {
    c.beginPath();
    c.roundRect(-92, -49, 184, 98, 44);
    c.fill();
    c.fillStyle = "#168cc7";
    c.font = "italic 1000 98px sans-serif";
    c.textAlign = "center";
    c.fillText("Go", -4, 32, 149);
  });
  sticker(0.056, 0.06, 0.54, 0, (c) => {
    c.fillStyle = "#222127";
    c.font = "bold 94px monospace";
    c.textAlign = "center";
    c.fillText("</>", 0, 20);
  });
  return laptop;
}
export function portrait() {
  const root = new T.Group();
  const wire = jacket(root);
  const screen = laptop(root);
  const head = group(root);
  const { eyes, brows } = features(head);
  const locks = hair(head);
  const phones = cans(head);
  const neutralWire = wire.geometry.attributes.position.clone();
  const jack = new T.Vector3(1.47, -0.47, 0.096);
  const neutralJack = jack
    .clone()
    .applyEuler(new T.Euler(-0.135, -0.221, -0.089));
  const shift = new T.Vector3();
  function pose(t = 0, x = 0, y = 0, beat = 0, wink = 0) {
    const blink = Math.pow(Math.max(0, Math.sin(t * 1.83 - 0.85)), 230);
    head.rotation.set(
      -0.138 + 0.172 * y + 0.025 * Math.sin(t * 1.8) + beat * 0.117,
      -0.204 + x * 0.402,
      -0.078 - 0.087 * x + 0.011 * Math.sin(t) + beat * 0.036,
    );
    head.position.y = 0.034 * Math.sin(t * 1.6) - beat * 0.044;
    // The cable is fixed at the hoodie and follows the right ear cup.
    shift
      .copy(jack)
      .applyEuler(head.rotation)
      .sub(neutralJack)
      .add(head.position);
    const line = wire.geometry.attributes.position;
    for (let i = 0; i < line.count; i++) {
      const u = 1 - T.MathUtils.smoothstep(i / line.count, 0, 0.65);
      line.setXYZ(
        i,
        neutralWire.getX(i) + shift.x * u,
        neutralWire.getY(i) + shift.y * u,
        neutralWire.getZ(i) + shift.z * u,
      );
    }
    line.needsUpdate = true;
    locks.rotation.x = beat * 0.048;
    phones.rotation.z = beat * 0.013;
    eyes.forEach((eye, i) => {
      eye.scale.y = 1 - 0.925 * Math.max(blink, i === 1 ? wink : 0);
      eye.position.set(0.032 + x * 0.038, -0.028 * y, 0.0);
      brows[i].position.y =
        0.25 + 0.045 * (i === 0) + wink * 0.083 + Math.sin(t * 2.14) * 0.014;
    });
  }
  pose();
  return { root, head, screen, pose };
}
