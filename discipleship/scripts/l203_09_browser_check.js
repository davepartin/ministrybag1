#!/usr/bin/env node
/**
 * L-203-09 browser check. Church and Parachurch is the lesson's sole widget.
 * Answers survive navigation and reload. Synthetic answers only.
 */
'use strict';

var { chromium } = require('playwright');

var BASE = process.env.L20309_BASE_URL || 'http://127.0.0.1:8765/index.html';
var IDS = ['203-09-everyday', '203-09-serve', '203-09-plant', '203-09-nations', '203-09-key', '203-09-step', '203-09-prayer'];
var failed = 0;
var passed = 0;

function assert(name, condition, detail) {
    if (condition) {
        passed += 1;
        console.log('PASS: ' + name);
        return;
    }
    failed += 1;
    console.error('FAIL: ' + name + (detail ? ' | ' + detail : ''));
}

(async function () {
    var browser = await chromium.launch({ headless: true, channel: process.env.GT_BROWSER_CHANNEL || 'chrome' });
    var errors = [];
    for (var width of [375, 390, 1280]) {
        var page = await browser.newPage({ viewport: { width: width, height: 844 } });
        page.on('pageerror', function (err) { errors.push(String(err)); });
        await page.goto(BASE + '#203-9', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#question-203-203-09-everyday', { timeout: 20000 });
        var widgetSelector = '#session-9.active iframe[src*="church-and-parachurch.html"]';
        await page.locator(widgetSelector).scrollIntoViewIfNeeded();
        await page.frameLocator(widgetSelector).locator('#next-btn').waitFor();
        var info = await page.evaluate(function (ids) {
            var lesson = document.querySelector('#session-9.active');
            var frame = lesson.querySelector('iframe[src*="church-and-parachurch.html"]');
            var doc = frame && frame.contentDocument;
            return {
                present: ids.map(function (id) { return !!document.getElementById('question-203-' + id); }),
                parable: document.body.textContent.indexOf('The Tentmakers') !== -1,
                widgetCount: lesson.querySelectorAll('iframe.gt-widget-frame').length,
                widgetLoaded: !!(doc && doc.querySelector('#cp-svg') && doc.querySelector('#next-btn')),
                widgetTitle: doc ? doc.title : '',
                widgetFits: !!frame && frame.getBoundingClientRect().width <= window.innerWidth,
                diagramTitle: lesson.querySelector('a[href="#jump-diagram"]')?.textContent,
                diagramTarget: lesson.querySelector('[data-jump="diagram"]') === frame?.parentElement,
                missionText: [...lesson.querySelectorAll('.block-text')].some(function (block) {
                    return block.textContent.includes('fellow workers for the truth') &&
                        block.textContent.includes('That is how you partner in the kingdom.') && block.textContent.includes('across town or across the world');
                }),
                personalMinistry: lesson.textContent.includes('Every Christian has a personal ministry, and some are also called and sent.') && !/full-time ministry/i.test(lesson.textContent),
                scrollWidth: document.documentElement.scrollWidth,
                viewport: window.innerWidth
            };
        }, IDS);
        assert(width + ': all seven 203-09 questions render', info.present.every(Boolean), JSON.stringify(info.present));
        assert(width + ': Priscilla and Aquila story renders', info.parable);
        assert(width + ': personal ministry, not full-time ministry, for every Christian', info.personalMinistry);
        assert(width + ': Church and Parachurch is the only widget and fits', info.widgetCount === 1 && info.widgetLoaded && info.widgetTitle === 'Church and Parachurch' && info.widgetFits);
        assert(width + ': diagram jump points to Church and Parachurch', info.diagramTarget && info.diagramTitle?.includes('Church and Parachurch'));
        assert(width + ': prayer, giving, serving, and going remain in the lesson', info.missionText);
        assert(width + ': page does not scroll sideways', info.scrollWidth <= info.viewport, info.scrollWidth + ' > ' + info.viewport);

        if (width === 390) {
            await page.fill('#question-203-203-09-serve', 'SYN serve answer\nsecond line');
            await page.fill('#question-203-203-09-step', 'SYN step');
            await page.goto(BASE + '#203-8', { waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(500);
            await page.goto(BASE + '#203-9', { waitUntil: 'domcontentloaded' });
            await page.reload({ waitUntil: 'domcontentloaded' });
            await page.waitForSelector('#question-203-203-09-serve', { timeout: 20000 });
            assert('203-09 answers survive navigation and reload',
                (await page.inputValue('#question-203-203-09-serve')) === 'SYN serve answer\nsecond line' &&
                (await page.inputValue('#question-203-203-09-step')) === 'SYN step');
        }
        await page.close();
    }
    assert('no page exceptions', errors.length === 0, errors.slice(0, 2).join(' | '));
    await browser.close();
    if (failed) {
        console.error('\n' + failed + ' browser check(s) failed.');
        process.exit(1);
    }
    console.log('\n' + passed + ' L-203-09 browser checks passed.');
})().catch(function (err) {
    console.error(err);
    process.exit(1);
});
