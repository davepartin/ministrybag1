#!/usr/bin/env node
'use strict';
/**
 * 202-07 Help Someone Up (Option 2) Studio Wash widget verification.
 * Checks direct and embedded views across 375px, 390px, and 1280px in both
 * normal and prefers-reduced-motion: reduce modes using synthetic data only.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

let passed = 0;
let failed = 0;

function assert(name, cond, detail) {
  if (cond) {
    passed += 1;
    console.log('PASS: ' + name);
  } else {
    failed += 1;
    console.error('FAIL: ' + name + (detail ? ' -> ' + detail : ''));
  }
}

function createServer() {
  return http.createServer((req, res) => {
    const clean = (req.url || '/').split('?')[0];
    const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
    const filePath = path.resolve(ROOT, rel);
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
}

(async () => {
  const lessonData = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', '202-07.json'), 'utf8'));
  const widgetHtml = fs.readFileSync(path.join(ROOT, 'widgets', 'help-someone-up.html'), 'utf8');
  assert('help-someone-up.html has zero Unicode em dashes', !widgetHtml.includes('\u2014'));
  assert('help-someone-up.html never references localStorage', !/localStorage/i.test(widgetHtml));
  assert('202-07.json embeds help-someone-up.html with zero bridge references',
    lessonData.blocks.some((b) => b.type === 'widget' && b.src === 'widgets/help-someone-up.html') &&
    !/bridge/i.test(JSON.stringify(lessonData)));

  const activeQuestions = lessonData.blocks.filter((b) => b.type === 'question');
  const seed = { gt_answers_v2_migrated: true };
  activeQuestions.forEach((q, idx) => { seed['question-202-' + q.id] = 'SYN-202-07-' + idx; });

  const srv = createServer();
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const baseUrl = 'http://127.0.0.1:' + srv.address().port;
  const launch = { headless: true };
  if (process.env.GT_CHROMIUM_PATH) launch.executablePath = process.env.GT_CHROMIUM_PATH;
  const browser = await chromium.launch(launch);

  const cases = [
    { name: '375/no-preference', viewport: { width: 375, height: 812 }, reducedMotion: 'no-preference' },
    { name: '390/no-preference', viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' },
    { name: '1280/no-preference', viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' },
    { name: '375/reduce', viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' },
    { name: '390/reduce', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' },
    { name: '1280/reduce', viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }
  ];

  // 1. Direct standalone checks across 375, 390, 1280
  for (const width of [375, 390, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));

    await page.goto(baseUrl + '/widgets/help-someone-up.html', { waitUntil: 'networkidle' });
    await page.locator('#widget').waitFor({ state: 'visible' });

    const d0 = await page.evaluate(() => ({
      h1: document.querySelector('.title-bar h1').textContent.trim(),
      tag: document.querySelector('.course-tag').textContent.trim(),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      cardH: document.getElementById('cardContent').getBoundingClientRect().height,
      dots: document.querySelectorAll('.dot-nav .dot').length,
      label: document.getElementById('step-count').textContent.trim(),
      text: document.body.innerText
    }));
    assert('direct ' + width + 'px header, Ready label & 4 pill dots', d0.h1 === 'Help Someone Up' && d0.tag === '202-07' && d0.dots === 4 && d0.label === 'Ready');
    assert('direct ' + width + 'px no overflow & no Tap Begin', !d0.overflow && !/tap begin/i.test(d0.text));
    const words = await page.evaluate(() => Array.from(document.querySelectorAll('.word-rest')).map((w) => w.textContent.trim()));
    assert('direct ' + width + 'px rungs spell TIME, TALENTS, TREASURE in full', words.join(',') === 'TIME,TALENTS,TREASURE', words.join(','));
    const allCardText = [];
    const allRefs = [];
    for (let i = 0; i < 5; i++) {
      if (i > 0) await page.locator('#next-btn').click();
      const s = await page.evaluate(() => ({
        txt: document.getElementById('cardContent').textContent,
        ref: document.querySelector('#cardContent .verse-ref').textContent.trim()
      }));
      allCardText.push(s.txt);
      allRefs.push(s.ref);
    }
    const cardText = allCardText.join(' ');
    assert('direct ' + width + 'px card copy avoids "down to" phrasing', !/\bdown to\b|\bwalk down\b|\bcame down\b/i.test(cardText));
    assert('direct ' + width + 'px card copy keeps steward language (no "your money", "your talents", "your treasure")', !/\byour (money|talents|treasure)\b/i.test(cardText));
    assert('direct ' + width + 'px cards walk through the Parable of the Talents in order (25:14, 16, 17, 20, 21)', allRefs.join('|') === 'Matthew 25:14|Matthew 25:16|Matthew 25:17|Matthew 25:20|Matthew 25:21', allRefs.join('|'));

    await page.waitForTimeout(200);
    const dEnd = await page.evaluate(() => ({
      stage: document.getElementById('widget').getAttribute('data-stage'),
      built: document.querySelectorAll('.rung.is-built').length,
      cardH: document.getElementById('cardContent').getBoundingClientRect().height,
      nextText: document.getElementById('next-btn').textContent.trim()
    }));
    assert('direct ' + width + 'px reaches Step 4 with 3 rungs built and stable card',
      dEnd.stage === '4' && dEnd.built === 3 && Math.abs(dEnd.cardH - d0.cardH) < 2 && /Start Over/.test(dEnd.nextText),
      JSON.stringify(dEnd));
    assert('direct ' + width + 'px zero errors', errs.length === 0, errs.join('; '));
    await context.close();
  }

  // 2. Embedded in #202-7 across all 6 width/motion cases
  const expectedTitles = [
    'Entrusted to You',
    'His Time',
    'His Talents',
    'His Treasure',
    'Help Someone Up'
  ];

  for (const cfg of cases) {
    const context = await browser.newContext({ viewport: cfg.viewport, reducedMotion: cfg.reducedMotion });
    await context.route('**/scripts/account.js', (r) => r.fulfill({ body: '', contentType: 'text/javascript' }));
    await context.addInitScript((s) => {
      window.__hsuStorageWrites = 0;
      ['setItem', 'removeItem', 'clear'].forEach((m) => {
        const orig = Storage.prototype[m];
        Storage.prototype[m] = function () {
          if (location.pathname.indexOf('help-someone-up') !== -1) window.__hsuStorageWrites += 1;
          return orig.apply(this, arguments);
        };
      });
      if (window === window.top && !sessionStorage.getItem('hsu-seeded')) {
        localStorage.setItem('christianFoundationsResponses', JSON.stringify(s));
        sessionStorage.setItem('hsu-seeded', '1');
      }
    }, seed);

    const page = await context.newPage();
    const errs = [];
    const httpErrs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
    page.on('response', (r) => {
      if (r.url().includes('help-someone-up') && r.status() >= 400) httpErrs.push(r.status() + ' ' + r.url());
    });

    await page.goto(baseUrl + '/index.html#202-7', { waitUntil: 'networkidle' });
    const lesson = page.locator('#session-7.active');
    await lesson.waitFor({ state: 'visible', timeout: 20000 });

    const frameEl = lesson.locator('iframe.gt-widget-frame[src*="help-someone-up.html"]');
    await frameEl.waitFor({ state: 'visible', timeout: 20000 });

    assert(cfg.name + ' embeds Help Someone Up widget',
      (await frameEl.count()) === 1 && (await frameEl.getAttribute('title')) === 'Help Someone Up');
    assert(cfg.name + ' preserves 7 active answers and Widow sequence',
      (await lesson.locator('.question-textarea').count()) === 7 &&
      (await lesson.locator('#question-202-202-07-heart').inputValue()) === seed['question-202-202-07-heart'] &&
      (await lesson.locator('img[src*="202-07-two-coins-seq"]').count()) >= 1);

    const frame = page.frameLocator('#session-7.active iframe.gt-widget-frame[src*="help-someone-up.html"]');
    await frame.locator('#widget').waitFor({ state: 'visible' });
    await frame.locator('#gt-focus-modality').waitFor({ state: 'attached', timeout: 10000 });

    const initialStorage = await page.evaluate(() => localStorage.getItem('christianFoundationsResponses'));
    const cardH0 = await frame.locator('#cardContent').evaluate((el) => el.getBoundingClientRect().height);
    const waitStep = cfg.reducedMotion === 'reduce' ? 50 : 280;

    let allOk = true;
    for (let s = 0; s < 5; s++) {
      if (s > 0) {
        await frame.locator('#next-btn').click();
        await page.waitForTimeout(waitStep);
      }
      const snap = await frame.locator('body').evaluate(() => {
        return {
          title: document.getElementById('cardTitle').textContent.trim(),
          ref: document.querySelector('#cardContent .verse-ref').textContent.trim(),
          stage: document.getElementById('widget').getAttribute('data-stage'),
          built: document.querySelectorAll('.rung.is-built').length,
          cardH: document.getElementById('cardContent').getBoundingClientRect().height,
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          nextH: document.getElementById('next-btn').getBoundingClientRect().height
        };
      });
      const expectedBuilt = Math.min(3, s);
      const ok = snap.title === expectedTitles[s] &&
        snap.ref.length > 0 &&
        snap.stage === String(s) &&
        snap.built === expectedBuilt &&
        Math.abs(snap.cardH - cardH0) < 2 &&
        !snap.overflow &&
        snap.nextH >= 44;
      if (!ok) {
        allOk = false;
        assert(cfg.name + ' step ' + s, false, JSON.stringify(snap));
      }
    }
    assert(cfg.name + ' all 5 steps progress cleanly with locked card height', allOk);

    await frame.locator('#prev-btn').click();
    await page.waitForTimeout(waitStep);
    assert(cfg.name + ' Back returns to Step 3', (await frame.locator('#step-count').textContent()).trim() === 'Step 3 of 4');

    const seenDot = frame.locator('.dot-nav .dot').nth(1);
    await seenDot.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(waitStep);
    const kbdOutline = await seenDot.evaluate((el) => getComputedStyle(el).outlineColor);
    assert(cfg.name + ' keyboard seen dot selects Step 2 with focus-modality ring',
      (await frame.locator('#step-count').textContent()).trim() === 'Step 2 of 4' && /42,\s*111,\s*158/.test(kbdOutline),
      kbdOutline);

    await frame.locator('#next-btn').click();
    await frame.locator('#next-btn').click();
    await frame.locator('#next-btn').click();
    await page.waitForTimeout(waitStep);
    const ptrOutline = await frame.locator('#next-btn').evaluate((el) => getComputedStyle(el).outlineStyle);
    assert(cfg.name + ' Start Over resets to Ready and pointer click stays quiet',
      (await frame.locator('#step-count').textContent()).trim() === 'Ready' &&
      (await frame.locator('#prev-btn').isDisabled()) &&
      ptrOutline === 'none',
      'outline=' + ptrOutline);

    await page.waitForTimeout(150);
    const iframeFits = await frameEl.evaluate((el) => el.clientHeight) >=
      (await frame.locator('body').evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight))) - 2;
    assert(cfg.name + ' iframe height covers full widget', iframeFits);

    await page.setViewportSize({ width: cfg.viewport.width, height: cfg.viewport.height - 80 });
    await page.waitForTimeout(220);
    const cardHAfter = await frame.locator('#cardContent').evaluate((el) => el.getBoundingClientRect().height);
    assert(cfg.name + ' height-only resize keeps card height stable', Math.abs(cardHAfter - cardH0) < 2);

    assert(cfg.name + ' widget writes zero storage & preserves saved answers',
      (await frame.locator('body').evaluate(() => window.__hsuStorageWrites)) === 0 &&
      (await page.evaluate(() => localStorage.getItem('christianFoundationsResponses'))) === initialStorage);

    assert(cfg.name + ' zero page/console/HTTP errors', errs.length === 0 && httpErrs.length === 0, errs.concat(httpErrs).join('; '));
    await context.close();
  }

  await browser.close();
  srv.close();
  console.log('\nTotal: ' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
