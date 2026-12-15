import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { base, launch } from "./browser.mjs";

await mkdir("artifacts", { recursive: true });
const browser = await launch();
const errors = [],
  passed = [];
function check(name, test) {
  assert.ok(test, name);
  console.log("PASS", name);
  passed.push(name);
}
function track(page) {
  page.setDefaultTimeout(6000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("requestfailed", (request) => errors.push(request.url()));
}
async function fits(page) {
  return page.evaluate(
    () =>
      document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll("h1>span, .map-node,.pr,.choose")].every(
        (el) => {
          const { left, right } = el.getBoundingClientRect();
          return (
            left >= -1 &&
            right <= innerWidth + 1 &&
            el.scrollWidth <= el.clientWidth + 1
          );
        },
      ),
  );
}
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  track(page);
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  let success = false;
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({
      status: success ? 200 : 422,
      json: { ok: success },
      headers: { "access-control-allow-origin": "*" },
    }),
  );
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const el = (selector) => page.locator(selector).first();
  check(
    "Local assets only before form or outbound links",
    requests.every((url) => url.startsWith(new URL(base).origin)),
  );
  check(
    "All local anchors resolve",
    await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')].every((link) =>
        document.querySelector(link.hash),
      ),
    ),
  );
  check(
    "Hero print and fonts loaded",
    await page.evaluate(
      () =>
        document.querySelector(".print img").naturalWidth > 1000 &&
        Array.from(document.fonts).every((font) => font.status === "loaded"),
    ),
  );
  check(
    "All four pull requests",
    JSON.stringify(
      await page
        .locator(".pr")
        .evaluateAll((links) => links.map((link) => link.href)),
    ) ===
      JSON.stringify(
        [
          "uber-go/nilaway/pull/577",
          "uber-go/nilaway/pull/578",
          "oras-project/oras/pull/2577",
          "usememos/memos/pull/6753",
        ].map((path) => "https://github.com/" + path),
      ),
  );
  for (const path of ["resume.pdf", "assets/avatar/source.tar.gz"])
    check(path, (await page.request.get(new URL(path, base).href)).ok());
  check(
    "No audio or companion at startup",
    (await el(".audio").getAttribute("aria-pressed")) === "false" &&
      !(await el("#dot-character").isVisible()),
  );
  await el(".audio").click();
  check(
    "Headphones and waveform synchronized",
    (await el(".headphones").getAttribute("aria-pressed")) === "true",
  );
  await el(".headphones").click();
  check(
    "Music off",
    (await el(".audio").getAttribute("aria-pressed")) === "false",
  );
  await el(".actions a").click();
  await page.waitForTimeout(1000);
  for (const name of ["relay", "zaraba", "jobradar", "sentinel", "cipherbin"]) {
    const id = "#project-" + name;
    if (name !== "relay") await el(id + " .choose").click();
    await page.waitForTimeout(700);
    check(
      name + " selected",
      (await el(id + " .choose").getAttribute("aria-expanded")) === "true" &&
        (await el(id + " img").evaluate((img) => img.naturalWidth > 500)),
    );
    await el(id + " [data-notes]").click();
    check(name + " notes", await el(id + " dialog").isVisible());
    if (name === "sentinel") {
      await el("#threat-rate").fill("68");
      check("Threat slider", (await el("#threat-value").innerText()) === "68%");
    }
    if (await el(id + " .demo").count()) {
      await el(id + " .demo button").click();
      await page.waitForFunction(
        (id) => !document.querySelector(id + " .demo button").disabled,
        id,
      );
      check(
        name + " demo",
        /once|settled|Telegram/.test(await el(id + " output").innerText()),
      );
    }
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }
  await el("#portrait-flip").click();
  check(
    "Portrait note",
    (await el("#portrait-flip").getAttribute("aria-pressed")) === "true",
  );
  await el("#skills summary").click();
  check(
    "Résumé toolkit",
    (await el("#skills").innerText()).includes("Grafana"),
  );
  await el('[data-node="go"]').click();
  check(
    "Go dependencies",
    (await page.locator("#map-connections button").count()) === 4,
  );
  await el("#map-tab").press("ArrowRight");
  await el("#terminal-input").fill("proj");
  await el("#terminal-input").press("Tab");
  check(
    "Terminal completion",
    (await el("#terminal-input").inputValue()) === "projects",
  );
  await el("#terminal-input").press("Enter");
  await el("#terminal-input").press("ArrowUp");
  check(
    "Terminal history and projects",
    (await el("#terminal-input").inputValue()) === "projects" &&
      (await page.locator("#terminal-output a").count()) === 5,
  );
  for (const command of ["opensource", "<script>throw 1</script>"]) {
    await el("#terminal-input").fill(command);
    await el("#terminal-input").press("Enter");
  }
  check(
    "Contributions in terminal and safe text",
    (await page.locator("#terminal-output a").count()) === 9 &&
      !(await page.locator("#terminal-output script").count()),
  );
  await page.keyboard.press("Control+k");
  await el("#command-search").fill("open source");
  await el("#command-search").press("Enter");
  await page.waitForURL("**/#open-source");
  await el("#command-dialog").waitFor({ state: "hidden" });
  check("Command palette", !(await el("#command-dialog").isVisible()));
  await el(".copy-email").click();
  check(
    "Email copied",
    (await page.evaluate(() => navigator.clipboard.readText())) ===
      "connect.rohitroy@gmail.com",
  );
  await el("#write").click();
  await el("[name=name]").fill("Local check");
  await el("[name=email]").fill("test@example.com");
  await el("textarea").fill("Testing a mocked submission");
  await el("#contact-form button").click();
  await page.getByText(/confirm delivery/).waitFor();
  check(
    "Mocked error retains message",
    (await el("textarea").inputValue()).includes("mocked"),
  );
  success = true;
  await el("#contact-form button").click();
  await page.getByText(/Message sent/).waitFor();
  check(
    "Mocked success clears message",
    (await el("textarea").inputValue()) === "",
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(600);
  await el("#motion-toggle").click();
  await page.reload();
  check(
    "Motion preference persists",
    await el("html").evaluate((html) =>
      html.classList.contains("motion-paused"),
    ),
  );
  await el("#motion-toggle").click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [
    [320, 640],
    [375, 667],
    [390, 844],
    [430, 932],
    [600, 900],
    [768, 1024],
    [820, 1180],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    check("Layout " + width, await fits(page));
  }
  check(
    "Reduced motion",
    await page.evaluate(() => document.getAnimations().length === 0),
  );
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  track(mobile);
  await mobile.goto(base);
  await mobile.tap(".menu");
  await mobile.tap('nav a[href="#projects"]');
  await mobile.waitForTimeout(1100);
  check(
    "Menu navigation",
    mobile.url().endsWith("#projects") &&
      !(await mobile.locator("nav").isVisible()),
  );
  for (const name of ["zaraba", "sentinel", "relay"]) {
    const target = mobile.locator("#project-" + name + " .choose");
    await target.tap();
    await mobile.waitForTimeout(900);
    const bounds = await target.boundingBox();
    check(name + " touch alignment", bounds.y >= 0 && bounds.y < 80);
  }
  check("No page or request errors " + errors.join(", "), !errors.length);
  await writeFile(
    "artifacts/verification.json",
    JSON.stringify({ passed, errors }, null, 2),
  );
} finally {
  await browser.close();
}
