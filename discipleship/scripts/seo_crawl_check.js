#!/usr/bin/env node
'use strict';

// Crawls the site the way a search engine first sees it: plain <a href> links only, no JavaScript.
// Checks that every lesson page is reachable from the home page, that robots.txt and sitemap.xml
// are served and agree, and that every page has its own title, one <h1>, a description,
// a canonical address and valid structured data.
//
//   node scripts/seo_crawl_check.js                      read the files in this folder
//   node scripts/seo_crawl_check.js --base https://...   crawl a running site (preview or live)

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://growingtogetherdiscipleship.com';
const baseArg = process.argv.indexOf('--base');
const BASE = baseArg > -1 ? process.argv[baseArg + 1].replace(/\/$/, '') : null;

let failures = 0;
let passes = 0;
const warnings = [];
function check(ok, label) {
    if (ok) passes++;
    else { failures++; console.error('FAIL: ' + label); }
}

async function get(p) {
    if (BASE) {
        const res = await fetch(BASE + p, { redirect: 'follow' });
        return { status: res.status, type: res.headers.get('content-type') || '', body: await res.text() };
    }
    let file = path.join(ROOT, decodeURIComponent(p));
    if (p.endsWith('/')) file = path.join(file, 'index.html');
    else if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return { status: 404, type: '', body: '' };
    const ext = path.extname(file);
    const type = ext === '.html' ? 'text/html' : ext === '.xml' ? 'application/xml' : 'text/plain';
    return { status: 200, type, body: fs.readFileSync(file, 'utf8') };
}

// The markup a crawler reads before running any script.
function staticMarkup(html) {
    return html.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, '');
}

function links(html, from) {
    const out = [];
    const re = /<a\b[^>]*\bhref\s*=\s*"([^"]*)"/gi;
    let m;
    while ((m = re.exec(staticMarkup(html)))) {
        const href = m[1].trim();
        if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) continue;
        let url;
        try { url = new URL(href, SITE + from); } catch (e) { continue; }
        if (url.origin !== SITE) continue;
        out.push(url.pathname);
    }
    return out;
}

function pageFacts(html) {
    const s = staticMarkup(html);
    const title = (s.match(/<title>([\s\S]*?)<\/title>/i) || [])[1];
    const desc = (s.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1];
    const canonical = (s.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1];
    const h1s = (s.match(/<h1\b/gi) || []).length;
    const ld = [];
    const re = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(html))) {
        try { ld.push(JSON.parse(m[1])); } catch (e) { ld.push(null); }
    }
    return { title: title && title.trim(), desc, canonical, h1s, ld };
}

