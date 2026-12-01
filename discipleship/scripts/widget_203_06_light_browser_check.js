#!/usr/bin/env node
// 203-06 Go Be a Light: 5-step City on a Hill with L-I-T (Love, Integrity, Teamwork)
// lighting up Left (30%), Middle (60%), and Right (100%) districts plus the closing
// grace step ("You do not light yourself. Jesus lit you. Now let it shine.").
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const EXPECTED_STEPS = [
  { heading: 'Go Be a Light', regionOp: 0 },
  { heading: 'L - Love', regionOp: 0.30 },
  { heading: 'I - Integrity', regionOp: 0.62 },
  { heading: 'T - Teamwork', regionOp: 1.0 },
  { heading: 'Let It Shine', regionOp: 1.0 }
];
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
    ck(`go-be-a-light ${w} no baskets or candles`, !html.includes('basket-') && !html.includes('lamp-lit-'));

    const heights = [];
    const states = [];
    for (let i = 0; i < EXPECTED_STEPS.length; i++) {
      await p.waitForTimeout(motion === 'reduce' ? 60 : 620);
      const m = await p.evaluate(() => ({
        card: document.querySelector('.verse-card-content').offsetHeight,
        on: [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','),
        sw: document.documentElement.scrollWidth,
        iw: innerWidth,
        head: document.getElementById('card-heading').textContent,
        note: document.getElementById('card-note').textContent,
        regionOp: parseFloat(document.getElementById('region-warm').style.opacity || '0')
      }));
      heights.push(m.card);
      states.push(m.on);
      ck(`go-be-a-light ${w} step ${i} fits`, m.sw <= m.iw + 1);
      ck(`go-be-a-light ${w} step ${i} heading is ${EXPECTED_STEPS[i].heading}`, m.head === EXPECTED_STEPS[i].heading);
      ck(`go-be-a-light ${w} step ${i} regional glow opacity matches`, Math.abs(m.regionOp - EXPECTED_STEPS[i].regionOp) < 0.01);
      if (i > 0) ck(`go-be-a-light ${w} step ${i} draws something new`, m.on !== states[i - 1]);
      if (i === EXPECTED_STEPS.length - 1) {
        ck(`go-be-a-light ${w} closing grace line present`, m.note.includes('You do not light yourself. Jesus lit you. Now let it shine.'));
      }
      if (i < EXPECTED_STEPS.length - 1) {
        await p.locator('#next-btn').click();
      }
    }

    ck(`go-be-a-light ${w} card height stable across all 5 steps`, new Set(heights).size === 1);

    // Back restores previous visual state
    await p.locator('#prev-btn').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 620);
    const backOn = await p.evaluate(() => [...document.querySelectorAll('.lay.is-on')].map(e => e.id).join(','));
    ck(`go-be-a-light ${w} Back restores prior state`, backOn === states[EXPECTED_STEPS.length - 2]);

    // Start Over returns to Step 0
    await p.locator('#next-btn').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 200);
    await p.locator('#next-btn').click();
    await p.waitForTimeout(motion === 'reduce' ? 60 : 200);
    const resetHead = await p.evaluate(() => document.getElementById('card-heading').textContent);
    ck(`go-be-a-light ${w} Start Over returns to Step 0`, resetHead === 'Go Be a Light');

    if (motion === 'reduce') {
      ck(`go-be-a-light ${w} reduced motion has no transitions`, await p.evaluate(() => [...document.querySelectorAll('.lay, #region-warm')].every(e => getComputedStyle(e).transitionDuration.split(',').every(d => parseFloat(d) === 0))));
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
