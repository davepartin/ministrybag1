#!/usr/bin/env node
// 203-06 Go Be a Light: 5 woven baskets in a 2-row layout inside a single room.
// Touching each basket removes it to reveal the candle and word (Loving, Integrity, Grateful,
// Hardworking, Teamwork) and brightens the room across 5 levels (1..5). Reset Baskets restores
// the dark room. Card height stays constant, reduced motion disables transitions, and there are
// no page errors, horizontal overflow, or em dashes.
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const EXPECTED_TITLES = ['Loving', 'Integrity', 'Grateful', 'Hardworking', 'Teamwork'];
(async () => {
  const b = await chromium.launch({ ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {}) });
  let ok = 0, fail = 0;
  const ck = (l, c) => { c ? ok++ : fail++; if (!c) console.log('FAIL', l); };

  for (const [w, motion] of [[375, 'reduce'], [390, 'no-preference'], [1280, 'reduce']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 844 }, reducedMotion: motion });
    await ctx.route('**/favicon.ico', r => r.fulfill({ status: 204, body: '' }));
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(`${BASE}/widgets/go-be-a-light.html`, { waitUntil: 'networkidle' });

    const html = await p.evaluate(() => document.documentElement.outerHTML);
    ck(`go-be-a-light ${w} no em dash`, !html.includes('\u2014'));
    ck(`go-be-a-light ${w} no Hidden label`, !html.includes('Hidden'));

    const heights = [];
    const init = await p.evaluate(() => ({
      card: document.querySelector('.verse-card-content').offsetHeight,
      on: [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','),
      sw: document.documentElement.scrollWidth,
      iw: innerWidth,
      head: document.getElementById('card-heading').textContent,
      pill: document.getElementById('status-pill-text').textContent,
      cue: document.getElementById('touch-cue').textContent,
      resetDisabled: document.getElementById('next-btn').disabled
    }));
    heights.push(init.card);
    ck(`go-be-a-light ${w} initial fits`, init.sw <= init.iw + 1);
    ck(`go-be-a-light ${w} initial 5 baskets on`, init.on === 'basket-0,basket-1,basket-2,basket-3,basket-4');
    ck(`go-be-a-light ${w} initial dark room 0 of 5`, init.pill.includes('0 OF 5') && init.resetDisabled);
    ck(`go-be-a-light ${w} initial touch cue`, init.cue.includes('Touch the baskets'));

    // Touch each basket 0..4 and verify room brightness steps 1..5
    let prevOn = init.on;
    for (let i = 0; i < 5; i++) {
      await p.locator(`#win-hit-${i}`).click();
      await p.waitForTimeout(motion === 'reduce' ? 60 : 250);
      const m = await p.evaluate((idx) => ({
        card: document.querySelector('.verse-card-content').offsetHeight,
        on: [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','),
        sw: document.documentElement.scrollWidth,
        iw: innerWidth,
        head: document.getElementById('card-heading').textContent,
        basketOff: !document.getElementById(`basket-${idx}`).classList.contains('is-on'),
        lampOn: document.getElementById(`lamp-lit-${idx}`).classList.contains('is-on'),
        glowOn: document.getElementById(`room-glow-${idx + 1}`).classList.contains('is-on'),
        pill: document.getElementById('status-pill-text').textContent
      }), i);
      heights.push(m.card);
      ck(`go-be-a-light ${w} basket ${i} fits`, m.sw <= m.iw + 1);
      ck(`go-be-a-light ${w} basket ${i} heading is ${EXPECTED_TITLES[i]}`, m.head === EXPECTED_TITLES[i]);
      ck(`go-be-a-light ${w} basket ${i} lifts and lights candle`, m.basketOff && m.lampOn);
      ck(`go-be-a-light ${w} room brightness level ${i + 1} active`, m.glowOn && m.pill.includes(`${i + 1} OF 5`));
      ck(`go-be-a-light ${w} visual state changed at level ${i + 1}`, m.on !== prevOn);
      prevOn = m.on;
    }

    ck(`go-be-a-light ${w} card height stable across all states`, new Set(heights).size === 1);

    // Reset Baskets button restores all 5 baskets and dark room
    await p.locator('#next-btn').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 250);
    const afterReset = await p.evaluate(() => [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','));
    ck(`go-be-a-light ${w} Reset Baskets restores all 5 baskets`, afterReset === init.on);

    // Out-of-order basket touch: touch basket 2 (Complaining -> Grateful), then basket 4 (Lone wolf -> Teamwork)
    await p.locator('#win-hit-2').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 180);
    await p.locator('#win-hit-4').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 180);
    const custom = await p.evaluate(() => ({
      head: document.getElementById('card-heading').textContent,
      bothLit: document.getElementById('lamp-lit-2').classList.contains('is-on') && document.getElementById('lamp-lit-4').classList.contains('is-on'),
      glow2: document.getElementById('room-glow-2').classList.contains('is-on')
    }));
    ck(`go-be-a-light ${w} out-of-order basket touches combine to level 2 brightness`, custom.head === 'Teamwork' && custom.bothLit && custom.glow2);

    if (motion === 'reduce') {
      ck(`go-be-a-light ${w} reduced motion has no transitions`, await p.evaluate(() => [...document.querySelectorAll('.lay')].every(e => getComputedStyle(e).transitionDuration.split(',').every(d => parseFloat(d) === 0))));
    }
    ck(`go-be-a-light ${w} no errors`, errs.length === 0);
    await ctx.close();
  }

  // Embedded lesson check
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(`${BASE}/index.html#203-6`, { waitUntil: 'networkidle' });
  const ifr = p.locator('.session.active iframe[src*="go-be-a-light"]');
  ck('go-be-a-light embedded in lesson', await ifr.count() === 1);
  const f = await (await ifr.elementHandle()).contentFrame();
  const inner = await f.evaluate(() => ({ sh: document.documentElement.scrollHeight, ih: innerHeight }));
  ck('go-be-a-light embedded without inner scroll', inner.sh <= inner.ih + 2);
  ck('go-be-a-light lesson no errors', errs.length === 0);
  await ctx.close();

  await b.close();
  console.log(ok + ' passed, ' + fail + ' failed');
  process.exitCode = fail ? 1 : 0;
})();
