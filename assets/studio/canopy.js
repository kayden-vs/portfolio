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
const min = Math.min;
function water(canvas, image) {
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
  let verified = false;
  canvas.addEventListener("webglcontextlost", () => postMessage(false));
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
    if (!verified && !gl.isContextLost()) {
      const pixel = new Uint8Array(4);
      gl.readPixels(2, 2, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      verified = pixel[0] + pixel[1] + pixel[2] > 40;
    }
    return verified && !gl.isContextLost();
  };
}

// Keep program linking, texture upload and the single verification readback
// off the scroll thread. The main thread limits this to one pending frame.
let render;
onmessage = ({ data }) => {
  if (data.canvas) {
    render = water(data.canvas, data.image);
    data.image.close();
  }
  postMessage(!!render?.(data));
};
