import { mkdir } from "node:fs/promises";
import { launch, base } from "./browser.mjs";
const browser = await launch();
await mkdir("artifacts/studio", { recursive: true });
try {
  for (const [device, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const mobile = device === "mobile";
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    });
    page.on("pageerror", console.error);
    await page.goto(base);
    await page.waitForSelector(".ready");
    await page.evaluate(() => document.fonts.ready);
    const capture = async (id, delay = 1060) => {
      await page.waitForTimeout(delay);
      await page.screenshot({
        path: "artifacts/studio/" + device + "-" + id + ".png",
      });
    };
    for (const id of [
      "home",
      "work",
      "experience",
      "skills",
      "open-source",
      "about",
      "contact",
    ]) {
      await page.evaluate(
        (id) =>
          document.getElementById(id).scrollIntoView({ behavior: "instant" }),
        id,
      );
      await capture(id, id === "home" ? 1780 : 1260);
      if (id === "work") {
        if (!mobile) {
          for (const [i, name] of [
            "relay",
            "zaraba",
            "jobradar",
            "sentinel",
            "cipherbin",
          ].entries()) {
            await page.locator(".work-link").nth(i).click();
            await capture(name, 1150);
          }
        }
        await page.locator(".work-link").first().click();
        await page.waitForTimeout(1800);
        await page.locator(".details").first().click();
        await capture("notes", 650);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(560);
      }
      if (id === "experience") {
        await page.click("#badge");
        await capture("pass");
      }
      if (id === "skills" && !mobile) {
        await page.click("#keys");
        await capture("key-press", 510);
      }
      if (id === "contact") {
        await page.click("[data-panel=message]");
        await capture("message", 670);
        await page.keyboard.press("Escape");
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
