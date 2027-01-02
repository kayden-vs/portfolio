import assert from "node:assert/strict";
import sharp from "sharp";
import { base, launch } from "./browser.mjs";
const browser = await launch();
const errors = [];
const highlightedPRs = [
  "/uber-go/nilaway/pull/646",
  "/uber-go/nilaway/pull/622",
  "/oras-project/oras/pull/2766",
  "/pion/webrtc/pull/3763",
  "/juicedata/juicefs/pull/8163",
  "/cockroachdb/pebble/pull/6284",
  "/twmb/franz-go/pull/1639",
  "/nats-io/natscli/pull/1779",
];
async function pageWith(options = {}) {
  const p = await browser.newPage(options);
  p.setDefaultTimeout(9000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("requestfailed", (r) => {
    if (r.url().startsWith(base)) errors.push(r.url());
  });
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("503"))
      errors.push(m.text());
  });
  return p;
}
async function at(p, id) {
  await p.waitForFunction(
    (id) =>
      Math.abs(document.getElementById(id).getBoundingClientRect().top) < 2,
    id,
  );
}
async function jump(p, id) {
  await p.evaluate(
    (id) => document.getElementById(id).scrollIntoView({ block: "start" }),
    id,
  );
  await at(p, id);
}
async function verifyScroll(p) {
  assert.equal(await p.locator(".case").count(), 3);
  assert.equal(await p.locator("#older article").count(), 2);
  for (const id of ["relay", "zaraba", "jobradar"]) {
    const scene = p.locator("#case-" + id);
    for (const progress of [0, 0.82, 0]) {
      await scene.evaluate((e, f) => {
        scrollBy(
          0,
          e.getBoundingClientRect().top +
            f * (e.offsetHeight - e.firstElementChild.offsetHeight),
        );
      }, progress);
      await p.waitForFunction(
        ({ progress, id }) => {
          const el = document.getElementById("case-" + id);
          return (
            document.body.dataset.project === id &&
            getComputedStyle(
              el.querySelector(
                progress ? ".summary p:last-child" : ".summary p:first-child",
              ),
            ).opacity === "1" &&
            el.querySelector("canvas").width > 300
          );
        },
        { progress, id },
      );
      assert.equal(await p.locator("dialog[open]").count(), 0);
    }
  }
  console.log("PASS Three reversible project stories and two archive projects");
}
// Interrupt a live wheel gesture between two frames. Playwright normally
// emulates an always-focused tab, so drive the timestamps deterministically.
async function resumeScroll() {
  const p = await pageWith({ viewport: { width: 1280, height: 800 } });
  await p.addInitScript(() => {
    const queue = new Map();
    let id = 0,
      now = 1,
      hidden = false;
    window.requestAnimationFrame = (fn) => {
      queue.set(++id, fn);
      return id;
    };
    window.cancelAnimationFrame = (key) => queue.delete(key);
    Object.defineProperty(document, "hidden", { get: () => hidden });
    window.visibility = (value) => {
      hidden = value;
      document.dispatchEvent(new Event("visibilitychange"));
    };
    window.frame = (dt) => {
      now += dt;
      const callbacks = Array.from(queue.values());
      queue.clear();
      for (const fn of callbacks) fn(now);
      return scrollY;
    };
  });
  await p.goto(base);
  const result = await p.evaluate(() => {
    frame(16);
    document.body.dispatchEvent(
      new WheelEvent("wheel", { deltaY: 750, cancelable: true, bubbles: true }),
    );
    frame(16);
    const before = frame(16);
    visibility(true);
    const hidden = frame(3000);
    visibility(false);
    const visible = frame(16);
    const resumed = frame(16);
    window.dispatchEvent(new Event("focus"));
    const focused = frame(2000);
    const next = frame(16);
    const relay = document.querySelector("#case-relay .frame");
    const offset = relay.getBoundingClientRect().top;
    for (let i = 0; i < 100; i++) frame(16);
    return {
      before,
      hidden,
      visible,
      resumed,
      focused,
      next,
      offset,
      end: scrollY,
    };
  });
  assert(result.before > 0 && result.before < 300);
  assert.equal(result.before, result.hidden);
  assert.equal(result.before, result.visible);
  assert(result.resumed > result.before && result.resumed < 400);
  assert.equal(result.resumed, result.focused);
  assert(result.next > result.focused && result.next < 500);
  assert(Math.abs(result.offset) < 1, "Camera and scroll must share a frame");
  assert.equal(result.end, 750);
  await p.close();
  console.log(
    "PASS Interrupted wheel, hidden tab, focus and synchronized camera",
  );
}
async function checkHero(p) {
  await p.locator("#home img").evaluate((img) => img.decode());
  assert.equal(await p.locator("#home canvas").count(), 1);
  assert(
    await p.locator("#home canvas").evaluate((el) => !!el.getContext("2d")),
  );
  // Sample the composed pixels, since an opaque black canvas would
  // still pass an image-complete or element-visibility assertion.
  const frame = await p.screenshot();
  const { channels } = await sharp(frame).stats();
  assert(
    channels[0].mean > 110 && channels[2].mean > 55,
    "Visible sunrise, no black overlay",
  );
}
async function rendering() {
  const p = await pageWith({ viewport: { width: 1280, height: 800 } });
  await p.goto(base);
  await p.waitForSelector("body.ready");
  for (const id of [
    "home",
    "case-relay",
    "case-zaraba",
    "case-jobradar",
    "open-source",
    "experience",
    "skills",
    "archive",
    "contact",
  ]) {
    await p.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
    await p.waitForTimeout(180);
    const sample = () =>
      p
        .locator("#" + id + " canvas")
        .last()
        .evaluate((el) => el.toDataURL("image/webp", 0.8));
    const a = await sample();
    await p.waitForTimeout(240);
    assert(a !== (await sample()), "Moving canvas in " + id);
  }
  // After the landing, the paper stops even as the canopy keeps moving.
  await p.waitForTimeout(2860);
  const paper = () => p.locator(".flight").evaluate((e) => e.toDataURL());
  const landed = await paper();
  assert(landed.length > 2000);
  await p.waitForTimeout(310);
  assert(landed === (await paper()), "The kite settled on the bank");
  await p.click("#motion");
  await p.waitForTimeout(200);
  const still = () =>
    p
      .locator("#contact canvas")
      .last()
      .evaluate((e) => e.toDataURL());
  const a = await still();
  await p.waitForTimeout(220);
  assert(a === (await still()), "Paused leaves");
  await p.click("#motion");
  await p.waitForTimeout(220);
  assert(a !== (await still()), "Resumed leaves");
  await p.close();
  console.log("PASS Animated scenes, motion pause and resume");
}
async function testDesk() {
  const p = await pageWith({ viewport: { width: 1440, height: 900 } });
  await p.goto(base);
  await p.waitForSelector("body.ready");
  await checkHero(p);
  assert(
    await p.evaluate(
      () => document.querySelector("#home canvas:last-child").width > 400,
    ),
  );
  assert.equal(
    (await (await p.request.get(base + "resume.pdf")).body()).toString(
      "ascii",
      0,
      4,
    ),
    "%PDF",
  );
  const score = p.locator("#score");
  assert(await score.evaluate((el) => el.paused && el.loop && !el.currentSrc));
  assert.equal(await p.locator("#music-pin").count(), 0);
  await p.click("header .audio");
  await p.waitForFunction(
    () => document.querySelector("#score").currentTime > 0.1,
  );
  assert.equal(await p.getAttribute("header .audio", "aria-pressed"), "true");
  await p.click('nav a[href="#experience"]');
  await at(p, "experience");
  assert(
    await p
      .locator("header")
      .evaluate((h) => h.getBoundingClientRect().bottom < 0),
  );
  await p.click("#music-pin");
  await p.waitForFunction(() => document.querySelector("#score").paused);
  assert.equal(await p.getAttribute("header .audio", "aria-pressed"), "false");
  const position = await score.evaluate((el) => el.currentTime);
  await p.click("#music-pin");
  await p.waitForFunction(
    (t) => document.querySelector("#score").currentTime > t,
    position,
  );
  await p.click("#music-pin");
  assert.equal(await p.getAttribute("#music-pin", "aria-pressed"), "false");
  console.log(
    "PASS Hero-only navigation, on-demand soundtrack and floating playback control",
  );
  assert.equal(
    await p.locator("#experience .job strong").textContent(),
    "Backend Developer Intern",
  );
  assert.equal(await p.locator("#skills dd").count(), 5);
  assert.equal(
    await p.locator("#skills details, dialog dd, #experience details").count(),
    0,
  );
  await jump(p, "skills");
  assert.equal(await p.locator("#skills [data-key]").count(), 33);
  for (const [name, fraction, tools] of [
    ["Relay", 0, ["Go", "Docker"]],
    ["Zaraba", 0.25, ["Go", "Templ", "gRPC", "Protobuf"]],
    ["JobRadar", 0.5, ["Python", "SQLite"]],
    ["Journalyst", 0.75, ["Vitest", "Drizzle"]],
    ["", 1, []],
    ["Relay", 0, ["PostgreSQL"]],
  ]) {
    await p
      .locator("#skills")
      .evaluate(
        (el, f) =>
          scrollBy(
            0,
            el.getBoundingClientRect().top +
              f * (el.offsetHeight - innerHeight),
          ),
        fraction,
      );
    await p.waitForFunction(
      (name) => document.querySelector("#sky-name").textContent === name,
      name,
    );
    const visible = await p.locator("#skills .used").allTextContents();
    for (const tool of tools) assert(visible.includes(tool));
  }
  await p.locator('#skills [data-key="10"]').hover();
  assert.equal(await p.textContent(".key-label"), "PostgreSQL");
  await p.mouse.move(5, 5);
  await p.locator(".key-label").waitFor({ state: "hidden" });
  await p.locator("#keys").focus();
  await p.keyboard.press("Escape");
  await p.locator("#keys").press("Enter");
  await p.waitForSelector("#skills .lit");
  assert.equal(await p.textContent(".key-label"), "Go");
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.textContent(".key-label"), "C++");
  await p.keyboard.press("ArrowDown");
  assert.equal(await p.textContent(".key-label"), "gRPC");
  assert.equal(await p.textContent("#skills .sounding"), "gRPC");
  await p.locator("#keys").click();
  await p.keyboard.press("Escape");
  await p.keyboard.press("d");
  assert.equal(await p.textContent("#skills .lit dt"), "Data");
  await p.keyboard.press("d");
  assert.equal(await p.textContent(".key-label"), "Docker");
  console.log("PASS Music toggles, experience, skills and keyboard control");
  await jump(p, "work");
  await verifyScroll(p);
  await jump(p, "work");

  await p.keyboard.press("ArrowRight");
  await at(p, "case-zaraba");
  await p.keyboard.press("ArrowLeft");
  await at(p, "case-relay");
  const names = ["Relay", "Zaraba", "JobRadar", "Sentinel-Proxy", "CipherBin"];
  for (const [i, name] of names.entries()) {
    const item = p.locator(".details").nth(i);
    await item.evaluate((el) =>
      el.closest("article").scrollIntoView({ block: "start" }),
    );
    await item.click();
    await p.waitForSelector("#project[open]");
    assert.equal(await p.textContent("#project-title"), name);
    assert.match(
      await p.locator("#project .actions a").first().getAttribute("href"),
      /^https:\/\/github.com\/kayden-vs\//,
    );
    if (i !== 3) {
      assert(
        await p.locator("#play").evaluate((button) => {
          const rect = button.getBoundingClientRect();
          const panel = button.closest("article").getBoundingClientRect();
          return rect.top >= panel.top && rect.bottom <= panel.bottom;
        }),
        "Simulation should be visible when the notes open",
      );
      await p.waitForSelector("#project li.visited:nth-child(2)");
      if (!i) {
        await p.click("#play");
        assert.equal(await p.textContent("#play span"), "Resume");
        await p.click("#play");
        await p.waitForSelector(
          '#project li:last-child.visited[aria-current="step"]',
        );
        await p.waitForFunction(
          () => document.querySelector("#play span").textContent === "Replay",
        );
      }
      await p.locator(".simulation li button").first().click();
      assert.equal(
        await p.getAttribute(".simulation li:first-child", "aria-current"),
        "step",
      );
    }
    if (i === 1) {
      for (const [price, expected] of [
        ["99", "Bid queued"],
        ["100", "Trade settled"],
      ]) {
        await p.selectOption("#bid-price", price);
        await p.locator(".simulation li button").last().click();
        assert.equal(await p.textContent(".simulation output"), expected);
      }
    }
    if (i === 3) {
      await p.fill("#threat-rate", "52");
      assert.equal(await p.textContent("#threat-value"), "52%");
    }
    await p.keyboard.press("Escape");
  }
  console.log(
    "PASS Five project previews and notes, simulations and traffic slider",
  );
  await jump(p, "open-source");
  const repositories = p.locator(".merges article");
  const headings = await repositories.locator("h3").allTextContents();
  assert.equal(new Set(headings).size, 13);
  assert.equal(headings.length, 13);
  assert.deepEqual(
    await repositories.evaluateAll((groups) =>
      groups.map((group) =>
        Array.from(group.querySelectorAll(".pr"), (link) => link.pathname),
      ),
    ),
    [
      [
        "/uber-go/nilaway/pull/646",
        "/uber-go/nilaway/pull/622",
        "/uber-go/nilaway/pull/623",
        "/uber-go/nilaway/pull/603",
        "/uber-go/nilaway/pull/578",
        "/uber-go/nilaway/pull/577",
      ],
      ["/mindersec/minder/pull/7795", "/mindersec/minder/pull/7598"],
      [
        "/oras-project/oras/pull/2840",
        "/oras-project/oras/pull/2766",
        "/oras-project/oras/pull/2577",
      ],
      ["/pion/webrtc/pull/3763"],
      ["/juicedata/juicefs/pull/8163"],
      ["/miniflux/website/pull/162"],
      ["/cockroachdb/pebble/pull/6284"],
      ["/docker/cli/pull/7608"],
      ["/cortexproject/cortex/pull/8022"],
      ["/grafana/alloy/pull/8008"],
      ["/twmb/franz-go/pull/1639"],
      ["/nats-io/natscli/pull/1779"],
      ["/usememos/memos/pull/6753"],
    ],
  );
  assert.equal(
    await p.textContent(".oss-summary span"),
    `${await p.locator(".pr").count()} merged PRs · ${headings.length} repositories`,
  );

  const filter = p.getByRole("button", { name: "Show highlights" });
  await filter.press("Enter");
  const visiblePRs = p.locator(".pr:visible");
  assert.deepEqual(
    await visiblePRs.evaluateAll((links) => links.map((link) => link.pathname)),
    highlightedPRs,
  );
  assert.equal(await repositories.locator("h3:visible").count(), 7);
  assert.equal(
    await p.getByRole("link", { name: /Highlight/ }).count(),
    highlightedPRs.length,
  );
  assert.equal(
    await p.textContent(".oss-summary span"),
    `${highlightedPRs.length} of 21 merged PRs`,
  );
  await p.keyboard.press("Tab"); // GitHub
  await p.keyboard.press("Tab");
  await p.waitForSelector(`.pr[href$="${highlightedPRs[0]}"]:focus.active`);
  await p.getByRole("button", { name: "Show all 21 PRs" }).click();
  assert.equal(await visiblePRs.count(), 21);
  assert.equal(await repositories.locator("h3:visible").count(), 13);
  assert(await filter.isVisible());

  await p.locator(".pr").last().hover();
  await p.waitForSelector(".merges article:last-child .pr.active");
  assert(
    await p
      .locator(".scroll-painting canvas:last-child")
      .evaluate((e) => e.width > 400),
  );
  await jump(p, "about");
  assert.equal(
    await p.getByRole("link", { name: /Hashnode/ }).getAttribute("href"),
    "https://rohitroy.hashnode.dev/",
  );
  assert(
    await p
      .locator(".photo img")
      .evaluate((img) => img.complete && img.naturalWidth > 0),
  );
  await jump(p, "contact");
  await p.click(".copy-email");
  await p.waitForSelector("#toast.visible");
  let requests = 0;
  await p.route("https://formspree.io/**", (r) =>
    r.fulfill({
      status: ++requests === 1 ? 503 : 200,
      json: {},
      headers: { "Access-Control-Allow-Origin": "*" },
    }),
  );
  const resume = p.locator("#contact .contact-actions a");
  assert.equal(await resume.getAttribute("href"), "resume.pdf");
  assert.equal(await resume.getAttribute("target"), "_blank");
  await p.click("[data-panel=message]");
  await p.fill("[name=name]", "Browser check");
  await p.fill("[name=email]", "test@example.com");
  await p.fill("[name=message]", "Test intercepted locally");
  await p.click("[type=submit]");
  await p.waitForFunction(() =>
    document.querySelector("#contact-feedback").textContent.includes("confirm"),
  );
  assert.equal(
    await p.inputValue("[name=message]"),
    "Test intercepted locally",
  );
  await p.click("[type=submit]");
  await p.waitForFunction(() =>
    document.querySelector("#contact-feedback").textContent.includes("sent"),
  );
  assert.equal(await p.inputValue("[name=message]"), "");
  assert.equal(requests, 2);
  await p.click("#message .dismiss");
  await p.click('footer a[href="#home"]');
  await at(p, "home");
  await jump(p, "contact");
  await p.click("#motion");
  await p.waitForSelector("html.still");
  await p.reload();
  await p.waitForSelector("html.still");
  await p.close();
  console.log(
    "PASS Contributions grouped by repository, portrait, mocked form failure and success, persisted motion",
  );
}
async function touch() {
  const p = await pageWith({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await p.goto(base);
  await p.waitForSelector(".ready");
  await p.tap("#menu");
  await p.tap('nav a[href="#skills"]');
  await at(p, "skills");
  assert.equal(await p.getAttribute("#menu", "aria-expanded"), "false");
  await verifyScroll(p);
  await jump(p, "skills");
  await p.tap("#keys");
  assert.equal(
    await p.textContent(".key-label"),
    await p.textContent("#skills .sounding"),
  );
  await p.waitForSelector("#skills .lit");
  await jump(p, "home");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.tap(".audio");
  assert.equal(await p.getAttribute(".audio", "aria-pressed"), "true");
  await p.tap(".audio");
  await p.tap("#home .text-link");
  await at(p, "work");
  await p.tap(".details");
  await p.waitForSelector("#project[open]");
  await p.locator(".simulation li button").last().tap();

  assert.equal(await p.textContent(".simulation output"), "Retry delivered");
  const panel = p.locator("#project article");
  assert(await panel.evaluate((el) => el.scrollHeight > el.clientHeight));
  const close = p.locator("#project .dismiss");
  const initial = await close.boundingBox();
  await panel.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  assert.deepEqual(await close.boundingBox(), initial);
  await close.tap();
  await p.waitForSelector("#project", { state: "hidden" });
  await jump(p, "open-source");
  await p.tap("#pr-filter");
  assert.equal(await p.locator(".pr:visible").count(), highlightedPRs.length);
  await p.tap("#pr-filter");
  assert.equal(await p.locator(".pr:visible").count(), 21);
  await p.close();
  console.log(
    "PASS Touch menu, multi-section navigation, reduced motion and audio",
  );
}
async function layout() {
  const p = await pageWith({ reducedMotion: "reduce" });
  await p.addInitScript(() => {
    window.OffscreenCanvas = undefined;
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, opts) {
      return type.startsWith("webgl") ? null : get.call(this, type, opts);
    };
  });
  await p.goto(base);
  await p.waitForSelector(".ready");
  await p.evaluate(() => document.fonts.ready);

  assert(
    await p
      .locator("#home img")
      .evaluate((el) => el.complete && el.naturalWidth > 0),
  );
  await checkHero(p);
  const dimensions = [
    [320, 568],
    [375, 667],
    [360, 740],
    [390, 844],
    [412, 915],
    [568, 320],
    [844, 390],
    [700, 900],
    [768, 1024],
    [881, 920],
    [1024, 768],
    [1024, 1366],
    [1180, 820],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1080],
  ];
  for (const [width, height] of dimensions) {
    await p.setViewportSize({ width, height });
    const faults = await p.evaluate(() => {
      const issues = [];
      for (const el of document.querySelectorAll(
        "header a,header button,main a,main p,h1,h2,.details,.strip,.brand,dl>div,.email,footer a",
      )) {
        if (!el.checkVisibility({ visibilityProperty: true })) continue;
        const r = el.getBoundingClientRect();
        if (r.left < -0.5 || r.right > innerWidth + 0.5)
          issues.push(
            el.textContent.trim().slice(0, 26) +
              " at " +
              Math.round(r.left) +
              ", " +
              Math.round(r.right),
          );
      }
      const rect = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      if (rect("#home p").top < rect("h1").bottom - 1)
        issues.push("headline vs introduction");
      if (innerWidth > 1060 && rect("nav").right > rect(".tools").left)
        issues.push("nav vs tools");
      if (rect(".contact-actions").bottom > rect("#contact footer").top - 4)
        issues.push("contact actions vs footer");
      return issues;
    });
    if (faults.length) errors.push({ width, height, faults });
  }
  await p.goto(base + "#project-zaraba");
  await p.waitForSelector("#project[open]");
  assert.equal(await p.textContent("#project-title"), "Zaraba");
  await p.keyboard.press("Escape");
  await jump(p, "experience");

  assert(
    await p.locator("#experience img").evaluate((e) => e.naturalWidth > 0),
  );
  await p.close();
  console.log(
    "Checked " +
      dimensions.length +
      " layouts, deep links, reduced motion and image fallbacks",
  );
}
try {
  await layout();
  if (errors.length) console.log(JSON.stringify(errors));
  await testDesk();
  await touch();
  await rendering();
  await resumeScroll();
  assert.deepEqual(errors, []);
  console.log("All browser checks passed");
} finally {
  await browser.close();
}
