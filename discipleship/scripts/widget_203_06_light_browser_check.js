#!/usr/bin/env node
// 203-06 Go Be a Light: every step draws, Back restores the prior state,
// reduced motion shows finished drawings, the card height stays constant, and there are no page
// errors, horizontal overflow, or em dashes. Serve discipleship/ on 8765 or pass a base URL.
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const W = [['go-be-a-light', 9, '#203-6']];
(async () => {
  const b = await chromium.launch({ ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {}) });
  let ok = 0, fail = 0;
  const ck = (l, c) => { c ? ok++ : fail++; if (!c) console.log('FAIL', l); };
  for (const [file, steps, hash] of W) {
    for (const [w, motion] of [[375, 'reduce'], [390, 'no-preference'], [1280, 'reduce']]) {
      const ctx = await b.newContext({ viewport: { width: w, height: 844 }, reducedMotion: motion });
      await ctx.route('**/favicon.ico', r => r.fulfill({ status: 204, body: '' }));
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(`${BASE}/widgets/${file}.html`, { waitUntil: 'networkidle' });
      const text = await p.evaluate(() => document.documentElement.outerHTML);
      ck(`${file} ${w} no em dash`, !text.includes('\u2014'));
      const heights = [], states = [];
      for (let i = 0; i < steps; i++) {
        await p.waitForTimeout(motion === 'reduce' ? 60 : 700);
        const m = await p.evaluate(() => ({ card: document.querySelector('.verse-card-content').offsetHeight, on: [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','), sw: document.documentElement.scrollWidth, iw: innerWidth, head: document.getElementById('card-heading').textContent }));
        heights.push(m.card); states.push(m.on);
        ck(`${file} ${w} step ${i} fits`, m.sw <= m.iw + 1);
        ck(`${file} ${w} step ${i} has heading`, m.head.length > 0);
        if (i > 0) ck(`${file} ${w} step ${i} draws something new`, m.on !== states[i - 1]);
        if (i < steps - 1) await p.locator('#next-btn').click();
      }
      ck(`${file} ${w} card height stable`, new Set(heights).size === 1);
      await p.locator('#prev-btn').click(); await p.waitForTimeout(motion === 'reduce' ? 60 : 700);
      ck(`${file} ${w} back restores prior state`, await p.evaluate(() => [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(',')) === states[steps - 2]);
      if (motion === 'reduce') ck(`${file} ${w} reduced motion has no transitions`, await p.evaluate(() => [...document.querySelectorAll('.lay')].every(e => getComputedStyle(e).transitionDuration.split(',').every(d => parseFloat(d) === 0))));
      // Test direct basket removal in custom order (Basket 2 Complaining -> Grateful, then Basket 4 Lone wolf -> Teamwork)
      await p.goto(`${BASE}/widgets/${file}.html`, { waitUntil: 'networkidle' });
      await p.locator('#win-hit-2').click();
      await p.waitForTimeout(motion === 'reduce' ? 60 : 200);
      const b1 = await p.evaluate(() => ({
        head: document.getElementById('card-heading').textContent,
        basketOff: !document.getElementById('basket-2').classList.contains('is-on'),
        lampOn: document.getElementById('lamp-lit-2').classList.contains('is-on'),
        cityOn: document.getElementById('city-cluster-2').classList.contains('is-on'),
        glow1: document.getElementById('room-glow-1').classList.contains('is-on'),
        pill: document.getElementById('status-pill-text').textContent
      }));
      ck(`${file} ${w} basket 2 lifts to reveal Grateful lamp and city cluster`, b1.head === 'Grateful' && b1.basketOff && b1.lampOn && b1.cityOn && b1.glow1 && b1.pill.includes('1 OF 5'));
      await p.locator('#win-hit-4').click();
      await p.waitForTimeout(motion === 'reduce' ? 60 : 200);
      const b2 = await p.evaluate(() => ({
        head: document.getElementById('card-heading').textContent,
        bothLit: document.getElementById('lamp-lit-2').classList.contains('is-on') && document.getElementById('lamp-lit-4').classList.contains('is-on'),
        glow2: document.getElementById('room-glow-2').classList.contains('is-on'),
        pill: document.getElementById('status-pill-text').textContent
      }));
      ck(`${file} ${w} second basket click adds to room brightness (2 of 5)`, b2.head === 'Teamwork' && b2.bothLit && b2.glow2 && b2.pill.includes('2 OF 5'));
      ck(`${file} ${w} no errors`, errs.length === 0);
      await ctx.close();
    }
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`${BASE}/index.html${hash}`, { waitUntil: 'networkidle' });
    const ifr = p.locator(`.session.active iframe[src*="${file}"]`);
    ck(`${file} embedded in lesson`, await ifr.count() === 1);
    const f = await (await ifr.elementHandle()).contentFrame();
    const inner = await f.evaluate(() => ({ sh: document.documentElement.scrollHeight, ih: innerHeight }));
    ck(`${file} embedded without inner scroll`, inner.sh <= inner.ih + 2);
    ck(`${file} lesson no errors`, errs.length === 0);
    await ctx.close();
  }
  await b.close(); console.log(ok + ' passed, ' + fail + ' failed'); process.exitCode = fail ? 1 : 0;
})();
