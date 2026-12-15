(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  function localTime() {
    $("#time").textContent = clock.format(new Date()) + " IST";
  }
  localTime();
  setInterval(localTime, 1000);

  const menu = $(".menu");
  function closeMenu() {
    menu.setAttribute("aria-expanded", "false");
    $(".header").classList.remove("expanded");
  }
  menu.addEventListener("click", () => {
    if (menu.getAttribute("aria-expanded") === "true") closeMenu();
    else {
      menu.setAttribute("aria-expanded", "true");
      $(".header").classList.add("expanded");
      $("nav a").focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $(".header.expanded")) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".menu")) closeMenu();
  });
  $(".header").addEventListener("focusout", (e) => {
    if (!$(".header").contains(e.relatedTarget)) closeMenu();
  });
  const works = $$(".work");
  function showProject(project, toggle = false) {
    const collapse =
      toggle && $(".choose", project).getAttribute("aria-expanded") === "true";
    for (const item of works) {
      const selected = item === project;
      $(".choose", item).setAttribute("aria-expanded", selected && !collapse);
      $(".work-body", item).inert = !selected || collapse;
      $(".work-art", item).setAttribute("aria-hidden", !selected);
      item.classList.toggle("last-print", selected && collapse);
    }
    // Aim at the final heading position. The previously open row may still
    // occupy most of the viewport while the two height transitions run.
    if (!toggle || (innerWidth <= 760 && !collapse)) {
      const top = $(".works").getBoundingClientRect().top + scrollY;
      const preceding = works.slice(0, works.indexOf(project));
      const offset = preceding.reduce(
        (height, row) => height + $("h3", row).offsetHeight + 1,
        0,
      );
      window.scrollTo({
        top: top + offset - (innerWidth <= 760 ? 20 : innerHeight * 0.26),
      });
    }
  }
  for (const project of works) {
    $(".choose", project).addEventListener("click", () =>
      showProject(project, true),
    );
    $("[data-notes]", project).addEventListener("click", () =>
      $("dialog", project).showModal(),
    );
  }
  function followProjectLink() {
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches(".work"))
      requestAnimationFrame(() => showProject(section));
    if (section?.id === "skills") section.open = true;
  }
  followProjectLink();
  addEventListener("hashchange", followProjectLink);
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#project-"]');
    if (link && link.hash === location.hash) {
      event.preventDefault();
      followProjectLink();
    }
  });

  $("#write").addEventListener("click", () => $("#message").showModal());
  $$(".dismiss").forEach((button) => {
    const sheet = button.closest("dialog");
    button.addEventListener("click", () => sheet.close());
    sheet.addEventListener("click", (event) => {
      if (event.target !== sheet) return;
      const { left, top, right, bottom } = sheet.getBoundingClientRect();
      if (
        event.clientX < left ||
        event.clientY < top ||
        event.clientX > right ||
        event.clientY > bottom
      )
        sheet.close();
    });
  });
  const sequences = {
    "relay-play": [
      "Event saved",
      "Delivery failed",
      "Lease expired",
      "Retry scheduled",
      "Retry delivered once",
    ],
    "trade-play": [
      "Order received",
      "Wallet checked",
      "Order matched",
      "Trade settled",
    ],
    "radar-play": [
      "Collecting listings",
      "Removing duplicates",
      "Filtering by role",
      "Scoring candidates",
      "Match sent to Telegram",
    ],
  };
  for (const [id, steps] of Object.entries(sequences)) {
    const button = document.getElementById(id);
    const trace = document.createElement("ol");
    trace.className = "trace";
    trace.setAttribute("aria-label", "Simulation steps");
    for (const step of steps) {
      const item = document.createElement("li");
      item.textContent = step;
      trace.append(item);
    }
    button.parentElement.before(trace);
    const status = button.nextElementSibling;
    let timer;
    function stop() {
      clearInterval(timer);
      button.disabled = false;
    }
    button.closest("dialog").addEventListener("close", () => {
      stop();
      trace.removeAttribute("data-running");
      status.textContent = "Local simulation";
    });
    button.addEventListener("click", () => {
      button.disabled = true;
      trace.dataset.running = "true";
      let index = 0;
      function advance() {
        for (const [i, item] of [...trace.children].entries()) {
          item.classList.toggle("visited", i <= index);
          item.classList.toggle("current", i === index);
        }
        status.textContent = steps[index++];
        if (index === steps.length) {
          stop();
          react("celebrate", steps.at(-1));
        }
      }
      timer = setInterval(advance, 800);
      advance();
    });
  }
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let manuallyPaused = false;
  try {
    manuallyPaused = localStorage.getItem("portfolio-motion") === "off";
  } catch {
    /* Storage can be unavailable in private contexts. */
  }
  const motionAllowed = () => !media.matches && !manuallyPaused;
  const motionButton = $("#motion-toggle");
  let companionReady = false;
  // Local files have an opaque origin; incoming messages still require the exact iframe.
  const companionOrigin = location.protocol === "file:" ? "*" : location.origin;
  let dotFollowing = false,
    dotHidden = true,
    dotBusyUntil = 0,
    dotLastGaze = "",
    dotGazeAt = 0;
  let dotPosition = { x: innerWidth - 126, y: innerHeight - 154 };
  let dotBubbleTimer;
  let chatterEnabled = true;
  try {
    chatterEnabled = localStorage.getItem("portfolio-chatter") !== "off";
  } catch {}
  let lastRemarkAt = -Infinity,
    lastActivityAt = performance.now(),
    sleeping = false;
  let hoverTimer,
    hoverTarget = null;
  const remarkHistory = new Map();
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  let mouse = { x: innerWidth * 0.6, y: innerHeight * 0.4 },
    pointerSeen = false;
  const dotCharacter = $("#dot-character");
  const dotPanel = $("#dot-panel");
  const dotBubble = $("#dot-bubble");
  const dotSpeech = $("#dot-speech");
  function tellCompanion(type, value) {
    if (companionReady)
      $("#companion").contentWindow.postMessage(
        { type, value },
        companionOrigin,
      );
  }
  function updateMotion() {
    document.documentElement.classList.toggle(
      "motion-paused",
      !motionAllowed(),
    );
    motionButton.setAttribute("aria-pressed", String(!motionAllowed()));
    $("span", motionButton).textContent = motionAllowed() ? "on" : "off";
    motionButton.setAttribute(
      "aria-label",
      media.matches
        ? "Motion off, following your system preference"
        : `Turn motion ${manuallyPaused ? "on" : "off"}`,
    );
    tellCompanion("motion", motionAllowed() && !document.hidden && !dotHidden);
    if (!motionAllowed()) dockDot();
  }
  motionButton.addEventListener("click", () => {
    if (media.matches) {
      toast("Motion is off to respect your system preference.");
      return;
    }
    manuallyPaused = !manuallyPaused;
    try {
      localStorage.setItem("portfolio-motion", manuallyPaused ? "off" : "on");
    } catch {
      /* Preference remains available for this visit. */
    }
    updateMotion();
  });
  media.addEventListener("change", updateMotion);
  updateMotion();
  $("#year").textContent = new Date().getFullYear();

  // Kirby watches from a quiet corner; following and chatter are independently controllable.
  function dockPosition() {
    const size = dotCharacter.offsetWidth || 104;
    return {
      x: innerWidth - size - (innerWidth <= 600 ? 16 : 22),
      y: innerHeight - size - 52,
    };
  }
  function paintDot() {
    dotCharacter.style.transform = `translate3d(${dotPosition.x}px, ${dotPosition.y}px, 0)`;
    if (dotBubble.classList.contains("shown")) positionBubble();
  }
  function dockDot(immediate = false) {
    if (immediate || !motionAllowed()) {
      dotPosition = dockPosition();
      paintDot();
    }
    dotCharacter.classList.remove("following");
  }
  function positionBubble() {
    const width = dotBubble.offsetWidth,
      height = dotBubble.offsetHeight;
    const center = dotPosition.x + dotCharacter.offsetWidth / 2;
    const x = Math.max(
      12,
      Math.min(innerWidth - width - 12, center - width + 36),
    );
    const above = dotPosition.y > height + 24;
    const y = above
      ? dotPosition.y - height - 8
      : dotPosition.y + dotCharacter.offsetHeight + 8;
    dotBubble.style.left = `${x}px`;
    dotBubble.style.top = `${Math.max(12, Math.min(innerHeight - height - 12, y))}px`;
    dotBubble.style.setProperty(
      "--tail-x",
      `${Math.max(20, Math.min(width - 20, center - x))}px`,
    );
    dotBubble.classList.toggle("below", !above);
  }
  function dismissSpeech() {
    clearTimeout(dotBubbleTimer);
    dotBubble.classList.remove("shown");
    dotBubble.setAttribute("aria-hidden", "true");
    $("#dot-dismiss").tabIndex = -1;
  }
  function speak(text, duration) {
    if (dotHidden || !dotPanel.hidden || !chatterEnabled || document.hidden)
      return;
    dotSpeech.textContent = text;
    dotBubble.setAttribute("aria-hidden", "false");
    $("#dot-dismiss").tabIndex = 0;
    dotBubble.classList.add("shown");
    positionBubble();
    clearTimeout(dotBubbleTimer);
    dotBubbleTimer = setTimeout(dismissSpeech, duration);
  }
  function react(expression, text) {
    if (dotHidden) return;
    const duration = text
      ? Math.max(4200, Math.min(7200, text.length * 62))
      : 2200;
    sleeping = false;
    dotCharacter.classList.remove("sleeping");
    dotBusyUntil = performance.now() + duration;
    dotLastGaze = "";
    tellCompanion("reaction", { expression, duration });
    if (text) {
      lastRemarkAt = performance.now();
      speak(text, duration);
    }
  }
  function remark(key, expression, text) {
    const now = performance.now();
    if (
      !companionReady ||
      dotHidden ||
      !dotPanel.hidden ||
      document.hidden ||
      now - lastRemarkAt < 6500 ||
      now - (remarkHistory.get(key) ?? -Infinity) < 60000
    )
      return;
    remarkHistory.set(key, now);
    react(expression, text);
  }
  function wakeKirby() {
    lastActivityAt = performance.now();
    if (!sleeping) return;
    sleeping = false;
    dotCharacter.classList.remove("sleeping");
    dismissSpeech();
    react("wink");
  }
  function closeDot() {
    dotPanel.hidden = true;
    $("#dot-launcher").setAttribute("aria-expanded", "false");
  }
  function openDot() {
    if (dotHidden) {
      dotHidden = false;
      const companion = $("#companion");
      if (!companion.hasAttribute("src")) companion.src = companion.dataset.src;
      $("#dot-launcher").hidden = false;
      startLoop();
      dotCharacter.classList.remove("resting");
      updateMotion();
    }
    dotFollowing = false;
    $("#dot-follow").setAttribute("aria-pressed", "false");
    $("#dot-follow").firstChild.textContent = "Follow my cursor ";
    $("#dot-launcher").textContent = "Meet Kirby";
    dockDot();
    dotPanel.hidden = false;
    $("#dot-launcher").setAttribute("aria-expanded", "true");
    dismissSpeech();
    react("happy");
    $("#dot-close").focus({ preventScroll: true });
  }
  $("#dot-launcher").addEventListener("click", () =>
    dotPanel.hidden ? openDot() : closeDot(),
  );
  $("#dot-avatar-hit").addEventListener("click", openDot);
  $$("[data-open-dot]").forEach((button) =>
    button.addEventListener("click", openDot),
  );
  $("#dot-close").addEventListener("click", () => {
    closeDot();
    $("#dot-launcher").focus({ preventScroll: true });
  });
  $("#dot-map").addEventListener("click", () => {
    closeDot();
    selectTab("map");
    $("#system-map").scrollIntoView({
      behavior: motionAllowed() ? "smooth" : "instant",
    });
    $("#map-tab").focus({ preventScroll: true });
    react("thinking", "This is the bit Rohit draws before he writes the code.");
  });
  $("#dot-terminal").addEventListener("click", () => {
    closeDot();
    openTerminal();
    react("wink", "Try “hello”. Or “snack”, if you’re feeling generous.");
  });
  $("#dot-follow").addEventListener("click", () => {
    if (!finePointer.matches) {
      toast(
        "Kirby stays in the corner on touch screens. Tap around to say hello.",
      );
      return;
    }
    if (!motionAllowed()) {
      toast("Cursor following is off while reduced motion is enabled.");
      return;
    }
    dotFollowing = !dotFollowing;
    $("#dot-follow").setAttribute("aria-pressed", String(dotFollowing));
    $("#dot-follow").firstChild.textContent = dotFollowing
      ? "Stay in the corner "
      : "Follow my cursor ";
    $("#dot-launcher").textContent = dotFollowing
      ? "Bring Kirby back"
      : "Meet Kirby";
    closeDot();
    react(
      "happy",
      dotFollowing
        ? "You drive. I’ll provide the commentary."
        : "Corner office. Excellent.",
    );
  });
  $("#dot-hide").addEventListener("click", () => {
    closeDot();
    dotHidden = true;
    dotFollowing = false;
    dotCharacter.classList.add("resting");
    dismissSpeech();
    $("#dot-launcher").hidden = true;
    updateMotion();
    $("[data-open-dot]").focus({ preventScroll: true });
  });
  document.addEventListener("pointerdown", (event) => {
    if (
      !dotPanel.hidden &&
      !event.target.closest(
        "#dot-panel,#dot-launcher,#dot-character,[data-open-dot]",
      )
    )
      closeDot();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dotPanel.hidden) {
      closeDot();
      $("#dot-launcher").focus({ preventScroll: true });
    }
    if (event.key === "Escape") dismissSpeech();
  });
  const remarks = [
    [
      'a[href="resume.pdf"]',
      "resume",
      "proud",
      "One page. Getting it down to one page was the hard part.",
    ],
    [
      "#project-zaraba",
      "zaraba",
      "thinking",
      "Rohit made the matching engine fast. Then benchmarked it. Then did it again.",
    ],
    [
      "#project-sentinel",
      "sentinel",
      "suspicious",
      "I’m watching your cursor. Sentinel has a slightly more useful job.",
    ],
    [
      "#project-jobradar",
      "jobradar",
      "happy",
      "Checking ten job sites every morning got old. So Rohit wrote this.",
    ],
    [
      "#project-cipherbin",
      "cipherbin",
      "wink",
      "Go, Chi and Templ. I checked the label.",
    ],
    [
      ".achievement",
      "achievement",
      "proud",
      "An SOS app, a hackathon, and a runner-up finish. Good use of a weekend.",
    ],
    [
      ".email-link,.contact-arrow,.contact-form-disclosure > summary",
      "contact",
      "love",
      "Have something interesting to build? That’s a very good opening line.",
    ],
    [
      ".copy-email",
      "copy",
      "happy",
      "The address is easier to copy than to remember. Trust me.",
    ],
    [
      "#skills",
      "skills",
      "wink",
      "Go gets the first spot. Rohit arranged this list. Draw your own conclusions.",
    ],
    [
      ".portrait-flip",
      "portrait",
      "curious",
      "That’s Rohit. Tap the photo; he left a note on the back.",
    ],
    [
      'a[href*="github.com/kayden-vs"]',
      "github",
      "proud",
      "The code’s over here. You can check my story.",
    ],
  ];
  function cueFor(target) {
    return remarks.find(([selector]) => target.closest?.(selector));
  }
  function queueRemark(target) {
    if (dotHidden) return;
    const cue = cueFor(target);
    if (cue === hoverTarget) return;
    hoverTarget = cue;
    clearTimeout(hoverTimer);
    if (cue) hoverTimer = setTimeout(() => remark(...cue.slice(1)), 500);
  }
  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      mouse = { x: event.clientX, y: event.clientY };
      pointerSeen = true;
      wakeKirby();
      queueRemark(event.target);
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", (event) => {
    // A lifted finger ends its pointer immediately; it must not cancel the tap's remark.
    if (event.pointerType === "touch") return;
    pointerSeen = false;
    clearTimeout(hoverTimer);
    hoverTarget = null;
    dockDot();
  });
  document.addEventListener("focusin", (event) => {
    wakeKirby();
    queueRemark(event.target);
    if (event.target.matches("#contact-form input,#contact-form textarea"))
      remark(
        "writing",
        "thinking",
        "Take your time. I won’t read over your shoulder.",
      );
  });
  document.addEventListener("keydown", wakeKirby);
  document.addEventListener("pointerdown", wakeKirby, { passive: true });
  document.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType === "touch") queueRemark(event.target);
    },
    { passive: true },
  );
  document.addEventListener("scroll", wakeKirby, { passive: true });
  window.addEventListener("resize", () => dockDot(true), { passive: true });
  finePointer.addEventListener("change", () => {
    if (!finePointer.matches) {
      dotFollowing = false;
      dockDot();
    }
  });
  dockDot(true);
  function updateChatter() {
    $("#dot-quiet").setAttribute("aria-pressed", String(!chatterEnabled));
    $("#dot-quiet").textContent = chatterEnabled
      ? "A little less commentary"
      : "You can talk again";
  }
  updateChatter();
  $("#dot-quiet").addEventListener("click", () => {
    chatterEnabled = !chatterEnabled;
    try {
      localStorage.setItem("portfolio-chatter", chatterEnabled ? "on" : "off");
    } catch {}
    updateChatter();
    dismissSpeech();
    closeDot();
    react("wink", chatterEnabled ? "Right. Where were we?" : undefined);
    $("#dot-launcher").focus({ preventScroll: true });
  });
  $("#dot-dismiss").addEventListener("click", () => {
    dismissSpeech();
    $("#dot-launcher").focus({ preventScroll: true });
  });
  let snacks = 0;
  function feedKirby() {
    const fromGuide = !dotPanel.hidden;
    closeDot();
    const lines = [
      "Eight bits. Finally, a reasonable portion.",
      "Another byte? This is how memory leaks happen.",
      "I’m going to need a bigger cache.",
    ];
    react("hungry", lines[Math.min(snacks++, lines.length - 1)]);
    if (fromGuide) $("#dot-launcher").focus({ preventScroll: true });
  }
  $("#dot-snack").addEventListener("click", feedKirby);
  setInterval(() => {
    if (
      !companionReady ||
      sleeping ||
      dotHidden ||
      document.hidden ||
      !dotPanel.hidden ||
      document.activeElement?.matches("input,textarea") ||
      !motionAllowed() ||
      performance.now() - lastActivityAt < 30000
    )
      return;
    remark("nap", "sleeping", "Just resting my eyes. The server’s still up.");
    sleeping = true;
    dotCharacter.classList.add("sleeping");
    tellCompanion("sleep", true);
  }, 2000);

  const portrait = $("#portrait-flip");
  portrait.addEventListener("click", () => {
    const flipped = portrait.getAttribute("aria-pressed") !== "true";
    portrait.setAttribute("aria-pressed", String(flipped));
    $(".portrait-back", portrait).setAttribute("aria-hidden", String(!flipped));
    $(".portrait-front", portrait).setAttribute("aria-hidden", String(flipped));
    react(
      flipped ? "thinking" : "wink",
      flipped
        ? "He even put a backend on his photo. Of course he did."
        : "Yep. That’s the person who gave me opinions.",
    );
  });

  const nodes = [
    {
      id: "relay",
      name: "Relay",
      kind: "project",
      x: 15,
      y: 10,
      section: "project-relay",
      description:
        "Webhook delivery in Go. PostgreSQL holds the durable queue and workers lease each delivery attempt.",
    },
    {
      id: "zaraba",
      name: "Zaraba",
      kind: "project",
      x: 15,
      y: 30,
      description:
        "A gRPC-first trading architecture with independent services and fixed-point financial execution.",
      section: "project-zaraba",
    },
    {
      id: "sentinel",
      name: "Sentinel-Proxy",
      kind: "project",
      x: 15,
      y: 50,
      description:
        "A streaming inspection pipeline that uses Redis-backed behavior tracking and adaptive thresholds.",
      section: "project-sentinel",
    },
    {
      id: "cipherbin",
      name: "CipherBin",
      kind: "project",
      x: 15,
      y: 70,
      description:
        "Secure sharing built around session authentication, prepared statements, and clean architecture boundaries.",
      section: "project-cipherbin",
    },
    {
      id: "jobradar",
      name: "JobRadar",
      kind: "project",
      x: 15,
      y: 90,
      description:
        "A multi-stage discovery pipeline: fetch, deduplicate, prefilter, score, and notify.",
      section: "project-jobradar",
    },
    {
      id: "go",
      name: "Go",
      kind: "language",
      x: 49,
      y: 34,
      description:
        "My primary backend language. Explicit control flow, practical concurrency, and a small runtime footprint.",
    },
    {
      id: "python",
      name: "Python",
      kind: "language",
      x: 49,
      y: 79,
      description:
        "For automation and data pipelines. JobRadar uses Python to connect source fetchers, filters, scoring, and notifications.",
    },
    {
      id: "grpc",
      name: "gRPC",
      kind: "infrastructure",
      x: 84,
      y: 13,
      description:
        "Typed service-to-service communication. Used for Zaraba’s service boundaries and Sentinel’s streaming inspection.",
    },
    {
      id: "protobuf",
      name: "Protobuf",
      kind: "infrastructure",
      x: 84,
      y: 31,
      description:
        "Explicit message definitions keep Zaraba’s service contracts consistent across its components.",
    },
    {
      id: "redis",
      name: "Redis",
      kind: "infrastructure",
      x: 84,
      y: 49,
      description:
        "Low-latency state for Sentinel’s behavior tracking. I also used it at Journalyst.",
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      kind: "infrastructure",
      x: 84,
      y: 67,
      description:
        "Transactional storage for Relay and CipherBin. Schema design and prepared queries keep data access predictable.",
    },
    {
      id: "sqlite",
      name: "SQLite",
      kind: "infrastructure",
      x: 84,
      y: 85,
      description:
        "A lightweight persistence layer for JobRadar, keeping the pipeline independent of paid database infrastructure.",
    },
  ];
  const edges = [
    ["relay", "go"],
    ["relay", "postgresql"],
    ["zaraba", "go"],
    ["zaraba", "grpc"],
    ["zaraba", "protobuf"],
    ["sentinel", "go"],
    ["sentinel", "grpc"],
    ["sentinel", "redis"],
    ["cipherbin", "go"],
    ["cipherbin", "postgresql"],
    ["jobradar", "python"],
    ["jobradar", "sqlite"],
  ];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const svgNS = "http://www.w3.org/2000/svg";
  edges.forEach(([from, to]) => {
    const a = byId[from],
      b = byId[to];
    const path = document.createElementNS(svgNS, "path");
    const x1 = a.x * 8,
      y1 = a.y * 4,
      x2 = b.x * 8,
      y2 = b.y * 4;
    // Long connections bow into the space between language nodes.
    const bend = (x2 - x1) * 0.45;
    path.setAttribute(
      "d",
      `M${x1} ${y1} C${x1 + bend} ${y1},${x2 - bend} ${y2},${x2} ${y2}`,
    );
    path.dataset.from = from;
    path.dataset.to = to;
    path.classList.add("map-edge");
    $("#map-edges").append(path);
  });
  nodes.forEach((node) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-node";
    button.dataset.node = node.id;
    button.dataset.kind = node.kind;
    button.style.left = `${node.x}%`;
    button.style.top = `${node.y}%`;
    button.textContent = node.name;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectNode(node.id));
    $("#map-nodes").append(button);
  });
  function selectNode(id) {
    const selected = byId[id];
    const connected = edges
      .filter((edge) => edge.includes(id))
      .map((edge) => edge.find((item) => item !== id));
    $$(".map-node").forEach((button) => {
      const active = button.dataset.node === id;
      button.classList.toggle("active", active);
      button.classList.toggle(
        "connected",
        connected.includes(button.dataset.node),
      );
      button.classList.toggle(
        "dim",
        !active && !connected.includes(button.dataset.node),
      );
      button.setAttribute("aria-pressed", String(active));
    });
    $$(".map-edge").forEach((path) => {
      const active = path.dataset.from === id || path.dataset.to === id;
      path.classList.toggle("active", active);
      path.classList.toggle("dim", !active);
    });
    $("#map-type").textContent =
      selected.kind === "project"
        ? "The project"
        : selected.kind === "language"
          ? "The language"
          : "The infrastructure";
    $("#map-title").textContent = selected.name;
    $("#map-description").textContent = selected.description;
    $("#map-connections").replaceChildren();
    connected.forEach((connection) => {
      const button = document.createElement("button");
      button.textContent = byId[connection].name;
      button.addEventListener("click", () => selectNode(connection));
      $("#map-connections").append(button);
    });
    const projectLink = $("#map-project-link");
    projectLink.hidden = !selected.section;
    if (selected.section) projectLink.href = `#${selected.section}`;
    const notes = {
      redis: [
        "thinking",
        "Short memory. Very fast. Redis and I have that in common.",
      ],
      go: ["proud", "Rohit’s first choice when a new backend needs building."],
      postgresql: ["happy", "Some things deserve a proper home. Data, mostly."],
    };
    const note = notes[id] || [
      "curious",
      "Follow a line. There’s a reason those two talk to each other.",
    ];
    remark(`map-${id}`, ...note);
  }
  selectNode("relay");

  let terminalVisible = false;
  function selectTab(tabName, focus = false) {
    terminalVisible = tabName === "terminal";
    ["map", "terminal"].forEach((name) => {
      const selected = name === tabName;
      $(`#${name}-panel`).hidden = !selected;
      $(`#${name}-tab`).setAttribute("aria-selected", String(selected));
      $(`#${name}-tab`).tabIndex = selected ? 0 : -1;
    });
    if (terminalVisible && focus)
      $("#terminal-input").focus({ preventScroll: true });
  }
  $$(".lab-tabs button").forEach((button) => {
    button.addEventListener("click", () =>
      selectTab(button.id === "terminal-tab" ? "terminal" : "map"),
    );
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
        return;
      event.preventDefault();
      const target =
        event.key === "Home"
          ? "map"
          : event.key === "End"
            ? "terminal"
            : button.id === "map-tab"
              ? "terminal"
              : "map";
      selectTab(target);
      $(`#${target}-tab`).focus();
    });
  });
  function openTerminal() {
    selectTab("terminal", true);
    $("#system-map").scrollIntoView({
      behavior: motionAllowed() ? "smooth" : "instant",
    });
  }
  $(".open-terminal").addEventListener("click", openTerminal);
  window.addEventListener("message", (event) => {
    if (
      event.origin !==
        (location.protocol === "file:" ? "null" : location.origin) ||
      event.source !== $("#companion").contentWindow ||
      event.data?.type !== "avatar-ready"
    )
      return;
    const firstHello = !companionReady;
    companionReady = true;
    updateMotion();
    if (firstHello)
      setTimeout(
        () =>
          remark(
            "welcome",
            "wink",
            "Hi. Rohit built the site. I’ve made myself at home.",
          ),
        1800,
      );
  });

  $("#companion").addEventListener("load", () =>
    $("#companion").contentWindow.postMessage(
      { type: "hello" },
      companionOrigin,
    ),
  );

  const commands = [
    "help",
    "whoami",
    "projects",
    "opensource",
    "stack",
    "experience",
    "education",
    "achievements",
    "contact",
    "resume",
    "github",
    "map",
    "clear",
    "date",
    "hello",
    "snack",
    "kirby",
    "sudo",
  ];
  const responses = {
    help: "whoami       A little about me\nprojects     The five selected projects\nopensource   Merged contributions\nstack        Technical skills from my résumé\nexperience   Where I’ve worked\neducation    Where I’m studying\nachievements Recognition and practice\ncontact      Get in touch\nresume       Open my résumé\ngithub       Explore my code\nmap          Open the dependency map\nclear        Clear this terminal\ndate         Kolkata time\nhello        Say hello to Kirby\nkirby        Meet the resident code reviewer\nsnack        Offer Kirby a byte\n\nTab completes commands. ↑ / ↓ navigates history.",
    whoami:
      "Rohit Kumar Roy\nBackend engineer · Kolkata, India\n\nI prefer Go. I care about where data lives, how services talk, and what happens when things fail. I’m building Relay, a webhook delivery engine.",
    stack:
      "Languages\nGo, C++, TypeScript, Python, JavaScript, SQL\n\nBackend & Systems\ngRPC, Protobuf, Kafka, REST APIs, Microservices, Concurrency, Distributed Systems\n\nDatabases\nPostgreSQL, Redis, MySQL, SQLite, GORM, Drizzle\n\nInfrastructure\nDocker, CI/CD, GitHub Actions, AWS (EC2), Linux, Git, Make\n\nTesting & Observability\nUnit & Integration Testing, Benchmarking, OpenTelemetry, Prometheus, Grafana",
    experience:
      "Backend Developer Intern — Journalyst\nMay–Nov 2026\n\ntRPC routers, broker CSV parsers, Drizzle queries, and BullMQ background jobs. Production software handling real traders’ financial data.",
    education:
      "Techno Main Salt Lake, Kolkata\nB.Tech in Computer Science and Engineering (IoT)\nAugust 2023 – May 2027",
    achievements:
      "1st Runner-Up — Paradox 2026 Hackathon\nIEM Kolkata · Oct 2026\nBuilt an Android safety app with GPS journey tracking and backend-driven SOS escalation.\n\n200+ LeetCode problems solved, including a 60-day streak.",
    hello:
      "Rohit says hi. Kirby is waving both tiny arms.\nTry snack if you’d like to make a friend.",
    kirby:
      "Resident code reviewer. No commits, plenty of opinions.\nTry snack. Or sudo, if you want to test my authority.",
    snack: "A byte for Kirby. Eight bits, locally sourced.",
    sudo: "Nice try. There’s no root here — just a person who likes building things.\nTry contact; it’s a better way in.",
  };
  const history = [];
  let historyPosition = 0;
  let draft = "";
  const output = $("#terminal-output");
  function appendResponse(text, links = []) {
    const response = document.createElement("pre");
    response.className = "terminal-response";
    response.textContent = text;
    links.forEach(({ label, href }) => {
      response.append(document.createTextNode("\n"));
      const link = document.createElement("a");
      link.textContent = label;
      link.href = href;
      if (href.startsWith("https://") || href === "resume.pdf") {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      response.append(link);
    });
    output.append(response);
    output.scrollTop = output.scrollHeight;
  }
  function runCommand(raw) {
    const value = raw.trim();
    if (!value) return;
    history.push(value);
    historyPosition = history.length;
    draft = "";
    const command = value.toLowerCase();
    if (command === "clear") {
      output.replaceChildren();
      tellCompanion("expression", "neutral");
      return;
    }
    const echo = document.createElement("p");
    echo.className = "terminal-echo";
    echo.textContent = `rohit ~ > ${value}`;
    output.append(echo);
    if (Object.hasOwn(responses, command)) appendResponse(responses[command]);
    else if (command === "projects")
      appendResponse(
        "Selected work",
        works.map((item) => ({
          label: $(".choose", item).innerText.trim().replace(/\s+/g, " "),
          href: "#" + item.id,
        })),
      );
    else if (command === "opensource")
      appendResponse(
        "Merged contributions",
        $$(".pr").map((item) => ({
          label: $("h3", item).textContent,
          href: item.href,
        })),
      );
    else if (command === "contact")
      appendResponse("Always open to a good conversation.", [
        {
          label: "connect.rohitroy@gmail.com",
          href: "mailto:connect.rohitroy@gmail.com",
        },
        { label: "LinkedIn", href: "https://linkedin.com/in/rohit-roy-vs" },
      ]);
    else if (command === "resume")
      appendResponse("The longer version, on one document.", [
        { label: "Open résumé", href: "resume.pdf" },
      ]);
    else if (command === "github")
      appendResponse("Source code, experiments, and work in progress.", [
        { label: "github.com/kayden-vs", href: "https://github.com/kayden-vs" },
      ]);
    else if (command === "map") {
      appendResponse("Opening the system map.");
      selectTab("map");
      $("#map-tab").focus({ preventScroll: true });
    } else if (command === "date")
      appendResponse(
        new Intl.DateTimeFormat("en-IN", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    else
      appendResponse(
        `Command not found: ${value}\nType help to see the available commands.`,
      );
    const terminalReactions = {
      hello: [
        "happy",
        "Oh, hi. A visitor who actually says hello. I like you.",
      ],
      kirby: [
        "proud",
        "That’s me. Employee of the month. Only employee, but still.",
      ],
      sudo: ["suspicious", "Tiny arms. Absolutely no sudo privileges."],
      resume: ["proud", "The printable version. Sadly, I didn’t make the PDF."],
      achievements: [
        "celebrate",
        "Runner-up at Paradox. I’m still counting it as a win.",
      ],
    };
    if (["kirby", "snack", "hello"].includes(command) && dotHidden) {
      openDot();
      closeDot();
      $("#terminal-input").focus({ preventScroll: true });
    }
    if (command === "snack") feedKirby();
    else if (Object.hasOwn(terminalReactions, command))
      react(...terminalReactions[command]);
    else if (!commands.includes(command))
      react(
        "confused",
        "I tried looking confident. Still don’t know that command. Try help?",
      );
    else react("happy");
    while (output.children.length > 100) output.firstElementChild.remove();
    output.scrollTop = output.scrollHeight;
  }
  $("#terminal-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#terminal-input");
    runCommand(input.value);
    input.value = "";
  });
  $("#clear-terminal").addEventListener("click", () => {
    output.replaceChildren();
    $("#terminal-input").focus();
  });
  $$("[data-command]").forEach((button) =>
    button.addEventListener("click", () => {
      runCommand(button.dataset.command);
      $("#terminal-input").focus({ preventScroll: true });
    }),
  );
  $("#terminal-input").addEventListener("keydown", (event) => {
    const input = event.target;
    if (event.key === "Tab" && input.value.trim()) {
      const matches = commands.filter((command) =>
        command.startsWith(input.value.toLowerCase()),
      );
      if (matches.length) {
        event.preventDefault();
        if (matches.length === 1) input.value = matches[0];
        else appendResponse(matches.join("   "));
      }
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      if (historyPosition === history.length) draft = input.value;
      historyPosition = Math.max(
        0,
        Math.min(
          history.length,
          historyPosition + (event.key === "ArrowUp" ? -1 : 1),
        ),
      );
      input.value =
        historyPosition === history.length
          ? draft
          : (history[historyPosition] ?? "");
      requestAnimationFrame(() =>
        input.setSelectionRange(input.value.length, input.value.length),
      );
    }
  });

  const dialog = $("#command-dialog");
  const actions = [
    { label: "Selected work", meta: "01", href: "#projects" },
    { label: "Open source", meta: "02", href: "#open-source" },
    { label: "About & experience", meta: "03", href: "#about" },
    {
      label: "Skills & toolkit",
      meta: "03",
      href: "#skills",
      run: () => ($("#skills").open = true),
    },
    {
      label: "System map",
      meta: "04",
      href: "#system-map",
      run: () => selectTab("map"),
    },
    { label: "Open terminal", meta: ">_", run: openTerminal },
    { label: "Contact", meta: "05", href: "#contact" },
    { label: "Read résumé", meta: "PDF", href: "resume.pdf" },
    { label: "GitHub", meta: "Open", href: "https://github.com/kayden-vs" },
    { label: "Back to top", meta: "↑", href: "#home" },
  ];
  let resultIndex = 0;
  function activateAction(action) {
    dialog.close();
    if (action.href?.startsWith("#")) {
      location.hash = action.href;
      $(action.href)?.scrollIntoView({
        behavior: motionAllowed() ? "smooth" : "instant",
      });
    } else if (action.href)
      window.open(action.href, "_blank", "noopener,noreferrer");
    action.run?.();
  }
  function renderActions() {
    const query = $("#command-search").value.trim().toLowerCase();
    const filtered = actions.filter((action) =>
      action.label.toLowerCase().includes(query),
    );
    $("#command-results").replaceChildren();
    resultIndex = 0;
    filtered.forEach((action, index) => {
      const button = document.createElement("button");
      button.classList.toggle("selected", index === 0);
      const title = document.createElement("span");
      title.textContent = action.label;
      const meta = document.createElement("span");
      meta.textContent = action.meta;
      button.append(title, meta);
      button.addEventListener("click", () => activateAction(action));
      $("#command-results").append(button);
    });
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.textContent = "No matches. Try “work”, “terminal”, or “contact”.";
      $("#command-results").append(empty);
    }
  }
  function openCommands() {
    closeMenu();
    $("#command-search").value = "";
    renderActions();
    dialog.showModal();
    $("#command-search").focus();
    closeDot();
  }
  $(".command-trigger").addEventListener("click", openCommands);
  $("#close-command").addEventListener("click", () => dialog.close());
  $("#command-search").addEventListener("input", renderActions);
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom)
    )
      dialog.close();
  });
  $("#command-search").addEventListener("keydown", (event) => {
    const buttons = $$("#command-results button");
    if (!buttons.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      resultIndex =
        (resultIndex + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) %
        buttons.length;
      buttons.forEach((button, index) =>
        button.classList.toggle("selected", index === resultIndex),
      );
      buttons[resultIndex].scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter") {
      event.preventDefault();
      buttons[resultIndex].click();
    }
  });
  document.addEventListener("keydown", (event) => {
    if ($("dialog[open]:not(#command-dialog)")) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      dialog.open ? dialog.close() : openCommands();
    }
    if (
      event.key === "`" &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !event.target.closest("input,textarea,[contenteditable=true]") &&
      !dialog.open
    ) {
      event.preventDefault();
      openTerminal();
    }
  });
  let toastTimeout;
  function toast(message) {
    const element = $("#toast");
    element.textContent = message;
    element.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => element.classList.remove("visible"), 3500);
  }
  $(".copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("connect.rohitroy@gmail.com");
      toast("Email copied. Say hello.");
      react(
        "happy",
        "Address copied. Your opening line is entirely up to you.",
      );
    } catch {
      toast("Email: connect.rohitroy@gmail.com");
    }
  });
  $("#contact-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const submit = $("button[type=submit]", form);
    const feedback = $("#contact-feedback");
    submit.disabled = true;
    submit.textContent = "Sending…";
    feedback.textContent = "";
    react("working", "Sending. I’ll wait here with you.");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Send failed");
      feedback.textContent = "Message sent. Thanks for reaching out.";
      form.reset();
      react(
        "celebrate",
        "Delivered. My tiny part in this introduction is complete.",
      );
    } catch {
      feedback.textContent =
        "Couldn’t confirm delivery. Please email connect.rohitroy@gmail.com directly.";
      react(
        "sad",
        "That didn’t go through. Your words are still here; email works too.",
      );
    } finally {
      clearTimeout(timeout);
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
  let packetSize,
    threatRate = 18;
  const packetCanvas = $("#sentinel-canvas"),
    packetContext = packetCanvas.getContext("2d");
  function sizeCanvas(canvas) {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * dpr);
    canvas.height = Math.round(bounds.height * dpr);
    canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width: bounds.width, height: bounds.height };
  }
  const particles = Array.from({ length: 31 }, (_, index) => ({
    progress: (index * 0.137) % 1,
    lane: index % 5,
    threat: (index * 37) % 100 < threatRate,
    speed: 0.1 + (index % 3) * 0.008,
  }));
  $("#threat-rate").addEventListener("input", (event) => {
    threatRate = Number(event.target.value);
    $("#threat-value").value = `${threatRate}%`;
    particles.forEach(
      (particle, index) => (particle.threat = (index * 37) % 100 < threatRate),
    );
    drawPackets(0);
    remark(
      threatRate > 55 ? "threat-high" : "threat-low",
      threatRate > 55 ? "surprised" : "suspicious",
      threatRate > 55
        ? "That’s a lot of suspicious traffic. I’ve stopped blinking."
        : "Nothing personal. We check every packet.",
    );
  });
  function drawPackets(delta) {
    if (!packetContext) return;
    const { width: w, height: h } = packetSize;
    const ctx = packetContext;
    ctx.clearRect(0, 0, w, h);
    const gate = w * 0.54;
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#c7c3b9";
    for (let lane = 0; lane < 5; lane++) {
      const y = 32 + lane * ((h - 58) / 4);
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#e4e0d5";
    ctx.fillRect(gate - 14, 12, 28, h - 20);
    ctx.strokeStyle = "#898576";
    ctx.beginPath();
    ctx.moveTo(gate, 12);
    ctx.lineTo(gate, h - 8);
    ctx.stroke();
    ctx.font = '14px "Mona Sans", sans-serif';
    ctx.fillStyle = "#181816";
    ctx.textAlign = "left";
    ctx.fillText("Incoming", 20, 17);
    ctx.textAlign = "right";
    ctx.fillText("Through safely", w - 20, 17);
    particles.forEach((particle) => {
      particle.progress =
        (particle.progress + (delta * particle.speed) / 1000) % 1;
      const x = 20 + particle.progress * (w - 40);
      const y = 32 + particle.lane * ((h - 58) / 4);
      if (particle.threat && x > gate) return;
      const alpha = particle.threat && x > gate - 18 ? (gate - x) / 18 : 1;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = particle.threat ? "#ff471e" : "#181816";
      ctx.fillRect(x - 4, y - 2, 8, 4);
      ctx.globalAlpha = 1;
    });
  }
  new ResizeObserver(() => {
    packetSize = sizeCanvas(packetCanvas);
    drawPackets(0);
  }).observe(packetCanvas);

  let frame,
    previous = performance.now();
  function tick(now) {
    frame = null;
    if (!motionAllowed() || document.hidden) return;
    const delta = Math.min(now - previous, 80);
    previous = now;
    if (packetCanvas.closest("dialog").open) drawPackets(delta);
    else if (dotHidden) return;
    frame = requestAnimationFrame(tick);
    if (!dotHidden) {
      const editing = document.activeElement?.matches("input,textarea");
      const following =
        dotFollowing &&
        pointerSeen &&
        finePointer.matches &&
        !editing &&
        !sleeping &&
        dotPanel.hidden &&
        !dialog.open;
      dotCharacter.classList.toggle("following", following);
      const size = dotCharacter.offsetWidth;
      const target = following
        ? {
            x: Math.max(
              12,
              Math.min(
                innerWidth - size - 12,
                mouse.x + size + 40 < innerWidth
                  ? mouse.x + 35
                  : mouse.x - size - 35,
              ),
            ),
            y: Math.max(8, Math.min(innerHeight - size - 55, mouse.y + 25)),
          }
        : dockPosition();
      const ease = 1 - Math.exp(-delta / 110);
      dotPosition.x += (target.x - dotPosition.x) * ease;
      dotPosition.y += (target.y - dotPosition.y) * ease;
      paintDot();
      if (
        pointerSeen &&
        !sleeping &&
        !editing &&
        now > dotBusyUntil &&
        now - dotGazeAt > 180
      ) {
        const dx = mouse.x - dotPosition.x - size / 2,
          dy = mouse.y - dotPosition.y - size / 2;
        const gx = Math.max(
          -2,
          Math.min(2, Math.round(dx / (innerWidth * 0.18))),
        );
        const gy = Math.max(
          -2,
          Math.min(2, Math.round(dy / (innerHeight * 0.18))),
        );
        const gaze = `look-${gx + 2}-${gy + 2}`;
        if (gaze !== dotLastGaze) {
          tellCompanion("gaze", gaze);
          dotLastGaze = gaze;
        }
        dotGazeAt = now;
      }
    }
  }
  function startLoop() {
    if (frame == null) frame = requestAnimationFrame(tick);
  }
  packetCanvas.closest("dialog").addEventListener("beforetoggle", startLoop);
  document.addEventListener("visibilitychange", () => {
    tellCompanion("motion", !document.hidden && !dotHidden && motionAllowed());
    startLoop();
  });
  motionButton.addEventListener("click", startLoop);
  media.addEventListener("change", startLoop);
  // Preserve useful old deep links after the redesign.
  const oldAnchors = {
    "#terminal": "terminal",
    "#internship": "about",
    "#experience": "about",
  };
  function handleLegacyHash() {
    const target = oldAnchors[location.hash];
    if (target === "terminal") openTerminal();
    else if (target) $(`#${target}`).scrollIntoView();
  }
  window.addEventListener("hashchange", handleLegacyHash);
  handleLegacyHash();
  // Pinpricks of loose ink follow the contours of the skyline.
  const flecks = $(".flecks");
  [
    [9, 23],
    [6, 28],
    [11, 30],
    [14, 44],
    [6, 59],
    [13, 63],
    [89, 15],
    [94, 20],
    [92, 26],
    [97, 38],
    [90, 56],
    [93, 65],
    [4, 76],
    [86, 84],
    [11, 56],
    [95, 61],
  ].forEach(([x, y], i) => {
    const dot = document.createElement("i");
    dot.style.cssText = `left:${x}%;top:${y}%;--size:${(i % 3) + 1}px;--drift:${4 + (i % 5)}s;--delay:-${i * 0.73}s`;
    flecks.append(dot);
  });
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          reveal.unobserve(entry.target);
        }
    },
    { rootMargin: "0px 0px -4% 0px" },
  );
  $$(
    ".entries article,.pr,.heading,.bio,.outro,.works,.map-panel,.tram",
  ).forEach((item) => reveal.observe(item));
})();
