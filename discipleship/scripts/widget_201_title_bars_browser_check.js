#!/usr/bin/env node
// 201 widgets use the series title bar: dark #2C2416 bar, white 17px title on the left,
// lesson code on the right in #E5DEC9, one line, no sideways scroll, inside each lesson
// and on its own. Serve discipleship/ and pass GT_BASE_URL (index.html URL); GT_CHROMIUM_PATH optional.
'use strict';
const assert = require('assert/strict');
const { chromium } = require('playwright');
const base = process.env.GT_BASE_URL || 'http://127.0.0.1:8765/index.html';
const root = base.replace(/index\.html.*$/, '');
const W = [['great-exchange3', '201-02', 'The Great Exchange'], ['guide-spirit2', '201-03', 'The Holy Spirit, the GUIDE'], ['deep-roots', '201-04', 'Roots of Discipline'], ['biblical-storyline', '201-06', 'The Biblical Storyline'], ['oia-method', '201-07', 'Observe, Interpret, Apply'], ['grace-diagram', '201-08', 'The Grace and Mercy Cycle'], ['fruit-of-spirit', '201-09', 'The Fruit of the Spirit']];
let checks = 0; const ck = (l, v) => { assert.ok(v, l); checks++; };
const read = () => { const h = document.querySelector('.title-bar'), t = h.querySelector('h1'), c = h.querySelector('.course-tag'); const hr = h.getBoundingClientRect(), tr = t.getBoundingClientRect(), br = c.getBoundingClientRect(); return { bg: getComputedStyle(h).backgroundColor, color: getComputedStyle(t).color, font: getComputedStyle(t).fontSize, title: t.textContent.trim(), code: c.textContent.trim(), codeColor: getComputedStyle(c).color, gap: br.left - tr.right, left: tr.left - hr.left, right: hr.right - br.right, height: hr.height, oneLine: tr.height < 26, fit: document.documentElement.scrollWidth <= innerWidth + 1 }; };
const ok = (tag, s, code, title) => {
  ck(tag + ' title and code', s.title === title && s.code === code);
  ck(tag + ' series colors and type', s.bg === 'rgb(44, 36, 22)' && s.color === 'rgb(250, 248, 243)' && s.font === '17px' && s.codeColor === 'rgb(229, 222, 201)');
  ck(tag + ' title left, code right, one line', s.gap >= 7 && s.left >= 10 && s.right >= 10 && s.height >= 34 && s.height <= 44 && s.oneLine);
  ck(tag + ' no sideways scroll', s.fit);
};
(async () => {
  const b = await chromium.launch({ headless: true, ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {}) });
  try {
    for (const width of [320, 390, 1280]) for (const [file, code, title] of W) {
      const ctx = await b.newContext({ viewport: { width, height: 844 } });
      await ctx.route('**/favicon.ico', r => r.fulfill({ status: 204, body: '' }));
      const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message));
      await p.goto(root + 'widgets/' + file + '.html', { waitUntil: 'networkidle' });
      ok(file + ' standalone ' + width, await p.evaluate(read), code, title);
      const n = Number(code.split('-')[1]);
      await p.goto(base + '#201-' + n, { waitUntil: 'domcontentloaded' });
      const el = p.locator('#session-' + n + ' iframe[src*="widgets/' + file + '"]'); await el.waitFor();
      const f = await (await el.elementHandle()).contentFrame(); await f.locator('.title-bar .course-tag').waitFor(); await p.waitForTimeout(150);
      ok(file + ' in lesson ' + width, await f.evaluate(read), code, title);
      ck(file + ' ' + width + ' no page errors', errors.length === 0);
      await ctx.close();
    }
    console.log(checks + ' 201 widget title bar checks passed.');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
