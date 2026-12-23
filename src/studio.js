import { navigation } from "./scroll";
import { setupKeyboard } from "./keyboard-controls";

import { direct } from "./direction";
navigation();
const rendererURL = new URL("renderer.js", document.currentScript.src);
const { abs, min, max, PI } = Math;
const clamp = (v, lo, hi) => max(lo, min(v, hi));
const damp = (a, b, rate, dt) => b + (a - b) * Math.exp(-rate * dt);
const still = () => document.documentElement.classList.contains("still");
const stages = new Map(
  [...document.querySelectorAll(".stage")].map((el) => [
    el.id,
    { el, dirty: true, rotate: 0, angle: 0, twist: 0, velocity: 0, press: -5 },
  ]),
);
const motion = direct(stages);
const contributions = document.querySelectorAll(".pr");
const middleContribution = (contributions.length - 1) / 2;
const dialogs = [...document.querySelectorAll("dialog")];
const pointer = { x: 0, y: 0 };
let worker,
  local,
  raf,
  pending = false,
  busy = false,
  running = false,
  rectsDirty = true,
  previous = 0,
  lastY = scrollY,
  velocity = 0,
  t = 0,
  playTime = 0,
  x = 0,
  y = 0,
  pr = null,
  skill = null,
  held = null,
  key = -1,
  demo = null;

function redraw(id) {
  if (id) stages.get(id).dirty = true;
  if (!raf && !pending && running) raf = requestAnimationFrame(render);
}

function resize() {
  rectsDirty = true;
  for (const stage of stages.values()) stage.dirty = true;
  redraw();
}

function fallback() {
  running = false;
  document.body.classList.add("flat");
  for (const id of ["keys", "merge"]) stages.get(id).el.disabled = true;
}

function present(id, image, centers) {
  if (centers) updateSwitches(centers);
  const stage = id.startsWith("study-") ? demo : stages.get(id);
  if (
    !stage ||
    (stage === demo &&
      (id !== "study-" + stage.project || !stage.el.isConnected))
  ) {
    image.close?.();
    return;
  }
  if (!stage.surface) {
    const surface = document.createElement("canvas");
    surface.className = "model";
    surface.setAttribute("aria-hidden", "true");
    stage.surface = surface;
    stage.ctx = surface.getContext(worker ? "bitmaprenderer" : "2d");
    (stage.el.querySelector(".portrait") || stage.el).prepend(surface);
  }
  const { surface, ctx } = stage;
  if (surface.width !== image.width || surface.height !== image.height) {
    surface.width = image.width;
    surface.height = image.height;
  }
  if (worker) ctx.transferFromImageBitmap(image);
  else {
    ctx.clearRect(0, 0, image.width, image.height);
    ctx.drawImage(image, 0, 0);
  }
  if (!document.body.classList.contains("ready"))
    document.body.classList.add("ready");
}

function receive(data) {
  if (data.started || data.restored) {
    running = true;
    document.body.classList.remove("flat");
    for (const id of ["keys", "merge"]) stages.get(id).el.disabled = false;
    resize();
  } else if (data.image) present(data.id, data.image, data.centers);
  else if (data.done) {
    busy = false;
    if (pending) render();
  } else if (data.dirty) redraw(data.dirty);
  else if (data.lost) fallback();
  else if (data.unavailable) startLocal();
}

async function startLocal() {
  worker?.terminate();
  worker = null;
  busy = pending = false;
  try {
    const { createRenderer } = await import(rendererURL.href);
    local = createRenderer(document.createElement("canvas"), receive, present);
    if (local) receive({ started: true });
    else fallback();
  } catch {
    fallback();
  }
}

function start() {
  if (location.protocol === "file:") return fallback();
  if (
    typeof OffscreenCanvas !== "undefined" &&
    OffscreenCanvas.prototype.transferToImageBitmap &&
    typeof Worker !== "undefined" &&
    document.createElement("canvas").getContext("bitmaprenderer")
  ) {
    try {
      worker = new Worker(rendererURL, { type: "module" });
      worker.onmessage = ({ data }) => receive(data);
      worker.onerror = () => (running ? fallback() : startLocal());
      return;
    } catch {}
  }
  startLocal();
}

const playChime = (detail) =>
  window.dispatchEvent(new CustomEvent("chime", { detail }));
