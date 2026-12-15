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
  const reveal = new IntersectionObserver((entries) => {
    // Only stagger siblings that actually arrived together.
    const counts = new Map();
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      const group = target.parentElement;
      const i = counts.get(group) || 0;
      if (i) target.style.setProperty("--delay", Math.min(i, 4) * 46 + "ms");
      counts.set(group, i + 1);
      target.classList.add("in");
      reveal.unobserve(target);
    }
  });

  const works = [
    {
      id: "relay",
      name: "Relay",
      desc: "Webhook delivery",
      date: "Dec 2026 – Present",
      repo: "Relay",
      stack: "Go · PostgreSQL · Docker · OpenTelemetry · Prometheus",
      intro:
        "I’m building a self-hosted webhook engine. If a worker crashes mid-delivery, another worker can take over when the lease expires.",
      notes:
        "I save the event and its delivery jobs in one transaction. An idempotency key catches repeat submissions. Workers retry with exponential backoff and jitter.",
      testing:
        "Hierarchical fair scheduling, distributed concurrency limits and backpressure stop a failing endpoint from blocking others. I test recovery by injecting failures into a multi-merchant payment simulator with a transactional outbox and duplicate detection.",
      demo: "Simulate a retry",
    },
    {
      id: "zaraba",
      name: "Zaraba",
      desc: "Crypto exchange",
      date: "Jan – Mar 2026",
      live: "https://zaraba.onrender.com/",
      stack: "Go · gRPC · Protobuf · Templ",
      intro:
        "A real-time exchange with wallets and an order book. The matching engine handled over 6 million matches per second on its core benchmark, at 163 ns per operation.",
      notes:
        "Fixed-point arithmetic keeps rounding errors out of trades. With 50 concurrent clients in ghz, the gRPC API sustained 23,000 requests per second at under 4 ms p99. In order book snapshot benchmarks, Protobuf encoded 2.2× faster and decoded 8× faster than JSON.",
      demo: "Send a trade",
    },
    {
      id: "jobradar",
      name: "JobRadar",
      desc: "Job discovery",
      date: "May 2026",
      stack: "Python · SQLite · AWS EC2 · Telegram API",
      intro:
        "I got tired of checking the same job boards every morning. JobRadar checks 10+ sources, filters out roughly 90% of listings before AI scoring and sends the matches to Telegram.",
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
      name: "Sentinel-Proxy",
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
      name: "CipherBin",
      desc: "Snippet sharing",
      repo: "CipherBin",
      live: "https://cipherbin.onrender.com/",
      stack: "Go · Chi · Templ · PostgreSQL",
      intro:
        "A small application for sharing text and code snippets, built around session authentication, input sanitization and prepared SQL statements.",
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
  let active = -1;
  const buttons = works.map((w, i) => {
    const b = document.createElement("button");
    b.className = "work-link";
    b.setAttribute("aria-haspopup", "dialog");
    b.innerHTML =
      '<span class="serial">0' +
      (i + 1) +
      '</span><span class="work-info"><span class="work-name">' +
      w.name +
      "</span><span class='work-kind'>" +
      w.desc +
      "</span></span>" +
      arrow;
    b.onpointermove = (e) => {
      if (
        active !== i &&
        e.pointerType !== "touch" &&
        (e.movementX || e.movementY)
      )
        choose(i);
    };
    b.onfocus = () => choose(i);
    b.onclick = () => {
      choose(i);
      details(w);
    };
    $("#projects").append(b);
    return b;
  });
  $$(
    ".title, .job, .pr, #skills dl > div, .background article, .album, #about .copy > :not(.title), .work-link, .preview-bar, .stage .hand, #hello, .reach",
  ).forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
  });
  function choose(i) {
    if (active === i) return;
    active = i;
    window.projectIndex = i;
    buttons.forEach((b, j) => b.classList.toggle("active", i === j));
    const w = works[active];
    document.body.dataset.project = w.id;
    $("#computer").setAttribute("aria-label", "Open " + w.name + " project");
    $("#caption").innerHTML =
      '<div class="caption-copy"><strong>' +
      w.name +
      "</strong><span>" +
      w.stack +
      "</span></div>";
    window.dispatchEvent(new CustomEvent("selectproject", { detail: i }));
  }
  choose(0);
  $("#step-back").onclick = () =>
    choose((active + works.length - 1) % works.length);
  $("#step-next").onclick = () => choose((active + 1) % works.length);
  $("#computer").onclick = () => details(works[active]);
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
    jobradar: [
      "Listings collected",
      "Duplicates removed",
      "Roles filtered",
      "Matches scored",
      "Notification sent",
    ],
  };
  let timer;
  function details(w) {
    const steps = trace[w.id];
    $(".label", sheet).innerHTML =
      w.desc + (w.date ? `<span>${w.date}</span>` : "");
    $("article", sheet).innerHTML = `
 <div class="project-heading">
 <h2 id="project-title">${w.name}</h2>
 <div class="actions">${source(w)} ${w.live ? url(w.live, "Live version") : ""}</div>
 </div>
 <p class="lead">${w.intro}</p>
 ${
   steps
     ? `<div class="simulation">
 <div class="actions"><button id="play" class="btn"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6 4v16l14-8z"/></svg>${w.demo}</button><output aria-live="polite">Local simulation</output></div>
 <ol>${steps.map((s) => "<li>" + s + "</li>").join("")}</ol>
 </div>`
     : ""
 }
 <p>${w.notes}</p>
 ${w.testing ? `<p>${w.testing}</p>` : ""}
 ${w.extra || ""}
 ${w.articles ? `<div class="articles">${w.articles.map(([slug, text]) => url("https://rohitroy.hashnode.dev/" + slug, text)).join("")}</div>` : ""}
 <div class="stack">${w.stack}</div>`;
    sheet.showModal();
    $("article", sheet).scrollTop = 0;
    if (steps)
      $("#play").onclick = () => {
        const button = $("#play");
        button.disabled = true;
        const items = $$("li", sheet);
        let tick = 0;
        function advance() {
          items.forEach((item, i) => {
            item.classList.toggle("visited", i <= tick);
            if (i === tick) item.setAttribute("aria-current", "step");
            else item.removeAttribute("aria-current");
          });
          $("output", sheet).textContent = steps[tick++];
          if (tick === steps.length) {
            clearInterval(timer);
            button.disabled = false;
          }
        }
        timer = setInterval(advance, 720);
        advance();
      };
    if (w.id === "sentinel") {
      const range = $("#threat-rate"),
        canvas = $("#sentinel-canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = 920;
      canvas.height = 240;
      function paint() {
        const rate = Number(range.value);
        $("#threat-value").textContent = rate + "%";
        ctx.clearRect(0, 0, 920, 240);
        for (let i = 0; i < 100; i++) {
          ctx.fillStyle = (i * 37) % 100 < rate ? "#ff9853" : "#9deddf";
          ctx.fillRect((i % 20) * 46, Math.floor(i / 20) * 46, 36, 36);
        }
      }
      range.oninput = paint;
      paint();
    }
  }
  sheet.onclose = () => clearInterval(timer);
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
      buttons[(active + d + works.length) % works.length].focus({
        preventScroll: true,
      });
    }
  });
  function route() {
    const hash = location.hash.slice(1);
    const i = works.findIndex((w) => hash === "project-" + w.id);
    if (i >= 0) {
      $("#work").scrollIntoView();
      choose(i);
      details(works[i]);
    }
    if (hash === "projects") $("#work").scrollIntoView();
    if (hash === "internship") $("#experience").scrollIntoView();
  }
  window.addEventListener("hashchange", route);
  route();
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
