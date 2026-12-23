export const { sin, cos, PI, min, max, abs, sqrt, pow } = Math;
export const tau = 2 * PI;
export const clamp = (x) => min(1, max(0, x));
export function smooth(x) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
export const mix = (a, b, f) => a + (b - a) * f;
export function random(seed = 511) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export function surface(w, h) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d");
}
export function stroke(c, path, color, width) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(path);
}
export function line(c, x, y, X, Y, color, width = 1) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}
export function label(c, x, y, text, color, k = 16) {
  c.fillStyle = color;
  c.font = "550 " + k + "px Archivo, sans-serif";
  c.fillText(text, x, y);
}
export function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
