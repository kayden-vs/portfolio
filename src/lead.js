// The headphone lead is one screen-space sweep. Use a small separate
// transparent surface so moving the camera never waits for a model frame.
// Each pair of vertices carries a center, a tangent and a signed radius.
const vertex = `#version 300 es
in vec2 center, normal;
in float radius, distanceAlong;
uniform vec2 viewport;
uniform float scroll;
out float side, along, light;
void main(){
 vec2 p=center-vec2(0.,scroll);
 float sway=sin(p.y/viewport.y*3.14159)*min(13.,viewport.x*.014);
 p.x+=sway;
 p+=normal*radius;
 side=sign(radius);
 along=distanceAlong;
 light=dot(normal,vec2(-.63,-.78));
 gl_Position=vec4((2.*p/viewport-1.)*vec2(1.,-1.),0.,1.);
}`;
const fragment = `#version 300 es
precision highp float;
in float side,along,light;
uniform float scroll;
out vec4 color;
void main(){
 float z=sqrt(max(0.,1.-side*side));
 float l=side*light*.78+z*.6;
 float edge=1.-z;
 float stripe=smoothstep(.91,.99,l);
 vec3 c=mix(vec3(.37,.029,.009),vec3(1.,.235,.055),smoothstep(-.65,.72,l));
 c+=vec3(.34,.32,.25)*stripe+vec3(.45,.29,.29)*edge*edge;
 float d=mod(along,117.);
 if(d<4.9){
   c=vec3(.045,.046,.06)+vec3(.13)*max(l,0.)+.17*stripe;
   if(d<1.35||d>4.52){
      c=vec3(.20,.23,.26)+.41*z+.33*sin(l*7.)+.27*stripe;
   } else if(fract(d*2.5)<.16)c*=.42;
 }
 float pulse=mod(along-scroll*.16,68.);
 c+=vec3(.62,.49,.26)*smoothstep(60.,66.,pulse)*(1.-smoothstep(66.,68.,pulse));
 color=vec4(c,1.);
}`;

