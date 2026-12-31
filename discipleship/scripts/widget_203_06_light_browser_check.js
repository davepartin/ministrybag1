#!/usr/bin/env node
// 203-06 Go Be a Light (LIT): a dark city on a hill lights up from within, one part at a time:
// L Love (left), I Integrity (middle), T Teamwork (right), then light streams out (Let It Shine).
// The card follows the series widget shell: no italics, verse in quotes with its reference,
// Back on the left, Next on the right, stable card height, no page errors, no sideways scroll,
// no em dashes, and wording that matches the 203-06 lesson.
const { chromium } = require('playwright');
const house = require('./house-step-nav-check');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const HEADINGS = ['Go Be a Light', 'L: Love', 'I: Integrity', 'T: Teamwork', 'Let It Shine'];
const REFS = ['Matthew 5:14', 'Matthew 5:7', 'Matthew 5:8', 'Matthew 5:9', 'Matthew 5:16'];
const NOTE_BITS = ['what your light looks like at work and at school.', 'Your care for others leads to kindness.', 'You do right even when it is hard.', 'You put the team ahead of yourself.', 'Let your light shine bright. Go be a light.'];
const REGION = [0, 0.3, 0.62, 1, 1];
(async () => {
  const b = await chromium.launch({ ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {}) });
  let ok = 0, fail = 0;
  const ck = (l, c) => { c ? ok++ : fail++; if (!c) console.log('FAIL', l); };
  for (const [w, motion] of [[320, 'reduce'], [375, 'reduce'], [390, 'no-preference'], [1280, 'reduce']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 844 }, reducedMotion: motion });
    await ctx.route('**/favicon.ico', r => r.fulfill({ status: 204, body: '' }));
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/widgets/go-be-a-light.html', { waitUntil: 'networkidle' });
    await p.waitForTimeout(200);
    const t = w + '/' + motion;
    ck(t + ' title', (await p.title()) === 'Go Be a Light');
    ck(t + ' lesson code', (await p.textContent('.lesson-code')).trim() === '203-06');
    ck(t + ' five step dots', (await p.locator('.step-dot').count()) === 5);
    ck(t + ' house footer between Back and Next', await p.evaluate(() => {
      const nav = document.querySelector('.house-step-nav, .gt-step-nav');
      const prev = document.getElementById('prev-btn');
      const next = document.getElementById('next-btn');
      if (!nav || !prev || !next) return false;
      const pills = [...nav.querySelectorAll('.step-dot, .dot')].filter(d => getComputedStyle(d).display !== 'none');
      return nav.getBoundingClientRect().left >= prev.getBoundingClientRect().right - 1 &&
        nav.getBoundingClientRect().right <= next.getBoundingClientRect().left + 1 &&
        pills.length === 4 && pills.every(d => {
          const h = d.getBoundingClientRect().height;
          return h >= 6 && h <= 8;
        });
    }));
    let heights = [];
    for (let i = 0; i < 5; i++) {
      const s = await p.evaluate(() => {
        const cs = el => getComputedStyle(el);
        const on = id => document.getElementById(id).classList.contains('is-on');
        const card = document.getElementById('card-content');
        const italic = [...card.querySelectorAll('*')].some(el => cs(el).fontStyle === 'italic' && el.textContent.trim());
        const prev = document.getElementById('prev-btn').getBoundingClientRect();
        const next = document.getElementById('next-btn').getBoundingClientRect();
        return {
          heading: document.getElementById('card-heading').textContent,
          ref: document.getElementById('verse-ref').textContent,
          verse: document.getElementById('verse-text').textContent,
          note: document.getElementById('card-note').textContent,
          region: +document.getElementById('region-warm').style.opacity,
          on: ['district-0', 'district-1', 'district-2', 'city-rays', 'pill-0', 'pill-1', 'pill-2'].map(on),
          cardH: card.getBoundingClientRect().height,
          italic,
          backLeft: prev.right <= next.left,
          prevLabel: document.getElementById('prev-btn').textContent,
          nextLabel: document.getElementById('next-btn').textContent,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          text: document.body.innerText
        };
      });
      const n = t + ' step ' + i;
      const hn = await house.read(p);
      ck(n + ' house step label and 7px pill dots ' + house.describe(hn), house.ok(hn, i, 4));
      ck(n + ' heading', s.heading === HEADINGS[i]);
      ck(n + ' reference', s.ref === REFS[i]);
      ck(n + ' verse is quoted', /^"/.test(s.verse.trim()) && /"$/.test(s.verse.trim()));
      ck(n + ' note matches the lesson', s.note.indexOf(NOTE_BITS[i]) !== -1);
      ck(n + ' city glow level', Math.abs(s.region - REGION[i]) < 0.01);
      ck(n + ' city lights from within, part by part', s.on[0] === (i >= 1) && s.on[1] === (i >= 2) && s.on[2] === (i >= 3) && s.on[4] === (i >= 1) && s.on[5] === (i >= 2) && s.on[6] === (i >= 3));
      ck(n + ' light streams out only at the end', s.on[3] === (i === 4));
      ck(n + ' no italics on the card', !s.italic);
      ck(n + ' Back left of Next', s.backLeft && /Back/.test(s.prevLabel));
      ck(n + ' no sideways scroll', !s.overflow);
      ck(n + ' no em dash or banned words', !/—|\btap\b|\bclick\b|widget|diagram/i.test(s.text));
      ck(n + ' LIT only as the acronym', !/lit you|light yourself/i.test(s.text));
      heights.push(Math.round(s.cardH));
      await p.click('#next-btn');
      await p.waitForTimeout(motion === 'reduce' ? 60 : 700);
    }
    ck(t + ' card height stays the same', Math.max(...heights) - Math.min(...heights) <= 1);
    ck(t + ' Start Over returns to the dark city', (await p.textContent('#card-heading')) === 'Go Be a Light' && !(await p.evaluate(() => document.getElementById('district-0').classList.contains('is-on'))));
    ck(t + ' no page errors', errs.length === 0);
    await ctx.close();
  }
  await b.close();
  console.log(ok + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
