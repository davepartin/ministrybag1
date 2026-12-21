#!/usr/bin/env node
'use strict';
// /info/ sticky header: brand lockup and Start CTA stay clear of each other on phones.
// Synthetic page load only. No learner data or credentials.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const BASE = process.env.INFO_HEADER_URL || 'http://127.0.0.1:8765/info/';
const SHOTS = process.env.INFO_HEADER_SHOTS || '';
let passed = 0;
function ck(cond, label) {
    assert.ok(cond, label);
    passed += 1;
}

(async () => {
    const browser = await chromium.launch({
        headless: true,
        ...(process.env.GT_CHROMIUM_PATH
            ? { executablePath: process.env.GT_CHROMIUM_PATH }
            : { channel: process.env.GT_BROWSER_CHANNEL || 'chrome' })
    });
    if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
    try {
        for (const job of [
            { width: 360, height: 800, dpr: 3 },
            { width: 375, height: 667, dpr: 2 },
            { width: 390, height: 844, dpr: 3 },
            { width: 768, height: 1024, dpr: 2 },
            { width: 1280, height: 800, dpr: 1 }
        ]) {
            const ctx = await browser.newContext({
                viewport: { width: job.width, height: job.height },
                deviceScaleFactor: job.dpr
            });
            try {
                const page = await ctx.newPage();
                const errors = [];
                const failed = [];
                page.on('pageerror', e => errors.push(e.message));
                page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
                page.on('requestfailed', r => failed.push(r.url() + ' ' + (r.failure() && r.failure().errorText)));
                await page.goto(BASE, { waitUntil: 'networkidle' });
                await page.evaluate(() => document.fonts && document.fonts.ready);
                await page.locator('.topbar .brand').waitFor({ state: 'visible' });

                const geo = await page.evaluate(() => {
                    const brand = document.querySelector('.topbar .brand');
                    const mark = document.querySelector('.topbar .brand img');
                    const name = document.querySelector('.topbar .brand .name');
                    const series = document.querySelector('.topbar .brand .series');
                    const cta = document.querySelector('.topbar .topnav .btn-primary');
                    const long = document.querySelector('.topbar .topnav .long');
                    const short = document.querySelector('.topbar .topnav .short');
                    const b = brand.getBoundingClientRect();
                    const m = mark.getBoundingClientRect();
                    const n = name.getBoundingClientRect();
                    const s = series.getBoundingClientRect();
                    const c = cta.getBoundingClientRect();
                    const cs = getComputedStyle(cta);
                    const longCs = getComputedStyle(long);
                    const shortCs = getComputedStyle(short);
                    function vis(el, display) {
                        return display !== 'none' && el.getBoundingClientRect().width > 0;
                    }
                    return {
                        overflow: document.documentElement.scrollWidth > innerWidth + 1,
                        headerH: document.querySelector('.topbar').getBoundingClientRect().height,
                        brand: { left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width },
                        mark: { w: m.width, h: m.height, src: mark.currentSrc || mark.src, nw: mark.naturalWidth, nh: mark.naturalHeight },
                        name: { text: name.textContent.trim(), right: n.right, top: n.top, bottom: n.bottom },
                        series: { text: series.textContent.trim(), right: s.right, top: s.top, visible: vis(series, getComputedStyle(series).display) },
                        cta: {
                            left: c.left, right: c.right, top: c.top, bottom: c.bottom,
                            w: c.width, h: c.height, href: cta.getAttribute('href'),
                            text: cta.innerText.replace(/\s+/g, ' ').trim()
                        },
                        gap: c.left - b.right,
                        longOn: vis(long, longCs.display),
                        shortOn: vis(short, shortCs.display),
                        navCount: [...document.querySelectorAll('.topbar .topnav a.navlink')]
                            .filter(a => getComputedStyle(a).display !== 'none').length
                    };
                });

                const phone = job.width <= 390;
                const label = String(job.width);
                ck(!geo.overflow, label + ': no horizontal overflow');
                ck(geo.headerH >= 56 && geo.headerH <= 80, label + ': header stays a single compact bar (' + geo.headerH + 'px)');
                ck(Math.abs(geo.mark.w - geo.mark.h) < 0.6, label + ': tree mark is square');
                ck(geo.mark.w >= (phone ? 32 : 36) && geo.mark.w <= (phone ? 40 : 48),
                    label + ': tree mark is a balanced header size (' + geo.mark.w + 'px)');
                ck(geo.mark.nw >= 180 && geo.mark.nh >= 180, label + ': tree mark loads a retina source');
                ck(/\/images\/brand\/icon-192\.png/.test(geo.mark.src), label + ': tree mark uses the official brand icon');
                ck(geo.name.text === 'Growing Together', label + ': live Growing Together wordmark');
                ck(geo.series.text === 'Discipleship Series' && geo.series.visible, label + ': Discipleship Series sits under the name');
                ck(geo.cta.href === '/#101-01', label + ': header CTA still opens Lesson 1');
                ck(geo.cta.h >= 44, label + ': header CTA keeps a 44px tap target');
                const minGap = phone ? 20 : 16;
                ck(geo.gap >= minGap, label + ': at least ' + minGap + 'px between wordmark and CTA (gap ' + geo.gap.toFixed(1) + 'px)');
                ck(geo.brand.right <= geo.cta.left - (minGap - 0.5), label + ': brand and CTA do not overlap');
                ck(geo.name.right <= geo.cta.left - (minGap - 0.5), label + ': Growing Together does not collide with the CTA');
                ck(geo.cta.left >= 8 && geo.cta.right <= job.width - 8, label + ': CTA stays inside the viewport');
                ck(geo.brand.left >= 8, label + ': brand stays inside the viewport');
                ck(errors.length === 0, label + ': no console or page errors');
                ck(failed.length === 0, label + ': no failed requests (' + failed.join('; ') + ')');

                if (phone) {
                    ck(geo.shortOn && !geo.longOn, label + ': phone CTA shortens to Start');
                    ck(geo.cta.text === 'Start', label + ': phone CTA label is Start');
                    ck(geo.navCount === 0, label + ': section links hide on phones');
                } else {
                    ck(geo.longOn && !geo.shortOn, label + ': wider screens keep Start Lesson 1');
                    ck(geo.cta.text === 'Start Lesson 1', label + ': wider CTA label is Start Lesson 1');
                }
                if (job.width >= 1280) ck(geo.navCount === 3, label + ': desktop shows the three section links');

                if (SHOTS && [375, 390, 1280].includes(job.width)) {
                    await page.evaluate(() => scrollTo(0, 0));
                    const bar = await page.locator('.topbar').boundingBox();
                    await page.screenshot({ path: SHOTS + '/info-header-' + job.width + '.png', clip: {
                        x: 0, y: 0, width: job.width, height: Math.ceil((bar.y + bar.height) + 8)
                    } });
                    await page.screenshot({ path: SHOTS + '/info-top-' + job.width + '.png' });
                }
                console.log('PASS header', job.width);
            } finally {
                await ctx.close();
            }
        }
    } finally {
        await browser.close();
    }
    console.log(passed + ' /info/ header checks passed.');
})().catch(e => {
    console.error(e);
    process.exit(1);
});
