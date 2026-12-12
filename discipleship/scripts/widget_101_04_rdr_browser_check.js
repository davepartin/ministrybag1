#!/usr/bin/env node
/**
 * 101-04 Read, Discover, Respond widget browser verification.
 * Serve discipleship/ locally and pass RDR_BASE_URL (default http://127.0.0.1:8798/index.html).
 * Uses isolated contexts and synthetic answers only.
 */
'use strict';

const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const house = require('./house-step-nav-check');

const ROOT = path.resolve(__dirname, '..');
const BASE = process.env.RDR_BASE_URL || 'http://127.0.0.1:8798/index.html';
const SCREENSHOT_DIR = process.env.RDR_SCREENSHOT_DIR || '';
if (SCREENSHOT_DIR) fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
const lesson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', '101-04.json'), 'utf8'));

const questions = lesson.blocks.filter(b => b.type === 'question');
const seed = Object.fromEntries(questions.map((q, i) => ['question-101-' + q.id, 'SYN-rdr-answer-' + i]));
seed['question-202-unrelated'] = 'SYN-rdr-other-course';

const JOBS = [
  { width: 375, height: 667, reducedMotion: 'no-preference' },
  { width: 390, height: 844, reducedMotion: 'no-preference' },
  { width: 1280, height: 800, reducedMotion: 'no-preference' },
  { width: 390, height: 844, reducedMotion: 'reduce' }
];

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : { channel: 'chrome' })
  });

  let passed = 0;
  function check(name, ok) {
    assert.ok(ok, name);
    passed += 1;
  }

  for (const job of JOBS) {
    const tag = `${job.width}/${job.reducedMotion}`;
    const ctx = await browser.newContext({
      viewport: { width: job.width, height: job.height },
      reducedMotion: job.reducedMotion
    });
    try {
      await ctx.route('**/scripts/account.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
      await ctx.addInitScript(seed => {
        window.__rdrStorageWrites = 0;
        for (const m of ['setItem', 'removeItem', 'clear']) {
          const orig = Storage.prototype[m];
          Storage.prototype[m] = function (...args) {
            if (location.pathname.includes('read-discover-respond')) window.__rdrStorageWrites += 1;
            return orig.apply(this, args);
          };
        }
        if (window === window.top && !sessionStorage.getItem('rdrSeed')) {
          localStorage.setItem('christianFoundationsResponses', JSON.stringify(seed));
          sessionStorage.setItem('rdrSeed', '1');
        }
      }, seed);

      const page = await ctx.newPage();
      const errors = [];
      const httpErrors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => {
        if (r.url().includes('read-discover-respond') && r.status() >= 400) {
          httpErrors.push(`${r.status()} ${r.url()}`);
        }
      });

      await page.goto(`${BASE}#101-4`, { waitUntil: 'networkidle' });
      const section = page.locator('#session-4');
      await section.waitFor();

      const frameEl = section.locator('iframe[src*="widgets/read-discover-respond.html"]');
      check(`${tag}: exactly one widget iframe`, await frameEl.count() === 1);
      const frame = await (await frameEl.elementHandle()).contentFrame();
      await frame.locator('#next-btn').waitFor();
      await page.waitForTimeout(200);

      check(`${tag}: all existing questions preserved`,
        await section.locator('.question-textarea').count() === lesson.blocks.filter(b => b.type === 'question').length);
      for (const q of questions) {
        const key = 'question-101-' + q.id;
        check(`${tag}: saved answer restored ${key}`, await section.locator('#' + key).inputValue() === seed[key]);
      }
      check(`${tag}: approved placement`, await frameEl.evaluate(el => {
        const block = el.closest('.block-widget');
        return block.previousElementSibling.textContent.startsWith('Here is a simple way to listen to God in any passage') && block.nextElementSibling.textContent.includes('Try It: Nicodemus Meets Jesus');
      }));

      const layout = await frame.evaluate(() => {
        const svg = document.querySelector('.rdr-svg');
        const book = document.querySelector('#bible-open-part rect').getBoundingClientRect();
        const stage = document.querySelector('.stage').getBoundingClientRect();
        const closed = document.getElementById('bible-closed').getBoundingClientRect();
        const open = document.getElementById('bible-open-part').getBoundingClientRect();
        return { viewHeight: svg.viewBox.baseVal.height, scale: document.getElementById('bible-art').transform.baseVal.consolidate().matrix.a,
          bookRight: book.right - stage.left, width: stage.width, widgetHeight: document.getElementById('widget').getBoundingClientRect().height,
          closedRight: closed.right, openRight: open.right, closedLeft: closed.left, openLeft: open.left,
          stageHeight: stage.height, svgWidth: svg.getBoundingClientRect().width };
      });
      check(`${tag}: diagram is 30 percent shorter`, layout.viewHeight === 116 && layout.stageHeight <= layout.svgWidth * 166 / 440 * 0.72 + 7);
      check(`${tag}: Bible is half size and stays on left`, layout.scale === 0.5 && layout.bookRight < layout.width * 0.25);
      check(`${tag}: closed book is right-aligned and leaves room to open left`, Math.abs(layout.closedRight - layout.openRight) < 2 && layout.closedLeft > layout.openLeft + 15);
      if (job.width < 560) {
        const topbarHeight = await page.locator('.lesson-topbar').evaluate(e => e.getBoundingClientRect().height);
        check(`${tag}: complete widget fits below phone header`, layout.widgetHeight <= job.height - topbarHeight - 16);
      }

      const cardHeight = await frame.locator('#card-content').evaluate(e => e.getBoundingClientRect().height);
      const stepCount = await frame.locator('.step-dot').count();
      check(`${tag}: six study steps present`, stepCount === 6);

      for (let s = 0; s < stepCount; s++) {
        if (s > 0) await frame.locator('#next-btn').click();
        const dur = Number(await frame.locator('#widget').getAttribute('data-step-dur')) || 0;
        if (job.reducedMotion === 'reduce') {
          check(`${tag}: reduced motion instant step ${s}`, dur === 0 && await frame.locator('#widget').evaluate(e => e.classList.contains('is-instant')));
        }
        if (s === 1 && dur) {
          const sample = () => frame.locator('#clip-bible-rect').evaluate(e => ({ x: Number(e.getAttribute('x')), width: Number(e.getAttribute('width')) }));
          await page.waitForTimeout(70);
          const before = await sample();
          await page.waitForTimeout(110);
          const after = await sample();
          check(`${tag}: opening wipe travels right to left`, after.x < before.x && after.width > before.width && Math.abs(after.x + after.width - 132) < 0.01);
        }
        if (dur) await page.waitForTimeout(dur + 80);

        check(`${tag}: active dot step ${s}`,
          await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === String(s));
        const hn = await house.read(frame);
        check(`${tag}: step ${s} house step label and 7px pill dots ${house.describe(hn)}`, house.ok(hn, s, stepCount - 1));
        check(`${tag}: constant card height step ${s}`,
          await frame.locator('#card-content').evaluate((e, h) => Math.abs(e.getBoundingClientRect().height - h) <= 1, cardHeight));
        check(`${tag}: card content fits step ${s}`, await frame.locator('#card-content').evaluate(e => e.scrollHeight <= e.clientHeight + 1));
        check(`${tag}: iframe includes full widget step ${s}`, await frameEl.evaluate(e => e.clientHeight) >= await frame.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)) - 1);
        check(`${tag}: zero horizontal overflow step ${s}`,
          await frame.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1) &&
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

        if (s === 0 || s === 1) {
          const vis = await frame.evaluate(() => {
            const c = getComputedStyle(document.getElementById('bible-closed')).opacity;
            const o = getComputedStyle(document.getElementById('bible-open-part')).opacity;
            const wm = getComputedStyle(document.getElementById('passage-watermark')).opacity;
            const pt = getComputedStyle(document.getElementById('passage-text')).opacity;
            const dim = document.getElementById('passage-box').classList.contains('is-dim');
            return { c: Number(c), o: Number(o), wm: Number(wm), pt: Number(pt), dim };
          });
          if (s === 0) {
            check(`${tag}: step 0 closed Bible + dimmed watermarked passage`,
              vis.c === 1 && vis.o === 0 && vis.dim && vis.wm === 1 && vis.pt <= 0.25);
          } else {
            check(`${tag}: step 1 open Bible + foreground passage`,
              vis.c === 0 && vis.o === 1 && !vis.dim && vis.wm === 0 && vis.pt === 1);
          }
        }

        if (SCREENSHOT_DIR && tag === '390/no-preference' && [0, 1, 2, 5].includes(s)) {
          await frameEl.screenshot({ path: path.join(SCREENSHOT_DIR, `step-${s}.png`) });
        }
      }

      const gaps = await frame.evaluate(() => [1, 2, 3].map(i => {
        const g = document.getElementById(`lane-${i}`);
        return g.querySelector('.lane-cue').getBoundingClientRect().left - g.querySelector('.lane-title').getBoundingClientRect().right;
      }));
      check(`${tag}: SVG lane title/cue spacing >= 12px`, gaps.every(px => px >= 12));

      // Center the widget so the lesson's sticky header cannot sit over the lane.
      // The page may scroll smoothly, so let it settle before clicking.
      await frameEl.evaluate(e => e.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(500);
      await frame.locator('#lane-1').click({ force: true });
      await frame.waitForFunction(() => document.querySelector('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '2', null, { timeout: 2000 }).catch(() => {});
      check(`${tag}: lane tap jumps to step 2`,
        await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '2');
      await frame.locator('#prev-btn').click();
      check(`${tag}: Back returns to step 1`,
        await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '1');
      // Ahead dots are a progress hint only, so walk to the last step with Next,
      // then check that Space on a dot already seen revisits it.
      for (let n = 2; n <= 5; n++) await frame.locator('#next-btn').click();
      await page.waitForTimeout(700);
      await frame.locator('.step-dot[data-step="3"]').focus();
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);
      check(`${tag}: Space on a seen dot revisits step 3`,
        await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '3');
      await frame.locator('#next-btn').click();
      await frame.locator('#next-btn').click();
      await page.waitForTimeout(700);
      check(`${tag}: Next reaches the final step`,
        await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '5');
      await frame.locator('#next-btn').click();
      check(`${tag}: Start Over returns to step 0`,
        await frame.locator('.step-dot[aria-pressed="true"]').getAttribute('data-step') === '0' &&
        await frame.locator('#prev-btn').isDisabled());

      await page.waitForTimeout(200);
      await frame.evaluate(() => {
        window.__idleMut = 0;
        new MutationObserver(ms => { window.__idleMut += ms.length; })
          .observe(document.getElementById('widget'), { subtree: true, attributes: true, childList: true, characterData: true });
      });
      await page.waitForTimeout(450);
      check(`${tag}: zero idle DOM mutations`, await frame.evaluate(() => window.__idleMut) === 0);
      check(`${tag}: widget never writes storage`, await frame.evaluate(() => window.__rdrStorageWrites) === 0);
      check(`${tag}: zero page or HTTP errors`, errors.length === 0 && httpErrors.length === 0);

      const editKey = 'question-101-' + questions[0].id;
      await section.locator('#' + editKey).fill('SYN-rdr-edited');
      await page.reload();
      await section.locator('#' + editKey).waitFor();
      check(`${tag}: edited answer survives reload`, await section.locator('#' + editKey).inputValue() === 'SYN-rdr-edited');
      check(`${tag}: all other saved answers remain exact`, await page.evaluate(({ seed, editKey }) => {
        const saved = JSON.parse(localStorage.getItem('christianFoundationsResponses'));
        return Object.entries(seed).every(([k,v]) => saved[k] === (k === editKey ? 'SYN-rdr-edited' : v));
      }, { seed, editKey }));
      await page.locator('#email-lesson-btn').click();
      const outgoing = await page.locator('#export-preview-text').textContent();
      check(`${tag}: Email contains all nine current answers`, outgoing.includes('SYN-rdr-edited') && questions.slice(1).every(q => outgoing.includes(seed['question-101-' + q.id])));
      check(`${tag}: Email excludes another course`, !outgoing.includes('SYN-rdr-other-course'));
      console.log(`PASS ${tag}: card=${cardHeight}px`);
    } finally {
      await ctx.close();
    }
  }

  await browser.close();
  console.log(`${passed} 101-04 Read, Discover, Respond widget checks passed.`);
})().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
