import * as T from "three";
import { keycaps } from "./keyboard.js";
import { legends } from "./legends.js";
import {
  finish,
  steel,
  white,
  rubber,
  navy,
  orange,
  ivory,
  silver,
  light,
} from "./materials.js";
import {
  group,
  ell,
  box,
  mesh,
  disk,
  cable,
  ring,
  textureCanvas,
  pi,
} from "./shapes.js";

function print(parent, w, h, x, y, z, draw, density = 512) {
  let sheet = null,
    ctx;
  const c = textureCanvas(density, Math.round((density * h) / w));
  if (c) {
    sheet = new T.CanvasTexture(c);
    sheet.anisotropy = 4;
    ctx = c.getContext("2d");
    draw(ctx, c.width, c.height, sheet);
  }
  const item = mesh(
    parent,
    finish(0xffffff, 0.12, "PRINT", sheet),
    new T.PlaneGeometry(w, h),
    x,
    y,
    z,
  );
  item.paper = ctx;
  return item;
}
const chrome = finish(0xf8f9fc, 1, "METAL");
function text(ctx, ink, font, str, x, y, align = "left") {
  ctx.fillStyle = ink;
  ctx.font = font;
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
}
async function badgePhoto() {
  if (typeof document !== "undefined") {
    const photo = document.querySelector(".photo img");
    await photo.decode();
    return photo;
  }
  const response = await fetch(new URL("rohit.webp", import.meta.url));
  return createImageBitmap(await response.blob());
}

export function badge(redraw) {
  const root = new T.Group(),
    card = group(root, 0, -0.574, 0);
  box(card, steel, 2.83, 3.79, 0.14, 0.065);
  box(card, ivory, 2.796, 3.776, 0.16, 0.079);
  for (const back of [false, true]) {
    const face = print(
      card,
      2.694,
      3.681,
      0,
      0,
      back ? -0.082 : 0.082,
      (c, w, h, texture) => {
        c.fillStyle = back ? "#fa401b" : "#fcf9ef";
        c.fillRect(0, 0, w, h);
        const ink = "#131214";
        if (back) {
          text(c, ink, "bold 66px sans-serif", "What happens", 36, 143);
          text(c, ink, "bold 66px sans-serif", "if I run this", 36, 216);
          text(c, ink, "bold 66px sans-serif", "twice?", 36, 289);
          [
            "I keep coming back to this",
            "question. It’s why I care about",
            "everything from duplicate job",
            "alerts to retries in a payment",
            "system.",
          ].forEach((s, i) =>
            text(c, ink, "40px sans-serif", s, 36, 451 + i * 54),
          );
          text(c, ink, "bold italic 46px sans-serif", "— Rohit", 36, 822);
        } else {
          badgePhoto()
            .then((photo) => {
              c.save();
              c.beginPath();
              c.roundRect(27, 151, w - 54, 563, 18);
              c.clip();
              c.drawImage(
                photo,
                27,
                124,
                w - 54,
                ((w - 54) * (photo.naturalHeight || photo.height)) /
                  (photo.naturalWidth || photo.width),
              );
              c.restore();
              photo.close?.();
              texture.needsUpdate = true;
              redraw();
            })
            .catch(() => {});
          text(c, ink, "bold italic 58px sans-serif", "RR.", 30, 99);
          text(
            c,
            "#ed3316",
            "bold 28px monospace",
            "BACKEND ENGINEER",
            w - 32,
            89,
            "right",
          );
          text(c, ink, "bold 78px sans-serif", "Rohit Kumar Roy", 26, 803);
          text(c, ink, "32px monospace", "JOURNALYST  /  INTERN", 32, 862);
          text(c, ink, "bold 32px monospace", "2026", w - 29, 862, "right");
        }
        for (let i = 0; i < 170; i++)
          c.fillRect(
            31 + i * 4.17,
            911,
            1 + Math.abs(Math.cos(i * 1.367)) * 2.68,
            85,
          );
      },
      768,
    );
    if (back) face.rotation.y = pi;
  }
  box(card, navy, 0.48, 0.096, 0.195, 0.04, 0, 1.735, 0);
  box(card, chrome, 0.34, 0.483, 0.264, 0.074, 0, 1.888, 0.046);
  disk(card, silver, 0.085, 0.14, 0, 1.827, 0.159, "z");
  ring(card, chrome, 0.163, 0.039, 0, 2.222, 0);
  box(card, orange, 0.42, 0.63, 0.111, 0.045, 0, 2.686, 0);
  box(card, steel, 0.468, 0.103, 0.193, 0.031, 0, 2.914, 0);
  ring(card, chrome, 0.24, 0.046, 0, 3.11, 0);
  disk(card, silver, 0.054, 0.22, 0, 2.725, 0, "z");
  box(card, steel, 0.485, 0.152, 0.19, 0.03, 0, 2.523, 0);
  return { root, card };
}
// Original switch legends for concepts without a product mark.
const symbols = {
  database:
    "M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0",
  api: "M6 7 1 12l5 5M18 7l5 5-5 5M15 3 9 21",
  wire: "m12 1 10 5.5v11L12 23 2 17.5v-11ZM2 6.5l10 5.6 10-5.6M12 12v11M7 4l10 5.5",
};