export function makeLead(canvas) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    depth: false,
  });
  if (!gl) return;
  let program,
    buffer,
    scrollUniform,
    count = 0,
    last = 0,
    data;
  function boot() {
    program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    scrollUniform = gl.getUniformLocation(program, "scroll");
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [name, n, start] of [
      ["center", 2, 0],
      ["normal", 2, 2],
      ["radius", 1, 4],
      ["distanceAlong", 1, 5],
    ]) {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 24, start * 4);
    }
    return true;
  }
  if (!boot()) return;
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => {
    if (boot() && data) {
      layout(data);
      draw(last);
    }
  });
  function layout(info) {
    data = info;
    const { home, rows, contact, avatar, compact, badge, keys } = info;
    const w = innerWidth,
      h = innerHeight,
      ratio = Math.min(1.5, devicePixelRatio);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(gl.getUniformLocation(program, "viewport"), w, h);
    const base = Math.max(4, Math.min(14, w * 0.0078));
    const vertices = [];
    let x,
      y,
      r,
      s = 0;
    function move(a, b, c = 1) {
      x = a;
      y = b;
      r = c;
    }
    function lift(a, b) {
      // Two degenerate triangles split a strip without a second draw call.
      vertices.push(...vertices.slice(-6));
      move(a, b);
      vertices.push(x, y, 0, 1, -base, s, x, y, 0, 1, -base, s);
    }
    function bezier(u, v, l, m, endX, endY, endR = 1) {
      const startX = x,
        startY = y,
        startR = r;
      const mix = (a, b, c, d, t, q) =>
        a * q * q * q + 3 * b * q * q * t + 3 * c * q * t * t + d * t * t * t;
      for (let i = 0; i <= 72; i++) {
        const t = i / 72,
          q = 1 - t;
        const X = mix(startX, u, l, endX, t, q),
          Y = mix(startY, v, m, endY, t, q);
        const dx =
          (u - startX) * q * q + 2 * (l - u) * t * q + (endX - l) * t * t;
        const dy =
          (v - startY) * q * q + 2 * (m - v) * t * q + (endY - m) * t * t;
        const length = Math.hypot(dx, dy) || 1;
        s += Math.hypot(X - x, Y - y) / base;
        r = startR + (endR - startR) * t * t * (3 - 2 * t);
        let ring = s % 117;
        const thickness = base * r * (ring < 4.9 ? 1.37 : 1);
        for (const sign of [-1, 1])
          vertices.push(X, Y, -dy / length, dx / length, sign * thickness, s);
        x = X;
        y = Y;
      }
    }
    const a = avatar.y + avatar.w * 0.41;
    move(0.58 * w, a, 0.58);
    if (w <= 880) {
      bezier(
        0.94 * w,
        a + 0.12 * h,
        0.83 * w,
        a - 0.16 * h,
        1.2 * w,
        a - 0.11 * h,
        1.65,
      );
    } else {
      const b = home.h * 0.62;
      bezier(
        0.73 * w,
        a + 0.08 * h,
        0.78 * w,
        b + 0.19 * h,
        0.88 * w,
        b + 0.05 * h,
        1.09,
      );
      bezier(
        0.98 * w,
        b - 0.09 * h,
        0.8 * w,
        b - 0.21 * h,
        0.816 * w,
        b - 0.026 * h,
        1.38,
      );
      bezier(
        0.832 * w,
        b + 0.158 * h,
        1.04 * w,
        b + 0.15 * h,
        1.18 * w,
        b + 0.02 * h,
        1.8,
      );
    }
    // Change sides in the breathing room between chapters. On narrow
    // screens route the return leg outside the copy column.
    let prev;
    rows.forEach(({ box, hub }, i) => {
      const { cx, cy } = hub;
      const side = i % 2 ? -1 : 1;
      const rad = hub.w;
      if (compact) {
        bezier(
          1.22 * w,
          cy - rad,
          1.25 * w,
          cy - rad * 0.33,
          1.05 * w,
          cy - rad * 0.22,
          0.7,
        );
        bezier(
          0.8 * w,
          cy - rad * 0.12,
          0.82 * w,
          cy + rad * 0.16,
          0.57 * w,
          cy + rad * 0.06,
          0.92,
        );
        bezier(
          0.32 * w,
          cy - rad * 0.04,
          0.25 * w,
          cy - rad * 0.33,
          -0.06 * w,
          cy - rad * 0.12,
          1.62,
        );
        if (i < rows.length - 1) {
          // Lift the pen beyond the viewport.
          lift(1.24 * w, box.y + box.h - 100);
        }
      } else {
        if (!prev)
          bezier(w * 1.18, box.y, w * 0.65, cy - rad * 0.46, cx, cy, 0.79);
        else {
          const gap = (prev.cy + cy) * 0.5;
          bezier(
            x - side * w * 0.17,
            gap - side * 0.043 * h,
            cx + side * w * 0.09,
            gap - h * 0.04,
            cx + side * rad * 0.52,
            cy - rad * 0.26,
            1.45,
          );
          bezier(
            cx + side * rad * 0.65,
            cy + rad * 0.035,
            cx + side * rad * 0.31,
            cy + rad * 0.13,
            cx,
            cy,
            0.67,
          );
        }
        bezier(
          cx - side * 0.37 * rad,
          cy - 0.12 * rad,
          cx - side * 0.48 * rad,
          cy + 0.16 * rad,
          cx - side * 0.28 * rad,
          cy + 0.38 * rad,
          0.96,
        );
        prev = hub;
      }
    });
    const side = compact ? -1 : 1;
    const exitX = compact ? -0.35 * w : 1.3 * w;
    const endY = rows.at(-1).box.y + rows.at(-1).box.h;
    bezier(
      x + side * 0.16 * w,
      endY + 0.01 * h,
      exitX,
      endY,
      exitX,
      endY + 0.12 * h,
      1.6,
    );
    // Wrap the pass and plug back in behind the keyboard. The center of
    // each model hides the cable where it enters and leaves the casing.
    if (w > 880) {
      bezier(
        1.19 * w,
        badge.y - 0.38 * h,
        0.93 * w,
        badge.y - 0.13 * h,
        0.84 * w,
        badge.cy - 0.23 * badge.w,
        0.93,
      );
      bezier(
        0.75 * w,
        badge.cy + 0.13 * badge.w,
        0.63 * w,
        badge.cy - 0.27 * badge.w,
        0.64 * w,
        badge.cy + 0.11 * badge.w,
        0.7,
      );
      bezier(
        0.65 * w,
        badge.cy + 0.49 * badge.w,
        0.91 * w,
        badge.cy + 0.57 * badge.w,
        0.71 * w,
        badge.cy + 0.67 * badge.w,
        1.2,
      );
      bezier(
        0.51 * w,
        badge.cy + 0.77 * badge.w,
        0.34 * w,
        keys.y - 0.36 * keys.w,
        0.23 * w,
        keys.y - 0.1 * keys.w,
        1.06,
      );
      bezier(
        0.12 * w,
        keys.y + 0.16 * keys.w,
        0.04 * w,
        keys.cy + 0.06 * keys.w,
        keys.cx,
        keys.cy,
        0.8,
      );
      bezier(
        0.49 * w,
        keys.cy - 0.04 * keys.w,
        0.38 * w,
        keys.cy + 0.72 * keys.w,
        -0.2 * w,
        keys.cy + 0.28 * keys.w,
        1.4,
      );
    }
    lift(exitX, contact.y);
    const mid = contact.cy + 0.03 * contact.h;
    bezier(
      exitX,
      mid - 0.18 * h,
      w * (0.5 + side * 0.22),
      mid + 0.28 * h,
      w * 0.5,
      mid,
      0.92,
    );
    bezier(
      w * (0.5 - side * 0.23),
      mid - 0.28 * h,
      w * (0.5 - side * 0.32),
      mid + 0.22 * h,
      w * (0.5 - side * 0.74),
      mid,
      1.9,
    );
    count = vertices.length / 6;
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  }
  function draw(y) {
    last = y;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(scrollUniform, y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
  }
  return { draw, layout };
}
