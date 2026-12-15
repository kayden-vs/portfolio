import * as T from "three";
import { keycaps } from "./keyboard.js";
import { legends } from "./legends.js";
import {
  finish,
  steel,
  rubber,
  navy,
  orange,
  ivory,
  silver,
} from "./materials.js";
import {
  group,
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
