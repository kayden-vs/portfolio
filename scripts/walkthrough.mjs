import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { launch, base } from "./browser.mjs";

const dir = "artifacts/studio";
await mkdir(dir, { recursive: true });
const browser = await launch();
const fps = 30;
// Fix the animation clock for export so encoding time never changes the
// pace of the camera, the flock or the lighthouse beam.
const ffmpeg = spawn(
  "ffmpeg",
  [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-f",
    "image2pipe",
    "-framerate",
    String(fps),
    "-i",
    "-",
    "-vcodec",
    "libx264",
    "-crf",
    "16",
    "-preset",
    "veryfast",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    dir + "/return-flight.mp4",
  ],
  { stdio: ["pipe", "inherit", "inherit"] },
);
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await p.addInitScript(() => {
    let scheduled = new Map(),
      id = 0;
    window.requestAnimationFrame = (f) => {
      scheduled.set(++id, f);
      return id;
    };
    window.cancelAnimationFrame = (i) => scheduled.delete(i);
    window.frame = (t, y) => {
      window.scrollTo({ top: y, behavior: "instant" });
      window.dispatchEvent(new Event("scroll"));
      const batch = scheduled;
      scheduled = new Map();
      for (const fn of batch.values()) fn(t);
    };
  });
  await p.goto(base);
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((e) => e.decode()));
    window.frame(0, 0);
  });
  const points = [
    ["home", 0, 0, 2.4],
    ["case-relay", 0, 1.7, 3.4],
    ["case-zaraba", 0, 2.2, 2.6],
    ["case-zaraba", 1, 1.9, 1.1],
    ["case-jobradar", 0, 1.75, 2.5],
    ["open-source", 0, 1.8, 1.25],
    ["open-source", 1, 2.6, 0.7],
    ["experience", 0, 1.5, 1.6],
    ["skills", 0, 1.5, 1.2],
    ["skills", 0.25, 0.85, 1.15],
    ["skills", 0.5, 0.85, 0.88],
    ["skills", 0.75, 0.85, 0.88],
    ["skills", 1, 0.85, 0.65],
    ["about", 0, 1.4, 1.15],
    ["archive", 0, 1.55, 0.85],
    ["contact", 0, 2.4, 3.2],
  ];
  let ticks = 0,
    from = 0;
  for (const [id, align, travel, hold] of points) {
    const to = await p.evaluate(
      ([id, align]) => {
        const b = document.getElementById(id).getBoundingClientRect();
        return b.top + scrollY + align * (b.height - innerHeight);
      },
      [id, align],
    );
    for (let i = 1; i <= Math.round((travel + hold) * fps); i++) {
      const f = travel ? Math.min(1, i / (travel * fps)) : 1;
      const y = from + (to - from) * f * f * (3 - 2 * f);
      await p.evaluate(
        ([time, y]) => window.frame(time, y),
        [(++ticks * 1000) / fps, y],
      );
      const out = await p.screenshot({ type: "jpeg", quality: 94 });
      if (!ffmpeg.stdin.write(out)) await once(ffmpeg.stdin, "drain");
    }
    console.log(id, ticks);
    from = to;
  }
} finally {
  ffmpeg.stdin.end();
  const [code] = await once(ffmpeg, "close");
  await browser.close();
  if (code) throw Error("ffmpeg failed");
}
