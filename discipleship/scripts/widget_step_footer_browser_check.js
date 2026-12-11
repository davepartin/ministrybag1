#!/usr/bin/env node
// House footer audit: Ready / Step N of M above 7px pills between Back and Next.
// No large ringed dots between the diagram and the card. Synthetic navigation only.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BASE = (process.argv[2] || process.env.GT_BASE_URL || 'http://127.0.0.1:8765').replace(/\/$/, '');
const SHOTS = process.env.GT_SCREENSHOT_DIR || '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const JOBS = [
  { file: 'go-be-a-light.html', begin: true, clicks: 2, label: 'Step 3 of 4', pills: 4 },
  { file: 'romans-road3.html', begin: true, clicks: 2, label: 'Step 3 of 4', pills: 4 },
  { file: 'lords-prayer.html', begin: true, clicks: 2, label: 'Step 3 of 7', pills: 7 },
  { file: 'oia-method.html', begin: true, clicks: 1, label: 'Step 2 of 6', pills: 6 },
  { file: 'grace-diagram.html', begin: true, clicks: 1, label: /Step 2 of /, pills: null },
  { file: 'three-circles.html', begin: true, clicks: 1, label: /Step 2 of /, pills: null },
  { file: 'spaces-tables.html', begin: true, clicks: 2, label: 'Step 3 of 7', pills: 7 },
  { file: 'bible-bookshelf2.html', begin: true, clicks: 2, label: 'Step 3 of 10', pills: 10 },
  { file: 'great-command-v5-201.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'marks-of-genuine-love.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'one-body.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'starting-gun.html', begin: true, stay: true, clicks: 1, label: 'Step 2 of 4', pills: 4 },
  { file: 'read-discover-respond.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'armor-of-god.html', begin: true, clicks: 2, label: /Step 3 of /, pills: null }
];

(async () => {
  const launch = { headless: true };
  if (process.env.GT_CHROMIUM_PATH) launch.executablePath = process.env.GT_CHROMIUM_PATH;
  const browser = await chromium.launch(launch);
  let ok = 0, fail = 0;
  function ck(l, c) {
    if (c) ok++;
    else { fail++; console.log('FAIL', l); }
  }

  for (const job of JOBS) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(BASE + '/widgets/' + job.file, { waitUntil: 'load' });
    await page.waitForTimeout(250);

    if (job.begin) {
      const begin = page.getByRole('button', { name: /^(Begin|Explore|Walk the road)/i }).first();
      if (await begin.count()) await begin.click();
      await page.waitForTimeout(job.file.indexOf('great-command') !== -1 ? 700 : 220);
    }
    if (job.stay) {
      const stay = page.getByRole('button', { name: /Stay and look/i }).first();
      if (await stay.count()) await stay.click();
      await page.waitForTimeout(200);
    }
    for (let i = 0; i < job.clicks; i++) {
      const next = page.getByRole('button', { name: /^Next/i }).first();
      await next.click();
      await page.waitForTimeout(180);
    }

    const state = await page.evaluate(() => {
      const nav = document.querySelector('.house-step-nav, .gt-step-nav, .step-nav');
      const count = document.querySelector('.house-step-nav .step-count, .gt-step-nav .step-count, .step-nav .step-count, .step-count, #step-count, #stepCount');
      const pills = nav ? [...nav.querySelectorAll('.step-dot, .step-dot-btn, .step-pill, .dot')].filter(d => getComputedStyle(d).display !== 'none') : [];
      const tray = document.querySelector('.step-strip, #dot-strip, .step-dots, .progress');
      const trayVisible = !!(tray && getComputedStyle(tray).display !== 'none' && tray.getBoundingClientRect().height > 12 && !tray.closest('.house-step-nav, .gt-step-nav'));
      const big = pills.some(d => d.getBoundingClientRect().height >= 20);
      const pillH = pills.map(d => Math.round(d.getBoundingClientRect().height));
      const prev = document.querySelector('#prev-btn, #prev, #back, #backBtn, [data-control="back"], .nav-btn');
      const next = document.querySelector('#next-btn, #next, #nextBtn, [data-control="next"], .nav-btn.primary, button.primary');
      const between = nav && prev && next
        ? nav.getBoundingClientRect().left >= prev.getBoundingClientRect().left - 4 &&
          nav.getBoundingClientRect().right <= next.getBoundingClientRect().right + 4
        : false;
      return {
        label: count ? count.textContent.trim() : '',
        pillN: pills.length,
        pillH,
        trayVisible,
        big,
        between,
        hasNav: !!nav
      };
    });

    const tag = job.file;
    ck(tag + ' house nav present', state.hasNav);
    if (job.label instanceof RegExp) ck(tag + ' step label ' + state.label, job.label.test(state.label));
    else ck(tag + ' step label ' + JSON.stringify(state.label), state.label === job.label);
    if (job.pills != null) ck(tag + ' pill count ' + state.pillN, state.pillN === job.pills);
    ck(tag + ' pills 7px tall ' + JSON.stringify(state.pillH), state.pillH.length > 0 && state.pillH.every(h => h >= 6 && h <= 8));
    ck(tag + ' no big mid-widget tray', !state.trayVisible && !state.big);
    ck(tag + ' footer sits between Back and Next', state.between);
    ck(tag + ' no page errors ' + errors.join(' | '), errors.length === 0);

    if (SHOTS) {
      await page.screenshot({ path: path.join(SHOTS, job.file.replace('.html', '') + '-390.png'), fullPage: true });
    }
    await ctx.close();
  }

  await browser.close();
  console.log(ok + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