const board = stages.get("keys");
const updateSwitches = setupKeyboard(board.el, (index, category, play) => {
  key = index;
  skill = category;
  board.press = play ? t : -5;
  if (play) playChime(category);
  redraw("keys");
});
contributions.forEach((link, i) => {
  const point = () => {
    pr = i;
    redraw("merge");
  };
  const clear = () => {
    if (pr === i) pr = null;
    redraw("merge");
  };
  link.addEventListener("pointerenter", point);
  link.addEventListener("pointerleave", clear);
  link.addEventListener("focus", point);
  link.addEventListener("blur", clear);
});

for (const [id, m] of stages) {
  const { el } = m;
  if (id === "keys") continue;
  const machine = !!el.dataset.model;
  let ignore = false;
  if (id === "badge" || id === "merge" || machine) {
    el.addEventListener("pointerdown", (e) => {
      if (e.button || !e.isPrimary || !running) return;
      ignore = false;
      held = {
        m,
        x: e.clientX,
        width: el.clientWidth,
        tilt: m.twist,
        angle: m.angle,
        pointer: e.pointerId,
        time: e.timeStamp,
      };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (held?.pointer !== e.pointerId || held.m !== m) return;
      const dx = (e.clientX - held.x) / held.width;
      if (!ignore && abs(dx) < 0.012) return;
      ignore = true;
      if (id === "badge") m.twist = clamp(held.tilt + dx * 1.54, -0.62, 0.62);
      else if (machine) {
        const next = held.angle + dx * 7;
        const seconds = clamp((e.timeStamp - held.time) / 1000, 0.004, 0.096);
        const spin = clamp((next - m.angle) / seconds, -16, 16);
        m.velocity = damp(m.velocity, spin, 31, seconds);
        m.rotate = m.angle = next;
        held.time = e.timeStamp;
      } else m.rotate = m.angle = held.angle + dx * 7;
      redraw(id);
    });
    function release(e) {
      if (held?.pointer !== e.pointerId) return;
      if (machine && ignore && !still()) {
        // A slow turn rests on the front or back. A flick carries through.
        m.velocity *= Math.exp(-Math.max(0, e.timeStamp - held.time) / 87);
        const turn = abs(m.velocity) > 6 ? 2 * PI : PI;
        m.rotate = turn * Math.round((m.angle + 0.213 * m.velocity) / turn);
      } else {
        if (id === "merge" && ignore && !still())
          m.rotate = 2 * PI * Math.round(m.angle / (2 * PI));
        m.velocity = 0;
      }
      held = null;
      redraw(id);
    }
    el.addEventListener("lostpointercapture", release);
    if (machine) {
      el.addEventListener(
        "click",
        (e) => {
          if (ignore && e.detail) e.stopImmediatePropagation();
        },
        true,
      );
      continue;
    }
  }
  el.addEventListener("click", (e) => {
    if (ignore && e.detail) return;
    if (id === "badge" && document.body.classList.contains("flat")) {
      el.setAttribute("aria-pressed", el.classList.toggle("backside"));
      return;
    }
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
    redraw(id);
  });
}

addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch" || still()) return;
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = (e.clientY / innerHeight) * 2 - 1;
});
document.addEventListener("pointerleave", () => {
  pointer.x = pointer.y = 0;
});
// Request a frame only when the simulation changes. The rest of the
// portfolio stays frozen, including the model behind the dialog.
const notes = document.querySelector("#project");
addEventListener("projectdemo", ({ detail }) => {
  const el = document.querySelector("#study");
  if (!el || !running) return;
  if (demo?.el !== el) demo = { el, project: document.body.dataset.project };
  demo.position = detail;
  demo.dirty = true;
  redraw();
});
notes.addEventListener("close", () => {
  demo = null;
});
addEventListener("motionchange", resize);
addEventListener("resize", resize);
addEventListener("scroll", () => redraw(), { passive: true });
new ResizeObserver(resize).observe(document.querySelector("main"));
document.fonts.ready.then(resize);
function resume() {
  previous = 0;
  redraw();
}
document.addEventListener("visibilitychange", resume);
for (const dialog of dialogs) dialog.addEventListener("close", resume);

function measure() {
  for (const m of stages.values()) {
    // Exclude the scroll-driven zoom from the dimensions of the backing
    // buffer. Otherwise resizing far from the top under-samples the art.
    m.top = 0;
    for (let node = m.el; node; node = node.offsetParent)
      m.top += node.offsetTop;
    m.size = m.el.offsetWidth;
    m.bottom = Math.min(
      m.top + m.size,
      m.el.closest("section").getBoundingClientRect().bottom + scrollY,
    );
  }
  rectsDirty = false;
}

