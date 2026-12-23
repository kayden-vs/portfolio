(() => {
  "use strict";
  const $ = (q, p = document) => p.querySelector(q),
    $$ = (q, p = document) => [...p.querySelectorAll(q)];
  const root = document.documentElement;
  const sections = $$("main section");
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  try {
    paused = localStorage.getItem("portfolio-motion") === "off";
  } catch {}
  function updateMotion() {
    const off = system.matches || paused;
    root.classList.toggle("still", off);
    $("#motion").hidden = system.matches;
    $("#motion").setAttribute("aria-pressed", String(off));
    const label = off ? "Play motion" : "Pause motion";
    $("#motion").setAttribute("aria-label", label);
    $("#motion").title = label;
    $("#motion span").textContent = label;
    $("#motion path").setAttribute(
      "d",
      off ? "M7 4l12 8-12 8Z" : "M8 5v14M16 5v14",
    );
    window.dispatchEvent(new Event("motionchange"));
  }
  $("#motion").onclick = () => {
    paused = !paused;
    try {
      localStorage.setItem("portfolio-motion", paused ? "off" : "on");
    } catch {}
    updateMotion();
  };
  system.addEventListener("change", updateMotion);
  updateMotion();
  const menu = $("#menu");
  function toggle(open) {
    if (menu.getAttribute("aria-expanded") === String(open)) return;
    menu.setAttribute("aria-expanded", open);
    $("header").classList.toggle("expanded", open);
    if (open) $("nav a").focus({ preventScroll: true });
  }
  menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) toggle(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!$("header").contains(e.target)) toggle(false);
  });

  let current = -1,
    last = 0,
    starts = [];
  const header = $("header"),
    navLinks = $$("nav a");
  function track() {
    const top = window.scrollY;
    const next = Math.max(
      0,
      starts.findLastIndex((start) => start <= top + innerHeight * 0.45),
    );
    header.classList.toggle("floating", top > 24);
    // Accumulate small trackpad deltas and ignore changes of direction
    // caused by a single pixel at the end of a gesture.
    if (top < innerHeight * 0.26 || last - top > 8) {
      header.classList.remove("away");
      last = top;
    } else if (top - last > 8 && !header.classList.contains("expanded")) {
      header.classList.add("away");
      last = top;
    }
    if (current === next) return;
    current = next;
    const id = sections[current].id;
    for (const a of navLinks) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
    document.body.dataset.page = id;
  }
  function measure() {
    starts = sections.map((s) => s.getBoundingClientRect().top + scrollY);
    track();
  }
  const layout = new ResizeObserver(measure);
  sections.forEach((section) => layout.observe(section));
  addEventListener("scroll", track, { passive: true });
  addEventListener("resize", measure);
  measure();
  const works = [
    {
      id: "relay",
      story:
        "Relay saves each event and its delivery jobs in one transaction. When a worker’s lease expires, another worker takes over. I tested retries with a payment simulator that catches duplicates.",
      name: "Relay",
      summary:
        "I built Relay to keep delivering webhooks when a worker crashes.",
      desc: "Self-hosted webhook delivery",
      date: "Dec 2026 – Present",
      repo: "Relay",
      stack: "Go · PostgreSQL · Docker · OpenTelemetry · Prometheus",
      intro:
        "Each worker gets a time-limited lease on a delivery. If it crashes, another worker can claim the job when the lease expires.",
      notes:
        "I save the event and its delivery jobs in one transaction. An idempotency key catches repeat submissions. Workers retry with exponential backoff and jitter.",
      testing:
        "Hierarchical fair scheduling, distributed concurrency limits and backpressure keep a failing endpoint from blocking other merchants. I test recovery in a payment simulator with a transactional outbox and duplicate detection.",
      demo: "Simulate a retry",
    },
    {
      id: "zaraba",
      story:
        "I used fixed-point arithmetic to keep rounding errors out of trades. With 50 concurrent clients, the gRPC API sustained 23,000 requests per second with p99 latency under 4 ms.",
      name: "Zaraba",
      summary:
        "Zaraba runs a live order book. In a benchmark, its engine handled over 6 million matches per second.",
      desc: "Crypto exchange",
      date: "Jan – Mar 2026",
      live: "https://zaraba.onrender.com/",
      stack: "Go · gRPC · Protobuf · Templ",
      intro:
        "How fast could I match two orders? In a benchmark of the matching engine alone, a match took 163 nanoseconds.",
      notes:
        "Fixed-point arithmetic keeps rounding errors out of trades. With 50 concurrent clients in ghz, the gRPC API sustained 23,000 requests per second at under 4 ms p99. In order book snapshot benchmarks, Protobuf encoded 2.2× faster and decoded 8× faster than JSON.",
      demo: "Send a trade",
    },
    {
      id: "jobradar",
      story:
        "I filter out roughly 90% of listings before scoring them. Starting the EC2 instance only for searches cut compute costs by 99% compared with running it all day.",
      name: "JobRadar",
      summary:
        "I got tired of checking job boards every morning. JobRadar searches 10+ sources and sends my matches to Telegram.",
      desc: "Job discovery",
      date: "May 2026",
      stack: "Python · SQLite · AWS EC2 · Telegram API",
      intro:
        "I filter out roughly 90% of listings before sending any to the AI scorer. Only the best matches reach my Telegram inbox.",
      notes:
        "SQLite tracks listings across runs. Scheduling the EC2 instance to start for a search and shut down afterwards cut compute costs by 99% compared with leaving it on all day.",
      articles: [
        [
          "i-tested-12-job-search-tools-they-all-failed-the-same-way",
          "Why I built my own job search",
        ],
        [
          "how-i-run-an-ai-powered-job-pipeline-every-day-for-almost-nothing",
          "Running the pipeline on a budget",
        ],
      ],
      demo: "Find a match",
    },
    {
      id: "sentinel",
      story:
        "Redis keeps a short history of the traffic. I stream requests over gRPC and adjust the detection threshold to reduce false positives.",
      name: "Sentinel-Proxy",
      summary:
        "Sentinel flags patterns in a stream of requests that look harmless on their own.",
      desc: "Traffic inspection",
      repo: "sentinel-proxy",
      stack: "Go · gRPC · Redis",
      intro:
        "A proxy that inspects streams of requests. Redis keeps a short history so the proxy can spot patterns that a single request would miss.",
      notes:
        "I use gRPC streams for continuous inspection and adaptive thresholds to reduce false positives. Adjust the share of suspicious requests to see the filter in action.",
      extra: `<label for="threat-rate">Simulated threat rate <output id="threat-value">18%</output></label>
  <input id="threat-rate" type="range" min="0" max="80" value="18">
  <canvas id="sentinel-canvas" aria-label="Simulated traffic with suspicious packets in orange"></canvas>`,
    },
    {
      id: "cipherbin",
      story:
        "Before storing a snippet, I check the session, sanitize the input and use a prepared SQL statement. Separate handlers let me change the page without touching the storage layer.",
      name: "CipherBin",
      summary:
        "CipherBin lets you save and share snippets of code or plain text.",
      desc: "Snippet sharing",
      repo: "CipherBin",
      demo: "Share a snippet",
      live: "https://cipherbin.onrender.com/",
      stack: "Go · Chi · Templ · PostgreSQL",
      intro:
        "CipherBin checks the session and sanitizes the input before saving a snippet with a prepared SQL statement.",
      notes:
        "I kept the HTTP handlers, rendering and database access separate so changes to how a snippet looks don’t affect how it’s stored.",
    },
  ];
  const arrow = '<svg aria-hidden="true" class="up"><use href="#arrow"/></svg>';
  const url = (href, text) =>
    `<a class="text-link" target="_blank" rel="noopener" href="${href}">${text} ${arrow}</a>`;
  const source = (w) =>
    url("https://github.com/kayden-vs/" + (w.repo || w.id), "GitHub");

  const sheet = $("#project");
  const trace = {
    relay: [
      "Event stored",
      "Worker claims lease",
      "Worker interrupted",
      "Lease expires",
      "Retry delivered",
    ],
    zaraba: [
      "Order received",
      "Balance checked",
      "Order matched",
      "Trade settled",
    ],
    cipherbin: [
      "Session checked",
      "Input sanitized",
      "Snippet saved",
      "Ready to share",
    ],
    jobradar: [
      "Listings collected",
      "Duplicates removed",
      "Roles filtered",
      "Matches scored",
      "Notification sent",
    ],
  };
  const summaries = [
    "Webhook delivery that survives a worker crash.",
    "A live order book built in Go. Over 6 million matches per second in benchmarks.",
    "I built a job search that scans 10+ sources and sends the matches to Telegram.",
  ];
  const scenes = ["coast", "orders", "sky"];
  const cases = works.map((w, i) => {
    const row = document.createElement("article");
    row.id = "case-" + w.id;
    if (i < 3) {
      row.className = "scene case" + (i === 2 ? "" : " dark");
      const next = works[i + 1];
      row.innerHTML = `<div class="frame">
      <div class="land" data-art="${scenes[i]}" aria-hidden="true"></div>
      <div class="copy">
      <h2>${w.name}</h2>
      <div class="summary"><p>${summaries[i]}</p><p>${w.id === "zaraba" ? "Ivory lanterns are bids. Amber lanterns are asks. Try lowering the bid to see what happens when the prices don’t meet." : w.story}</p></div>
      <div class="sources">
        <button class="details text-link" aria-haspopup="dialog">${w.demo} ${arrow}</button>
        ${source(w)}${w.live ? url(w.live, "Live site") : ""}
      </div></div>
      <div class="strip"><span>${w.stack}</span>
      <a href="#${i < 2 ? "case-" + next.id : "open-source"}">${i < 2 ? next.name : "Open source"} <svg class="down"><use href="#arrow"/></svg></a></div>
      </div>`;
      $("#work").append(row);
    } else {
      row.innerHTML = `<button class="details" aria-haspopup="dialog"><strong>${w.name}</strong><span>${w.desc}</span><span>${w.stack}</span>${arrow}</button><p>${w.summary}</p>`;
      $("#older").append(row);
    }
    $(".details", row).onclick = () => details(w);
    return row;
  });
  function jumpTo(i, animate = true) {
    if (
      animate &&
      !window.dispatchEvent(
        new CustomEvent("seekproject", { detail: cases[i], cancelable: true }),
      )
    )
      return;
    cases[i].scrollIntoView({ block: "start", behavior: "instant" });
  }
  let playback;
  function simulation(steps, id) {
    const play = $("#play"),
      items = $$("li", sheet),
      last = steps.length - 1;
    const icon = $("path", play),
      title = $("span", play);
    let current = -1,
      position = 0;
    const bid = $("#bid-price", sheet);
    let waiting = false;
    if (bid) {
      bid.onchange = () => {
        stop();
        waiting = bid.value === "99";
        steps = waiting
          ? ["Order received", "Balance checked", "No match", "Bid queued"]
          : trace.zaraba;
        items.forEach((item, i) => {
          const step = $("button", item);
          step.textContent = step.title = steps[i];
          step.setAttribute("aria-label", i + 1 + ". " + steps[i]);
        });
        current = -1;
        show(steps.length);
        if (root.classList.contains("still")) stop();
        else play.click();
      };
    }
    function show(progress) {
      position = progress;
      window.dispatchEvent(
        new CustomEvent("projectdemo", {
          detail: { id, p: position, waiting },
        }),
      );
      const index = Math.min(last, Math.floor(progress));
      $("#meter").style.transform =
        "scaleX(" + Math.min(1, progress / steps.length) + ")";
      if (index === current) return;

      current = index;
      items.forEach((item, j) => {
        item.classList.toggle("visited", j <= index);
        if (index === j) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      $("output", sheet).textContent = steps[index];
    }
    function stop() {
      cancelAnimationFrame(playback);
      playback = null;
      title.textContent = position >= steps.length ? "Replay" : "Resume";
      icon.setAttribute("d", "M6 4v16l14-8z");
    }
    items.forEach((item, i) => {
      $("button", item).onclick = () => {
        // Land at the end of this step, just before the next event.
        current = -1;
        show(i === last ? steps.length : i + 0.999);
        stop();
      };
    });
    play.onclick = () => {
      if (playback) return stop();
      if (position >= steps.length) position = 0;
      icon.setAttribute("d", "M5 4v16h5V4zM14 4v16h5V4z");
      title.textContent = "Pause";
      let lastFrame = performance.now();
      function advance(now) {
        if (!sheet.open) return;
        // A backgrounded tab can skip minutes of animation callbacks.
        // Continue the simulation from the step the visitor actually saw.
        const elapsed = Math.max(0, now - lastFrame);
        lastFrame = now;
        show(Math.min(steps.length, position + Math.min(elapsed, 70) / 900));
        if (position < steps.length) playback = requestAnimationFrame(advance);
        else stop();
      }
      advance(performance.now());
    };
  }
  function traffic() {
    const range = $("#threat-rate"),
      canvas = $("#sentinel-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = 920;
    canvas.height = 144;
    function paint() {
      const rate = Number(range.value);
      $("#threat-value").textContent = rate + "%";
      ctx.clearRect(0, 0, 920, 144);
      for (let i = 0; i < 100; i++) {
        ctx.fillStyle = (i * 37) % 100 < rate ? "#ff724f" : "#8fefc1";
        ctx.fillRect((i % 25) * 37, Math.floor(i / 25) * 37, 29, 29);
      }
    }
    range.oninput = paint;
    paint();
  }
  function details(w) {
    sheet.dataset.project = w.id;
    const steps = w.extra ? null : trace[w.id];
    const controls = steps
      ? `
      ${w.id === "zaraba" ? `<div class="quote"><label>Bid <select id="bid-price" aria-label="Simulated bid price"><option value="100">100.00</option><option value="99">99.00</option></select></label><span>Best ask 100.00</span></div>` : ""}
      <canvas width="1120" height="160" id="sim-view" aria-hidden="true"></canvas><div class="readout"><output aria-live="polite">Ready to run</output>
      <div class="meter"><i id="meter"></i></div></div>
      <ol aria-label="Simulation steps">${steps.map((step, i) => `<li><button aria-label="${i + 1}. ${step}" title="${step}">${step}</button></li>`).join("")}</ol>
      <button id="play" class="btn">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6 4v16l14-8z"/></svg><span>${w.demo}</span>
      </button>`
      : w.extra;
    $("article", sheet).innerHTML = `
      <div class="project-heading">
        <h2 id="project-title">${w.name}</h2>
        <div class="actions">${source(w)} ${w.live ? url(w.live, "Live version") : ""}</div>
        <p class="lead">${w.intro}</p><p>${w.id === "zaraba" ? "Ivory lanterns are bids. Amber lanterns are asks. Try lowering the bid to see what happens when the prices don’t meet." : w.story}</p>
      </div>
      <div class="simulation">
        <div class="controls">${controls}</div>
      </div>
      <div class="engineering">
        <p>${w.notes}</p>
        ${w.testing ? `<p>${w.testing}</p>` : ""}
        ${w.articles ? `<div class="articles">${w.articles.map(([slug, text]) => url("https://rohitroy.hashnode.dev/" + slug, text)).join("")}</div>` : ""}
        <div class="stack">${w.stack}</div>
      </div>`;
    sheet.showModal();
    $("article", sheet).scrollTop = 0;
    if (steps) {
      simulation(steps, w.id);
      if (!root.classList.contains("still")) $("#play").click();
      else
        window.dispatchEvent(
          new CustomEvent("projectdemo", { detail: { id: w.id, p: 1 } }),
        );
    } else traffic();
  }
  sheet.onclose = () => {
    cancelAnimationFrame(playback);
    playback = null;
  };
  $$("[data-panel]").forEach(
    (b) =>
      (b.onclick = () => document.getElementById(b.dataset.panel).showModal()),
  );
  $$("dialog").forEach((d) => {
    $(".dismiss", d).onclick = () => d.close();
    d.addEventListener("click", (e) => {
      if (e.target === d && e.clientX !== 0) {
        const { left, right, top, bottom } = d.getBoundingClientRect();
        if (
          e.clientX < left ||
          e.clientX > right ||
          e.clientY < top ||
          e.clientY > bottom
        )
          d.close();
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if ($("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape" && $("header.expanded")) {
      toggle(false);
      menu.focus();
    }
    if (current === 1 && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
      const d = e.key === "ArrowRight" ? 1 : -1;
      const active = cases
        .slice(0, 3)
        .findLastIndex(
          (row) => row.getBoundingClientRect().top <= innerHeight * 0.5,
        );
      const next = (active + d + 3) % 3;
      jumpTo(next);
      if (document.activeElement.closest(".case"))
        $(".details", cases[next]).focus({ preventScroll: true });
    }
  });
  function route() {
    const hash = location.hash.slice(1);
    const i = works.findIndex((w) => hash === "project-" + w.id);
    if (i >= 0) {
      jumpTo(i, false);
      details(works[i]);
    }
    if (hash === "projects") $("#work").scrollIntoView();
    if (hash === "internship") $("#experience").scrollIntoView();
  }
  window.addEventListener("hashchange", route);
  if (document.readyState === "complete") route();
  else addEventListener("DOMContentLoaded", route, { once: true });
  measure();
  let timeout;
  function toast(text) {
    const note = $("#toast");
    note.textContent = text;
    note.classList.add("visible");
    clearTimeout(timeout);
    timeout = setTimeout(() => note.classList.remove("visible"), 3000);
  }
  $(".copy-email").onclick = async () => {
    const address = $(".email a").textContent;
    try {
      await navigator.clipboard.writeText(address);
      toast("Email copied");
    } catch {
      toast(address);
    }
  };
  $("#contact-form").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      button = $("button", form),
      feedback = $("#contact-feedback");
    if (button.disabled || !form.reportValidity()) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    button.disabled = true;
    button.textContent = "Sending…";
    feedback.textContent = "";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw Error();
      form.reset();
      window.dispatchEvent(new Event("messageaccepted"));
      feedback.textContent = "Message sent. Thanks for reaching out.";
    } catch {
      feedback.textContent =
        "Couldn’t confirm delivery. Please email connect.rohitroy@gmail.com directly.";
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = "Send message";
    }
  };
})();
