import { launch, base } from "./browser.mjs";
import sharp from "sharp";

// Capture the actual studio scene with a square, transparent viewport.
// Keep the CSS, textures, and project miniatures in sync with WebGL.
const browser = await launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1040, height: 1040 },
    reducedMotion: "reduce",
  });
  // Capture synchronously so a previous worker frame cannot land after
  // the camera or project changes and get saved as the next poster.
  await page.addInitScript(() => {
    window.Worker = undefined;
  });
  await page.goto(base);
  await page.waitForSelector("body.ready");
  await page.addStyleTag({
    content:
      ".instrument,.track{transform:none!important;position:static!important}.stage{display:none!important}.stage.capture{display:block!important;position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;transform:none!important;margin:0!important} #home{height:100vh!important}",
  });
  await page.evaluate(() => document.fonts.ready);
  for (const [id, images] of Object.entries({
    avatar: ["avatar"],
    badge: ["badge", "back"],
    machine: ["relay", "zaraba", "jobradar", "sentinel", "cipherbin"],
    keys: ["keys"],
    merge: ["merge"],
    headset: ["headset"],
  })) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(id))
      continue;
    for (const [i, name] of images.entries()) {
      const encoded = await page.evaluate(
        async ({ id, i }) => {
          document.querySelector(".capture")?.classList.remove("capture");
          const target =
            id === "machine"
              ? document.querySelectorAll(".machine")[i]
              : document.getElementById(id);
          target.classList.add("capture");
          if (id === "badge" && i) target.click();
          window.dispatchEvent(new Event("resize"));
          for (let j = 0; j < 4; j++) await new Promise(requestAnimationFrame);
          return document
            .querySelector(".capture canvas")
            .toDataURL()
            .split(",")[1];
        },
        { id, i },
      );
      const buffer = Buffer.from(encoded, "base64");
      const img = sharp(buffer);
      if ((await img.stats()).channels[3].mean < 10)
        throw Error("Missing image: " + name);
      await img
        .resize(1040)
        .webp({ quality: 90 })
        .toFile("assets/studio/" + name + ".webp");
      if (id === "machine")
        await sharp(buffer)
          .resize(216)
          .webp({ quality: 86 })
          .toFile("assets/studio/" + name + "-small.webp");
      console.log(name);
    }
  }
} finally {
  await browser.close();
}
