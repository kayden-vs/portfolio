import { existsSync } from "node:fs";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
export function launch() {
  const system = ["/usr/bin/chromium", "/usr/sbin/chromium"].find((path) =>
    existsSync(path),
  );
  return chromium.launch({
    headless: true,
    channel: process.env.PORTFOLIO_BROWSER_CHANNEL,
    executablePath: process.env.PORTFOLIO_BROWSER_CHANNEL
      ? undefined
      : process.env.CHROMIUM_PATH ||
        (existsSync(chromium.executablePath()) ? undefined : system),
    args: ["--no-sandbox"],
  });
}
export const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/";
