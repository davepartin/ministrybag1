#!/usr/bin/env node
// 203-06 Go Be a Light: 5 woven baskets left-to-right (Selfish, Dishonest, Complaining, Lazy, Isolated)
// below a City on a Hill. Touching each basket removes it to reveal the candle, the L-I-G-H-T letter
// medallion, and the word (Loving, Integrity, Grateful, Hardworking, Teamwork), brightening #house-room
// in 20% steps (0.08 -> 0.26 -> 0.44 -> 0.63 -> 0.82 -> 1). Reset Baskets restores the dark state.
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const EXPECTED_TITLES = ['L - Loving', 'I - Integrity', 'G - Grateful', 'H - Hardworking', 'T - Teamwork'];
const EXPECTED_OPACITIES = [0.08, 0.26, 0.44, 0.63, 0.82, 1];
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
    ck(`go-be-a-light ${w} no top score bar`, !html.includes('status-pill-text'));
    ck(`go-be-a-light ${w} uses one-word basket labels Dishonest and Isolated`, html.includes('Dishonest') && html.includes('Isolated') && !html.includes('Cutting corners') && !html.includes('Lone wolf'));

    const heights = [];
    const init = await p.evaluate(() => ({
      card: document.querySelector('.verse-card-content').offsetHeight,
      on: [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','),
      sw: document.documentElement.scrollWidth,
      iw: innerWidth,
      head: document.getElementById('card-heading').textContent,
      roomOp: parseFloat(document.getElementById('house-room').style.opacity || '0.08'),
      cue: document.getElementById('touch-cue').textContent,
      resetDisabled: document.getElementById('next-btn').disabled
    }));
    heights.push(init.card);
    ck(`go-be-a-light ${w} initial fits`, init.sw <= init.iw + 1);
    ck(`go-be-a-light ${w} initial 5 baskets on`, init.on === 'basket-0,basket-1,basket-2,basket-3,basket-4');
    ck(`go-be-a-light ${w} initial city barely visible (0.08)`, Math.abs(init.roomOp - EXPECTED_OPACITIES[0]) < 0.01 && init.resetDisabled);
    ck(`go-be-a-light ${w} initial touch cue`, init.cue.includes('Touch the baskets'));

    // Touch each basket 0..4 left-to-right to spell L-I-G-H-T and verify +20% brightness steps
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
        roomOp: parseFloat(document.getElementById('house-room').style.opacity)
      }), i);
      heights.push(m.card);
      ck(`go-be-a-light ${w} basket ${i} fits`, m.sw <= m.iw + 1);
      ck(`go-be-a-light ${w} basket ${i} heading is ${EXPECTED_TITLES[i]}`, m.head === EXPECTED_TITLES[i]);
      ck(`go-be-a-light ${w} basket ${i} lifts and lights candle`, m.basketOff && m.lampOn);
      ck(`go-be-a-light ${w} brightness level ${i + 1} active (+20%)`, m.glowOn && Math.abs(m.roomOp - EXPECTED_OPACITIES[i + 1]) < 0.01);
      ck(`go-be-a-light ${w} visual state changed at level ${i + 1}`, m.on !== prevOn);
      prevOn = m.on;
    }

    ck(`go-be-a-light ${w} card height stable across all states`, new Set(heights).size === 1);

    // Reset Baskets button restores all 5 baskets and dark state
    await p.locator('#next-btn').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 250);
    const afterReset = await p.evaluate(() => [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','));
    ck(`go-be-a-light ${w} Reset Baskets restores all 5 baskets`, afterReset === init.on);

    // Out-of-order basket touch: touch basket 2 (Complaining -> G - Grateful), then basket 4 (Isolated -> T - Teamwork)
    await p.locator('#win-hit-2').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 180);
    await p.locator('#win-hit-4').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 180);
    const custom = await p.evaluate(() => ({
      head: document.getElementById('card-heading').textContent,
      bothLit: document.getElementById('lamp-lit-2').classList.contains('is-on') && document.getElementById('lamp-lit-4').classList.contains('is-on'),
      glow2: document.getElementById('room-glow-2').classList.contains('is-on'),
      roomOp: parseFloat(document.getElementById('house-room').style.opacity)
    }));
    ck(`go-be-a-light ${w} out-of-order basket touches combine to level 2 brightness (0.44)`, custom.head === 'T - Teamwork' && custom.bothLit && custom.glow2 && Math.abs(custom.roomOp - 0.44) < 0.01);

    if (motion === 'reduce') {
      ck(`go-be-a-light ${w} reduced motion has no transitions`, await p.evaluate(() => [...document.querySelectorAll('.lay, #house-room')].every(e => getComputedStyle(e).transitionDuration.split(',').every(d => parseFloat(d) === 0))));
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
