#!/usr/bin/env node
/**
 * L-203-06 browser check. The Faith at Work and School lesson renders, its
 * Go Be a Light widget loads, answers survive navigation and reload, and the
 * page fits phone and laptop widths. Synthetic answers only.
 */
'use strict';

var { chromium } = require('playwright');

var BASE = process.env.L20306_BASE_URL || 'http://127.0.0.1:8765/index.html';
var IDS = ['203-06-space', '203-06-light', '203-06-shine', '203-06-people', '203-06-key', '203-06-step', '203-06-prayer'];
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
        await page.goto(BASE + '#203-6', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#question-203-203-06-space', { timeout: 20000 });
        await page.locator('iframe[src*="go-be-a-light"]').scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        var info = await page.evaluate(function (ids) {
            var session = document.querySelector('#session-6.active');
            var text = session ? session.textContent : '';
            return {
                present: ids.map(function (id) { return !!document.getElementById('question-203-' + id); }),
                retired: ['203-06-devos', '203-06-story', '203-06-faithful', '203-7-1', '203-07-bless'].some(function (id) { return !!document.getElementById('question-203-' + id); }),
                parable: document.body.textContent.indexOf('A City on a Hill') !== -1,
                litBox: text.indexOf('LIT: Love, Integrity, Teamwork') !== -1 && text.indexOf('Your care for others leads to kindness.') !== -1 && text.indexOf('boasting is removed because you know you need God') !== -1,
                memory: text.indexOf("four M's and four P's") === -1 && text.indexOf("be-attitudes") !== -1,
                grace: text.indexOf('Let your light shine bright.') !== -1 && text.indexOf('three words: love, integrity, and teamwork. That is what teachers and bosses hope for: someone who cares, someone they can trust, and someone who is good to work with.') !== -1 && !/lit you|light yourself/i.test(text),
                noLight: text.indexOf('Grateful') === -1 && text.indexOf('full-time ministry') === -1,
                widget: (function () { var f = session.querySelector('iframe[src*="go-be-a-light"]'); var doc = f && f.contentDocument; return !!(doc && doc.querySelector('#pill-2') && doc.querySelector('#next-btn') && doc.title === 'Go Be a Light' && f.getBoundingClientRect().width <= window.innerWidth); })(),
                widgetAfterLit: (function () { var all = [].slice.call(session.querySelectorAll('*')); var f = session.querySelector('iframe[src*="go-be-a-light"]'); var box = [].filter.call(session.querySelectorAll('*'), function (e) { return e.children.length === 0 && e.textContent.trim() === 'LIT: Love, Integrity, Teamwork'; })[0]; return !!(f && box && (box.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING)); })(),
                personal: text.indexOf('not a break from your personal ministry') !== -1,
                scrollWidth: document.documentElement.scrollWidth,
                viewport: window.innerWidth
            };
        }, IDS);
        assert(width + ': all seven current 203-06 questions render', info.present.every(Boolean), JSON.stringify(info.present));
        assert(width + ': retired 203-06 IDs are not rendered', info.retired === false);
        assert(width + ': City on a Hill parable renders', info.parable);
        assert(width + ': LIT box shows Love, Integrity, Teamwork with the Beatitudes', info.litBox);
        assert(width + ': be-attitudes intro renders and the four M\'s and four P\'s line is gone (Dave, 2026-12-11)', info.memory);
        assert(width + ': review says Let your light shine bright; teachers-and-bosses line closes the intro; no lit-you wording', info.grace);
        assert(width + ': Grateful and full-time ministry are gone', info.noLight);
        assert(width + ': LIT city widget loads within page width', info.widget);
        assert(width + ': LIT city widget comes after the LIT box', info.widgetAfterLit);
        assert(width + ': personal ministry line renders', info.personal);
        assert(width + ': page does not scroll sideways', info.scrollWidth <= info.viewport, info.scrollWidth + ' > ' + info.viewport);

        if (width === 390) {
            await page.fill('#question-203-203-06-space', 'SYN 2nd Space answer\nsecond line');
            await page.fill('#question-203-203-06-step', 'SYN step');
            await page.goto(BASE + '#203-5', { waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(500);
            await page.goto(BASE + '#203-6', { waitUntil: 'domcontentloaded' });
            await page.reload({ waitUntil: 'domcontentloaded' });
            await page.waitForSelector('#question-203-203-06-space', { timeout: 20000 });
            assert('203-06 answers survive navigation and reload',
                (await page.inputValue('#question-203-203-06-space')) === 'SYN 2nd Space answer\nsecond line' &&
                (await page.inputValue('#question-203-203-06-step')) === 'SYN step');
        }
        await page.close();
    }
    assert('no page exceptions', errors.length === 0, errors.slice(0, 2).join(' | '));
    await browser.close();
    if (failed) {
        console.error('\n' + failed + ' browser check(s) failed.');
        process.exit(1);
    }
    console.log('\n' + passed + ' L-203-06 browser checks passed.');
})().catch(function (err) {
    console.error(err);
    process.exit(1);
});
