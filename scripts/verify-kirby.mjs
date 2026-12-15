import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { launch } from "./browser.mjs";
const browser = await launch();
const url = pathToFileURL(resolve("index.html")).href;
const checks = [],
  errors = [];
function check(name, value) {
  assert.ok(value, name);
  checks.push(name);
}
async function animationIs(avatar, expected) {
  for (let attempt = 0; attempt < 40; attempt++) {
    if ((await avatar.getAttribute("data-animation")) === expected) return true;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  return false;
}
function track(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
}
try {
  await mkdir("artifacts", { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  track(page);
  await page.clock.install();
  await page.goto(url);
  await page.locator("[data-open-dot]").click();
  await page.locator("#dot-close").click();
  const avatar = page.frameLocator("#companion").locator("#avatar");
  await avatar.locator("svg").waitFor();
  await page.waitForTimeout(2500);
  check(
    "Kirby greets visitors",
    (await page.locator("#dot-speech").textContent()).includes(
      "made myself at home",
    ),
  );
  check(
    "Original Kirby has a body and two arms",
    await avatar
      .locator('svg > path[fill="#dfa477"]')
      .evaluateAll(
        (paths) => paths.filter((p) => p.getAttribute("d")).length === 3,
      ),
  );
  check(
    "Arms have room in the viewBox",
    (await avatar.locator("svg").getAttribute("viewBox")) ===
      "-175 -175 350 350",
  );
  for (const [selector, text, animation] of [
    ["#project-zaraba .choose", "matching engine", "thinking"],
    ["#project-sentinel .choose", "watching your cursor", "suspicious"],
    ["#project-jobradar .choose", "ten job sites", "happy"],
    ["#project-cipherbin .choose", "Go, Chi", "playful"],
    ['a[href="resume.pdf"]', "One page", "proud"],
    ["#skills summary", "Go gets the first spot", "playful"],
    [".email-link", "interesting to build", "shy"],
  ]) {
    await page.mouse.move(0, 0);
    await page.clock.fastForward(7500);
    await page.locator(selector).first().hover();
    await page.waitForTimeout(650);
    check(
      `${selector}: personal contextual comment`,
      (await page.locator("#dot-speech").textContent()).includes(text),
    );
    check(
      `${selector}: authored Kirby animation`,
      await animationIs(avatar, animation),
    );
  }
  // An immediately adjacent topic must not overwrite a line someone is reading.
  const contactLine = await page.locator("#dot-speech").textContent();
  await page.locator(".copy-email").hover();
  await page.waitForTimeout(600);
  check(
    "Rapid hovers do not interrupt a comment",
    (await page.locator("#dot-speech").textContent()) === contactLine,
  );
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-snack").click();
  check(
    "Snack has its own reaction",
    (await page.locator("#dot-speech").textContent()).includes("Eight bits"),
  );
  check("Snack uses excited animation", await animationIs(avatar, "excited"));
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-snack").click();
  check(
    "Repeated snack changes the joke",
    (await page.locator("#dot-speech").textContent()).includes("memory leaks"),
  );
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-follow").click();
  for (const [x, y] of [
    [25, 25],
    [1410, 25],
    [1410, 940],
    [25, 940],
  ]) {
    await page.mouse.move(x, y);
    await page.waitForTimeout(650);
    const bounds = await page.locator("#dot-bubble").boundingBox();
    check(
      `Speech stays onscreen near ${x},${y}`,
      bounds.x >= 0 &&
        bounds.y >= 0 &&
        bounds.x + bounds.width <= 1440 &&
        bounds.y + bounds.height <= 1000,
    );
  }
  await page.screenshot({ path: "artifacts/kirby-follow.png" });
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-quiet").click();
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-snack").click();
  check(
    "Quiet mode suppresses commentary",
    !(await page
      .locator("#dot-bubble")
      .evaluate((el) => el.classList.contains("shown"))),
  );
  check(
    "Quiet mode retains expressive reactions",
    await animationIs(avatar, "excited"),
  );
  await page.reload();
  await page.locator("[data-open-dot]").click();
  check(
    "Quiet preference survives reload",
    (await page.locator("#dot-quiet").getAttribute("aria-pressed")) === "true",
  );
  await page.locator("#dot-quiet").click();
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-close").click();
  await page.clock.fastForward(33000);
  check("Kirby sleeps after inactivity", await animationIs(avatar, "sleeping"));
  await page.mouse.move(300, 300);
  await page.waitForTimeout(100);
  check("Movement wakes Kirby", await animationIs(avatar, "playful"));
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-terminal").click();
  for (const [command, text, animation] of [
    ["sudo", "no sudo privileges", "suspicious"],
    ["snack", "Eight bits", "excited"],
    ["nonsense", "Try help", "confused"],
  ]) {
    await page.locator("#terminal-input").fill(command);
    await page.locator("#terminal-input").press("Enter");
    check(
      `Terminal ${command} gets a personal response`,
      (await page.locator("#dot-speech").textContent()).includes(text),
    );
    check(
      `Terminal ${command} expression`,
      await animationIs(avatar, animation),
    );
  }
  await page.screenshot({ path: "artifacts/kirby-terminal.png" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-snack").click();
  await page.waitForTimeout(100);
  const still = await avatar.locator("svg").innerHTML();
  await page.waitForTimeout(650);
  check(
    "Reduced motion keeps expression static",
    (await avatar.locator("svg").innerHTML()) === still,
  );
  await page.close();

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  track(mobile);
  await mobile.clock.install();
  await mobile.goto(url);
  await mobile.locator("[data-open-dot]").tap();
  await mobile.locator("#dot-close").tap();
  await mobile.waitForTimeout(2500);
  await mobile.clock.fastForward(7500);
  await mobile.locator("#project-jobradar .choose").tap();
  await mobile.waitForTimeout(650);
  check(
    "Touch gets project commentary",
    (await mobile.locator("#dot-speech").textContent()).includes(
      "ten job sites",
    ),
  );
  await mobile.screenshot({ path: "artifacts/kirby-touch-project.png" });
  await mobile.locator("#dot-launcher").tap();
  await mobile.locator("#dot-follow").tap();
  check(
    "Touch following explains the docked behavior",
    (await mobile.locator("#toast").textContent()).includes(
      "stays in the corner",
    ),
  );
  await mobile.locator("#dot-snack").tap();
  check(
    "Touch can offer a byte",
    (await mobile.locator("#dot-speech").textContent()).includes("Eight bits"),
  );
  check(
    "Mobile has no horizontal overflow",
    await mobile.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await mobile.locator("#dot-launcher").tap();
  await mobile.locator("#dot-hide").tap();
  check(
    "Hide removes both character and speech",
    !(await mobile.locator("#dot-character").isVisible()) &&
      (await mobile.locator("#dot-bubble").getAttribute("aria-hidden")) ===
        "true",
  );
  check("No browser errors " + errors.join(", "), errors.length === 0);
  const report = { passed: checks.length, checks, errors };
  await writeFile(
    "artifacts/kirby-verification.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
