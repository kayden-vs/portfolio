import { mkdir, rename } from "node:fs/promises";
import { launch, base } from "./browser.mjs";
await mkdir("artifacts/studio", { recursive: true });
const browser = await launch();
try {
  const viewport = { width: 1200, height: 780 };
  const ctx = await browser.newContext({
    viewport,
    recordVideo: { dir: "artifacts/studio", size: viewport },
  });
  const page = await ctx.newPage();
  await page.goto(base);
  await page.waitForSelector(".ready");
  const wait = (ms) => page.waitForTimeout(ms);
  // Scroll to the content itself using the site's regular wheel handler.
  async function to(selector, align = 0.5) {
    const delta = await page.locator(selector).evaluate((el, align) => {
      const r = el.getBoundingClientRect();
      return r.top + align * (r.height - innerHeight);
    }, align);
    await page.mouse.wheel(0, delta);
    await wait(1880);
  }
  await wait(1670);
  await page.mouse.move(306, 440, { steps: 8 });
  await page.mouse.move(729, 444, { steps: 15 });
  await page.mouse.click(729, 444);
  await wait(1600);
  await page.click(".scroll");
  await wait(2020);
  for (let i = 0; i < 5; i++) {
    await page.locator(".work-link").nth(i).click();
    await wait(974);
  }
  await page.mouse.move(80, 440);
  await to("#experience");
  await page.click("#badge");
  await wait(1550);
  await page.click("#badge");
  await wait(1000);
  await to("#skills");
  for (let i = 0; i < 5; i += 2) {
    await page.locator("dt").nth(i).hover();
    await wait(656);
  }
  await page.mouse.move(303, 392);
  await page.mouse.click(303, 392);
  await wait(720);
  await to("#open-source");
  await page.click("#merge");
  await wait(1300);
  await to("#about");
  await wait(1390);
  await to("footer", 1);
  await wait(1720);
  const video = page.video();
  await ctx.close();
  await rename(await video.path(), "artifacts/studio/walkthrough.webm");
} finally {
  await browser.close();
}