function submit(frame) {
  if (worker) {
    busy = true;
    worker.postMessage(frame);
  } else local.render(frame);
}

function render() {
  raf = null;
  pending = false;
  if (!running || document.hidden) return;
  const covered = dialogs.some((d) => d.open);
  if (covered && !demo?.dirty && document.body.classList.contains("ready"))
    return;
  // Keep at most one frame in flight. While it renders, scrolling and input
  // stay live, and the next request takes only the most recent positions.
  if (busy) {
    pending = true;
    return;
  }
  if (notes.open && demo?.dirty) {
    demo.dirty = false;
    submit({
      views: [{ id: "study-" + demo.project, size: demo.el.clientWidth }],
      project: demo.project,
      demo: demo.position,
      dpr: devicePixelRatio,
      paused: still(),
    });
    return;
  }
  const now = performance.now();
  if (rectsDirty) measure();
  else if (scrollY !== lastY) {
    // The track stays alongside the visible contribution.
    const merge = stages.get("merge");
    merge.top = merge.el.getBoundingClientRect().top + scrollY;
    merge.bottom = merge.top + merge.size;
  }
  const paused = still();
  const dt = previous ? clamp((now - previous) / 1000, 0.001, 0.1) : 1 / 60;
  previous = now;
  if (!paused) t += dt;
  const listening = document.body.classList.contains("listening");
  if (!listening) playTime = t;
  const beat =
    listening && !paused
      ? 0.5 - 0.5 * Math.cos((t - playTime) * PI * 2 * 1.2)
      : 0;
  x = paused ? 0 : damp(x, pointer.x, 8.5, dt);
  y = paused ? 0 : damp(y, pointer.y, 8.5, dt);
  const top = scrollY,
    h = innerHeight;
  velocity = paused
    ? 0
    : damp(velocity, clamp((top - lastY) / (h * dt), -3, 3), 9, dt);
  lastY = top;
  const views = [];
  for (const [id, m] of stages) {
    const rel = m.top - top,
      size = m.size;
    if (!size || (paused && !m.dirty)) continue;
    // Prepare one frame just ahead of the viewport, including the first
    // texture upload. Only visible stages continue animating.
    const margin = m.el.dataset.model
      ? h * 0.24
      : m.dirty && !m.surface
        ? min(240, h * 0.25)
        : 0;
    if (rel >= h + margin || m.bottom <= top - margin) continue;
    const page =
      id === "avatar"
        ? clamp(-top / h, -1, 0)
        : clamp((rel + size / 2 - h / 2) / (0.56 * (h + size)), -1, 1);
    if (m.el.dataset.model && !paused) {
      if (held?.m !== m) {
        // Closed form of a critically damped spring. The same flick settles
        // over the same time on a 60 Hz touchscreen and a 120 Hz trackpad.
        const delta = m.angle - m.rotate;
        const c = m.velocity + 9 * delta;
        const decay = Math.exp(-9 * dt);
        m.angle = m.rotate + (delta + dt * c) * decay;
        m.velocity = (m.velocity - 9 * dt * c) * decay;
      }
    } else m.angle = paused ? m.rotate : damp(m.angle, m.rotate, 7.5, dt);
    if (id === "badge" && held?.m !== m) {
      if (paused) m.twist = m.velocity = 0;
      else {
        m.velocity += (-71 * m.twist - 6.45 * m.velocity + velocity * 5.8) * dt;
        m.twist += m.velocity * dt;
      }
    }
    if (id === "merge") {
      const target =
        pr === null
          ? 0
          : ((pr - middleContribution) / max(1, middleContribution)) * 0.57;
      m.twist = paused ? target : damp(m.twist, target, 7, dt);
    }
    m.dirty = false;
    views.push({
      id,
      size,
      page,
      angle: m.angle,
      twist: m.twist,
      age: t - m.press,
      model: m.el.dataset.model,
      cue: paused ? null : m.cue,
      speed: velocity,
    });
  }
  if (!views.length) {
    previous = 0;
    document.body.classList.add("ready");
    return;
  }
  const frame = {
    views,
    t,
    dt,
    x,
    y,
    beat,
    paused,
    skill: skill ?? motion.skill,
    key,
    dpr: devicePixelRatio,
    project: document.body.dataset.project,
  };
  submit(frame);
  if (!paused && !covered) redraw();
}

start();
