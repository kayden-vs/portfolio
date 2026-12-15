import { mkdir } from "node:fs/promises";
import { launch, base } from "./browser.mjs";
const browser = await launch();
await mkdir("artifacts", { recursive: true });
try {
  for (const [device, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: device === "mobile" ? 2 : 1,
      isMobile: device === "mobile",
      hasTouch: device === "mobile",
    });
    page.on("pageerror", (e) => console.error(e));
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1450);
    await page.screenshot({ path: "artifacts/" + device + "-hero.png" });
    await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((img) => (img.loading = "eager"));
      await Promise.all(images.map((img) => img.decode()));
    });
    for (const section of [
      "projects",
      "open-source",
      "about",
      "system-map",
      "contact",
    ]) {
      await page
        .locator("#" + section)
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(1250);
      await page.screenshot({
        path: "artifacts/" + device + "-" + section + ".png",
      });
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(350);
    await page.screenshot({
      path: "artifacts/" + device + "-full.png",
      fullPage: true,
    });
    console.log("Captured " + device);
    await page.close();
  }
} finally {
  await browser.close();
}
