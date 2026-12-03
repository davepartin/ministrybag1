#!/usr/bin/env node
'use strict';
// REV-005 / ENG-001b. Fresh contexts and synthetic learner data only.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = process.env.GT_REVIEW_BASE_URL || 'http://127.0.0.1:8767/index.html';
let passed = 0;
function check(name, condition) {
    assert.ok(condition, name);
    passed++;
    console.log('PASS: ' + name);
}
(async () => {
    const browser = await chromium.launch({ headless: true, channel: process.env.GT_BROWSER_CHANNEL || 'chrome' });
    try {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
        await context.addInitScript(() => {
            if (window.top !== window || sessionStorage.getItem('SYN-review-seeded')) return;
            sessionStorage.setItem('SYN-review-seeded', '1');
            localStorage.setItem('christianFoundationsResponses', JSON.stringify({
                'question-202-201-9-1': 'SYN-old-boundary',
                'question-202-202-09-key': 'SYN-old-key-and-step',
                'question-202-202-09-devos': 'SYN-retired-devotions',
                'question-202-202-05-prayer': 'SYN-other-lesson-private'
            }));
        });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', err => errors.push(err.message));
        await page.goto(BASE + '#202-9');
        await page.waitForSelector('#question-202-201-9-1');
        check('legacy boundary displays unchanged', await page.inputValue('#question-202-201-9-1') === 'SYN-old-boundary');
        check('old combined response displays under retained key', await page.inputValue('#question-202-202-09-key') === 'SYN-old-key-and-step');
        check('retired devotions field is absent', await page.locator('#question-202-202-09-devos').count() === 0);
        await page.fill('#question-202-202-09-step', 'SYN-next-step & café\nsecond line');
        check('purity answer keeps the routine save banner hidden', await page.locator('#save-status-banner').isHidden() && await page.locator('#save-status-label').textContent() === '');
        await page.goto(BASE + '#202-8');
        await page.waitForSelector('#question-202-202-08-step');
        await page.fill('#question-202-202-08-step', 'SYN-marriage-next-step');
        await page.reload();
        check('marriage answer survives reload', await page.inputValue('#question-202-202-08-step') === 'SYN-marriage-next-step');
        await page.goto(BASE + '#202-9');
        await page.waitForSelector('#question-202-202-09-step');
        check('purity answer survives navigation and reload', await page.inputValue('#question-202-202-09-step') === 'SYN-next-step & café\nsecond line');
        check('retired devotions answer remains stored', await page.evaluate(() => JSON.parse(localStorage.getItem('christianFoundationsResponses'))['question-202-202-09-devos']) === 'SYN-retired-devotions');
        await page.click('#email-lesson-btn');
        const preview = await page.locator('#export-preview-text').textContent();
        check('lesson export includes existing boundary and new step', preview.includes('SYN-old-boundary') && preview.includes('SYN-next-step & café'));
        check('lesson export excludes retired and other-lesson answers', !preview.includes('SYN-retired-devotions') && !preview.includes('SYN-other-lesson-private') && !preview.includes('SYN-marriage-next-step'));
        check('opening preview does not open mail', await page.evaluate(() => !window.__gtLastMailtoHref));
        await page.keyboard.press('Escape');
        check('Escape closes preview', !(await page.locator('#export-preview-overlay').getAttribute('class')).includes('open'));
        const before = await page.evaluate(() => localStorage.getItem('christianFoundationsResponses'));
        // Use the backup controls on the About page.
        await page.goto(BASE);
        await page.locator('#home-about-link').click();
        await page.locator('#about-backups summary').click();
        await page.locator('#about-download-backup').waitFor({ state: 'visible' });
        const started = page.waitForEvent('download');
        await page.click('#about-download-backup');
        const download = await started;
        assert.equal(await download.failure(), null);
        const chunks = [];
        for await (const chunk of await download.createReadStream()) chunks.push(chunk);
        const file = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const data = file.stores.answers.data;
        check('actual backup contains retired and new answers independently', data['question-202-202-09-devos'] === 'SYN-retired-devotions' && data['question-202-202-09-step'] === 'SYN-next-step & café\nsecond line' && data['question-202-202-08-step'] === 'SYN-marriage-next-step');
        check('backup does not change browser answers', await page.evaluate(() => localStorage.getItem('christianFoundationsResponses')) === before);
        for (const width of [375, 390, 1280]) {
            await page.setViewportSize({ width, height: width === 1280 ? 800 : 844 });
            for (const lesson of [8, 9]) {
                await page.goto(BASE + '#202-' + lesson);
                await page.waitForSelector('#session-' + lesson + '.active');
                const selector = lesson === 8
                    ? '#session-8 iframe[src*="covenant-triangle"]'
                    : '#session-9 iframe[src*="starting-gun"]';
                const img = page.locator(selector);
                await img.scrollIntoViewIfNeeded();
                await page.waitForTimeout(600);
                const layout = await img.evaluate(el => ({
                    loaded: el.tagName === 'IFRAME'
                        ? !!(el.contentDocument && (el.contentDocument.querySelector('#tri') || el.contentDocument.querySelector('#scene')) && el.contentDocument.querySelector('[data-control="begin"]'))
                        : el.complete && el.naturalWidth > 0,
                    width: el.getBoundingClientRect().width,
                    overflow: document.documentElement.scrollWidth > window.innerWidth + 1
                }));
                check(width + ': lesson ' + lesson + ' diagram loads within page width', layout.loaded && layout.width <= width && !layout.overflow);
                if (process.env.GT_REVIEW_SCREENSHOTS === '1') {
                    await page.screenshot({ path: '/tmp/gt-pr17-' + lesson + '-' + width + '.png' });
                }
            }
        }
        // Scroll regression: a widget must not keep re-measuring itself while idle, and scrolling
        // up past it must move steadily (a measure/resize loop used to snap the page back).
        await page.setViewportSize({ width: 390, height: 844 });
        for (const lesson of [8, 9]) {
            await page.goto(BASE + '#202-' + lesson);
            await page.waitForSelector('#session-' + lesson + '.active iframe');
            await page.waitForTimeout(1500);
            const writes = await page.evaluate(async (n) => {
                const f = document.querySelector('#session-' + n + ' iframe');
                let count = 0;
                const mo = new MutationObserver(() => count++);
                mo.observe(f, { attributes: true, attributeFilter: ['style'] });
                await new Promise(r => setTimeout(r, 1500));
                mo.disconnect();
                return count;
            }, lesson);
            check('lesson ' + lesson + ' widget frame stays still while idle', writes === 0);
            await page.evaluate((n) => {
                const f = document.querySelector('#session-' + n + ' iframe');
                window.scrollTo({ top: f.getBoundingClientRect().bottom + window.scrollY + 900, behavior: 'instant' });
            }, lesson);
            await page.waitForTimeout(300);
            const positions = [];
            for (let i = 0; i < 12; i++) {
                await page.mouse.wheel(0, -120);
                await page.waitForTimeout(120);
                positions.push(await page.evaluate(() => Math.round(window.scrollY)));
            }
            check('lesson ' + lesson + ' scrolls up past the widget without snapping back', positions.every((y, i) => i === 0 || y <= positions[i - 1]));
        }
        // Phone toolbar regression: scrolling up on a phone slides the address bar in and out,
        // which changes only the window height. The widget must not re-measure or jolt the page.
        for (const lesson of [8, 9]) {
            await page.setViewportSize({ width: 390, height: 844 });
            await page.goto(BASE + '#202-' + lesson);
            await page.waitForSelector('#session-' + lesson + '.active iframe');
            await page.waitForTimeout(1200);
            await page.evaluate((n) => {
                const f = document.querySelector('#session-' + n + ' iframe');
                window.scrollTo({ top: f.getBoundingClientRect().bottom + window.scrollY + 600, behavior: 'instant' });
                window.__frameWrites = 0;
                new MutationObserver(() => window.__frameWrites++).observe(f, { attributes: true, attributeFilter: ['style'] });
            }, lesson);
            const positions = [];
            for (let i = 0; i < 10; i++) {
                await page.setViewportSize({ width: 390, height: i % 2 ? 844 : 764 });
                await page.mouse.wheel(0, -100);
                await page.waitForTimeout(120);
                positions.push(await page.evaluate(() => Math.round(window.scrollY)));
            }
            const writes = await page.evaluate(() => window.__frameWrites);
            check('lesson ' + lesson + ' ignores phone toolbar resizes while scrolling up', writes === 0 && positions.every((y, i) => i === 0 || y <= positions[i - 1]));
        }
        await page.setViewportSize({ width: 390, height: 844 });
        check('lesson journeys have no page exceptions', errors.length === 0);
        await context.close();
    } finally {
        await browser.close();
    }
    console.log(passed + ' lesson browser checks passed.');
})().catch(err => { console.error(err.message); process.exit(1); });
