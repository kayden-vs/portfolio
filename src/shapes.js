import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { finish } from "./materials.js";
export const pi = Math.PI;
export function add(parent, obj, x = 0, y = 0, z = 0) {
  parent.add(obj);
  obj.position.set(x, y, z);
  return obj;
}
export const group = (parent, ...at) => add(parent, new T.Group(), ...at);
export function mesh(parent, mat, shape, ...at) {
  return add(parent, new T.Mesh(shape, mat), ...at);
}
export function box(p, m, w, h, d, r, ...at) {
  return mesh(
    p,
    m,
    r
      ? new RoundedBoxGeometry(w, h, d, r < 0.05 ? 1 : 2, r)
      : new T.BoxGeometry(w, h, d),
    ...at,
  );
}
export function ell(p, m, a, b, c, x = 0, y = 0, z = 0, exp = 1, n = 22) {
  const geo = new T.SphereGeometry(1, n, Math.floor(n * 0.65));
  const { position, normal } = geo.attributes;
  const raise = (a, k) =>
    Math.sign(a) * Math.pow(Math.abs(a) < 1e-7 ? 0 : Math.abs(a), k);
  for (let i = 0; i < position.count; i++) {
    let u = position.getX(i),
      v = position.getY(i),
      w = position.getZ(i);
    position.setXYZ(i, a * raise(u, exp), b * raise(v, exp), c * raise(w, exp));
    normal.setXYZ(
      i,
      raise(u, 2 - exp) / a,
      raise(v, 2 - exp) / b,
      raise(w, 2 - exp) / c,
    );
  }
  geo.normalizeNormals();
  return mesh(p, m, geo, x, y, z);
}
export function disk(p, m, r, h, x, y, z, axis = "y", r2 = r, n = 28) {
  const obj = mesh(p, m, new T.CylinderGeometry(r, r2, h, n), x, y, z);
  if (axis === "x") obj.rotation.z = -pi / 2;
  if (axis === "z") obj.rotation.x = pi / 2;
  return obj;
}
export function ring(p, m, r, tube, x, y, z, axis = "z", n = 36) {
  const o = mesh(p, m, new T.TorusGeometry(r, tube, 8, n), x, y, z);
  if (axis === "y") o.rotation.x = pi / 2;
  if (axis === "x") o.rotation.y = pi / 2;
  return o;
}
export function cable(p, m, r, coords, n = 36) {
  let path = new T.CatmullRomCurve3(coords.map((v) => new T.Vector3(...v)));
  return mesh(p, m, new T.TubeGeometry(path, n, r, 9, false));
}
// Texture drawing also runs in the render worker. The offline geometry
// bake has no canvas and only needs the dimensions of the printed planes.
export function textureCanvas(width, height) {
  if (typeof document === "undefined")
    return typeof OffscreenCanvas === "undefined"
      ? null
      : new OffscreenCanvas(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function graphic(p, w, h, x, y, z, draw) {
  let map = null;
  const c = textureCanvas(320, Math.round((320 * h) / w));
  if (c) {
    const ctx = c.getContext("2d");
    ctx.scale(c.width / w, c.width / w);
    draw(ctx, w, h);
    map = new T.CanvasTexture(c);
    map.anisotropy = 4;
  }
  const o = mesh(
    p,
    finish(0xffffff, 0.22, "PRINT", map),
    new T.PlaneGeometry(w, h, 3, 3),
    x,
    y,
    z,
  );
  return o;
}

// Sweep an elliptical cross section along a spatial spline. The fourth
// coordinate on each control point sets the radius at that location.
export function sweep(
  parent,
  mat,
  path,
  depth = 1,
  steps = 24,
  sides = 12,
  axis = [0, 0, 1],
) {
  const curve = new T.CatmullRomCurve3(
    path.map((p) => new T.Vector3(...p.slice(0, 3))),
  );
  const positions = [],
    indices = [];
  const hint = new T.Vector3(...axis);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      point = curve.getPoint(t),
      tangent = curve.getTangent(t);
    const u = new T.Vector3().crossVectors(hint, tangent).normalize();
    const v = new T.Vector3().crossVectors(tangent, u);
    const a = t * (path.length - 1),
      j = Math.min(path.length - 2, Math.floor(a));
    const rad = Math.max(
      0.0001,
      T.MathUtils.lerp(path[j][3], path[j + 1][3], a - j),
    );
    for (let k = 0; k < sides; k++) {
      const angle = (k * 2 * pi) / sides;
      const q = point
        .clone()
        .addScaledVector(u, rad * Math.cos(angle))
        .addScaledVector(v, rad * depth * Math.sin(angle));
      positions.push(q.x, q.y, q.z);
      if (i < steps) {
        const x = i * sides + k,
          y = i * sides + ((k + 1) % sides);
        indices.push(x, y, x + sides, y, y + sides, x + sides);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return mesh(parent, mat, geo);
}
