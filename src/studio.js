import * as T from "three";
import { navigation } from "./scroll";
import { models } from "./models";
import { orange } from "./materials";
import avatar from "../assets/studio/avatar.bin";
import computer from "../assets/studio/computer.bin";
import badge from "../assets/studio/badge.bin";
import keys from "../assets/studio/keys.bin";
import merge from "../assets/studio/merge.bin";
import headset from "../assets/studio/headset.bin";

navigation();
const baked = { avatar, computer, badge, keys, merge, headset };
// Render the visible models through one WebGL context. Each destination
// belongs to its section, so native scrolling never outruns the artwork.
const offscreen =
  typeof OffscreenCanvas !== "undefined" &&
  !!document.createElement("canvas").getContext("bitmaprenderer");
const canvas = offscreen
  ? new OffscreenCanvas(1, 1)
  : document.createElement("canvas");
const { sin, cos, PI, abs, max, min } = Math;
const { clamp, smoothstep, damp } = T.MathUtils;
const still = () => document.documentElement.classList.contains("still");
const elements = Object.keys(models).map((name) =>
  document.getElementById(name),
);
const skills = [...document.querySelectorAll("#skills dl>div")];
const prs = [...document.querySelectorAll(".pr")];
const distance = {
  avatar: 11.84,
  computer: 12.24,
  badge: 12.22,
  keys: 13.2,
  merge: 11.45,
  headset: 10.7,
};

function shadeModel(root, bytes) {
  let cursor = 0;
  root.traverse((part) => {
    if (!part.isMesh) return;
    const count = part.geometry.attributes.position.count;
    part.geometry.setAttribute(
      "exposure",
      new T.BufferAttribute(bytes.subarray(cursor, cursor + count), 1, true),
    );
    cursor += count;
  });
  if (cursor !== bytes.length)
    throw Error("Bake vertex visibility again after changing the models");
}

