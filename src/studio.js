import { demo } from "./demo";
import { navigation } from "./scroll";
import { setupKeyboard } from "./keyboard-controls";
import { night, chartState, projectsFor } from "./constellations";
import { ink } from "./ink";
import { compose } from "./camera";
import { flightLayer } from "./flight";

import { engraving } from "./signals";
import { orders, ready } from "./lake";
import { river, coast, office, tree, water } from "./weather";
import { sky } from "./flock";

import { min, max, abs, smooth, clamp, mix } from "./graphics";

const advance = navigation(invalidate);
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
const contributions = all(".pr");
const highlights = contributions.filter((link) => link.querySelector(".seal"));
const filter = one("#pr-filter");
const summary = one(".oss-summary > span");
const totals = summary.textContent;
let links = contributions;
let hover,
  nearest,
  readLayout = true,
  redraw = true,
  last = null,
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
  if (play) dispatchEvent(new CustomEvent("chime", { detail: category }));
  invalidate();
});
const title = one("#sky-name");
const words = all("#skills [data-key]");
const setChart = (s) => {
  if (
    s.map &&
    s.mapProgress === s.progress &&
    s.lastSelected === selected &&
    s.lastGroup === group &&
    s.mapReduced === s.reduced
  )
    return;
  s.mapProgress = s.progress;
  s.mapReduced = s.reduced;
  const map = chartState(s);
  s.map = map;
  if (
    s.mapIndex !== map.index ||
    s.lastSelected !== selected ||
    s.lastGroup !== group
  ) {
    centers(map.coords.flatMap((pair) => pair.map((n) => n / 100)));
    s.mapIndex = map.index;
    s.lastSelected = selected;
    s.lastGroup = group;
    rows.forEach((r, i) => r.classList.toggle("lit", group === i));
    words.forEach((word) =>
      word.classList.toggle("used", map.shown.includes(word.textContent)),
    );
    const uses = selected >= 0 ? projectsFor(selected) : [];
    if (selected >= 0 && !uses.length && rows[group])
      uses.push(rows[group].querySelector("dt").textContent);
    title.textContent = selected >= 0 ? uses.join(" · ") : map.project.name;
    title.classList.toggle("explore", selected >= 0);
  }
  title.style.opacity = selected >= 0 ? "1" : map.fade.toFixed(3);
};
const shots = all(".land,.archive-art").map((el) => {
  const name = el.dataset.art || "engraving";
  const scene = el.closest("section,article");
  const frame = scene.querySelector(".frame,.scroll-painting");
  let img;
  if (
    [
      "orders",
      "river",
      "tree",
      "office",
      "coast",
      "sky",
      "ink",
      "night",
    ].includes(name)
  ) {
    img = el.querySelector("img") || new Image();
    img.alt = "";
    img.fetchPriority = name === "river" ? "high" : "low";
    img.onload = () => invalidate();
    if (!img.src) {
      img.src = "assets/scenes/" + name + ".webp";
      el.append(img);
    }
  }
  const canvas = document.createElement("canvas");
  // Keep path-heavy lighting effects on the CPU to avoid first-use GPU
  // pipeline compilation. Thousands of birds use accelerated sprite copies.
  const c = canvas.getContext("2d", {
    willReadFrequently: [
      "coast",
      "night",
      "orders",
      "office",
      "engraving",
    ].includes(name),
  });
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

const bank = shots.find((s) => s.name === "tree");
const landscape = shots.find((s) => s.name === "ink");
addEventListener("messageaccepted", () => {
  bank.receipt = bank.t;
  invalidate();
});
addEventListener("launchkite", () => {
  bank.launch = bank.t;
  invalidate();
});
addEventListener("cancellaunch", () => {
  bank.launch = null;
});
const lake = shots.find((s) => s.name === "orders");
ready.then(() => invalidate());
addEventListener("projectdemo", ({ detail: { id, p, waiting } }) => {
  if (id !== "zaraba") return;
  lake.trade = p * (waiting ? 0.04 : 0.18);
  invalidate();
});
one("#project").addEventListener("close", () => {
  if (lake.trade == null) return;
  // Resume from the simulated fill without advancing the wave clock.
  lake.phase = lake.trade * 10 - (lake.t % 10) - (lake.progress || 0) * 4.1;
  lake.trade = null;
  invalidate();
});
function layout() {
  aboutTop = about.getBoundingClientRect().top + scrollY;
  albumOffset = album.offsetTop;
  const quote = one("#about .copy p:nth-of-type(2)").getBoundingClientRect();
  const chartScene = shots.find((s) => s.name === "night");
  chartScene.note = {
    x: quote.left + quote.width * 0.47,
    y: quote.bottom + scrollY,
  };

  for (const s of shots) {
    const { el, scene, frame } = s;
    const bounds = scene.getBoundingClientRect();
    if (s.name === "engraving") {
      s.artX = el.offsetLeft;
      s.artY = el.offsetTop;
    }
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
      frame.style.top = still()
        ? ""
        : Math.min(0, innerHeight - s.frameH) + "px";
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
        orders: s.phone ? 0.71 : 0.5,
        coast: s.phone ? 0.853 : 0.69,
        ink: s.phone ? 0.04 : 0.74,
        night: 0.92,
        tree: s.phone ? 0.815 : 0,
      }[s.name] ?? 0.5;
    const alignment = s.name === "tree" ? 0.81 : 0.5;
    s.box = { x: (w - bw) * focal, y: (h - bh) * alignment, w: bw, h: bh, k };
    if (s.img)
      s.img.style.objectPosition = focal * 100 + "% " + alignment * 100 + "%";
  }
  for (const link of links) {
    const b = link.getBoundingClientRect();
    link.center = b.top + scrollY + b.height * 0.5;
  }
  landscape.highlights = links.map((link) => highlights.includes(link));
  readLayout = false;
}
function select(s, dt, frozen) {
  const eye = s.scroll + s.h * 0.49;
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
  const { w, h, dpr, canvas, c } = s;
  if (s.dirty) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    s.dirty = false;
  }
  if (!frozen) s.shader?.();
  s.frozen = frozen;
  s.dt = frozen ? 0 : dt;
  if (s.name === "ink") select(s, dt, frozen);
  if (s.name === "night") {
    Object.assign(s, { selected, group, dt, frozen });
    s.reduced = still();
    setChart(s);
  }
  c.save();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, w, h);
  art[s.name](s);
  c.restore();
}