function paintLegend(ctx, w, h, { label, icon, size }, ink) {
  ctx.fillStyle = ctx.strokeStyle = ink;
  ctx.translate(w / 2, h / 2);
  if (!icon) {
    ctx.textBaseline = "middle";
    text(ctx, ink, "bold 56px sans-serif", label, 0, 2, "center");
    return;
  }
  ctx.scale((w * size) / 24, (h * size) / 24);
  ctx.translate(-12, -12);
  const shape = new Path2D(legends[icon] || symbols[icon]);
  if (symbols[icon]) {
    ctx.lineWidth = icon === "api" ? 2.8 : 2.2;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.stroke(shape);
  } else {
    ctx.fill(shape);
    if (["postgresql", "mysql", "linux", "githubactions"].includes(icon)) {
      ctx.lineWidth = 0.34;
      ctx.lineJoin = "round";
      ctx.stroke(shape);
    }
  }
}

export function keyboard() {
  const root = new T.Group();
  const body = group(root);
  box(body, rubber, 4.85, 3.448, 0.54, 0.248, 0, 0, -0.136);
  box(body, ivory, 4.88, 3.477, 0.46, 0.196, 0, 0, 0.074);
  box(body, navy, 4.577, 3.14, 0.24, 0.115, 0, 0, 0.23);
  const caps = [],
    bone = finish(0xf0ece1, 0.285),
    grey = finish(0x504d49, 0.31);
  keycaps.forEach((legend, index) => {
    const i = index % 6,
      r = Math.floor(index / 6);
    const g = group(body, (i - 2.5) * 0.74, (1.5 - r) * 0.75, 0.388);
    const accent = (r === 0 && !i) || (r === 3 && i === 5),
      dark = r === 3 || i === 5;
    const mat = accent ? orange : dark ? grey : bone;
    const cap = box(g, mat, 0.704, 0.704, 0.448, 0.064);
    const p = cap.geometry.attributes.position;
    for (let j = 0; j < p.count; j++) {
      const f = 1 - 0.21 * (p.getZ(j) + 0.224);
      p.setX(j, p.getX(j) * f);
      p.setY(j, p.getY(j) * f);
    }
    cap.geometry.computeVertexNormals();
    print(
      g,
      0.576,
      0.567,
      0,
      0,
      0.225,
      (c, w, h) =>
        paintLegend(c, w, h, legend, accent || dark ? "#fffcef" : "#151410"),
      192,
    );
    caps.push({ g, cap, mat, category: legend.category });
  });
  for (const s of [-1, 1])
    for (let k = 0; k < 10; k++) {
      box(
        body,
        steel,
        0.1,
        0.018,
        0.131,
        0.004,
        s * 2.43,
        0.06 * k - 0.5,
        0.046,
      );
    }
  const port = group(body, -0.75, 1.73, -0.09);
  box(port, steel, 0.45, 0.15, 0.24, 0.049, 0, 0, 0);
  box(port, rubber, 0.38, 0.38, 0.225, 0.072, 0, 0.212, 0);
  const coil = [
    [0, 0.38, 0],
    [0.015, 0.62, 0.03],
    [0.21, 0.799, 0.136],
  ];
  for (let i = 0; i <= 120; i++) {
    const a = (i * pi) / 6;
    coil.push([
      0.265 + i * 0.0114,
      0.716 + 0.15 * Math.cos(a),
      0.091 + 0.15 * Math.sin(a),
    ]);
  }
  coil.push([1.83, 0.862, 0.091], [2.05, 0.85, 0.091]);
  cable(port, orange, 0.059, coil, 258);
  disk(port, rubber, 0.132, 0.375, 2.136, 0.85, 0.091, "x");
  disk(port, silver, 0.095, 0.156, 2.391, 0.85, 0.091, "x");
  ring(port, steel, 0.115, 0.023, 2.24, 0.85, 0.091, "x");
  return { root, body, caps, grey };
}
export function merge() {
  const root = new T.Group();
  const metal = finish(0xf5f1ef, 1, "METAL");
  for (const [x, y] of [
    [-1, 1.53],
    [-1, -1.53],
    [1.24, -0.15],
  ]) {
    mesh(root, metal, new T.TorusGeometry(0.53, 0.237, 28, 54), x, y, 0);
  }
  disk(root, metal, 0.238, 2.19, -1, 0, 0, "y", 0.238, 48);
  const path = new T.CatmullRomCurve3(
    [
      [-1, 1.04, 0],
      [-0.878, 0.39, 0],
      [-0.491, 0.016, 0],
      [0.004, -0.129, 0],
      [0.742, -0.15, 0],
    ].map((v) => new T.Vector3(...v)),
  );
  mesh(root, metal, new T.TubeGeometry(path, 48, 0.237, 32, false));
  return { root };
}
const matrixFont = "bold 25px monospace";
const inks = ["#fd6934", "#bbff5f", "#ffcf45", "#8bc9ff", "#d3a9ff"];
// Paint the grid, glow and lettering only when the project changes.
function displayBase(c, index) {
  const w = c.canvas.width,
    h = c.canvas.height;
  const ink = inks[index];
  c.save();
  c.translate(w * 0.5, h * 0.5);
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 46);
  c.clip();
  c.fillStyle = "#121518";
  c.fillRect(-w / 2, -h / 2, w, h);
  const radial = c.createRadialGradient(0, 0, 0, 0, 0, w * 0.6);
  radial.addColorStop(0, ink + "38");
  radial.addColorStop(1, ink + "02");
  c.fillStyle = radial;
  c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = ink + "47";
  for (let i = -22; i <= 22; i++)
    for (let j = -15; j <= 15; j++) c.fillRect(i * 17, j * 17, 1.6, 1.6);
  c.strokeStyle = c.fillStyle = c.shadowColor = ink;
  c.lineWidth = 9;
  text(c, ink, matrixFont, "RR–0" + (index + 1), -w / 2 + 29, -h / 2 + 50);
  text(
    c,
    ink,
    matrixFont,
    ["GO", "GO", "PY", "GO", "GO"][index],
    w / 2 - 30,
    -h / 2 + 50,
    "right",
  );
  c.shadowBlur = 14;
  text(
    c,
    ink,
    "bold 54px monospace",
    ["RELAY", "ZARABA", "JOBRADAR", "SENTINEL-PROXY", "CIPHERBIN"][index],
    0,
    h * 0.38,
    "center",
  );
  c.restore();
}