function start() {
  const startTime = performance.now();
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 0);
  const scenes = new Map();
  const pointer = new T.Vector2(),
    gaze = new T.Vector2();
  const ray = new T.Raycaster();
  let t = 0,
    opening = 1,
    raf,
    previous = 0,
    lastY = scrollY,
    velocity = 0,
    rectsDirty = true,
    playTime = 0,
    pr = null,
    skill = null,
    held = null;
  const gl = renderer.getContext(),
    debug = gl.getExtension("WEBGL_debug_renderer_info");
  const cpu =
    debug &&
    /SwiftShader|llvmpipe/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  function redraw() {
    if (!raf) raf = requestAnimationFrame(render);
  }
  function resize() {
    rectsDirty = true;
    redraw();
  }
  function mount(el) {
    const name = el.id;
    const model = models[name](redraw),
      scene = new T.Scene(),
      camera = new T.PerspectiveCamera(27, 1, 0.12, 100);
    shadeModel(model.root, baked[name]);
    camera.position.set(0, name === "avatar" ? 0.37 : 0, distance[name]);
    camera.lookAt(0, name === "avatar" ? -0.85 : 0, 0);
    scene.add(model.root);
    const surface = document.createElement("canvas");
    surface.className = "model";
    surface.setAttribute("aria-hidden", "true");
    el.prepend(surface);
    const ctx = surface.getContext(offscreen ? "bitmaprenderer" : "2d");
    const state = {
      ...model,
      el,
      scene,
      camera,
      ctx,
      surface,
      rotate: 0,
      angle: 0,
      twist: 0,
      velocity: 0,
      press: -5,
      key: null,
    };
    scenes.set(name, state);
    return state;
  }
  function state(el) {
    return scenes.get(el.id) || mount(el);
  }

  // Pointer events target the HTML button, while the actual sloped key tops
  // use a ray against their world positions.
  function press(e, board) {
    const r = board.surface.getBoundingClientRect();
    const pos = new T.Vector2(
      ((e.clientX - r.left) * 2) / r.width - 1,
      1 - ((e.clientY - r.top) * 2) / r.height,
    );
    ray.setFromCamera(pos, board.camera);
    const hit = ray.intersectObjects(
      board.caps.map((o) => o.cap),
      false,
    )[0];
    return hit ? board.caps.find((o) => o.cap === hit.object) : null;
  }
  function highlight(category) {
    skill = category;
    skills.forEach((row, i) => row.classList.toggle("lit", i === category));
    redraw();
  }
  const playChime = (detail) =>
    window.dispatchEvent(new CustomEvent("chime", { detail }));
  skills.forEach((row, i) => {
    row.onpointerenter = () => highlight(i);
    row.onpointerleave = () => highlight(null);
  });
  prs.forEach((link, i) => {
    const point = () => {
      pr = i;
      redraw();
    };
    const clear = () => {
      if (pr === i) pr = null;
      redraw();
    };
    link.addEventListener("pointerenter", point);
    link.addEventListener("pointerleave", clear);
    link.addEventListener("focus", point);
    link.addEventListener("blur", clear);
  });
  elements.forEach((el) => {
    const id = el.id;
    if (id === "computer") return;
    let ignore = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.button || !e.isPrimary || document.body.classList.contains("flat"))
        return;
      ignore = false;
      const m = state(el);
      if (id === "keys") m.key = press(e, m);
      if (id !== "badge" && id !== "merge") return;
      held = {
        m,
        x: e.clientX,
        tilt: m.twist,
        angle: m.angle,
        pointer: e.pointerId,
      };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (held?.pointer !== e.pointerId || held.m.el !== el) return;
      const dx = (e.clientX - held.x) / el.clientWidth;
      if (abs(dx) < 0.012) return;
      ignore = true;
      if (id === "badge")
        held.m.twist = clamp(held.tilt + dx * 1.54, -0.62, 0.62);
      else held.m.rotate = held.m.angle = held.angle + dx * 7;
      redraw();
    });
    function release(e) {
      if (held?.pointer !== e.pointerId) return;
      if (id === "merge" && ignore && !still())
        held.m.rotate = 2 * PI * Math.round(held.m.angle / (2 * PI));
      held.m.velocity = 0;
      held = null;
      redraw();
    }
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("click", (e) => {
      if ((ignore && e.detail) || document.body.classList.contains("flat"))
        return;
      const m = state(el);
      m.press = t;
      if (id === "badge") {
        m.rotate += PI;
        el.setAttribute(
          "aria-pressed",
          String(Math.round(m.rotate / PI) % 2 === 1),
        );
        playChime(2);
      }
      if (id === "merge") {
        m.rotate += still() ? PI / 2 : PI * 2;
        playChime(3);
      }
      if (id === "keys") {
        if (!e.detail || !m.key)
          m.key = m.caps.find((o) => o.category === ((skill ?? -1) + 1) % 5);
        highlight(m.key.category);
        playChime(m.key.category);
      }
      redraw();
    });
  });
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || still()) return;
    pointer.set(
      (e.clientX / innerWidth) * 2 - 1,
      (e.clientY / innerHeight) * 2 - 1,
    );
  });
  document.addEventListener("pointerleave", () => pointer.set(0, 0));
  window.addEventListener("selectproject", redraw);
  window.addEventListener("motionchange", redraw);
  document.addEventListener("keydown", (e) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.repeat ||
      document.querySelector("dialog[open]") ||
      document.body.dataset.page !== "skills"
    )
      return;
    const board = scenes.get("keys");
    if (!board) return;
    const code = e.key.toLowerCase();
    if (!/^[a-z]$/.test(code)) return;
    const match = board.caps.find((c) =>
      c.label.toLowerCase().startsWith(code),
    );
    if (!match) return;
    board.key = match;
    board.press = t;
    highlight(match.category);
    playChime(match.category);
    redraw();
  });
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", redraw, { passive: true });
  new ResizeObserver(() => {
    rectsDirty = true;
    redraw();
  }).observe(document.querySelector("main"));
  document.fonts.ready.then(() => {
    rectsDirty = true;
    redraw();
  });
  document.addEventListener("visibilitychange", () => {
    previous = 0;
    redraw();
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    fallback();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    document.body.classList.remove("flat");
    elements.forEach((el) => (el.disabled = false));
    resize();
  });

  function pose(m, page, dt, paused) {
    const { root, el } = m;
    const { x, y } = gaze;
    const damped = (a, b, speed) => (paused ? b : damp(a, b, speed, dt));
    const nod = document.body.classList.contains("listening");
    const beat =
      nod && !paused ? 0.5 - 0.5 * cos((t - playTime) * PI * 2 * 1.2) : 0;
    const age = t - m.press;
    const out = paused ? 0 : page;
    const entrance = smoothstep(out, 0.18, 0.89);
    if (el.id !== "avatar") root.scale.setScalar(1 - 0.19 * entrance);

    m.angle = damped(m.angle, m.rotate, 6.3);
    switch (el.id) {
      case "avatar":
        root.rotation.y = out * 0.59;
        root.position.y = -0.69 * (1 - opening) ** 2;
        root.rotation.x = 0.025 * (1 - opening);
        m.pose(
          t,
          x - 0.36 * (1 - opening),
          y + 1.67 * (1 - opening),
          beat,
          !paused && age < 0.76 ? sin((age / 0.76) * PI) ** 4 : 0,
        );
        break;
      case "computer":
        root.rotation.set(
          0.175 + 0.1 * y + out * 0.19,
          0.395 + 0.174 * x - out * 0.51 + entrance * 0.73,
          -0.043 - 0.018 * sin(t * 1.4) - entrance * 0.22,
        );
        root.position.y = 0.05 * sin(t * 1.62);
        m.draw(t, window.projectIndex || 0);
        break;
      case "badge": {
        if (held?.m !== m) {
          if (paused) m.twist = 0;
          else {
            m.velocity +=
              (-71 * m.twist - 6.45 * m.velocity + velocity * 5.8) * dt;
            m.twist += m.velocity * dt;
          }
        }
        const a =
          m.twist + 0.127 + 0.063 * sin(1.6 * t) + 0.088 * x + out * 0.16;
        root.rotation.set(0.037 + 0.15 * y, 0, a);
        root.position.set(2.52 * sin(a) - 0.31, 2.52 * (1 - cos(a)), 0);
        m.card.rotation.y = -0.116 + 0.254 * x + out * 0.65 + m.angle;
        break;
      }
      case "keys":
        root.rotation.set(
          0.55 + 0.113 * y,
          -0.191 + 0.11 * x + out * 0.37,
          -0.276 - 0.039 * sin(t * 0.52) + out * 0.071,
          "ZXY",
        );
        m.caps.forEach((o, i) => {
          const lit = o.category === skill;
          const press = !paused && o === m.key && age < 0.27;
          // Settle the caps in a diagonal wave as the board enters view.
          const wave =
            1 -
            smoothstep(
              1 - out - 0.033 * ((i % 6) + Math.floor(i / 6)),
              0.11,
              0.56,
            );
          o.cap.material = lit ? orange : o.mat;
          o.g.rotation.x = -0.62 * wave;
          o.g.position.z = damped(
            o.g.position.z,
            press ? 0.187 : (lit ? 0.495 : 0.388) + 0.94 * wave,
            press ? 38 : 13,
          );
        });
        break;
      case "merge":
        m.twist = damped(m.twist, pr === null ? 0 : (pr - 1.5) * 0.285, 7);
        root.rotation.set(
          0.13 + 0.177 * y + 0.14 * sin(0.84 * t),
          m.angle -
            0.336 +
            out * 0.964 +
            entrance * 1.8 +
            0.24 * cos(t * 0.775) +
            x * 0.27 +
            m.twist,
          0.18 + out * 0.46 + 0.18 * m.twist,
        );
        break;
      case "headset":
        root.rotation.set(
          0.024 + 0.21 * y + beat * 0.225,
          -0.39 + 0.32 * x + 0.31 * sin(t * 0.84) + out * 1.69,
          -0.26 + 0.066 * sin(t * 0.95),
        );
        root.position.y = sin(t * 1.47) * 0.093 - beat * 0.05;
        break;
    }
  }
  // All cameras use a square film gate, so no reallocations are needed
  // when two sections are in frame at the same time.
  let rects = [];
  function measure() {
    rects = elements.map((el) => {
      const r = el.getBoundingClientRect(),
        parent = el.closest("section").getBoundingClientRect();
      return {
        el,
        left: r.x,
        top: r.y + scrollY,
        size: r.width,
        end: parent.bottom + scrollY,
      };
    });
    const width = max(1, ...rects.map((r) => r.size));
    const pixels = Math.round(
      min(cpu ? 1150 : 1840, width * min(devicePixelRatio, cpu ? 1.25 : 2)),
    );
    if (pixels !== canvas.width) renderer.setSize(pixels, pixels, false);
    rectsDirty = false;
  }
  function render(now) {
    raf = null;
    if (document.hidden || gl.isContextLost()) return;
    const paused = still(),
      dt = Math.min(0.055, (now - previous) / 1000) || 0.016;
    opening = paused ? 1 : smoothstep((now - startTime) * 0.001, 0.015, 1.32);
    previous = now;
    if (!paused) t += dt;
    if (!document.body.classList.contains("listening")) playTime = t;
    if (paused) gaze.set(0, 0);
    else gaze.lerp(pointer, 1 - Math.exp(-6.8 * dt));
    if (rectsDirty) measure();
    const h = innerHeight,
      y = scrollY;
    velocity = paused
      ? 0
      : damp(velocity, clamp((y - lastY) / (h * dt), -3, 3), 9, dt);
    lastY = y;
    let visible = false;
    for (const { el, left, top, size, end } of rects) {
      const bottom = min(top + size, end) - y,
        rel = top - y;
      if (rel >= h || bottom <= 0 || !size) continue;
      const m = state(el);
      visible = true;
      const offset =
        el.id === "avatar"
          ? clamp(-y / h, -1, 0)
          : clamp((rel + size / 2 - h / 2) / (0.56 * (h + size)), -1, 1);
      pose(m, offset, dt, paused);
      renderer.clear();
      renderer.render(m.scene, m.camera);
      if (
        m.surface.width !== canvas.width ||
        m.surface.height !== canvas.height
      ) {
        m.surface.width = canvas.width;
        m.surface.height = canvas.height;
      }
      if (offscreen)
        m.ctx.transferFromImageBitmap(canvas.transferToImageBitmap());
      else {
        m.ctx.clearRect(0, 0, canvas.width, canvas.height);
        m.ctx.drawImage(canvas, 0, 0);
      }
    }
    if (!document.body.classList.contains("ready"))
      document.body.classList.add("ready");

    if (visible && !paused) redraw();
  }
  resize();
}
function fallback() {
  document.body.classList.add("flat");
  for (const el of elements)
    if (el.id === "keys" || el.id === "merge") el.disabled = true;
}
document.getElementById("badge").addEventListener("click", (e) => {
  if (document.body.classList.contains("flat")) {
    const back = e.currentTarget.classList.toggle("backside");
    e.currentTarget.setAttribute("aria-pressed", back);
  }
});
if (
  location.protocol !== "file:" &&
  canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  })
)
  start();
else fallback();
