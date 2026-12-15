// Integrate visibility over a sphere of orthographic depth buffers in the
// neutral pose. This is a build step, never a per-frame shadow pass.
import * as T from "three";
import { writeFileSync } from "node:fs";
import { models } from "../src/models.js";

for (const [name, factory] of Object.entries(models)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name))
    continue;
  const model = factory().root;
  console.log(name);
  model.updateMatrixWorld(true);
  const p = [],
    n = [],
    triangles = [];
  model.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    const offset = p.length / 3;
    if (!o.material.defines?.PRINT && !o.userData.noCast) {
      if (g.index) for (const i of g.index.array) triangles.push(i + offset);
      else
        for (let i = 0; i < g.attributes.position.count; i++)
          triangles.push(i + offset);
    }
    for (const x of g.attributes.position.array) p.push(x);
    for (const x of g.attributes.normal.array) n.push(x);
  });
  const count = p.length / 3,
    side = 768,
    samples = 94;
  const total = new Float32Array(count),
    hits = new Float32Array(count);
  const depth = new Float32Array(side * side);
  const x = new Float32Array(count),
    y = new Float32Array(count),
    z = new Float32Array(count);
  for (let sample = 0; sample < samples; sample++) {
    depth.fill(-100);
    const a = sample * 2.39996323;
    const h = ((sample + 0.5) * 2) / samples - 1;
    const d = new T.Vector3(
      Math.cos(a) * Math.sqrt(1 - h * h),
      h,
      Math.sin(a) * Math.sqrt(1 - h * h),
    );
    const u = new T.Vector3()
      .crossVectors(d, new T.Vector3(0, 1, 0))
      .normalize();
    const v = new T.Vector3().crossVectors(d, u);
    for (let i = 0, j = 0; i < count; i++, j += 3) {
      x[i] =
        side / 2 +
        ((p[j] * u.x + p[j + 1] * u.y + p[j + 2] * u.z) * side) / 8.0;
      y[i] =
        side / 2 +
        ((p[j] * v.x + p[j + 1] * v.y + p[j + 2] * v.z) * side) / 8.0;
      z[i] = p[j] * d.x + p[j + 1] * d.y + p[j + 2] * d.z;
    }
    for (let i = 0; i < triangles.length; i += 3) {
      const A = triangles[i],
        B = triangles[i + 1],
        C = triangles[i + 2];
      const ax = x[A],
        ay = y[A],
        bx = x[B] - ax,
        by = y[B] - ay,
        cx = x[C] - ax,
        cy = y[C] - ay;
      const det = bx * cy - cx * by;
      if (Math.abs(det) < 0.00001) continue;
      const l = Math.ceil(Math.min(ax, x[B], x[C])),
        r = Math.max(ax, x[B], x[C]);
      const bot = Math.ceil(Math.min(ay, y[B], y[C])),
        top = Math.max(ay, y[B], y[C]);
      for (let j = bot; j <= top; j++)
        for (let k = l; k <= r; k++) {
          const f = ((k - ax) * cy - (j - ay) * cx) / det,
            g = ((j - ay) * bx - (k - ax) * by) / det;
          if (f >= 0 && g >= 0 && f + g <= 1)
            depth[j * side + k] = Math.max(
              depth[j * side + k],
              z[A] + (z[B] - z[A]) * f + (z[C] - z[A]) * g,
            );
        }
    }
    for (let i = 0, j = 0; i < count; i++, j += 3) {
      let dot = n[j] * d.x + n[j + 1] * d.y + n[j + 2] * d.z;
      if (dot <= 0) continue;
      total[i] += dot;
      if (
        depth[Math.round(y[i]) * side + Math.round(x[i])] - z[i] <
        0.019 / dot
      )
        hits[i] += dot;
    }
  }
  const result = Uint8Array.from(hits, (h, i) =>
    Math.round(255 * Math.min(1, Math.pow(h / total[i], 0.76))),
  );
  writeFileSync(`assets/studio/${name}.bin`, result);
  console.log(count, "vertices", triangles.length / 3, "triangles");
}
