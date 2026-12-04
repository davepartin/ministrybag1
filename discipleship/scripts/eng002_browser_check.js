#!/usr/bin/env node
/**
 * ENG-002 browser check. Confirms 202-10 and 203-04 teaching images load.
 * 203-04 shows its two drawings as a two-frame scroll sequence (stops 0 and 0.5) so the
 * change finishes twice as fast as a full-range dissolve.
 * Synthetic navigation only. Does not read or write learner answers.
 */
'use strict';

var { chromium } = require('playwright');
var assets = require('./lesson-image-assets.js');

var BASE = process.env.ENG002_BASE_URL || 'http://127.0.0.1:8765/index.html';
var failed = 0;

function assert(name, condition, detail) {
    if (condition) {
        console.log('PASS: ' + name);
        return;
    }
    failed += 1;
    console.error('FAIL: ' + name + (detail ? ' | ' + detail : ''));
}

function srcMatches(src, expected) {
    return typeof src === 'string' && assets[expected].variants.some(function (variant) {
        return src.indexOf(variant.src) !== -1;
    });
}

async function checkLessonPair(page, hash, sessionId, expected, label) {
    await page.goto(BASE + hash, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector(sessionId + '.active', { timeout: 15000 });
    await page.waitForSelector(sessionId + ' .parable-img-color', { timeout: 15000 });
    await page.locator(sessionId + ' .parable-img-color').scrollIntoViewIfNeeded();
    await page.waitForFunction(function (sid) {
        var root = document.querySelector(sid);
        var color = root && root.querySelector('.parable-img-color');
        var bw = root && root.querySelector('.parable-img-bw');
        return color && bw && color.complete && bw.complete && color.naturalWidth > 0 && bw.naturalWidth > 0;
    }, sessionId, { timeout: 15000 });
    var info = await page.evaluate(function (sid) {
        var root = document.querySelector(sid);
        var color = root ? root.querySelector('.parable-img-color') : null;
        var bw = root ? root.querySelector('.parable-img-bw') : null;
        return {
            colorSrc: color ? color.getAttribute('src') : null,
            bwSrc: bw ? bw.getAttribute('src') : null,
            colorW: color ? color.naturalWidth : 0,
            colorH: color ? color.naturalHeight : 0,
            bwW: bw ? bw.naturalWidth : 0,
            bwH: bw ? bw.naturalHeight : 0,
            colorComplete: color ? color.complete : false,
            bwComplete: bw ? bw.complete : false
        };
    }, sessionId);
    assert(label + ' color delivery copy matches expected file', srcMatches(info.colorSrc, expected.color), info.colorSrc);
    assert(label + ' B&W delivery copy matches expected file', srcMatches(info.bwSrc, expected.bw), info.bwSrc);
    assert(label + ' color image loaded', info.colorComplete && info.colorW > 0, JSON.stringify(info));
    assert(label + ' B&W image loaded', info.bwComplete && info.bwW > 0, JSON.stringify(info));
    return info;
}

async function checkLessonSequence(page, hash, sessionId, expected, label) {
    await page.goto(BASE + hash, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector(sessionId + '.active', { timeout: 15000 });
    await page.waitForSelector(sessionId + ' [data-parable-sequence] .parable-sequence-frame', { timeout: 15000 });
    await page.locator(sessionId + ' [data-parable-sequence]').first().scrollIntoViewIfNeeded();
    await page.waitForFunction(function (sid) {
        var frames = Array.from(document.querySelectorAll(sid + ' [data-parable-sequence] .parable-sequence-frame'));
        return frames.length === 2 && frames.every(function (img) { return img.complete && img.naturalWidth > 0; });
    }, sessionId, { timeout: 15000 });
    var info = await page.evaluate(function (sid) {
        var root = document.querySelector(sid + ' [data-parable-sequence]');
        var frames = Array.from(root.querySelectorAll('.parable-sequence-frame'));
        return {
            count: frames.length,
            stops: root.getAttribute('data-sequence-stops'),
            srcs: frames.map(function (img) { return img.getAttribute('src'); }),
            sizes: frames.map(function (img) { return [img.naturalWidth, img.naturalHeight]; })
        };
    }, sessionId);
    assert(label + ' shows two sequence frames', info.count === 2, JSON.stringify(info));
    assert(label + ' finishes the change halfway through the scroll', info.stops === '0,0.5', info.stops);
    assert(label + ' first frame is the B&W drawing', srcMatches(info.srcs[0], expected.bw), info.srcs[0]);
    assert(label + ' second frame is the finished drawing', srcMatches(info.srcs[1], expected.color), info.srcs[1]);
    return { bwW: info.sizes[0][0], bwH: info.sizes[0][1], colorW: info.sizes[1][0], colorH: info.sizes[1][1] };
}

(async function () {
    var browser = await chromium.launch({ headless: true, channel: process.env.GT_BROWSER_CHANNEL || 'chrome' });
    var page = await browser.newPage();
    await page.route('**/scripts/account.js', function (route) {
        return route.fulfill({ contentType: 'text/javascript', body: '' });
    });

    await page.setViewportSize({ width: 390, height: 844 });
    var supper = await checkLessonPair(page, '#202-10', '#session-10', {
        color: 'images/202-10-bread-cup-color.jpg',
        bw: 'images/202-10-bread-cup-bw.jpg'
    }, '202-10 phone');

    var feet = await checkLessonSequence(page, '#203-4', '#session-4', {
        color: 'images/jesus-washing-feet-color.png',
        bw: 'images/jesus-washing-feet-bw.png'
    }, '203-04 phone');

    await page.setViewportSize({ width: 1280, height: 800 });
    await checkLessonPair(page, '#202-10', '#session-10', {
        color: 'images/202-10-bread-cup-color.jpg',
        bw: 'images/202-10-bread-cup-bw.jpg'
    }, '202-10 laptop');

    assert('202-10 pair shares one composition size', supper.colorW === supper.bwW && supper.colorH === supper.bwH);
    assert('203-04 pair shares one composition size', feet.colorW === feet.bwW && feet.colorH === feet.bwH);

    await browser.close();
    if (failed) {
        console.error('\n' + failed + ' browser check(s) failed.');
        process.exit(1);
    }
    console.log('\nBrowser ENG-002 checks passed.');
})().catch(function (err) {
    console.error(err && err.stack ? err.stack : err);
    process.exit(1);
});
