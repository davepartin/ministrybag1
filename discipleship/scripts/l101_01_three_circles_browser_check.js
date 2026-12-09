#!/usr/bin/env node
'use strict';
// Verifies the scroll-driven active 3-Circles logo on 101-01 across phone, desktop, reduced motion, and print.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8871/discipleship/index.html';
const SHOTS = process.env.THREE_CIRCLES_SHOTS || '';
let passed = 0;
function ck(cond, label) { assert.ok(cond, label); passed++; }

(async () => {
    const browser = await chromium.launch({
        headless: true,
        executablePath: process.env.GT_CHROMIUM_PATH || '/usr/bin/chromium'
    });
    if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
    try {
        for (const job of [
            { name: 'phone', width: 390, height: 844, motion: 'no-preference' },
            { name: 'desktop', width: 1280, height: 800, motion: 'no-preference' },
            { name: 'reduced', width: 390, height: 844, motion: 'reduce' }
        ]) {
            const ctx = await browser.newContext({
                viewport: { width: job.width, height: job.height },
                reducedMotion: job.motion
            });
            try {
                await ctx.route('**/scripts/account.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
                const page = await ctx.newPage();
                const errors = [];
                page.on('pageerror', e => errors.push(e.message));
                page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

                await page.goto(BASE + '#101-1', { waitUntil: 'networkidle' });
                const stage = page.locator('#session-1.active .three-circles-growth');
                await stage.waitFor({ state: 'visible' });
                await page.waitForFunction(() => {
                    const imgs = [...document.querySelectorAll('#session-1.active .three-circles-growth img')];
                    return imgs.length === 13 && imgs.every(i => i.complete && i.naturalWidth === 1216 && i.naturalHeight === 454);
                });
                ck(true, `${job.name}: all 13 WebP layers loaded at 1216x454`);

                const initial = await stage.evaluate(el => {
                    const r = el.getBoundingClientRect();
                    const finalOp = parseFloat(getComputedStyle(el.querySelector('[data-tc-layer="final"]')).opacity);
                    return {
                        top: Math.round(r.top),
                        bottom: Math.round(r.bottom),
                        progress: parseFloat(el.getAttribute('data-tc-progress') || '0'),
                        finalOp,
                        staticClass: el.classList.contains('parable-dissolve-static')
                    };
                });

                if (job.motion === 'reduce') {
                    ck(initial.staticClass && initial.progress === 1 && initial.finalOp === 1, 'reduced: immediately shows exact final logo');
                } else {
                    if (job.name === 'phone') {
                        ck(initial.top >= 740, `phone: logo starts below/at fold (top=${initial.top})`);
                    }
                    ck(initial.progress <= 0.01, `${job.name}: starts at 0% before scrolling (got ${initial.progress})`);
                    if (SHOTS && job.name === 'phone') {
                        await page.screenshot({ path: `${SHOTS}/101-01-phone-start.png` });
                    }

                    // Scroll until logo center sits near mid-screen (~50% progress)
                    const midScroll = await stage.evaluate(el => {
                        const r = el.getBoundingClientRect();
                        const center = r.top + window.scrollY + r.height * 0.5;
                        return Math.max(0, Math.round(center - window.innerHeight * 0.54));
                    });
                    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), midScroll);
                    await page.waitForTimeout(120);
                    const mid = await stage.evaluate(el => ({
                        progress: parseFloat(el.getAttribute('data-tc-progress') || '0'),
                        top: Math.round(el.getBoundingClientRect().top),
                        bottom: Math.round(el.getBoundingClientRect().bottom)
                    }));
                    ck(mid.progress > 0.20 && mid.progress < 0.85, `${job.name}: mid-scroll actively growing (${mid.progress})`);
                    ck(mid.top >= 40 && mid.bottom <= job.height, `${job.name}: mid-scroll fully visible (${mid.top}..${mid.bottom})`);
                    if (SHOTS && job.name === 'phone') {
                        await page.screenshot({ path: `${SHOTS}/101-01-phone-mid.png` });
                    }

                    // Scroll until logo center reaches upper-middle sweet spot (100% full logo)
                    const endScroll = await stage.evaluate(el => {
                        const r = el.getBoundingClientRect();
                        const center = r.top + window.scrollY + r.height * 0.5;
                        return Math.max(0, Math.round(center - window.innerHeight * 0.25));
                    });
                    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), endScroll);
                    await page.waitForTimeout(120);
                    const end = await stage.evaluate(el => ({
                        progress: parseFloat(el.getAttribute('data-tc-progress') || '0'),
                        top: Math.round(el.getBoundingClientRect().top),
                        bottom: Math.round(el.getBoundingClientRect().bottom),
                        finalOp: parseFloat(getComputedStyle(el.querySelector('[data-tc-layer="final"]')).opacity)
                    }));
                    ck(end.progress >= 0.99 && end.finalOp >= 0.99, `${job.name}: reaches 100% exact final logo (${end.progress}, finalOp=${end.finalOp})`);
                    ck(end.top >= 45 && end.bottom <= job.height, `${job.name}: reaches 100% while fully visible on screen (${end.top}..${end.bottom})`);
                    if (SHOTS && job.name === 'phone') {
                        await page.screenshot({ path: `${SHOTS}/101-01-phone-end.png` });
                    }
                    if (SHOTS && job.name === 'desktop') {
                        await page.screenshot({ path: `${SHOTS}/101-01-desktop-end.png` });
                    }
                }

                // Print mode always renders only the final logo
                await page.emulateMedia({ media: 'print' });
                const printCheck = await stage.evaluate(el => {
                    const finalOp = parseFloat(getComputedStyle(el.querySelector('.three-circles-layer-final')).opacity);
                    const seedOp = parseFloat(getComputedStyle(el.querySelector('[data-tc-layer="c1-seed"]')).opacity);
                    return { finalOp, seedOp };
                });
                ck(printCheck.finalOp === 1 && printCheck.seedOp === 0, `${job.name}: print mode renders exact final logo only`);
                await page.emulateMedia({ media: 'screen' });

                ck(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${job.name}: no horizontal overflow`);
                ck(errors.length === 0, `${job.name}: zero console/page errors (${errors.join('; ')})`);
                console.log('PASS', job.name, initial, job.motion === 'reduce' ? '' : 'scroll verified');
            } finally {
                await ctx.close();
            }
        }
    } finally {
        await browser.close();
    }
    console.log(`${passed} 101-01 3-Circles growth checks passed.`);
})().catch(err => { console.error(err); process.exit(1); });
