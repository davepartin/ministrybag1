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
  { file: 'armor-of-god.html', begin: true, clicks: 2, label: /Step 3 of /, pills: null },
  { file: 'biblical-storyline.html', begin: true, clicks: 0, label: 'Step 1 of 6', pills: 6 },
  { file: 'fruit-of-spirit.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'valley-road.html', begin: true, clicks: 0, label: /Step 1 of /, pills: null },
  { file: 'great-exchange3.html', begin: false, startAtStep1: true, clicks: 0, label: /Step 1 of /, pills: null }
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

    const opening = await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')].map(b => (b.textContent || '').replace(/\s+/g, ' ').trim());
      const back = [...document.querySelectorAll('button')].find(b => /^(←\s*)?Back$/i.test((b.textContent || '').replace(/\s+/g, ' ').trim()));
      const style = back ? getComputedStyle(back) : null;
      const count = document.querySelector('.house-step-nav .step-count, .gt-step-nav .step-count, .step-nav .step-count, .step-count, #step-count, #stepCount');
      const nav = document.querySelector('.house-step-nav, .gt-step-nav, .step-nav');
      const pills = nav ? [...nav.querySelectorAll('.step-dot, .step-dot-btn, .step-pill, .dot')].filter(d => getComputedStyle(d).display !== 'none') : [];
      const current = pills.filter(d => d.classList.contains('current') || d.classList.contains('house-current') || d.getAttribute('aria-current') === 'step');
      return {
        buttons,
        hasBack: !!back,
        backDisabled: !!(back && back.disabled),
        backVisible: !!(back && style && style.visibility !== 'hidden' && style.display !== 'none' && back.getBoundingClientRect().width > 0),
        label: count ? count.textContent.trim() : '',
        pillN: pills.length,
        currentN: current.length
      };
    });
    const tag = job.file;
    ck(tag + ' opening Back visible', opening.backVisible);
    ck(tag + ' opening Back disabled', opening.backDisabled);
    ck(tag + ' no See the whole picture/story', !opening.buttons.some(n => /see the whole (picture|story)/i.test(n) || /show whole /i.test(n)));
    if (job.startAtStep1) {
      ck(tag + ' starts at Step 1 ' + opening.label, /Step 1 of /.test(opening.label));
      ck(tag + ' first pill lit', opening.currentN === 1);
      ck(tag + ' opening Next not Begin', opening.buttons.some(n => /^Next/i.test(n)) && !opening.buttons.some(n => /^Begin/i.test(n)));
    } else {
      ck(tag + ' opening Ready', opening.label === 'Ready');
      ck(tag + ' opening Begin not Explore', opening.buttons.some(n => /^Begin/i.test(n)) && !opening.buttons.some(n => /^(Explore|Walk the road)/i.test(n)));
      ck(tag + ' opening dots unlit', opening.pillN > 0 && opening.currentN === 0);
    }

    if (job.begin) {
      const begin = page.getByRole('button', { name: /^Begin/i }).first();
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
