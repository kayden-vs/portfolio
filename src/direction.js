import { makeLead } from "./lead";

const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const unit = (x) => Math.max(0, Math.min(1, x));
function smooth(x) {
  x = unit(x);
  return x * x * (3 - 2 * x);
}

// All positions are document coordinates before any camera transforms.
// Only rebuild this map on a layout change, never during a wheel gesture.
function bounds(el) {
  let x = 0,
    y = 0;
  for (let p = el; p; p = p.offsetParent) {
    x += p.offsetLeft;
    y += p.offsetTop;
  }
  const w = el.offsetWidth,
    h = el.offsetHeight;
  return { el, x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
}
export function direct(stages) {
  const clock = $("#clock");
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
  const tick = () => (clock.textContent = time.format(new Date()));
  tick();
  setInterval(tick, 30000);
  const lead = makeLead($("#lead"));
  const motion = { skill: null };
  const socials = $("#home .socials"),
    scrollLink = $("#home .scroll");
  const word = $("h1"),
    portrait = $("#avatar"),
    intro = $(".intro");
  const links = all(".work-link"),
    track = $(".ticket span"),
    counter = $(".ticket b");
  const text = all(".split h2,#open-source h2");
  const rows = all(".case").map((el, i) => ({
    el,
    stage: stages.get(el.querySelector(".stage").id),
    art: el.querySelector(".instrument"),
    title: el.querySelector("h3"),
    steps: [...el.querySelectorAll(".sequence span")],
    anchor: links[i],
  }));
  let height,
    home,
    experience,
    badge,
    skills,
    notes,
    oss,
    entries,
    album,
    contact,
    compact;
  let lastCase = -1,
    lastRepo = -1,
    pulls;
  function measure() {
    height = innerHeight;
    compact = matchMedia("(max-width:760px),(max-aspect-ratio:4/5)").matches;
    home = bounds($("#home"));
    experience = bounds($("#experience"));
    badge = bounds($("#badge"));
    skills = all("#skills dl>div").map(bounds);
    notes = text.map(bounds);
    oss = bounds($(".merges"));
    entries = all(".merges article").map(bounds);
    pulls = all(".merges .pr").map((el) => ({
      ...bounds(el),
      number: el.querySelector("span").textContent.trim(),
    }));
    album = bounds($(".album"));
    contact = bounds($("#contact"));
    rows.forEach((row) => {
      row.box = bounds(row.el);
      row.hub = bounds(row.art);
    });
    lead?.layout({
      home,
      rows,
      contact,
      compact,
      badge,
      keys: bounds($("#keys")),
      avatar: bounds(portrait),
    });
    paint();
  }
  function paint() {
    const y = scrollY,
      center = y + height * 0.5;
    const still = document.documentElement.classList.contains("still");
    const amount = still ? 0 : 1;
    if (!still) lead?.draw(y);
    const leave = smooth(y / home.h) * amount;
    word.style.transform = `translateY(${leave * 36}%) scale(${1 + leave * 0.28})`;
    word.style.opacity = 1 - smooth(leave * 1.6);
    portrait.style.scale = 1 + 0.56 * leave;
    portrait.style.translate = `${-leave * 8}vw ${leave * 24}%`;
    intro.style.translate = `0 ${-leave * 34}%`;
    intro.style.opacity = 1 - smooth(leave * 2.8);
    socials.style.opacity = scrollLink.style.opacity = 1 - smooth(leave * 5);
    home.el.style.setProperty("--lip", Math.sin(leave * Math.PI));

    experience.el.style.setProperty(
      "--arch",
      amount * smooth((experience.y - y) / height) * 14 + "svh",
    );

    let nearest = 0;
    rows.forEach(({ box, hub, art, stage, anchor, title, steps }, i) => {
      if (Math.abs(box.cy - center) < Math.abs(rows[nearest].box.cy - center))
        nearest = i;
      const travel = (center - hub.cy - (compact ? 0.2 : 0) * height) / height;
      const position = unit(0.5 + travel / (compact ? 0.54 : 0.79));
      const step = position * steps.length;
      const f = Math.min(steps.length - 1, Math.floor(step));
      anchor.style.setProperty("--fill", position);
      if (Math.abs(travel) > 1.55 && !still) return;
      const a = amount * Math.max(-1, Math.min(1, travel * 1.4));
      const side = i % 2 ? -1 : 1;
      stage.cue = { step: i === 3 ? position * 0.8 : step, travel: side * a };
      // The camera overtakes each instrument. The next one arrives on
      // the opposite shoulder of the same curve.
      const drift = compact ? 0 : Math.sin(a * Math.PI) * 0.075;
      art.style.transform = `translate3d(${side * a * a * (compact ? 6 : 14)}%,${height * drift}px,0) scale(${1 - 0.18 * a * a})`;
      const bend = a * a * a;
      title.style.transform = `perspective(800px) translate3d(0,${-bend * 19}%,0) rotateX(${bend * 16}deg) rotateY(${side * bend * 4}deg)`;
      steps.forEach((s, k) => {
        s.classList.toggle("now", f === k);
        s.classList.toggle("done", k < f);
      });
    });
    if (lastCase !== nearest) {
      lastCase = nearest;
      window.dispatchEvent(new CustomEvent("exhibit", { detail: nearest }));
    }
    // The pass rolls over as its bottom edge moves through the screen.
    const turn = smooth(((center - badge.cy) / height - 0.03) / 0.21) * amount;
    stages.get("badge").cue = turn;
    let key = null;
    skills.forEach(({ cy }, i) => {
      const d = (cy - center) / height;
      if (
        amount &&
        Math.abs(d) < 0.12 &&
        (key === null ||
          Math.abs(cy - center) < Math.abs(skills[key].cy - center))
      )
        key = i;
    });
    skills.forEach(({ el }, i) => el.classList.toggle("playing", i === key));
    motion.skill = key;
    notes.forEach(({ el, cy }) => {
      const f = amount * smooth(((cy - center) / height - 0.19) / 0.52);
      el.style.transform = `perspective(1000px) translateY(${f * 16}px) rotateX(${f * 16}deg)`;
    });
    const progress = unit((center - oss.y) / oss.h);
    const focused = pulls.reduce((a, b) =>
      Math.abs(a.cy - center) < Math.abs(b.cy - center) ? a : b,
    );
    stages.get("merge").cue = {
      progress: progress * 3,
      number: focused.number,
    };
    const current = entries.findIndex(({ el }) => el.contains(focused.el));
    if (current !== lastRepo) {
      lastRepo = current;
      entries.forEach(({ el }, i) =>
        el.classList.toggle("reading", i === current),
      );
      track.textContent = entries[current].el.querySelector("h3").textContent;
      counter.textContent =
        String(current + 1).padStart(2, "0") + " / " + entries.length;
    }
    const lift = smooth(((album.cy - center) / height) * 1.55) * amount;
    album.el.style.transform = `perspective(1000px) rotateY(${lift * -41}deg) rotateZ(${lift * 22}deg) translateY(${lift * 21}%)`;
    const arrive = amount * smooth((contact.y - y) / height);
    $("#hello").style.transform =
      `translateY(${arrive * 35}%) scale(${1 - arrive * 0.34})`;
    $("#headset").style.scale = 1 + arrive * 0.46;
  }
  new ResizeObserver(measure).observe($("main"));
  addEventListener("resize", measure);
  addEventListener("motionchange", measure);
  addEventListener("scroll", paint, { passive: true });
  document.fonts.ready.then(measure);
  measure();
  return motion;
}
