"use strict";

const fs = require("fs");
const path = require("path");
const http = require("http");
const assert = require("assert");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SHOT_DIR =
  process.env.SHOT_DIR ||
  path.join(require("os").tmpdir(), "potluck-101-05-shots");

function startStaticServer(rootDir) {
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".json": "application/json; charset=utf-8"
  };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
      if (reqPath === "/favicon.ico") {
        res.writeHead(204);
        res.end();
        return;
      }
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");
      const fullPath = path.join(rootDir, safePath === "/" ? "index.html" : safePath);
      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(fullPath);
      res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function openLesson10105(page, baseUrl) {
  await page.goto(`${baseUrl}/index.html#101-5`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#checklist-101-service-interests .checklist-tile", { timeout: 20000 });
}

async function runViewportCheck(browser, baseUrl, viewport, options = {}) {
  const context = await browser.newContext({
    viewport,
    isMobile: viewport.width < 600,
    hasTouch: viewport.width < 600,
    reducedMotion: options.reducedMotion || "no-preference"
  });
  await context.route("**/scripts/account.js", route => route.fulfill({ body: "", contentType: "text/javascript" }));
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });

  await openLesson10105(page, baseUrl);
  await page.locator("#checklist-101-service-interests").scrollIntoViewIfNeeded();

  // No horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert.strictEqual(overflow, false, `Horizontal overflow at ${viewport.width}x${viewport.height}`);

  // Touch targets, 3-column grid, phone single-screen fit & retired tiles hidden cleanly
  const layoutInfo = await page.evaluate(() => {
    const box = document.getElementById("checklist-101-service-interests");
    const boxRect = box.getBoundingClientRect();
    const tiles = Array.from(box.querySelectorAll(".checklist-tile"));
    const visible = tiles.filter((t) => !t.hasAttribute("hidden"));
    const hidden = tiles.filter((t) => t.hasAttribute("hidden"));
    const heights = visible.map((t) => Math.round(t.getBoundingClientRect().height));
    const hiddenDisplay = hidden.map((t) => getComputedStyle(t).display);
    const visibleTexts = visible.map((t) => t.textContent.trim());
    const clippedTiles = visible
      .filter((t) => t.scrollWidth > t.clientWidth + 1)
      .map((t) => t.textContent.trim());
    const nonOtherLefts = new Set(
      visible
        .filter((t) => t.textContent.trim() !== "Other")
        .map((t) => Math.round(t.getBoundingClientRect().left))
    );
    const lastVisualTile = visible.reduce((best, t) => {
      const r = t.getBoundingClientRect();
      if (!best) return { text: t.textContent.trim(), top: r.top, left: r.left };
      if (r.top > best.top + 2 || (Math.abs(r.top - best.top) <= 2 && r.left > best.left)) {
        return { text: t.textContent.trim(), top: r.top, left: r.left };
      }
      return best;
    }, null);
    return {
      blockHeight: Math.round(boxRect.height),
      colCount: nonOtherLefts.size,
      total: tiles.length,
      visible: visible.length,
      hidden: hidden.length,
      minH: Math.min(...heights),
      hiddenDisplay,
      visibleTexts,
      clippedTiles,
      lastVisualText: lastVisualTile && lastVisualTile.text
    };
  });
  console.log(`Viewport ${viewport.width}x${viewport.height}: blockHeight=${layoutInfo.blockHeight}px, cols=${layoutInfo.colCount}, minTileH=${layoutInfo.minH}px`);
  assert.strictEqual(layoutInfo.hidden, 4, "Expected 4 retired items hidden");
  assert(layoutInfo.hiddenDisplay.every((d) => d === "none"), "Retired tiles should have display:none");
  assert.strictEqual(layoutInfo.colCount, 3, `Expected 3 columns, got ${layoutInfo.colCount}`);
  assert.strictEqual(layoutInfo.clippedTiles.length, 0, `Tile text overflowed width: ${layoutInfo.clippedTiles.join(", ")}`);
  assert(layoutInfo.minH >= 30 && layoutInfo.minH <= 40, `Expected compact tile min-height (30-40px), got ${layoutInfo.minH}px`);
  assert(
    layoutInfo.blockHeight <= viewport.height - 80,
    `Expected checklist block (${layoutInfo.blockHeight}px) to fit in viewport (${viewport.height}px) without scrolling`
  );
  assert(layoutInfo.visibleTexts.every((t) => !t.includes("/")), `No visible button should contain '/': ${layoutInfo.visibleTexts.filter((t) => t.includes("/"))}`);
  for (const expectedLabel of ["Welcome Team", "Small Group", "Men's Ministry", "Women's Ministry", "Mentoring"]) {
    assert(layoutInfo.visibleTexts.includes(expectedLabel), `Missing expected button label: ${expectedLabel}`);
  }
  assert.strictEqual(layoutInfo.lastVisualText, "Other", `Expected 'Other' to be visually last, got '${layoutInfo.lastVisualText}'`);

  if (options.captureDir) {
    await page.screenshot({ path: path.join(options.captureDir, "before_white.png") });
  }

  const mobile = viewport.width < 600;
  const first = page.locator("#checklist-101-service-interests [data-index='0']");
  const second = page.locator("#checklist-101-service-interests [data-index='1']");
  const third = page.locator("#checklist-101-service-interests [data-index='2']");
  const select = tile => mobile ? tile.tap() : tile.click();

  // Prior numeric saves keep their original item indexes and open as Yes.
  await page.evaluate(() => {
    const key = "christianFoundationsResponses";
    const stored = JSON.parse(localStorage.getItem(key) || "{}");
    stored["checklist-101-service-interests"] = [11, 15];
    localStorage.setItem(key, JSON.stringify(stored));
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await first.waitFor();
  assert.strictEqual(await page.locator("#checklist-101-service-interests [data-index='15']").getAttribute("data-choice"), "yes");
  assert.strictEqual(await page.locator("#checklist-101-service-interests [data-index='11']").getAttribute("data-choice"), "yes");

  async function expectChoice(tile, choice, pressed, color) {
    assert.strictEqual(await tile.getAttribute("data-choice"), choice);
    assert.strictEqual(await tile.getAttribute("aria-pressed"), pressed);
    await page.waitForFunction(({ choice, color, index }) => {
      const el = document.querySelector(`#checklist-101-service-interests [data-index="${index}"]`);
      return el.dataset.choice === choice && getComputedStyle(el).backgroundColor === color;
    }, { choice, color, index: await tile.getAttribute("data-index") });
  }

  await select(first);
  await expectChoice(first, "yes", "true", "rgb(40, 100, 71)");
  await select(first);
  await expectChoice(first, "maybe", "mixed", "rgb(245, 213, 117)");
  await select(second);
  await expectChoice(second, "yes", "true", "rgb(40, 100, 71)");
  await select(third);
  await select(third);
  await select(third);
  if (!mobile) await page.mouse.move(0, 0);
  await expectChoice(third, "clear", "false", "rgb(255, 255, 255)");

  if (options.captureDir) {
    await page.screenshot({ path: path.join(options.captureDir, "after_colored.png") });
  }

  await page.reload({ waitUntil: "domcontentloaded" });
  await first.waitFor();
  await expectChoice(first, "maybe", "mixed", "rgb(245, 213, 117)");
  await expectChoice(second, "yes", "true", "rgb(40, 100, 71)");
  await expectChoice(third, "clear", "false", "rgb(255, 255, 255)");
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("christianFoundationsResponses"))["checklist-101-service-interests"]
  );
  assert.deepStrictEqual(saved, [-1, 1, 11, 15]);

  const viewportBehavior = await page.evaluate(() => {
    const root = document.documentElement;
    const gesture = new Event("gesturestart", { cancelable: true });
    document.dispatchEvent(gesture);
    return {
      touch: getComputedStyle(root).touchAction,
      gestureBlocked: gesture.defaultPrevented,
      scale: visualViewport.scale
    };
  });
  // Quick taps and sideways pans are held steady, but a deliberate pinch may still zoom.
  assert.strictEqual(viewportBehavior.touch, mobile ? "pan-y pinch-zoom" : "auto");
  assert.strictEqual(viewportBehavior.gestureBlocked, false);
  assert.strictEqual(viewportBehavior.scale, 1);
  const viewportMeta = await page.evaluate(() => document.querySelector('meta[name="viewport"]').content);
  assert.ok(!/user-scalable\s*=\s*no|maximum-scale/.test(viewportMeta), `Pinch zoom must stay available: ${viewportMeta}`);
  const keyText = await page.evaluate(() => document.querySelector("#checklist-101-service-interests-key").textContent);
  assert.ok(!/tap/i.test(keyText), `Key must not say tap: ${keyText}`);

  if (options.reducedMotion === "reduce") {
    const dur = await page.evaluate(() => {
      return getComputedStyle(document.querySelector("#checklist-101-service-interests .checklist-tile")).transitionDuration;
    });
    assert.strictEqual(dur, "0s", `Expected 0s transition in reduced-motion, got ${dur}`);
  }

  assert.strictEqual(errors.length, 0, `Console/page errors: ${errors.join("; ")}`);
  await context.close();
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const fixture = process.env.POTLUCK_BASE_URL ? null : await startStaticServer(ROOT);
  const url = process.env.POTLUCK_BASE_URL || fixture.url;
  const browser = await chromium.launch(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {});
  try {
    await runViewportCheck(browser, url, { width: 390, height: 844 }, { captureDir: SHOT_DIR });
    await runViewportCheck(browser, url, { width: 375, height: 812 });
    await runViewportCheck(browser, url, { width: 375, height: 667 });
    await runViewportCheck(browser, url, { width: 1280, height: 800 });
    await runViewportCheck(browser, url, { width: 390, height: 844 }, { reducedMotion: "reduce" });
    console.log(`ALL POTLUCK BUTTON CHECKS PASSED. Screenshots saved to ${SHOT_DIR}`);
  } finally {
    await browser.close();
    if (fixture) fixture.server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
