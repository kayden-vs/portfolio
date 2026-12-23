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
  for (const name of ["relay", "zaraba", "jobradar", "sentinel", "cipherbin"]) {
    await to("#case-" + name);
  }
  await to("#experience");
  await page.mouse.wheel(0, 220);
  await wait(1420);
  await to("#skills");
  await to("#open-source", 0);
  await to(".merges article:nth-of-type(4)");
  await to(".merges article:nth-of-type(8)");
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
