import { demo } from "./demo";
import { navigation } from "./scroll";
import { setupKeyboard } from "./keyboard-controls";
import { night, stars } from "./constellations";
import { ink } from "./ink";
import { compose } from "./camera";
import { flightLayer } from "./flight";

import { orders, engraving } from "./signals";
import { river, coast, office, tree, water } from "./weather";
import { sky } from "./flock";

import { min, max, abs, smooth, clamp, mix } from "./graphics";

navigation();
demo();
const all = (s) => Array.from(document.querySelectorAll(s));
const one = (s) => document.querySelector(s);
const still = () => document.documentElement.classList.contains("still");
const compact = matchMedia("(max-aspect-ratio:11/10),(max-width:740px)");
const art = { river, coast, orders, sky, office, tree, ink, night, engraving };
const fly = flightLayer();

const about = one("#about");
const album = one(".album");
let aboutTop, albumOffset;
const links = all(".pr");
const header = one("header");
let hover,
  nearest,
  readLayout = true,
  redraw = true,
  last = 0,
  raf = 0,
  mouseX = 0,
  mouseY = 0;
const board = one("#keys");
let selected = -1,
  group = null;
const rows = all("#skills dl>div");
const centers = setupKeyboard(board, (index, category, play) => {
  selected = index;
  group = category;
  const tag = board.querySelector(".key-label");
  if (index >= 0) {
    tag.style.left = clamp(stars[index][0] / 100) * 100 + "%";
    tag.style.translate =
      stars[index][0] > 70
        ? "-90% 10px"
        : stars[index][0] < 28
          ? "-15% 10px"
          : "-50% 10px";
    tag.style.top = stars[index][1] + "%";
  }
  if (play) dispatchEvent(new CustomEvent("chime", { detail: category }));
  invalidate();
});
centers(stars.flatMap((pair) => pair.map((n) => n / 100)));
const shots = all(".land,.archive-art").map((el) => {
  const name = el.dataset.art || "engraving";
  const scene = el.closest("section,article");
  const frame = scene.querySelector(".frame,.scroll-painting");
  let img;
  if (
    ["river", "tree", "office", "coast", "sky", "ink", "night"].includes(name)
  ) {
    img = el.querySelector("img") || new Image();
    img.alt = "";
    img.fetchPriority = name === "river" ? "high" : "low";
    img.onload = () => invalidate(true);
    if (!img.src) {
      img.src = "assets/scenes/" + name + ".webp";
      el.append(img);
    }
  }
  const canvas = document.createElement("canvas");
  const c = canvas.getContext("2d");
  el.append(canvas);
  return {
    el,
    name,
    scene,
    frame,
    img,
    canvas,
    c,
    copy: frame?.querySelector(".copy") || scene.querySelector(".oss-body"),
    strip: frame?.querySelector(".strip"),
    paragraphs: scene.querySelectorAll(".summary p"),
    t: 0,
    px: 0,
    py: 0,
    visible: false,
  };
});

function layout() {
  aboutTop = about.getBoundingClientRect().top + scrollY;
  albumOffset = album.offsetTop;

  for (const s of shots) {
    const { el, scene, frame } = s;
    const bounds = scene.getBoundingClientRect();
    if (s.paragraphs.length) {
      s.offset = s.paragraphs[0].offsetHeight - s.paragraphs[1].offsetHeight;
      s.sources = s.frame.querySelector(".sources");
    }
    s.top = bounds.top + scrollY;
    s.height = bounds.height;
    s.frameH = frame?.offsetHeight || innerHeight;
    s.phone = compact.matches;
    const w = el.offsetWidth,
      h = el.offsetHeight;
    if (s.w !== w || s.h !== h || s.scale !== devicePixelRatio) {
      s.scale = devicePixelRatio;
      s.w = w;
      s.h = h;
      s.dpr = min(devicePixelRatio, 2.5, 3840 / w, 2560 / h);

      s.dirty = true;
    }
    if (s.name === "night") {
      s.chart = {
        left: board.offsetLeft,
        top: board.offsetTop,
        width: board.offsetWidth,
        height: board.offsetHeight,
      };
    }
    const k = max(w / 1586, h / 992),
      bw = k * 1586,
      bh = k * 992;
    const focal =
      {
        river: s.phone ? 0.86 : 0.5,
        office: 0.86,
        coast: s.phone ? 0.853 : 0.69,
        ink: s.phone ? 0.04 : 0.74,
        night: 0.92,
        tree: s.phone ? 0.24 : 0,
      }[s.name] ?? 0.5;
    s.box = { x: (w - bw) * focal, y: (h - bh) * 0.5, w: bw, h: bh, k };
    if (s.img) s.img.style.objectPosition = focal * 100 + "% 50%";
  }
  for (const link of links) {
    const b = link.getBoundingClientRect();
    link.center = b.top + scrollY + b.height * 0.5;
  }
  readLayout = false;
}
function select(s, dt, frozen) {
  const top = scrollY;
  const eye = top + s.h * 0.49;
  const best = links.reduce((a, b) =>
    abs(b.center - eye) < abs(a.center - eye) ? b : a,
  );
  const next = hover && abs(hover.center - eye) < s.h * 0.49 ? hover : best;
  if (nearest !== next) {
    nearest?.classList.remove("active");
    next.classList.add("active");
    nearest = next;
  }
  const target = links.indexOf(next);
  s.focus =
    frozen || s.focus == null
      ? target
      : mix(s.focus, target, 1 - Math.exp(-dt * 6));
}
function paint(s, dt, frozen) {
  const { w, h, dpr, canvas, c, img } = s;
  if (s.dirty) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    s.dirty = false;
  }
  if (!s.waterTried && s.name === "tree" && img.naturalWidth) {
    s.waterTried = true;
    try {
      s.shader = water(s.el, img);
    } catch {}
  }
  s.shader?.(s);
  if (s.name === "ink") select(s, dt, frozen);
  if (s.name === "night") {
    Object.assign(s, { selected, group, dt, frozen });
    const active = group ?? Math.min(4, Math.floor(s.progress * 5));
    rows.forEach((r, i) => r.classList.toggle("lit", active === i));
  }
  c.save();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, w, h);
  art[s.name](s);
  c.restore();
}

