#!/usr/bin/env node
'use strict';
/*
 * Builds the one-page color overview of every lesson for the front of the
 * printed binder (project-management/print/Growing-Together-All-Lessons.pdf).
 * Titles come from data/*.json, so rerun this after any lesson title changes:
 *   node scripts/build_lesson_overview_pdf.js
 * Course colors and subtitles match the home page cards in index.html.
 * Uses the preinstalled Playwright Chromium (GT_CHROMIUM_PATH overrides it).
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');


const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'project-management', 'print');
const OUT_PDF = path.join(OUT_DIR, 'Growing-Together-All-Lessons.pdf');
const OUT_HTML = path.join(require('os').tmpdir(), 'growing-together-all-lessons.html');

const COURSES = [
    { num: '101', name: 'Starting in Discipleship', sub: 'in the Greenhouse', word: '', ink: '#1E6FA0', tint: '#DCEEFB' },
    { num: '201', name: 'Growing Deep', sub: 'with God', word: 'Be', ink: '#1A6B55', tint: '#D4F2E8' },
    { num: '202', name: 'Growing Up', sub: 'with Family', word: 'Belong', ink: '#1D6B3F', tint: '#D1EDD9' },
    { num: '203', name: 'Growing Out', sub: 'with the Gospel', word: 'Bless', ink: '#1A5C38', tint: '#CCE6D4' }
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const curly = s => s.replace(/(\w)'(\w)/g, '$1’$2');

function lessons(num) {
    return fs.readdirSync(path.join(ROOT, 'data'))
        .filter(f => new RegExp('^' + num + '-\\d\\d\\.json$').test(f))
        .sort()
        .map(f => {
            const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));
            return { code: f.slice(0, 6), title: curly(d.title.replace(/^Lesson \d+:\s*/, '')) };
        });
}

const cards = COURSES.map(c => {
    const rows = lessons(c.num).map(l => `<li><span class="code">${l.code}</span><span class="t">${esc(l.title)}</span></li>`).join('');
    const word = c.word ? `<span class="word">${c.word}</span>` : '';
    return `<section class="course" style="--c:${c.ink};--tint:${c.tint}"><header><div class="tile">${c.num}</div><div><h2>${c.name}${word}</h2><p>${c.sub}</p></div></header><ol>${rows}</ol></section>`;
}).join('');

const logo = pathToFileURL(path.join(ROOT, 'images', '3-circles-coral.png')).href;
const STYLE = `@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:8.5in;height:11in}
body{font-family:Inter,"Liberation Sans",sans-serif;color:#1A1A1A;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:8.5in;height:11in;padding:0.5in 0.55in 0.45in 0.7in;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:3px solid #1A1A1A;padding-bottom:12px}
.wordmark{font-family:Manrope,Inter,sans-serif;font-weight:400;font-size:44px;letter-spacing:-0.034em;line-height:1.05}
.series{font-family:Manrope,Inter,sans-serif;font-weight:500;font-size:14px;letter-spacing:0.32em;text-transform:uppercase;color:#1A1A1A;margin-top:8px}
.circles{height:96px;width:auto;flex:none}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px;flex:1}
.course{border:1.5px solid color-mix(in srgb,var(--c) 62%,#fff);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;background:#fff}
.course header{display:flex;gap:12px;align-items:center;padding:12px 13px;border-bottom:3px solid var(--c)}
.tile{width:54px;height:54px;flex:none;border-radius:10px;background:var(--tint);color:var(--c);display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:700}
h2{font-size:19px;font-weight:700;letter-spacing:-.01em;line-height:1.15}
.word{margin-left:10px;padding-left:10px;border-left:1.5px solid var(--c);font-weight:600;color:var(--c)}
.course header p{font-size:13px;color:#7A7A7A;margin-top:2px}
ol{list-style:none;padding:8px 12px 10px;display:flex;flex-direction:column;justify-content:space-around;flex:1}
li{display:flex;align-items:baseline;gap:9px;font-size:12.4px;line-height:1.25;padding:3.5px 0;border-bottom:1px dotted #DDD5C6}
li:last-child{border-bottom:0}
.code{flex:none;font-size:10px;font-weight:700;color:var(--c);background:var(--tint);border-radius:999px;padding:2px 7px;font-variant-numeric:tabular-nums}
.t{font-weight:600}
.foot{margin-top:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;border-top:1px solid #DDD5C6;padding-top:10px}
.verse{font-family:"Source Serif 4",Georgia,serif;font-style:italic;font-size:12px;line-height:1.4;max-width:5in}
.verse b{font-family:Inter,sans-serif;font-style:normal;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#1A6B55;display:block;margin-top:3px}
.site{font-size:11px;font-weight:600;color:#6B6358;white-space:nowrap}`;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Source+Serif+4:ital,opsz,wght@1,8..60,400&display=swap" rel="stylesheet">
<style>
${STYLE}
</style></head><body><div class="page">
<div class="top"><div class="brand"><div class="wordmark">Growing Together</div><div class="series">Discipleship Series</div></div><img class="circles" src="${logo}" alt=""></div>
<div class="grid">${cards}</div>
<div class="foot"><div class="verse">“Those that were sown on the good soil are the ones who hear the word and accept it and bear fruit, thirtyfold and sixtyfold and a hundredfold.”<b>Mark 4:20</b></div><div class="site">growingtogetherdiscipleship.com</div></div>
</div></body></html>`;

(async () => {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(OUT_HTML, html);
    const exe = process.env.GT_CHROMIUM_PATH;
    const browser = await chromium.launch(exe ? { executablePath: exe } : {});
    try {
        const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
        await page.goto(pathToFileURL(OUT_HTML).href, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        if (height > 1057) throw new Error('Overview no longer fits on one page (' + height + 'px tall). Shorten a title or tighten spacing.');
        await page.pdf({ path: OUT_PDF, format: 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
        console.log('Wrote ' + path.relative(ROOT, OUT_PDF) + ' (' + COURSES.length + ' courses, one Letter page).');
    } finally {
        await browser.close();
    }
})().catch(e => { console.error(e.message || e); process.exit(1); });
