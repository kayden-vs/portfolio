import { mkdir, rename } from "node:fs/promises";
import { launch, base } from "./browser.mjs";
await mkdir("artifacts/video", { recursive: true });
const browser = await launch();
try {
  const viewport = { width: 1440, height: 1000 };
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: "artifacts/video", size: viewport },
  });
  const page = await context.newPage();
  const wait = (ms) => page.waitForTimeout(ms);
  async function click(selector, ms = 1000) {
    await page.locator(selector).first().click();
    await wait(ms);
  }
  async function focus(selector) {
    await page
      .locator(selector)
      .first()
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await wait(1400);
  }
  await page.goto(base);
  await wait(1650);
  await click(".headphones", 1800);
  await click(".headphones", 450);
  await focus("#projects");
  await click("#project-zaraba .choose");
  await click('[data-notes="zaraba"]');
  await click("#trade-play", 3200);
  await page.keyboard.press("Escape");
  await wait(750);
  await click("#project-jobradar .choose");
  await focus("#open-source");
  await page.hover('a[href$="/577"]');
  await wait(950);
  await focus(".about-layout");
  await click("#portrait-flip", 1600);
  await click("#portrait-flip");
  await focus(".map-panel");
  await click('[data-node="go"]');
  await click("#terminal-tab", 450);
  await page
    .locator("#terminal-input")
    .pressSequentially("opensource", { delay: 100 });
  await page.keyboard.press("Enter");
  await wait(1500);
  await focus("#contact");
  const video = page.video();
  await context.close();
  await rename(await video.path(), "artifacts/interaction-walkthrough.webm");
} finally {
  await browser.close();
}