const relay = one("#case-relay");
// Allow the first compositor commits to include the loaded type and
// aperture. A scroll or deep link always takes precedence.
let preparing = true;
function draw(now) {
  raf = 0;
  if (document.hidden) return;
  // The first timestamp after suspension includes time spent in another
  // app. A focus-only switch can throttle frames without hiding the tab.
  const elapsed = last === null ? 0 : max(0, now - last);
  const ms = elapsed > 100 ? 1000 / 60 : min(elapsed, 1000 / 30);
  last = now;
  const moving = advance(ms);
  redraw ||= moving;
  const dt = ms * 0.001;
  const frozen = still() || !!one("dialog[open]");
  if (readLayout) layout();
  // Snapshot geometry before writing any transforms. Reading scrollY or
  // viewport dimensions mid-paint can force a synchronous style flush.
  const top = scrollY,
    width = innerWidth,
    screen = innerHeight,
    density = devicePixelRatio;
  // Warm the masked/translated layer combination without scrolling,
  // touching the playhead, or holding up the first input.
  if (preparing) {
    preparing = top === 0 && !frozen && shots[0].t < 0.15;
    relay.classList.toggle("preparing", preparing);
  }
  let visible = false;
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
      if (s.name === "tree") {
        s.down = 0;
        s.launch = null;
      }
      s.visible = false;
      continue;
    }

    s.scroll = top;
    s.viewport = screen;
    const tail = bottom - s.frameH;
    s.progress = clamp(-y / max(1, s.height - min(screen, s.frameH)));
    if (s.name === "night")
      s.progress = clamp(
        (-y - max(0, s.frameH - screen)) / max(1, s.height - s.frameH),
      );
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
    visible = true;
  }
  if (redraw) {
    const y = aboutTop - top;
    const f = still() ? 0 : clamp((y + albumOffset) / screen - 0.22);
    const progress = still() ? 0 : clamp(y / screen);
    about.style.setProperty("--dawn", smooth(progress).toFixed(3));
    about.style.setProperty(
      "--haze",
      (still() ? 0 : smooth(progress * 2.4)).toFixed(3),
    );
    about.style.setProperty(
      "--unfold",
      smooth(1.32 - 2.2 * progress).toFixed(3),
    );
    album.style.transform =
      f > 0 ? `translate3d(0,${f * 32}px,0) rotate(${-f * 10}deg)` : "";
  }
  fly(shots, still(), width, screen, density, top);
  redraw = false;
  if (moving || (!frozen && visible)) raf = requestAnimationFrame(draw);
  else last = null;
}
function invalidate(layout = false) {
  readLayout ||= layout;
  redraw = true;
  if (!raf && !document.hidden) raf = requestAnimationFrame(draw);
}
filter.hidden =
  !highlights.length || highlights.length === contributions.length;
