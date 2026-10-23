import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173/";
await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
const checks = [],
  errors = [];
const check = (name, value) => {
  assert.ok(value, name);
  checks.push(name);
};
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
page.on("pageerror", (error) => errors.push(error.message));
const requests = [];
page.on("request", (request) => requests.push(request.url()));
try {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  check(
    "Fonts and runtime assets are served locally",
    requests.every((url) => new URL(url).origin === new URL(base).origin),
  );
  check(
    "New portrait loads",
    await page
      .locator(".portrait img")
      .evaluate(
        (image) =>
          image.complete &&
          image.naturalWidth > 0 &&
          image.getAttribute("src") === "pic.png",
      ),
  );
  check(
    "Old achievement removed",
    !(await page.locator("body").innerText()).includes("DoubleSlash"),
  );
  check(
    "Paradox achievement present",
    (await page.locator(".achievement").innerText()).includes(
      "Paradox 2026 Hackathon, IEM Kolkata",
    ),
  );
  await page.frameLocator("#companion").locator("svg").waitFor();
  check(
    "Avatar Lab companion is visible on arrival",
    await page.locator("#dot-character").isVisible(),
  );
  check(
    "All internal links have valid destinations",
    await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')].every((link) =>
        document.querySelector(link.getAttribute("href")),
      ),
    ),
  );
  for (const asset of [
    "resume.pdf",
    "favicon.svg",
    "assets/avatar/source.tar.gz",
  ]) {
    check(
      `${asset} is served`,
      (await page.request.get(new URL(asset, base).href)).ok(),
    );
  }

  check(
    "Numbered section captions and technology tag rows removed",
    (await page.locator(".section-index,.project-meta,.tech-list").count()) ===
      0,
  );
  check(
    "Project descriptions use readable prose",
    await page
      .locator(".project-description")
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 16),
  );
  await page.locator("#portrait-flip").click();
  check(
    "Portrait reveals its personal note",
    (await page.locator("#portrait-flip").getAttribute("aria-pressed")) ===
      "true",
  );
  check(
    "Portrait note is exposed accessibly",
    (await page.locator(".portrait-back").getAttribute("aria-hidden")) ===
      "false",
  );
  await page.locator("#portrait-flip").click();
  await page.waitForTimeout(950);
  await page.locator("#dot-launcher").click();
  check(
    "Kirby opens a visible guide",
    await page.locator("#dot-panel").isVisible(),
  );
  await page.locator("#dot-follow").click();
  await page.mouse.move(330, 300);
  await page.waitForTimeout(650);
  check(
    "Kirby follows the cursor when invited",
    await page
      .locator("#dot-character")
      .evaluate(
        (el) =>
          el.getBoundingClientRect().left < 500 &&
          el.classList.contains("following"),
      ),
  );
  await page.locator("#dot-launcher").click();
  check(
    "Kirby can return to its dock",
    !(await page
      .locator("#dot-character")
      .evaluate((el) => el.classList.contains("following"))),
  );
  await page.locator("#dot-close").click();
  await page.locator("#dot-launcher").click();
  await page.locator("#dot-hide").click();
  check(
    "Kirby can be hidden",
    !(await page.locator("#dot-character").isVisible()),
  );
  await page.locator("#dot-launcher").click();
  check(
    "Kirby can be restored",
    await page.locator("#dot-character").isVisible(),
  );
  await page.locator("#dot-close").click();
  await page.locator("#question-data").click();
  check(
    "Engineering notes reveal a real design decision",
    (await page.locator("#thinking-answer").innerText()).includes(
      "distinct jobs",
    ),
  );
  await page.locator("#question-data").press("ArrowRight");
  check(
    "Engineering notes support keyboard tabs",
    (await page.locator("#question-simple").getAttribute("aria-selected")) ===
      "true",
  );
  check(
    "Engineering note links to its project",
    (await page.locator("#thinking-answer a").getAttribute("href")) ===
      "#project-jobradar",
  );
  await page.locator("#question-failure").click();
  await page.locator("#trade-play").click();
  await page.waitForFunction(() =>
    document
      .querySelector("#trade-status")
      .textContent.includes("Clear responsibilities"),
  );
  check(
    "Trading sketch completes its service flow",
    await page.locator("#trade-play").isEnabled(),
  );
  await page.locator("#radar-play").click();
  await page.waitForFunction(() =>
    document.querySelector("#radar-status").textContent.includes("1 match"),
  );
  check(
    "JobRadar sketch completes a sample search",
    await page.locator("#radar-play").isEnabled(),
  );
  await page.locator("#home").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "artifacts/desktop-hero.png" });
  await page.locator("#system-map").scrollIntoViewIfNeeded();
  await page.locator('[data-node="redis"]').click();
  check(
    "Map updates selected node",
    (await page.locator("#map-title").innerText()) === "Redis",
  );
  check(
    "Map traces Redis to Sentinel",
    (await page.locator("#map-connections").innerText()) === "Sentinel-Proxy",
  );
  check(
    "Infrastructure node does not expose an invalid project link",
    !(await page.locator("#map-project-link").isVisible()),
  );
  await page.locator("#map-connections button").click();
  check(
    "Map connections are navigable",
    (await page.locator("#map-title").innerText()) === "Sentinel-Proxy",
  );
  check(
    "Project link points to correct article",
    (await page.locator("#map-project-link").getAttribute("href")) ===
      "#project-sentinel",
  );
  check(
    "Map exposes selected state",
    (await page
      .locator('[data-node="sentinel"]')
      .getAttribute("aria-pressed")) === "true",
  );
  await page.locator('[data-node="zaraba"]').click();
  await page
    .locator("#system-map")
    .screenshot({ path: "artifacts/system-map.png" });
  await page.locator("#map-tab").focus();
  await page.keyboard.press("ArrowRight");
  check(
    "Lab tabs support keyboard navigation",
    (await page.locator("#terminal-tab").getAttribute("aria-selected")) ===
      "true",
  );
  await page.frameLocator("#companion").locator("svg").waitFor();
  check(
    "Avatar Lab renders SVG",
    (await page.frameLocator("#companion").locator("svg path").count()) > 3,
  );
  const input = page.locator("#terminal-input");
  await input.fill("achievements");
  await input.press("Enter");
  check(
    "Terminal includes updated award",
    (await page.locator("#terminal-output").innerText()).includes(
      "Paradox 2026 Hackathon",
    ),
  );
  await input.press("ArrowUp");
  check(
    "Terminal recalls command history",
    (await input.inputValue()) === "achievements",
  );
  await input.press("ArrowDown");
  check("Terminal restores empty draft", (await input.inputValue()) === "");
  await input.fill("proj");
  await input.press("Tab");
  check(
    "Terminal autocompletes commands",
    (await input.inputValue()) === "projects",
  );
  await input.press("Enter");
  check(
    "Terminal projects return real links",
    (await page.locator("#terminal-output a").count()) === 4,
  );
  await input.fill("<img src=x onerror=alert(1)>");
  await input.press("Enter");
  check(
    "Terminal handles input as text",
    (await page.locator("#terminal-output img").count()) === 0,
  );
  await input.fill("constructor");
  await input.press("Enter");
  check(
    "Unknown commands cannot access object prototype",
    (await page.locator("#terminal-output").innerText()).includes(
      "Command not found: constructor",
    ),
  );
  await input.fill("clear");
  await input.press("Enter");
  check(
    "Clear empties terminal",
    (await page.locator("#terminal-output").innerText()) === "",
  );
  await page.locator('[data-command="whoami"]').click();
  check(
    "Suggested commands execute",
    (await page.locator("#terminal-output").innerText()).includes(
      "Rohit Kumar Roy",
    ),
  );
  await page
    .locator("#system-map")
    .screenshot({ path: "artifacts/terminal.png" });
  await page.keyboard.press("Control+k");
  check(
    "Command menu opens by shortcut",
    await page.locator("#command-dialog").evaluate((dialog) => dialog.open),
  );
  await page.locator("#command-search").fill("skills");
  await page.locator("#command-search").press("Enter");
  check(
    "Command search navigates to skills",
    new URL(page.url()).hash === "#skills",
  );
  check(
    "Command menu closes on navigation",
    !(await page.locator("#command-dialog").evaluate((dialog) => dialog.open)),
  );
  await page.keyboard.press("Control+k");
  await page.keyboard.press("Escape");
  check(
    "Command menu closes with Escape",
    !(await page.locator("#command-dialog").evaluate((dialog) => dialog.open)),
  );
  await page.locator("#threat-rate").fill("64");
  check(
    "Threat control updates visible value",
    (await page.locator("#threat-value").innerText()) === "64%",
  );
  await page.locator("#motion-toggle").click();
  check(
    "Motion control pauses effects",
    await page
      .locator("html")
      .evaluate((element) => element.classList.contains("motion-paused")),
  );
  await page.reload({ waitUntil: "networkidle" });
  check(
    "Motion preference survives reload",
    (await page.locator("#motion-toggle").getAttribute("aria-pressed")) ===
      "true",
  );
  await page.locator("#motion-toggle").click();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.locator(".copy-email").click();
  check(
    "Email copy works",
    (await page.evaluate(() => navigator.clipboard.readText())) ===
      "connect.rohitroy@gmail.com",
  );
  await page.locator(".contact-form-disclosure summary").click();
  await page.locator('#contact-form input[name="name"]').fill("Portfolio QA");
  await page
    .locator('#contact-form input[name="email"]')
    .fill("test@example.com");
  await page
    .locator("#contact-form textarea")
    .fill("Local test; intercepted and never sent.");
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"ok":true}',
    }),
  );
  await page.locator('#contact-form button[type="submit"]').click();
  await page.waitForFunction(() =>
    document
      .querySelector("#contact-feedback")
      .textContent.includes("Message sent"),
  );
  check(
    "Contact form handles successful response",
    (await page.locator('#contact-form input[name="name"]').inputValue()) ===
      "",
  );
  await page.unroute("https://formspree.io/**");
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({ status: 500, contentType: "application/json", body: "{}" }),
  );
  await page.locator('#contact-form input[name="name"]').fill("Portfolio QA");
  await page
    .locator('#contact-form input[name="email"]')
    .fill("test@example.com");
  await page
    .locator("#contact-form textarea")
    .fill("Failure case; also intercepted.");
  await page.locator('#contact-form button[type="submit"]').click();
  await page.waitForFunction(() =>
    document
      .querySelector("#contact-feedback")
      .textContent.includes("Couldn’t confirm"),
  );
  check(
    "Contact failure preserves the draft",
    (await page.locator("#contact-form textarea").inputValue()) ===
      "Failure case; also intercepted.",
  );
  check(
    "Contact submit recovers after failure",
    await page.locator('#contact-form button[type="submit"]').isEnabled(),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  check(
    "System reduced-motion preference is respected",
    await page
      .locator("html")
      .evaluate((element) => element.classList.contains("motion-paused")),
  );
  check(
    "Reduced motion keeps Kirby docked",
    !(await page
      .locator("#dot-character")
      .evaluate((el) => el.classList.contains("following"))),
  );
  check(
    "Reduced motion disables animated decoration",
    await page
      .locator(".radar-sweep")
      .evaluate(
        (element) => getComputedStyle(element).animationName === "none",
      ),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".contact-form-disclosure summary").click();
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => scrollTo(0, 0));
    check(
      `No horizontal page overflow at ${width}px`,
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".menu-toggle").click();
  check(
    "Mobile navigation opens",
    await page.locator("#mobile-nav").isVisible(),
  );
  await page.locator('#mobile-nav a[href="#about"]').click();
  check(
    "Mobile navigation closes after selection",
    !(await page.locator("#mobile-nav").isVisible()),
  );
  await page.goto(base, { waitUntil: "networkidle" });
  await page.screenshot({ path: "artifacts/mobile-hero.png" });
  await page.locator("#system-map").scrollIntoViewIfNeeded();
  await page.locator('[data-node="postgresql"]').click();
  check(
    "Mobile map can reach offscreen nodes",
    (await page.locator("#map-title").innerText()) === "PostgreSQL",
  );
  await page
    .locator("#system-map")
    .screenshot({ path: "artifacts/mobile-map.png" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(base, { waitUntil: "networkidle" });
    for (
      let y = 0;
      y < (await page.locator("body").evaluate((e) => e.scrollHeight));
      y += 650
    ) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await page.waitForTimeout(100);
    }
    await page.waitForTimeout(850);
    await page.screenshot({
      path: `artifacts/${width === 390 ? "mobile" : "desktop"}-full.png`,
      fullPage: true,
    });
  }
  assert.deepEqual(errors, [], "No JavaScript runtime errors");
  check("No JavaScript runtime errors", errors.length === 0);
  const noJS = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const basic = await noJS.newPage();
  await basic.goto(base);
  check(
    "Core content remains accessible without JavaScript",
    (await basic.locator("#projects h2").isVisible()) &&
      (await basic.locator(".achievement").isVisible()),
  );
  await noJS.close();
  const report = {
    passed: checks.length,
    checks,
    runtimeErrors: errors,
    contactRequests: "Mocked locally; no messages sent",
  };
  await writeFile(
    "artifacts/verification.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