function raster(c, base, index, t, phase) {
  const { width: w, height: h } = base;
  const ink = inks[index];
  c.save();
  c.drawImage(base, 0, 0);
  c.translate(w * 0.5, h * 0.5);
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 46);
  c.clip();
  c.strokeStyle = c.fillStyle = c.shadowColor = ink;
  c.shadowBlur = 14;
  function circle(x, y, r, fill = false) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) c.fill();
    else c.stroke();
  }
  function line(x, y, a, b) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.stroke();
  }
  c.save();
  c.translate(0, -32);
  if (index === 0) {
    for (let i = -1; i < 2; i++) {
      c.beginPath();
      c.moveTo(-131, 0);
      c.bezierCurveTo(35, 0, -50, i * 108, 134, i * 108);
      c.lineWidth = 5;
      c.stroke();
      // Follow the same cubic as the branch, including its horizontal bend.
      const u = (t * 0.48 + i * 0.27 + 2) % 1;
      const v = 1 - u;
      const x =
        -131 * v ** 3 + 3 * 35 * v * v * u - 3 * 50 * v * u * u + 134 * u ** 3;
      circle(x, i * 108 * u * u * (3 - 2 * u), 12, true);
      c.lineWidth = 10;
      circle(157, i * 108, 20);
    }
    circle(-164, 0, 32);
    circle(-164, 0, 11, true);
  } else if (index === 1) {
    for (let j = 0; j < 12; j++) {
      const y = 38 * Math.sin(j * 1.5 + t * 1.7) + 58 - j * 12;
      const len = 55 + 39 * Math.cos(t * 2 + j * 0.75);
      c.lineWidth = 5;
      line(j * 32 - 176, y - len / 2 - 24, j * 32 - 176, y + len / 2 + 24);
      c.fillRect(j * 32 - 186, y - len / 2, 20, len);
    }
  } else if (index === 2) {
    c.lineWidth = 4;
    [40, 85, 130].forEach((r) => circle(0, 0, r));
    line(-154, 0, 154, 0);
    line(0, -148, 0, 148);
    for (let i = 0; i < 4; i++)
      circle(Math.cos(i * 2) * 103, Math.sin(i * 1.7) * 71, 9, true);
    c.rotate(t * 2);
    c.lineWidth = 8;
    line(0, 0, 127, 0);
  } else if (index === 3) {
    c.beginPath();
    for (let j = 0; j < 10; j++)
      for (let k = 0; k < 11; k++) {
        const x = k * 24 - 120,
          y = j * 24 - 107;
        if (
          Math.abs(x) / 26 + j * 0.6 < 9.5 &&
          j > Math.abs(x) / 59 - 0.5 &&
          Math.sin(t * 3 + k + j) > -0.84
        )
          c.rect(x, y, 16, 16);
      }
    c.fill();
  } else {
    c.textAlign = "center";
    for (let i = -2; i <= 2; i++) {
      let value = "";
      for (let j = 0; j < 16; j++)
        value += "01AB/7F@"[Math.floor(t * 5 + j * 37 + i * 7 + 19) % 8];
      text(
        c,
        ink,
        "bold 35px monospace",
        i === 0 ? "{ SECRET }" : value,
        0,
        i * 47 + 5,
        "center",
      );
    }
  }
  c.restore();
  c.shadowBlur = 0;
  c.fillStyle = "#0d101552";
  c.beginPath();
  for (let j = -h / 2; j < h / 2; j += 4) c.rect(-w / 2, j, w, 1.4);
  c.fill();
  c.fillStyle = "#fffdde0e";
  c.fillRect(-w / 2, (Math.sin(t * 1.2) * h) / 2, w, 9);
  if (phase < 1) {
    const scan = h * (phase - 0.5);
    c.fillStyle = "#12151888";
    c.fillRect(-w / 2, scan, w, h);
    c.fillStyle = ink + "bb";
    c.fillRect(-w / 2, scan, w, 6);
  }
  c.restore();
}
export function computer() {
  const root = new T.Group();
  const beige = finish(0xe6dcca, 0.23),
    tan = finish(0x91877c, 0.17);
  box(root, tan, 3.535, 3.028, 1.38, 0.28, 0, 0.186, -0.752);
  box(root, rubber, 3.98, 3.455, 0.35, 0.146, 0, 0, -0.1);
  box(root, beige, 4.131, 3.54, 1.19, 0.21, 0, 0, 0.54);
  box(root, tan, 3.657, 2.79, 0.31, 0.15, 0, 0.178, 1.003);
  box(root, rubber, 3.451, 2.612, 0.186, 0.092, 0, 0.178, 1.09);
  const screen = print(root, 3.364, 2.509, 0, 0.178, 1.201, () => {}, 768);
  for (const s of [-1, 1]) {
    box(root, tan, 0.629, 0.166, 1.206, 0.08, s * 1.396, -1.784, 0.15);
    for (let k = 0; k < 16; k++)
      box(
        root,
        rubber,
        0.035,
        1.6,
        0.023,
        0.012,
        s * 1.77,
        0.323,
        -k * 0.05 - 0.25,
      );
  }
  for (let j = 0; j < 23; j++)
    box(root, navy, 0.024, 0.182, 0.011, 0.004, 0.83 + j * 0.044, -1.39, 1.136);
  box(root, rubber, 0.55, 0.204, 0.021, 0.01, -1.49, -1.39, 1.133);
  box(root, orange, 0.467, 0.17, 0.068, 0.03, -1.49, -1.39, 1.155);
  for (let i = 0; i < 2; i++)
    disk(root, tan, 0.084, 0.049, -1.036 + i * 0.239, -1.397, 1.155, "z");
  ell(root, light, 0.031, 0.031, 0.036, -0.517, -1.39, 1.135);
  for (let k = 0; k < 16; k++)
    box(
      root,
      tan,
      1.99,
      0.028,
      0.029,
      0.012,
      -0.437,
      1.767,
      0.115 + 0.043 * k,
    ).rotation.x = pi / 2;
  print(
    root,
    0.42,
    0.21,
    0.287,
    -1.376,
    1.141,
    (c, w, h) =>
      text(
        c,
        "#2a2221",
        "italic bold 95px sans-serif",
        "RR.",
        w * 0.5,
        h * 0.76,
        "center",
      ),
    256,
  );
  screen.material.defines.DISPLAY = 1;
  const base =
    screen.paper &&
    textureCanvas(screen.paper.canvas.width, screen.paper.canvas.height);
  let last = -10,
    show = -1,
    switchTime = -5;
  function draw(t, index, paused) {
    const changed = index !== show;
    if (changed) {
      displayBase(base.getContext("2d"), index);
      show = index;
      switchTime = t;
    }
    if (paused) switchTime = -5;
    const phase = Math.min(1, (t - switchTime) * 4.2);
    // Keep the beam moving during a switch, then refresh the illustration
    // independently of the monitor's full-rate 3D motion.
    if (!changed && !paused && t - last < 1 / 30 && phase === 1) return;
    raster(screen.paper, base, index, t, phase);
    screen.material.uniforms.art.value.needsUpdate = true;
    last = t;
  }
  return { root, draw };
}
