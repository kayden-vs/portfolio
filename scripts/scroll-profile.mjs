// A requestAnimationFrame sampling pass, not a recording of presented
// frames. Use the same viewport, machine and browser for both versions.
import { base, launch } from "./browser.mjs";
const browser = await launch();
try {
  const page = await browser.newPage({
    deviceScaleFactor: Number(process.env.PROFILE_DPR || 1),
    viewport: { width: 1440, height: 900 },
  });
  await page.goto(base);
  await page.waitForSelector("body.ready");
  for (const visit of ["First", "Repeat"]) {
    await page.waitForTimeout(
      visit === "First" ? Number(process.env.PROFILE_DELAY ?? 1300) : 1300,
    );
    const profile = await page.evaluate(async () => {
      const start = performance.now();
      const gaps = [];
      let first;
      let prev;
      const step = innerHeight / 21,
        bottom = document.documentElement.scrollHeight - innerHeight;
      for (let top = 0; top <= bottom + step * 6; top += step) {
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        first ??= now;
        if (prev) gaps.push({ delay: now - prev, y: scrollY });
        prev = now;
        window.scrollTo({ top, behavior: "instant" });
      }
      gaps.sort((a, b) => b.delay - a.delay);
      return {
        firstCallbackMs: Number((first - start).toFixed(1)),
        measured: gaps.length,
        p95Ms: Number(gaps[Math.floor(gaps.length * 0.05)].delay.toFixed(1)),
        p99Ms: Number(gaps[Math.floor(gaps.length * 0.01)].delay.toFixed(1)),
        over32ms: gaps.filter((g) => g.delay >= 32).length,
        maxMs: Number(gaps[0].delay.toFixed(1)),
        worstAt: gaps[0].y,
        medianMs: Number(gaps[Math.floor(gaps.length / 2)].delay.toFixed(1)),
      };
    });
    console.log(visit, profile);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  }
} finally {
  await browser.close();
}