filter.addEventListener("click", () => {
  const showHighlights = links === contributions;
  links = showHighlights ? highlights : contributions;
  for (const link of contributions) link.hidden = !links.includes(link);
  summary.textContent = showHighlights
    ? `${links.length} of ${contributions.length} merged PRs`
    : totals;
  filter.querySelector("span").textContent = showHighlights
    ? `Show all ${contributions.length} PRs`
    : "Show highlights";
  hover = null;
  landscape.focus = null;
  invalidate(true);
});
for (const link of contributions) {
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
function resync() {
  last = null;
  if (document.hidden) {
    cancelAnimationFrame(raf);
    raf = 0;
  } else {
    invalidate();
  }
}
document.addEventListener("visibilitychange", resync);
addEventListener("focus", resync);
addEventListener("pageshow", resync);
all("dialog").forEach((el) =>
  el.addEventListener("close", () => invalidate(true)),
);
// Promote only the current chapter and its neighbours. This gives the
// compositor a head start without retaining a page of full-size surfaces.
if ("IntersectionObserver" in window) {
  const nearby = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        target.classList.toggle("near", isIntersecting);
    },
    { rootMargin: "125% 0px" },
  );
  all("main .scene,#about,#archive,#open-source").forEach((el) =>
    nearby.observe(el),
  );
}
const observer = new ResizeObserver(() => invalidate(true));
all("main section,.frame").forEach((el) => observer.observe(el));
document.fonts.ready.then(() => invalidate(true));
// Decode the next plates after first paint. Prime shared sprite caches on
// a small, detached surface, never on the user's active scene or timeline.
const idle =
  window.requestIdleCallback?.bind(window) ?? ((fn) => setTimeout(fn, 48));
async function prepare() {
  const scratch = document.createElement("canvas");
  scratch.width = 320;
  scratch.height = 200;
  const c = scratch.getContext("2d", { willReadFrequently: true });
  for (const s of shots) {
    await new Promise((resolve) => idle(resolve, { timeout: 900 }));
    if (s.img) await s.img.decode().catch(() => {});
    if (s.name === "tree" && s.img.naturalWidth) water(s);
    if (!s.visible && ["coast", "orders", "sky", "night"].includes(s.name)) {
      c.save();
      c.scale(320 / s.w, 200 / s.h);
      art[s.name]({
        ...s,
        c,
        entry: 0,
        exit: 0,
        progress: 0,
        selected: -1,
        group: null,
        dt: 0,
        frozen: true,
      });
      c.restore();
    }
  }
  scratch.width = 1;
}
invalidate(true);
requestAnimationFrame(() => idle(prepare));
document.body.classList.add("ready");
