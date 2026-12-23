import { mkdir } from "node:fs/promises";
import { base, launch } from "./browser.mjs";
import sharp from "sharp";
const browser = await launch();
const dir = "artifacts/studio/";
await mkdir(dir, { recursive: true });
try {
  for (const width of [1440, 390]) {
    const height = width === 390 ? 844 : 900;
    const p = await browser.newPage({
      viewport: { width, height },
      isMobile: width === 390,
      hasTouch: width === 390,
    });
    p.on("pageerror", (e) => console.error(e));
    p.on("console", (m) => {
      if (m.type() === "error") console.error(m.text());
    });
    await p.goto(base);
    await p.evaluate(() => document.fonts.ready);
    const ids =
      process.argv.length > 2
        ? process.argv.slice(2)
        : [
            "home",
            "case-relay",
            "case-zaraba",
            "case-jobradar",
            "open-source",
            "experience",
            "skills",
            "about",
            "archive",
            "contact",
          ];
    for (const id of ids) {
      const [name, frac] = id.split(":");
      await p.evaluate(
        ({ name, frac }) => {
          const el = document.getElementById(name);
          scrollBy(
            0,
            el.getBoundingClientRect().top + (Number(frac) || 0) * innerHeight,
          );
        },
        { name, frac },
      );
      await p.waitForTimeout(510);
      const png = await p.screenshot({
        path: dir + width + "-" + id.replace(":", "_") + ".png",
      });
      await sharp(png)
        .resize(width === 390 ? 330 : 880)
        .jpeg({ quality: 86 })
        .toFile(dir + width + "-" + id.replace(":", "_") + ".jpg");
    }
    console.log("Captured", width);
    await p.close();
  }
} finally {
  await browser.close();
}