function draw(now) {
  raf = 0;
  const dt = min(0.07, (now - last) * 0.001);
  last = now;
  const frozen = still() || !!one("dialog[open]");
  if (readLayout) layout();
  const top = scrollY,
    screen = innerHeight;
  let visible = false;
  let night = false;
  for (const s of shots) {
    const y = Math.round(s.top - top);
    const bottom = y + Math.round(s.height);
    if (y >= screen || bottom <= 0) {
      if (s.visible && s.frame) {
        s.frame.style.transform = "";
        s.el.style.transform = "";
        s.frame.style.maskImage = "";
        s.frame.style.opacity = "";
        s.frame.style.pointerEvents = "";
        if (s.name === "ink") s.scene.style.backgroundColor = "";
      }
      if (!s.dirty && (y > screen * 2 || bottom < -screen)) {
        s.canvas.width = 1;
        s.canvas.height = 1;
        s.dirty = true;
      }
      s.visible = false;
      continue;
    }
    const active = y < screen && bottom > 0;
    if (y <= screen * 0.14 && s.scene.classList.contains("dark")) night = true;
    const tail = bottom - s.frameH;
    s.progress = clamp(-y / max(1, s.height - min(screen, s.frameH)));
    s.entry = still() ? 0 : clamp(y / screen);
    s.exit = still() ? 0 : clamp(-(tail + max(0, s.frameH - screen)) / screen);
    if (redraw || !s.visible) {
      compose(s, y, tail, still());
      if (
        s.scene.matches(".case") &&
        y <= screen * 0.45 &&
        bottom > screen * 0.45
      )
        document.body.dataset.project = s.scene.id.slice(5);
    }
    if (!frozen) {
      s.t += dt;
      s.px = mix(s.px, mouseX, dt * 3);
      s.py = mix(s.py, mouseY, dt * 3);
    }
    if (!s.visible || s.dirty || !frozen || redraw) paint(s, dt, frozen);
    s.visible = true;
    visible ||= active;
  }
  if (redraw) {
    const y = aboutTop - top;
    const f = still() ? 0 : clamp((y + albumOffset) / screen - 0.22);
    const progress = still() ? 0 : clamp(y / screen);
    about.style.setProperty("--dawn", smooth(progress).toFixed(3));
    album.style.transform =
      f > 0 ? `translate3d(0,${f * 32}px,0) rotate(${-f * 10}deg)` : "";
  }
  fly(shots, still());
  header.classList.toggle(
    "night",
    night || document.body.dataset.page === "skills",
  );
  redraw = false;
  if (!frozen && visible && !document.hidden) raf = requestAnimationFrame(draw);
}
function invalidate(layout = false) {
  readLayout ||= layout;
  redraw = true;
  if (!raf) raf = requestAnimationFrame(draw);
}
for (const link of links) {
  for (const event of ["focus", "pointerenter"])
    link.addEventListener(event, (e) => {
      if (e.pointerType === "touch") return;
      hover = link;
      invalidate();
    });
  for (const event of ["blur", "pointerleave"])
    link.addEventListener(event, () => {
      if (hover === link) hover = null;
      invalidate();
    });
}
addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType === "touch") return;
    mouseX = (e.clientX / innerWidth) * 2 - 1;
    mouseY = (e.clientY / innerHeight) * 2 - 1;
  },
  { passive: true },
);
addEventListener("scroll", () => invalidate(), { passive: true });
addEventListener("resize", () => invalidate(true));
addEventListener("motionchange", () => invalidate(true));
document.addEventListener("visibilitychange", () => invalidate());
all("dialog").forEach((el) =>
  el.addEventListener("close", () => invalidate(true)),
);
const observer = new ResizeObserver(() => invalidate(true));
all("main section,.frame").forEach((el) => observer.observe(el));
document.fonts.ready.then(() => invalidate(true));
invalidate(true);
document.body.classList.add("ready");
