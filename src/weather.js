import { cos, sin, min, max, PI, random, smooth, line, dot } from "./graphics";
import { distant } from "./flock";

// Sway the canopy and ripple the water without shifting the trunk.
const vertex = `
attribute vec2 p;
varying vec2 point;
varying float light;
uniform float t;

uniform vec4 bounds;
void main(){
 gl_Position=vec4(p,0.,1.);
 vec2 uv=p*.5+.5;uv.y=1.-uv.y;
 vec2 q=uv*bounds.xy+bounds.zw;
 point=q;
 float x=q.x,y=q.y;
 float water=0.;light=0.;
  water=smoothstep(.84,.94,y)*(1.-smoothstep(.31,.60,x+.7*(y-.9)));
  // Clusters bend most at branch tips. Bark and the bank stay grounded.
  float twig=(1.-smoothstep(.78,.925,x))*(1.-smoothstep(.63,.78,y));
  float gust=.6*sin(x*13.+y*6.-t*1.3)+.4*cos(y*23.-x*17.+t*.87);
  float flutter=sin(140.*x+31.*y-3.*t)*cos(88.*y+1.7*t);
  point+=twig*vec2(.004*gust+.0008*flutter,.003*sin(9.*x+1.33*t)+.0013*gust+.00088*flutter);
  light=twig*(.05*gust+.025*flutter);
  light+=.095*max(.0,1.-length(q-vec2(.756,.36))*8.)*(1.+sin(3.*t)*.26+gust);
 if(water>0.){
  float z=1./(y-.715);
  float a=sin(z*14.+x*23.+t*1.6);
  float b=sin(z*31.-x*13.-t*1.8);
  float d=cos(x*64.+sin(y*113.-3.*t)+z*53.+t);
  point+=water*vec2(.00085*(a+d),.0015*a+.0011*b+.00077*d);
  light+=water*(a+b+d)*.027;
 }
}`;
const fragment = `
precision highp float;
uniform sampler2D scene;
varying vec2 point;
varying float light;
void main(){
 vec3 rgb=texture2D(scene,point).rgb;
 gl_FragColor=vec4(rgb*(1.+light),1.);
}`;
export function water(el, image) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: true,
    depth: false,
  });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  // Evaluate the waves per grid vertex. Extra rows at the waterline
  // retain small ripples without running trigonometry per screen pixel.
  const mesh = [];
  const rows = 144,
    columns = 128;
  const row = (i) =>
    i < 72 ? -1 + (0.4 * i) / 72 : -0.6 + (1.6 * (i - 72)) / 72;
  for (let i = 0; i < rows; i++) {
    if (i) mesh.push(-1, row(i));
    for (let j = 0; j <= columns; j++) {
      const x = (j * 2) / columns - 1;
      mesh.push(x, row(i), x, row(i + 1));
    }
    if (i < rows - 1) mesh.push(1, row(i + 1));
  }
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "p");
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(a);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const v of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, v, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const uniform = (n) => gl.getUniformLocation(program, n);

  const time = uniform("t"),
    bounds = uniform("bounds");
  canvas.hidden = true;
  image.after(canvas);
  canvas.addEventListener("webglcontextlost", () => (canvas.hidden = true));
  return ({ w, h, box, t, dpr }) => {
    const scale = min(dpr, 1920 / w, 1400 / h);
    const width = Math.round(w * scale),
      height = Math.round(h * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform4f(bounds, w / box.w, h / box.h, -box.x / box.w, -box.y / box.h);
    gl.uniform1f(time, t);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, mesh.length / 2);
    if (canvas.hidden && !gl.isContextLost()) {
      const pixel = new Uint8Array(4);
      gl.readPixels(2, 2, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      if (pixel[0] + pixel[1] + pixel[2] > 40) canvas.hidden = false;
    }
  };
}

