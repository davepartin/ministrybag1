#!/usr/bin/env node
/**
 * 203-02 Personal Ministry Map (widgets/personal-ministry-map.html) browser verification.
 * Tests widths 320, 375, 390, and 1280 with motion on ('no-preference') and 'reduce':
 * - all seven headings and references (and exact Begin / Next / Start Over labels)
 * - constant card height across all seven steps
 * - Back button is left of Next button
 * - zero italics, zero em dashes, and zero banned words (tap, click, widget, diagram, restart, notice, imagine, picture, think of)
 * - zero horizontal overflow (scrollWidth <= innerWidth)
 * - zero page or console errors, zero storage writes, and BLESS prayer-hand icon loads cleanly
 * - WCAG AA contrast (>= 4.5:1) across all visible HTML and SVG text on every step
 * - accessible names on every button and step dot, and instant transitions under reduced motion
 */
'use strict';

const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const EXTERNAL_BASE = (process.argv[2] || process.env.PM_MAP_BASE_URL || '').replace(/\/$/, '');
const SCREENSHOT_DIR = process.env.PM_MAP_SCREENSHOT_DIR || '';
if (SCREENSHOT_DIR) fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const EXPECTED_STEPS = [
  { heading: 'Your Personal Ministry', ref: 'Genesis 12:2', count: 'Start', nextRe: /^Begin/ },
  { heading: 'Family', ref: 'Acts 16:31', count: 'Step 1 of 6', nextRe: /^Next/ },
  { heading: 'Friends', ref: 'Mark 2:5', count: 'Step 2 of 6', nextRe: /^Next/ },
  { heading: 'Faces You Know', ref: 'Colossians 4:5', count: 'Step 3 of 6', nextRe: /^Next/ },
  { heading: 'Strangers', ref: '1 Peter 3:15', count: 'Step 4 of 6', nextRe: /^Next/ },
  { heading: 'Who Knows Jesus?', ref: '1 Timothy 2:3-4', count: 'Step 5 of 6', nextRe: /^Next/ },
  { heading: 'Begin with Prayer', ref: 'Colossians 4:2-3', count: 'Step 6 of 6', nextRe: /Start Over$/ }
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (reqPath === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const full = path.resolve(ROOT, rel);
      if (!full.startsWith(ROOT)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      fs.readFile(full, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(full).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ server: srv, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const BANNED_RE = /\b(tap|click|widget|diagram|restart|notice|imagine|picture)\b|think\s+of/i;

(async () => {
  const local = EXTERNAL_BASE ? null : await startStaticServer();
  const baseUrl = EXTERNAL_BASE || local.baseUrl;
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.GT_CHROMIUM_PATH ? { executablePath: process.env.GT_CHROMIUM_PATH } : {})
  });

  let ok = 0;
  let fail = 0;
  function ck(label, cond, detail) {
    if (cond) {
      ok++;
    } else {
      fail++;
      console.error('FAIL:', label + (detail ? ' | ' + detail : ''));
    }
  }

  try {
    const widths = [320, 375, 390, 1280];
    const motions = ['no-preference', 'reduce'];

    for (const width of widths) {
      for (const motion of motions) {
        const tag = `${width}px/${motion}`;
        const ctx = await browser.newContext({
          viewport: { width, height: 844 },
          reducedMotion: motion,
          deviceScaleFactor: width === 390 && motion === 'no-preference' && SCREENSHOT_DIR ? 2 : 1
        });
        const page = await ctx.newPage();
        await ctx.route('**/favicon.ico', r => r.fulfill({ status: 204, body: '' }));
        const pageErrors = [];
        page.on('pageerror', err => pageErrors.push(err.message));
        page.on('console', msg => {
          if (msg.type() === 'error') pageErrors.push(msg.text());
        });

        const resp = await page.goto(`${baseUrl}/widgets/personal-ministry-map.html`, { waitUntil: 'networkidle' });
        ck(`${tag} HTTP 200`, resp && resp.status() === 200);

        const rawHtml = await page.evaluate(() => document.documentElement.outerHTML);
        ck(`${tag} no em dashes in HTML`, !rawHtml.includes('\u2014'));

        // Accessible names on all buttons and step dots
        const btnNames = await page.evaluate(() => {
          const btns = [...document.querySelectorAll('button')];
          return {
            total: btns.length,
            dotCount: document.querySelectorAll('.step-dot').length,
            allNamed: btns.every(b => ((b.getAttribute('aria-label') || b.textContent || '').trim().length > 0))
          };
        });
        ck(`${tag} 7 step dots and 2 nav buttons all named`, btnNames.dotCount === 7 && btnNames.total === 9 && btnNames.allNamed);

        const cardHeights = [];

        for (let stepIdx = 0; stepIdx < EXPECTED_STEPS.length; stepIdx++) {
          const exp = EXPECTED_STEPS[stepIdx];
          await page.waitForTimeout(motion === 'reduce' ? 40 : 480);

          if (width === 390 && motion === 'no-preference' && SCREENSHOT_DIR) {
            await page.screenshot({
              path: path.join(SCREENSHOT_DIR, `ministry-map-step-${stepIdx}-390x844.png`),
              fullPage: false
            });
          }

          const state = await page.evaluate(() => {
            function parseRgb(str) {
              if (!str) return null;
              const m = str.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+))?\s*\)/);
              if (m) {
                return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
              }
              const s = str.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)/);
              if (s) {
                return [Number(s[1]) * 255, Number(s[2]) * 255, Number(s[3]) * 255, s[4] === undefined ? 1 : Number(s[4])];
              }
              return null;
            }
            function blend(fg, bg) {
              const a = fg[3];
              return [
                fg[0] * a + bg[0] * (1 - a),
                fg[1] * a + bg[1] * (1 - a),
                fg[2] * a + bg[2] * (1 - a),
                1
              ];
            }
            function lum(rgb) {
              const lin = [rgb[0], rgb[1], rgb[2]].map(v => {
                const c = v / 255;
                return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
              });
              return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
            }
            function ratio(fg, bg) {
              const l1 = lum(fg);
              const l2 = lum(bg);
              return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
            }
            function effectiveBg(el) {
              const chain = [];
              let cur = el;
              while (cur && cur.nodeType === 1) {
                const bg = parseRgb(getComputedStyle(cur).backgroundColor);
                if (bg && bg[3] > 0) chain.unshift(bg);
                cur = cur.parentElement;
              }
              let base = [255, 255, 255, 1];
              for (const layer of chain) base = blend(layer, base);
              return base;
            }
            function isSvgVisible(el) {
              let cur = el;
              while (cur && cur.nodeType === 1) {
                const op = parseFloat(getComputedStyle(cur).opacity || '1');
                if (op < 0.05) return false;
                cur = cur.parentElement;
              }
              return true;
            }

            const contrastFailures = [];
            // HTML visible text elements (excluding disabled buttons per WCAG 1.4.3)
            const htmlSelectors = [
              '.title-bar h1',
              '.course-tag',
              '.card-heading',
              '.card-verse',
              '.verse-ref',
              '.card-note',
              '.step-count',
              '#next-btn',
              '#prev-btn:not(:disabled)'
            ];
            for (const sel of htmlSelectors) {
              const el = document.querySelector(sel);
              if (!el) continue;
              const fg = parseRgb(getComputedStyle(el).color);
              const bg = effectiveBg(el);
              const r = ratio(fg, bg);
              if (r < 4.5) contrastFailures.push(`${sel}:${r.toFixed(2)}`);
            }

            // Visible SVG text elements against their underlying pill rect (or white SVG stage)
            const svgTexts = [...document.querySelectorAll('#pm-svg text')].filter(isSvgVisible);
            for (const t of svgTexts) {
              const fg = parseRgb(getComputedStyle(t).fill);
              // Find preceding rect/circle sibling in same group if text sits inside a pill/box
              let bg = [255, 255, 255, 1];
              const parent = t.parentElement;
              const rect = parent ? parent.querySelector('rect') : null;
              if (rect) {
                const tr = t.getBoundingClientRect();
                const rr = rect.getBoundingClientRect();
                const cx = tr.left + tr.width / 2;
                const cy = tr.top + tr.height / 2;
                if (cx >= rr.left && cx <= rr.right && cy >= rr.top && cy <= rr.bottom) {
                  const fillRgb = parseRgb(getComputedStyle(rect).fill);
                  if (fillRgb) bg = fillRgb;
                }
              }
              const r = ratio(fg, bg);
              if (r < 4.5) contrastFailures.push(`svg(${t.textContent.trim()}):${r.toFixed(2)}`);
            }

            const anyItalics = [...document.querySelectorAll('*')].some(
              el => getComputedStyle(el).fontStyle === 'italic'
            );

            const prevRect = document.getElementById('prev-btn').getBoundingClientRect();
            const nextRect = document.getElementById('next-btn').getBoundingClientRect();

            return {
              heading: document.getElementById('card-heading').textContent.trim(),
              ref: document.getElementById('verse-ref').textContent.trim(),
              count: document.getElementById('step-count').textContent.trim(),
              nextLabel: document.getElementById('next-btn').textContent.trim(),
              cardH: document.getElementById('card-content').offsetHeight,
              backLeftOfNext: prevRect.right <= nextRect.left,
              scrollW: document.documentElement.scrollWidth,
              innerW: window.innerWidth,
              visibleText: document.body.innerText,
              anyItalics,
              contrastFailures,
              storageCount: localStorage.length + sessionStorage.length
            };
          });

          cardHeights.push(state.cardH);
          ck(`${tag} step ${stepIdx} heading "${exp.heading}"`, state.heading === exp.heading, `got "${state.heading}"`);
          ck(`${tag} step ${stepIdx} ref "${exp.ref}"`, state.ref === exp.ref, `got "${state.ref}"`);
          ck(`${tag} step ${stepIdx} counter "${exp.count}"`, state.count === exp.count, `got "${state.count}"`);
          ck(`${tag} step ${stepIdx} next label`, exp.nextRe.test(state.nextLabel), `got "${state.nextLabel}"`);
          ck(`${tag} step ${stepIdx} Back is left of Next`, state.backLeftOfNext);
          ck(`${tag} step ${stepIdx} no horizontal scroll`, state.scrollW <= state.innerW + 1, `${state.scrollW} > ${state.innerW}`);
          ck(`${tag} step ${stepIdx} no italics`, !state.anyItalics);
          ck(`${tag} step ${stepIdx} no banned words`, !BANNED_RE.test(state.visibleText), state.visibleText);
          ck(`${tag} step ${stepIdx} no em dashes`, !state.visibleText.includes('\u2014'));
          ck(`${tag} step ${stepIdx} WCAG AA contrast >= 4.5:1`, state.contrastFailures.length === 0, state.contrastFailures.join(', '));
          ck(`${tag} step ${stepIdx} zero storage writes`, state.storageCount === 0);

          if (stepIdx === 6) {
            const iconLoaded = await page.evaluate(() => {
              const img = document.querySelector('#lay-prayer-spark image');
              const r = img ? img.getBoundingClientRect() : null;
              return Boolean(r && r.width > 20 && r.height > 20);
            });
            ck(`${tag} step 6 BLESS prayer icon rendered`, iconLoaded);
          }

          if (stepIdx < EXPECTED_STEPS.length - 1) {
            await page.locator('#next-btn').click();
          }
        }

        ck(`${tag} card height stays identical across all 7 steps`, new Set(cardHeights).size === 1, JSON.stringify(cardHeights));

        if (motion === 'reduce') {
          const zeroTransitions = await page.evaluate(() => {
            const els = [...document.querySelectorAll('.lay, #center-jordan, .name-txt, .step-dot-fill, .nav-btn.primary, .verse-card-bar, .card-heading')];
            return els.every(el =>
              getComputedStyle(el).transitionDuration.split(',').every(d => parseFloat(d) === 0)
            );
          });
          ck(`${tag} reduced motion makes every change instant`, zeroTransitions);
        }

        // Back button and Start Over checks
        await page.locator('#prev-btn').click();
        await page.waitForTimeout(motion === 'reduce' ? 40 : 200);
        ck(`${tag} Back moves from Step 6 to Step 5`, (await page.locator('#card-heading').textContent()).trim() === 'Who Knows Jesus?');
        await page.locator('#next-btn').click();
        await page.waitForTimeout(motion === 'reduce' ? 40 : 200);
        await page.locator('#next-btn').click();
        await page.waitForTimeout(motion === 'reduce' ? 40 : 200);
        ck(`${tag} Start Over returns to Start`, (await page.locator('#card-heading').textContent()).trim() === 'Your Personal Ministry');

        // Zero idle DOM mutations check
        const idleMutations = await page.evaluate(() => new Promise(resolve => {
          let count = 0;
          const mo = new MutationObserver(list => { count += list.length; });
          mo.observe(document.body, { childList: true, subtree: true, attributes: true });
          setTimeout(() => { mo.disconnect(); resolve(count); }, 500);
        }));
        ck(`${tag} zero idle DOM mutations`, idleMutations === 0, `mutations=${idleMutations}`);

        ck(`${tag} no page or console errors`, pageErrors.length === 0, pageErrors.join(' | '));
        await ctx.close();
      }
    }
  } finally {
    await browser.close();
    if (local) local.server.close();
  }

  console.log(`${ok} passed, ${fail} failed`);
  process.exitCode = fail ? 1 : 0;
})().catch(err => {
  console.error(err);
  process.exit(1);
});
