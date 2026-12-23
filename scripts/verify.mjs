import assert from "node:assert/strict";
import { base, launch } from "./browser.mjs";
const browser = await launch();
const errors = [];
async function pageWith(options = {}) {
  const page = await browser.newPage(options);
  page.setDefaultTimeout(7500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("requestfailed", (r) => {
    if (r.url().startsWith(base)) errors.push(r.url());
  });
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("503"))
      errors.push(m.text());
  });
  return page;
}
async function at(p, id) {
  await p.waitForFunction((id) => {
    const top = document.getElementById(id).getBoundingClientRect().top;
    return (
      document.body.dataset.page === id &&
      (Math.abs(top) < 2 ||
        (id === "contact" &&
          Math.abs(
            innerHeight + scrollY - document.documentElement.scrollHeight,
          ) < 2))
    );
  }, id);
  await p.waitForFunction((id) => {
    const title = document.querySelector("#" + id + " .title");
    return !title || getComputedStyle(title).opacity === "1";
  }, id);
}
async function jump(p, id) {
  await p.evaluate(
    (id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }),
    id,
  );
  await at(p, id);
}
// Visit the work by scrolling alone, without a selection or an open dialog.
// Check the DOM trace in both directions, including the stacked phone layout.
async function verifyScroll(p) {
  const cases = p.locator(".case");
  assert.equal(await cases.count(), 5);
  for (const item of await cases.all()) {
    await item.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const model = await item.locator(".machine").getAttribute("data-model");
    await p.waitForFunction(
      (name) => document.body.dataset.project === name,
      model,
    );
    assert.equal(await p.locator("dialog[open]").count(), 0);
    assert(await item.locator("p").first().isVisible());
    await item.locator(".machine canvas").waitFor();
    assert(await item.locator(".sources a").first().getAttribute("href"));
  }
  const trace = p.locator("#case-relay .sequence");
  for (const [fraction, n] of [
    [0.87, 0],
    [0.13, 4],
    [0.87, 0],
  ]) {
    await trace.evaluate((el, f) => {
      const hub = el.closest(".instrument");
      const frame = hub.getBoundingClientRect();
      const small = matchMedia(
        "(max-width:760px),(max-aspect-ratio:4/5)",
      ).matches;
      scrollBy({
        top: frame.y + frame.height / 2 - innerHeight * (small ? f - 0.17 : f),
        behavior: "instant",
      });
    }, fraction);
    await p.waitForFunction(
      (index) =>
        document.querySelectorAll("#case-relay .sequence .done").length ===
        index,
      n,
    );
  }
  console.log(
    "PASS Scroll through all projects and reverse the delivery trace",
  );
}
async function testDesk() {
  const p = await pageWith({ viewport: { width: 1440, height: 900 } });
  await p.goto(base);
  await p.waitForSelector("body.ready");
  assert(
    await p.evaluate(
      () => document.querySelector("#avatar canvas").width > 400,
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
  await p.click("#avatar");
  assert.equal(await p.getAttribute(".audio", "aria-pressed"), "true");
  assert.equal(await p.getAttribute("#headset", "aria-pressed"), "true");
  await p.click(".audio");
  assert.equal(await p.getAttribute("#avatar", "aria-pressed"), "false");
  await p.click('nav a[href="#experience"]');
  await at(p, "experience");
  assert.equal(
    await p.locator("#experience .job strong").textContent(),
    "Backend Developer Intern",
  );
  assert.equal(await p.locator("#skills dd").count(), 5);
  assert.equal(
    await p.locator("#skills details, dialog dd, #experience details").count(),
    0,
  );
  const box = await p.locator("#badge").boundingBox();
  await p.mouse.move(box.x + box.width * 0.46, box.y + box.height * 0.5);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width * 0.72, box.y + box.height * 0.65, {
    steps: 5,
  });
  await p.mouse.up();
  await p.click("#badge");
  await p.waitForTimeout(380);
  assert.equal(await p.getAttribute("#badge", "aria-pressed"), "true");
  await jump(p, "skills");
  assert.equal(await p.locator("#skills [data-key]").count(), 24);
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
  console.log(
    "PASS WebGL, music toggles, experience, skills, drag and keyboard control",
  );
  await jump(p, "work");
  await verifyScroll(p);
  await jump(p, "work");
  const model = await p.locator("#machine").boundingBox();
  const midX = model.x + model.width * 0.5,
    midY = model.y + model.height * 0.5;
  await p.mouse.move(midX, midY);
  await p.mouse.down();
  await p.mouse.move(midX + model.width * 0.28, midY, { steps: 6 });
  await p.mouse.up();
  assert(
    !(await p.locator("#project").isVisible()),
    "Turning the model should not open its notes",
  );
  const settled = (index) =>
    p.waitForFunction((i) => {
      const rect = document
        .querySelectorAll(".case")
        [i].getBoundingClientRect();
      return Math.abs(rect.y + (rect.height - innerHeight) / 2) < 2;
    }, index);
  await p.locator(".work-link").first().focus();
  await p.keyboard.press("ArrowRight");
  await settled(1);
  assert.equal(await p.getAttribute("body", "data-project"), "zaraba");
  await p.keyboard.press("ArrowLeft");
  await settled(0);
  assert.equal(await p.getAttribute("body", "data-project"), "relay");
  await p.keyboard.press("ArrowLeft");
  await settled(4);
  assert.equal(await p.getAttribute("body", "data-project"), "cipherbin");
  await p.click("#machine-cipherbin");
  assert.equal(await p.textContent("#project-title"), "CipherBin");
  await p.keyboard.press("Escape");
  for (const [i, name] of [
    "Relay",
    "Zaraba",
    "JobRadar",
    "Sentinel-Proxy",
    "CipherBin",
  ].entries()) {
    const item = p.locator(".work-link").nth(i);
    await item.click();
    await settled(i);
    assert.equal(await item.getAttribute("aria-pressed"), "true");
    const chapter = p.locator(".case").nth(i);
    assert.equal(await chapter.locator("h3").textContent(), name);
    await chapter.locator(".machine canvas").waitFor();
    await chapter.locator(".details").click();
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
      await p.click("#play");
      await p.waitForSelector("#project li.visited:nth-child(2)");
      await p.waitForSelector("#study canvas");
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
    if (i === 3) {
      await p.fill("#threat-rate", "52");
      assert.equal(await p.textContent("#threat-value"), "52%");
      await p.waitForSelector("#study canvas");
    }
    await p.keyboard.press("Escape");
  }
  console.log(
    "PASS Five project previews and notes, simulations and traffic slider",
  );
  await jump(p, "open-source");
  const repositories = p.locator(".merges article");
  const headings = await repositories.locator("h3").allTextContents();
  assert.equal(new Set(headings).size, 10);
  assert.equal(headings.length, 10);
  assert.deepEqual(
    await repositories.evaluateAll((groups) =>
      groups.map((group) =>
        Array.from(group.querySelectorAll(".pr"), (link) => link.pathname),
      ),
    ),
    [
      [
        "/uber-go/nilaway/pull/603",
        "/uber-go/nilaway/pull/578",
        "/uber-go/nilaway/pull/577",
      ],
      ["/cockroachdb/pebble/pull/6284"],
      ["/docker/cli/pull/7608"],
      ["/mindersec/minder/pull/7598"],
      ["/cortexproject/cortex/pull/8022"],
      ["/grafana/alloy/pull/8008"],
      ["/twmb/franz-go/pull/1639"],
      ["/nats-io/natscli/pull/1779"],
      ["/oras-project/oras/pull/2577"],
      ["/usememos/memos/pull/6753"],
    ],
  );
  assert.equal(
    await p.textContent(".oss-summary span"),
    `${await p.locator(".pr").count()} merged PRs · ${headings.length} repositories`,
  );
  await repositories.last().scrollIntoViewIfNeeded();
  assert(
    await p.locator("#merge").evaluate((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return top >= 0 && bottom <= innerHeight;
    }),
    "The merge machine should remain visible beside the last repository",
  );
  await p.click("#merge");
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
  await p.tap("#home .primary");
  await at(p, "contact");
  await p.tap("#headset");
  assert.equal(await p.getAttribute(".audio", "aria-pressed"), "true");
  await p.tap("#headset");
  await p.tap('footer a[href="#home"]');
  await at(p, "home");
  await p.tap(".scroll");
  await at(p, "work");
  await p.tap(".work-link");
  await p.tap(".details");
  await p.waitForSelector("#project[open]");
  await p.locator(".simulation li button").last().tap();
  await p.waitForSelector("#study canvas");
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
  await p.close();
  console.log(
    "PASS Touch menu, multi-section navigation, reduced motion and audio",
  );
}
async function rendering() {
  const p = await pageWith();
  await p.addInitScript(() => {
    // Count submitted frames separately from the page's animation clock.
    window.framesSent = 0;
    const send = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (data, ...args) {
      if (data?.views) window.framesSent++;
      return send.call(this, data, ...args);
    };
  });
  await p.goto(base);
  await p.waitForSelector("#avatar canvas");
  await p.waitForFunction(() => window.framesSent > 2);
  async function checkIdle() {
    const frames = await p.evaluate(() => window.framesSent);
    await p.evaluate(async () => {
      for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame);
    });
    assert.equal(await p.evaluate(() => window.framesSent), frames);
    return frames;
  }
  await jump(p, "work");
  await p.click("#machine");
  const covered = await checkIdle();
  await p.keyboard.press("Escape");
  await p.waitForFunction((n) => window.framesSent > n, covered);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector("html.still");
  await p.waitForTimeout(250);
  const paused = await checkIdle();
  await p.locator(".work-link").nth(1).click();
  await p.waitForFunction((n) => window.framesSent > n, paused);
  await checkIdle();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.waitForFunction((n) => window.framesSent > n + 3, paused);
  await p.close();

  const local = await pageWith({ reducedMotion: "reduce" });
  await local.addInitScript(() => {
    window.Worker = undefined;
  });
  await local.goto(base);
  await local.waitForSelector("#avatar canvas");
  assert(
    await local.locator("#avatar canvas").evaluate((c) => !!c.getContext("2d")),
  );
  await jump(local, "skills");
  await local.waitForSelector("#keys canvas");
  await local.click("#keys");
  await local.waitForSelector("#skills .lit");
  await local.close();
  console.log(
    "PASS Worker pause, resume, reduced-motion redraw and local WebGL fallback",
  );
}
async function layout() {
  const p = await pageWith({ reducedMotion: "reduce" });
  await p.addInitScript(() => {
    window.OffscreenCanvas = undefined;
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, opts) {
      return type === "webgl2" ? null : get.call(this, type, opts);
    };
  });
  await p.goto(base);
  await p.waitForSelector(".flat");
  await p.evaluate(() => document.fonts.ready);
  assert.match(
    await p
      .locator("#avatar")
      .evaluate((n) => getComputedStyle(n).backgroundImage),
    /avatar.webp/,
  );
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
        "header a,header button,main a,main p,.intro,h1,h2,.stage .hint,.stage .hand,main .work-link,dl>div,.email,footer a",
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
      if (
        rect(".oss-summary span").height >
        rect(".oss-summary a").height * 0.75
      )
        issues.push("wrapped contribution counts");
      if (rect(".intro").top < rect("h1").bottom - 1)
        issues.push("headline vs introduction");
      if (rect("#avatar").bottom < rect("#home").bottom - 1)
        issues.push("gap below portrait");
      if (
        rect("#avatar").top < rect(".intro .primary").bottom &&
        innerWidth <= 880 &&
        innerWidth < innerHeight
      )
        issues.push("portrait vs button");
      if (innerWidth > 880 && rect("nav").right > rect(".tools").left)
        issues.push("nav vs tools");
      return issues;
    });
    if (faults.length) errors.push({ width, height, faults });
  }
  await p.goto(base + "#project-zaraba");
  await p.waitForSelector("#project[open]");
  assert.equal(await p.textContent("#project-title"), "Zaraba");
  await p.keyboard.press("Escape");
  await jump(p, "experience");
  await p.click("#badge");
  assert.match(
    await p
      .locator("#badge")
      .evaluate((n) => getComputedStyle(n).backgroundImage),
    /back.webp/,
  );
  await p.close();
  console.log(
    "Checked " +
      dimensions.length +
      " layouts, deep links, WebGL fallback and pass flip",
  );
}
try {
  await layout();
  if (errors.length) console.log(JSON.stringify(errors));
  await testDesk();
  await touch();
  await rendering();
  assert.deepEqual(errors, []);
  console.log("All browser checks passed");
} finally {
  await browser.close();
}