const rng = random(170);
const dust = Array.from({ length: 160 }, () => [rng(), rng(), rng(), rng()]);
const leaves = Array.from({ length: 19 }, () => [rng(), rng(), rng(), rng()]);
const leaf = new Path2D(
  "M0 0C-7 -5 -13 5 -5 15 Q-1 20 0 29 Q0 22 5 16 C15 0 4 -2 0 0",
);
export function tree({ c, w, h, t, box, phone, progress }) {
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  for (const [v, b, d, offset] of leaves) {
    const u = (v + t * (0.056 + 0.041 * d) + progress * 0.062) % 1;
    const phase = u * 16 + b * 22;
    const x =
      380 + offset * 830 - 245 * u + 52 * sin(phase) + 24 * cos(phase * 1.6);
    const y = 115 + b * 224 + u * 740 - 17 * cos(phase * 1.7);
    c.save();
    c.translate(x, y);
    c.globalAlpha = smooth(u * 10) * smooth((1 - u) * 10) * 0.91;
    c.rotate(0.46 + 1.19 * sin(phase + 0.6) + 0.25 * cos(phase * 2));
    const k = 0.29 + 0.65 * d;
    c.scale(k * cos(phase * 1.48), k);
    c.fillStyle = ["#ba5614", "#b57820", "#81502a", "#a54113"][
      Math.floor(offset * 4)
    ];
    c.fill(leaf);
    line(c, 0, -4, 0, 20, "#6a441a", 0.9);
    c.restore();
  }
}
export function office({ c, t, w, h, box }) {
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  c.save();
  c.translate(1175, 0);
  c.beginPath();
  c.rect(0, 150, 405, 147);
  c.clip();
  distant(c, t, 405, 225, 72, 9);
  c.restore();
  for (const [a, b, d, q] of dust) {
    const u = (b + t * 0.023 * (0.65 + d)) % 1;
    const x = 684 + a * 416 + sin(t * 0.73 + q * 34) * 15,
      y = 660 - u * 535;
    const beam = 0.4 + 0.55 * cos(x * 0.049 + y * 0.088);
    c.globalAlpha =
      smooth(u * 5) *
      smooth((1 - u) * 5) *
      (0.12 + 0.61 * d) *
      (0.55 + 0.45 * cos(q * 20 + t * 1.5)) *
      max(0.24, beam);
    dot(c, x, y, 0.5 + q * 1.4, "#ffdc9e");
  }
  c.globalAlpha = 0.085 + 0.065 * sin(t * 0.69);
  const g = c.createRadialGradient(918, 304, 0, 918, 304, 390);
  g.addColorStop(0, "#ffb855");
  g.addColorStop(1, "#ff9e4200");
  c.fillStyle = g;
  c.fillRect(520, 0, 800, 780);
}
export function river({ c, t, w, h, px, py, phone, box, exit }) {
  distant(c, t, w, h * (phone ? 0.594 : 0.571), h * 0.095, 15);
  c.save();
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  glints(c, t, 810, 1216, 165, 1);
  c.restore();
}

export function kite(c, t, w, h, phone, px, py, exit) {
  const progress = 0;
  // A red patang rides the crosswind. Integrate the curved tail from
  // the spine so each segment inherits a delayed gust from the one above.
  const x = w * ((phone ? 0.856 : 0.85) + 0.042 * sin(t * 0.54) + px * 0.033);
  const y =
    h *
    ((phone ? 0.402 : 0.263) +
      0.032 * cos(t * 0.72) +
      py * 0.038 -
      progress * 0.21);
  const k = max(0.59, min(w / 1200, h / 760));
  const angle = 0.4 + 0.19 * sin(t * 1.31) + px * 0.13;
  c.save();
  c.globalAlpha = 1 - smooth(exit * 5);
  c.translate(x, y);
  c.rotate(angle);
  c.scale(k, k);
  const path = new Path2D();
  path.moveTo(0, 26);
  for (let i = 1; i < 84; i++) {
    const f = i / 84;
    const xx = -f * 115 + sin(f * 9 - 2 * t) * 15 * f + f * 21 * cos(t * 0.8);
    const yy = 26 + f * 119 + 14 * sin(f * 7 - t) * f;
    path.lineTo(xx, yy);
    if (i % 18 === 0) {
      c.save();
      c.translate(xx, yy);
      c.rotate(0.58 * sin(t * 2 - f * 9));
      c.fillStyle = "#b8290b";
      c.fill(new Path2D("M-5 -4L5 3V-3L-5 4Z"));
      c.restore();
    }
  }
  c.strokeStyle = "#bf401a";
  c.lineWidth = 1.3;
  c.stroke(path);
  c.fillStyle = "#f1320d";
  c.fill(new Path2D("M0 -30L30 0L0 30L-30 0Z"));
  c.fillStyle = "#ae240d";
  c.fill(new Path2D("M0 -30L0 30L-30 0Z"));
  c.beginPath();
  c.moveTo(-30, 0);
  c.quadraticCurveTo(0, -29, 30, 0);
  c.strokeStyle = "#782008a1";
  c.lineWidth = 0.84;
  c.stroke();
  line(c, 0, -30, 0, 30, "#54221388", 0.95);
  c.restore();
  c.globalAlpha = 1 - smooth(exit * 7);
  c.beginPath();
  c.moveTo(x, y);
  c.bezierCurveTo(
    x - w * 0.05,
    y + h * 0.16,
    w * 0.71,
    h * 0.62,
    w * (phone ? 0.56 : 0.46),
    h * 0.766,
  );
  c.strokeStyle = "#39261c73";
  c.lineWidth = 0.7;
  c.stroke();

  c.globalAlpha = 1;
  return { x, y, k, angle };
}