async function main() {
    const lessonFiles = fs.readdirSync(path.join(ROOT, 'data'))
        .filter(f => /^(101|201|202|203)-\d{2}\.json$/.test(f))
        .map(f => '/lessons/' + f.replace('.json', '') + '/');

    // (a) Link-only crawl from the home page.
    const depth = new Map([['/', 0]]);
    const pages = new Map();
    const queue = ['/'];
    while (queue.length) {
        const p = queue.shift();
        const res = await get(p);
        if (res.status !== 200) { check(false, `${p} linked but returns ${res.status}`); continue; }
        if (!/html/.test(res.type) && !p.endsWith('/') && !p.endsWith('.html')) continue;
        pages.set(p, res.body);
        for (const next of links(res.body, p)) {
            if (depth.has(next)) continue;
            // Stay on the public pages: the home page, the lesson pages and the Growing Apps.
            if (!(next === '/' || next.startsWith('/lessons/') || next.startsWith('/tools/'))) continue;
            depth.set(next, depth.get(p) + 1);
            queue.push(next);
        }
    }
    const unreached = lessonFiles.filter(p => !pages.has(p));
    check(unreached.length === 0, 'every lesson is reachable from the home page by plain links' +
        (unreached.length ? ': missing ' + unreached.join(', ') : ''));
    check(lessonFiles.length === 37, `37 lessons in 101 to 203 (found ${lessonFiles.length})`);
    const deepest = Math.max(...lessonFiles.filter(p => depth.has(p)).map(p => depth.get(p)));
    console.log(`Crawled ${pages.size} pages from the home page; every lesson is ${deepest} clicks away or fewer.`);

    // (b) robots.txt and sitemap.xml.
    const robots = await get('/robots.txt');
    check(robots.status === 200, 'robots.txt returns 200');
    check(/^User-agent:\s*\*/mi.test(robots.body) && !/^Disallow:\s*\/\s*$/mi.test(robots.body), 'robots.txt allows crawling');
    check(robots.body.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt points to the sitemap');
    const sm = await get('/sitemap.xml');
    check(sm.status === 200, 'sitemap.xml returns 200');
    const locs = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    const smPaths = locs.map(u => new URL(u).pathname);
    check(locs.every(u => u.startsWith(SITE + '/')), 'sitemap uses the live address');
    check(new Set(locs).size === locs.length, 'sitemap has no repeated addresses');
    for (const p of ['/', '/lessons/', '/tools/', ...lessonFiles]) check(smPaths.includes(p), `sitemap lists ${p}`);
    for (const p of smPaths) {
        if (!pages.has(p)) {
            const res = await get(p);
            check(res.status === 200, `sitemap address ${p} returns 200`);
            if (res.status === 200) pages.set(p, res.body);
        }
    }

    // (c) Titles, headings, descriptions, canonical addresses and structured data.
    const titles = new Map();
    for (const p of smPaths) {
        const html = pages.get(p);
        if (!html) continue;
        const f = pageFacts(html);
        check(!!f.title, `${p} has a title`);
        if (f.title) {
            if (titles.has(f.title)) check(false, `${p} shares its title with ${titles.get(f.title)}: ${f.title}`);
            else titles.set(f.title, p);
        }
        const core = p === '/' || p.startsWith('/lessons/');
        const note = core ? (ok, label) => check(ok, label) : (ok, label) => { if (!ok) warnings.push(label); };
        note(f.h1s === 1, `${p} has one <h1> (found ${f.h1s})`);
        note(!!f.desc && f.desc.length >= 50, `${p} has a meta description`);
        note(f.canonical === SITE + p, `${p} has its own canonical address`);
        note(f.ld.length > 0 && f.ld.every(Boolean), `${p} has valid JSON-LD`);
        if (lessonFiles.includes(p)) {
            const code = p.split('/')[2];
            check(new RegExp(`^${code}: .+ \\| Growing Together Discipleship$`).test(f.title), `${p} title follows "${code}: Title | Growing Together Discipleship"`);
            check(html.includes(`href="/#${code}"`), `${p} opens the lesson in the app`);
            const graph = (f.ld[0] && f.ld[0]['@graph']) || [];
            check(graph.some(n => n['@type'] === 'LearningResource') && graph.some(n => n['@type'] === 'BreadcrumbList'), `${p} describes the lesson and its breadcrumb`);
        }
    }
    const descs = smPaths.filter(p => p.startsWith('/lessons/')).map(p => pageFacts(pages.get(p) || '').desc);
    check(new Set(descs).size === descs.length, 'lesson descriptions are all different');

    const home = pageFacts(pages.get('/') || '');
    const homeGraph = (home.ld[0] && home.ld[0]['@graph']) || [];
    check(homeGraph.some(n => n['@type'] === 'WebSite') && homeGraph.some(n => n['@type'] === 'Organization'), 'home page describes the website and organization');
    check(links(pages.get('/') || '', '/').includes('/lessons/'), 'home page links to the lesson list');

    warnings.forEach(w => console.log('NOTE: ' + w));
    if (failures) {
        console.error(`${failures} SEO crawl check(s) failed; ${passes} passed.`);
        process.exit(1);
    }
    console.log(`${passes} SEO crawl checks passed${BASE ? ' on ' + BASE : ''}.`);
}

main().catch(e => { console.error(e); process.exit(1); });
