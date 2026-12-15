import { navigation } from "./scroll";
import { keycaps } from "./keyboard";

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
const skills = [...document.querySelectorAll("#skills dl>div")];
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
  serial = 0;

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

function present(id, image) {
  const stage = stages.get(id);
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
  } else if (data.image) present(data.id, data.image);
  else if (data.done) {
    busy = false;
    if (pending) render();
  } else if (data.dirty) redraw(data.dirty);
  else if (data.lost) fallback();
  else if (data.unavailable) startLocal();
  else if (data.serial === serial) press(data.key);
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
function highlight(category) {
  skill = category;
  skills.forEach((row, i) => row.classList.toggle("lit", i === category));
  redraw("keys");
}

function press(index) {
  serial++;
  key =
    index < 0
      ? keycaps.findIndex(
          (o) => o.category === ((skill ?? -1) + 1) % skills.length,
        )
      : index;
  stages.get("keys").press = t;
  highlight(keycaps[key].category);
  playChime(skill);
}

skills.forEach((row, i) => {
  row.onpointerenter = () => highlight(i);
  row.onpointerleave = () => highlight(null);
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
  if (id === "computer") continue;
  let ignore = false;
  if (id === "badge" || id === "merge") {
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
      };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (held?.pointer !== e.pointerId || held.m !== m) return;
      const dx = (e.clientX - held.x) / held.width;
      if (!ignore && abs(dx) < 0.012) return;
      ignore = true;
      if (id === "badge") m.twist = clamp(held.tilt + dx * 1.54, -0.62, 0.62);
      else m.rotate = m.angle = held.angle + dx * 7;
      redraw(id);
    });
    function release(e) {
      if (held?.pointer !== e.pointerId) return;
      if (id === "merge" && ignore && !still())
        m.rotate = 2 * PI * Math.round(m.angle / (2 * PI));
      m.velocity = 0;
      held = null;
      redraw(id);
    }
    el.addEventListener("lostpointercapture", release);
  }
  el.addEventListener("click", (e) => {
    if (ignore && e.detail) return;
    if (id === "badge" && document.body.classList.contains("flat")) {
      el.setAttribute("aria-pressed", el.classList.toggle("backside"));
      return;
    }
    if (id === "keys") {
      if (!e.detail || !m.surface) return press(-1);
      const r = m.surface.getBoundingClientRect();
      const pick = {
        x: ((e.clientX - r.left) * 2) / r.width - 1,
        y: 1 - ((e.clientY - r.top) * 2) / r.height,
        serial: ++serial,
      };
      if (worker) worker.postMessage({ pick });
      else local.pick(pick);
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
document.addEventListener("keydown", (e) => {
  if (
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    !running ||
    document.body.dataset.page !== "skills" ||
    dialogs.some((d) => d.open)
  )
    return;
  const code = e.key.toLowerCase();
  if (!/^[a-z]$/.test(code)) return;
  const match = keycaps.findIndex((c) =>
    c.label.toLowerCase().startsWith(code),
  );
  if (match !== -1) press(match);
});

addEventListener("selectproject", () => redraw("computer"));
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
    const r = m.el.getBoundingClientRect();
    m.top = r.top + scrollY;
    m.size = r.width;
    m.bottom =
      min(
        r.top + r.width,
        m.el.closest("section").getBoundingClientRect().bottom,
      ) + scrollY;
  }
  rectsDirty = false;
}

function render() {
  raf = null;
  pending = false;
  if (!running || document.hidden) return;
  const covered = dialogs.some((d) => d.open);
  if (covered && document.body.classList.contains("ready")) return;
  // Keep at most one frame in flight. While it renders, scrolling and input
  // stay live, and the next request takes only the most recent positions.
  if (busy) {
    pending = true;
    return;
  }
  const now = performance.now();
  if (rectsDirty) measure();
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
    const margin = m.dirty && !m.surface ? min(240, h * 0.25) : 0;
    if (rel >= h + margin || m.bottom <= top - margin) continue;
    const page =
      id === "avatar"
        ? clamp(-top / h, -1, 0)
        : clamp((rel + size / 2 - h / 2) / (0.56 * (h + size)), -1, 1);
    m.angle = paused ? m.rotate : damp(m.angle, m.rotate, 7.5, dt);
    if (id === "badge" && held?.m !== m) {
      if (paused) m.twist = m.velocity = 0;
      else {
        m.velocity += (-71 * m.twist - 6.45 * m.velocity + velocity * 5.8) * dt;
        m.twist += m.velocity * dt;
      }
    }
    if (id === "merge") {
      const target = pr === null ? 0 : (pr - middleContribution) * 0.285;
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
    skill,
    key,
    dpr: devicePixelRatio,
    project: window.projectIndex || 0,
  };
  if (worker) {
    busy = true;
    worker.postMessage(frame);
  } else local.render(frame);
  if (!paused && !covered) redraw();
}

start();
