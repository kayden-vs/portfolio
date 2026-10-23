import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
try {
  for (const url of [
    pathToFileURL(resolve("index.html")).href,
    process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/",
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(url);
    const avatar = page.frameLocator("#companion").locator("svg");
    await avatar.waitFor({ state: "visible", timeout: 4000 });
    // Motion is off until the parent/iframe handshake succeeds.
    const initial = await avatar.innerHTML();
    await page.locator("#dot-launcher").click();
    await page.waitForTimeout(400);
    assert.ok(
      (await avatar.innerHTML()) !== initial,
      `${url}: Kirby reacts to opening the guide`,
    );
    await page.locator("#dot-follow").click();
    await page.mouse.move(330, 300);
    await page.waitForTimeout(750);
    const follows = await page
      .locator("#dot-character")
      .evaluate(
        (el) =>
          el.classList.contains("following") &&
          el.getBoundingClientRect().left < 450,
      );
    assert.ok(follows, `${url}: visible Kirby follows the pointer`);
    await page.locator("#dot-launcher").click();
    assert.equal(
      await page
        .locator("#dot-character")
        .evaluate((el) => el.classList.contains("following")),
      false,
    );
    await page.locator("#dot-close").click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("#dot-launcher").click();
    await page.locator("#dot-follow").click();
    await page.mouse.move(250, 250);
    await page.waitForTimeout(200);
    assert.equal(
      await page
        .locator("#dot-character")
        .evaluate((el) => el.classList.contains("following")),
      false,
    );
    assert.deepEqual(errors, [], `${url}: no browser errors`);
    console.log(
      `PASS ${url}: rendering, expression messaging, following, docking, reduced motion, browser errors`,
    );
    await page.close();
  }
} finally {
  await browser.close();
}