const sparkles = Array.from({ length: 420 }, () => [
  rng() + rng() - 1,
  rng(),
  rng(),
  rng(),
]);
function glints(c, t, surface, sun, width, power) {
  c.save();
  for (const [a, b, v, s] of sparkles) {
    const delay = s * 42 - t * (0.9 + 1.7 * v);
    const d = b * b;
    const x = sun + a * (0.3 + d) * width + sin(delay * 0.52) * 6;
    const y = surface + d * (992 - surface) + cos(delay) * d * 2;
    const alpha =
      (0.5 + 0.5 * sin(delay * 2.2)) ** 4 * (1 - Math.abs(a)) * 0.74;
    c.globalAlpha = alpha * power;
    c.fillStyle = "#ffefac";
    c.fillRect(x, y, (4 + v * 18) * (0.22 + d), 0.6 + v * d * 1.3);
  }
  c.restore();
}
function lamp(c, x, y, r, brightness) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "#fffef3");
  g.addColorStop(0.06, "#ffebacde");
  g.addColorStop(0.28, "#ffb44d55");
  g.addColorStop(1, "#ffad2a00");
  c.globalAlpha = brightness;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

export function coast({ c, t, w, h, box, progress, entry, exit }) {
  c.translate(box.x, box.y);
  c.scale(box.k, box.k);
  distant(c, t, 1230, 485, 122, 15);
  c.save();
  c.beginPath();
  c.moveTo(0, 700);
  c.lineTo(930, 671);
  c.lineTo(436, 902);
  c.lineTo(0, 856);
  c.clip();
  glints(c, t, 681, 711, 397, 0.62);
  // Foam breaks at the visible crest in successive sets.
  for (const [a, b, v, s] of sparkles) {
    const u = (s + t * 0.242) % 1;
    const x = 432 + a * 245 - u * 17;
    const y =
      774 + (x - 240) * 0.041 + u * (14 + b * 12) + sin(x * 0.067 + t) * 4;
    c.globalAlpha = 0.44 * sin(PI * u) ** 2;
    c.fillStyle = "#f2fcff";
    c.fillRect(x, y, 1 + b * 7, 1.2 + v);
  }
  c.restore();
  const q = t * 0.66 + progress * 1.2 + 1.06;
  const direction = cos(q),
    intensity = 0.09 + 0.84 * (0.5 + 0.5 * sin(q)) ** 2;
  const sweep = direction * 1530;
  const focus = sin(q);
  c.save();
  c.globalCompositeOperation = "screen";
  c.translate(1225, 272);
  // The rotating Fresnel lens fans into the fog. Overlapping angular
  // samples feather both edges where the beam meets the cloud layer.
  if (Math.abs(sweep) > 6) {
    const beam = c.createLinearGradient(0, 0, sweep, 0);
    beam.addColorStop(0, "#ffdc8f");
    beam.addColorStop(0.5, "#ffe5bd97");
    beam.addColorStop(1, "#fff8db00");
    c.fillStyle = beam;
    c.globalAlpha = (0.014 + 0.012 * intensity) * smooth(Math.abs(sweep) / 330);
    const drop = 108 + focus * 199;
    for (let j = 0; j < 26; j++) {
      const spread = (84 + j * 5.6) * (0.8 + 0.35 * focus);
      c.beginPath();
      c.moveTo(0, -7);
      c.lineTo(sweep, drop - spread);
      c.lineTo(sweep, drop + spread);
      c.lineTo(0, 7);
      c.fill();
    }
  }
  lamp(c, 0, 0, 126 + intensity * 103, intensity);
  lamp(c, 0, 0, 57, 0.93);
  lamp(c, -981, 353, 32, 0.28 + 0.71 * (0.5 + 0.5 * sin(q - 2.5)) ** 8);
  c.restore();
}
