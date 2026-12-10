#!/usr/bin/env node
'use strict';

// Builds the plain HTML pages that search engines can crawl:
//   lessons/index.html            every lesson, grouped by course
//   lessons/NNN-NN/index.html     one page per lesson, linking into the app (/#NNN-NN)
//   sitemap.xml                   home, all lessons, every lesson page, Growing Apps
//
// The lesson app itself lives at /#NNN-NN. Search engines ignore everything after #,
// so without these pages every lesson shares the home page's address.
//
// Source: data/NNN-NN.json (title, description, verses, headings, questions) and
// curriculum-toc.csv (subtitle, key verse). Rerun after changing either:
//   node scripts/build_seo_pages.js           write the pages and sitemap
//   node scripts/build_seo_pages.js --check   fail if any generated file is stale

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://growingtogetherdiscipleship.com';
const SITE_NAME = 'Growing Together Discipleship';
const ORG_ID = SITE + '/#organization';

// 301 stays "Coming soon": its lesson names are listed, with no lesson pages.
const COURSES = [
    { id: '101', name: 'Starting in Discipleship', color: '#1E6FA0', bg: '#DCEEFB' },
    { id: '201', name: 'Growing Deep', color: '#1A6B55', bg: '#D4F2E8' },
    { id: '202', name: 'Growing Up', color: '#1D6B3F', bg: '#D1EDD9' },
    { id: '203', name: 'Growing Out', color: '#1A5C38', bg: '#CCE6D4' },
    { id: '301', name: 'Leading in Discipleship', color: '#C85A56', bg: '#FCEAE8', comingSoon: true }
];

const ESV_NOTICE = 'Unless otherwise noted, Scripture quotations are from the ESV&reg; Bible, copyright &copy; 2001 by Crossway. Used by permission.';

function esc(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Lesson strings may hold a little HTML (<em>, <br>, entities). Reduce to plain text.
function plain(html) {
    return String(html || '')
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
        .replace(/&ldquo;|&rdquo;/g, '"')
        .replace(/\s+/g, ' ')
        .trim();
}

function parseCsv(text) {
    const rows = [];
    let row = [], field = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quoted) {
            if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
            else if (c === '"') quoted = false;
            else field += c;
        } else if (c === '"') quoted = true;
        else if (c === ',') { row.push(field); field = ''; }
        else if (c === '\n' || c === '\r') {
            if (c === '\r' && text[i + 1] === '\n') i++;
            row.push(field); rows.push(row); row = []; field = '';
        } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    const head = rows.shift();
    return rows.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] || ''])));
}

function parseRef(ref) {
    const m = plain(ref).replace(/\(.*?\)/g, '').trim().match(/^(.+?)\s+(\d+):(\d+)(?:\s*[-\u2013]\s*(\d+))?/);
    return m ? { book: m[1].toLowerCase(), chapter: m[2], start: +m[3], end: +(m[4] || m[3]) } : null;
}

// The course table's key verse when the lesson quotes it (or a passage that contains it);
// otherwise the first passage the lesson quotes.
function keyScripture(blocks, keyRef) {
    const verses = blocks.filter(b => b.type === 'verse' && b.text && b.reference);
    if (!verses.length) return null;
    const key = parseRef(keyRef || '');
    const containing = key && verses.find(v => {
        const r = parseRef(v.reference);
        return r && r.book === key.book && r.chapter === key.chapter && r.start <= key.end && r.end >= key.start;
    });
    return containing || verses[0];
}

function loadLessons() {
    const toc = parseCsv(fs.readFileSync(path.join(ROOT, 'curriculum-toc.csv'), 'utf8'));
    const lessons = [];
    for (const course of COURSES.filter(c => !c.comingSoon)) {
        const rows = toc.filter(r => r.Course === course.id && /^\d{3}\.\d{2}$/.test(r.Lesson));
        for (const row of rows) {
            const num = Number(row.Lesson.split('.')[1]);
            const code = course.id + '-' + String(num).padStart(2, '0');
            const file = path.join(ROOT, 'data', code + '.json');
            if (!fs.existsSync(file)) throw new Error('Missing lesson data for ' + code);
            const data = JSON.parse(fs.readFileSync(file, 'utf8'));
            const blocks = data.blocks || [];
            const title = plain(data.title).replace(/^Lesson\s+\d+\s*:\s*/i, '');
            const description = plain(data.description);
            if (!title || !description) throw new Error(code + ' needs a title and a description');
            const headings = blocks
                .filter(b => b.type === 'heading')
                .map(b => plain(b.text))
                .filter(t => t && !/^Closing Reflections$/i.test(t) && !/^Lesson \d+ Review$/i.test(t));
            const questions = blocks
                .filter(b => b.type === 'question')
                .map(b => plain(b.text).match(/^(\d+\.\d+)\s*-\s*(.+)$/))
                .filter(Boolean)
                .map(m => ({ num: m[1], text: m[2] }));
            const verse = keyScripture(blocks, row['Key Verse']);
            lessons.push({
                course, num, code, title, description,
                appTitle: plain(data.title),
                subtitle: plain(row.Subtitle),
                headings, questions,
                verse: verse ? { ref: plain(verse.reference), text: plain(verse.text) } : null,
                url: SITE + '/lessons/' + code + '/',
                path: '/lessons/' + code + '/'
            });
        }
    }
    return lessons;
}

function loadComingSoon() {
    const toc = parseCsv(fs.readFileSync(path.join(ROOT, 'curriculum-toc.csv'), 'utf8'));
    return COURSES.filter(c => c.comingSoon).flatMap(c => toc
        .filter(r => r.Course === c.id && /^\d{3}\.\d{2}$/.test(r.Lesson))
        .map(r => ({ num: Number(r.Lesson.split('.')[1]), title: plain(r.Title) })));
}

function courseLabel(c) {
    return c.id + ' ' + c.name;
}

// The round course logo the app floats beside each lesson title (COURSE_META in index.html),
// served from its optimized copy.
function courseLogos() {
    const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const assets = require('./lesson-image-assets.js');
    const logos = {};
    for (const m of index.matchAll(/'(\d{3})':\s*\{[^}]*?\blogo:\s*'([^']+)'/g)) {
        const asset = assets[m[2]];
        if (!asset) continue;
        const v = asset.variants[asset.variants.length - 1];
        logos[m[1]] = { src: '/' + v.src, width: v.width, height: Math.round(asset.height * v.width / asset.width) };
    }
    return logos;
}

const ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
const ICON_MENU = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';

function head({ title, description, canonical, ogType, jsonLd }) {
    return `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${canonical}">
    <meta name="theme-color" content="#FAFAF8">
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
    <meta property="og:type" content="${ogType}">
    <meta property="og:site_name" content="Growing Together">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${esc(title.replace(/ \| .*$/, ''))}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:image" content="${SITE}/images/brand/link-preview.jpg?v=2">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="stylesheet" href="/lessons/lessons.css">
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c')}
    </script>
</head>
`;
}

function courseJsonLd(c) {
    return {
        '@type': 'Course',
        '@id': SITE + '/lessons/#course-' + c.id,
        name: courseLabel(c),
        url: SITE + '/lessons/#course-' + c.id,
        provider: { '@id': ORG_ID },
        isAccessibleForFree: true,
        inLanguage: 'en'
    };
}

function lessonPage(lesson, prev, next, logo, courseCount) {
    const c = lesson.course;
    const docTitle = `${lesson.code}: ${lesson.title} | ${SITE_NAME}`;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'LearningResource',
                '@id': lesson.url + '#lesson',
                name: `${lesson.code}: ${lesson.title}`,
                description: lesson.description,
                url: lesson.url,
                learningResourceType: 'Lesson',
                inLanguage: 'en',
                isAccessibleForFree: true,
                position: lesson.num,
                isPartOf: courseJsonLd(c),
                publisher: { '@id': ORG_ID }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Growing Together', item: SITE + '/' },
                    { '@type': 'ListItem', position: 2, name: 'All Courses and Lessons', item: SITE + '/lessons/' },
                    { '@type': 'ListItem', position: 3, name: `${lesson.code}: ${lesson.title}`, item: lesson.url }
                ]
            }
        ]
    };
    const navLink = (l, cls, label) => l
        ? `<a class="nav-btn ${cls}" href="${l.path}" aria-label="${label} lesson: ${esc(l.code)} ${esc(l.title)}">${label === 'Previous' ? '&#8249; Previous' : 'Next &#8250;'}</a>`
        : `<span class="nav-btn ${cls} nav-btn-off" aria-hidden="true"></span>`;
    let html = head({ title: docTitle, description: lesson.description, canonical: lesson.url, ogType: 'article', jsonLd });
    html += `
<body style="--accent: ${c.color};">
    <div class="app-container">
        <header class="lesson-topbar">
            <div class="topbar-row-1">
                <a class="back-btn" href="/" aria-label="Back to courses"><span class="back-btn-circle" aria-hidden="true">${ICON_BACK}</span></a>
                <p class="compact-lesson-label"><span class="compact-lesson-code">${lesson.code} &middot;</span><span class="compact-lesson-topic">${esc(lesson.title)}</span></p>
                <a class="toc-menu-btn" href="/lessons/" aria-label="All lessons"><span class="back-btn-circle" aria-hidden="true">${ICON_MENU}</span></a>
            </div>
        </header>

        <main class="lesson-content">
`;
    if (logo) html += `            <img class="session-course-logo" src="${logo.src}" width="${logo.width}" height="${logo.height}" decoding="async" alt="${esc(c.name)}">\n`;
    html += `            <h1 class="session-title">${esc(lesson.appTitle)}</h1>
            <p class="session-description">${esc(lesson.description)}</p>
            <p class="start-row"><a class="start-btn" href="/#${lesson.code}">Start Lesson ${lesson.num}</a></p>
`;
    if (lesson.verse) {
        html += `
            <blockquote class="block-verse">
                <cite class="verse-ref">${esc(lesson.verse.ref)}</cite>
                <p class="verse-text">${esc(lesson.verse.text)}</p>
            </blockquote>
`;
    }
    if (lesson.headings.length) {
        html += `
            <h2 class="block-heading">In This Lesson</h2>
            <ul class="lesson-contents">
${lesson.headings.map(h => `                <li>${esc(h)}</li>`).join('\n')}
            </ul>
`;
    }
    if (lesson.questions.length) {
        html += `
            <h2 class="block-heading">Questions to Talk Through</h2>
            <ol class="question-list">
${lesson.questions.map(q => `                <li class="question-label">${esc(q.num)} - ${esc(q.text)}</li>`).join('\n')}
            </ol>
`;
    }
    html += `
            <p class="start-row"><a class="start-btn" href="/#${lesson.code}">Start Lesson ${lesson.num}</a></p>
        </main>

        <p class="esv-footnote">${ESV_NOTICE}</p>

        <nav class="bottom-nav" aria-label="More lessons">
            <div class="bottom-nav-inner">
                ${navLink(prev, 'nav-btn-prev', 'Previous')}
                <span class="nav-session-num">${lesson.num} / ${courseCount}</span>
                ${navLink(next, 'nav-btn-next', 'Next')}
            </div>
        </nav>
    </div>
</body>

</html>
`;
    return html;
}

function indexPage(lessons, soon) {
    const description = 'Every lesson in the Growing Together Discipleship Series, a free path for following Jesus and helping someone else follow Him, grouped by course.';
    const url = SITE + '/lessons/';
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': url + '#page',
                name: 'All Courses and Lessons',
                description,
                url,
                inLanguage: 'en',
                isPartOf: { '@id': SITE + '/#website' },
                hasPart: COURSES.filter(c => !c.comingSoon).map(courseJsonLd)
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Growing Together', item: SITE + '/' },
                    { '@type': 'ListItem', position: 2, name: 'All Courses and Lessons', item: url }
                ]
            }
        ]
    };
    let html = head({ title: `All Courses and Lessons | ${SITE_NAME}`, description, canonical: url, ogType: 'website', jsonLd });
    html += `
<body>
    <header class="tree-topbar">
        <a class="tree-close-btn" href="/" aria-label="Back to courses"><span class="back-btn-circle" aria-hidden="true">${ICON_BACK}</span></a>
        <h1 class="tree-topbar-title">All Courses and Lessons</h1>
    </header>

    <main class="tree-content">
        <div class="tree-grid">
`;
    for (const c of COURSES) {
        const tag = c.comingSoon ? '<span class="coming-soon-tag">Coming Soon</span>' : '';
        html += `            <section class="tree-course-section" id="course-${c.id}" style="border-color:${c.color};">
                <h2 class="tree-course-header" style="background:${c.bg}; color:${c.color}; border-bottom-color:${c.color};">
                    <span class="tree-course-badge" style="color:${c.color};">${c.id}</span>
                    <span class="tree-course-name">${esc(c.name)}${tag}</span>
                </h2>
                <ol class="tree-lesson-list">
`;
        const num = n => `<span class="tree-lesson-num" style="background:${c.bg}; color:${c.color};">${n}</span>`;
        const text = (title, sub) => `<span class="tree-lesson-text"><span class="tree-lesson-topic">${esc(title)}</span>${sub ? `<span class="tree-lesson-subtitle">${esc(sub)}</span>` : ''}</span>`;
        if (c.comingSoon) {
            for (const l of soon) html += `                    <li class="tree-lesson-row">${num(l.num)}${text(l.title, '')}</li>\n`;
        } else {
            for (const l of lessons.filter(x => x.course.id === c.id)) {
                html += `                    <li><a class="tree-lesson-row" href="${l.path}">${num(l.num)}${text(l.title, l.subtitle)}</a></li>\n`;
            }
        }
        html += `                </ol>
            </section>
`;
    }
    html += `        </div>
    </main>
</body>

</html>
`;
    return html;
}

function sitemap(lessons) {
    const urls = [
        SITE + '/',
        SITE + '/info/',
        SITE + '/lessons/',
        ...lessons.map(l => l.url),
        SITE + '/tools/',
        SITE + '/tools/daily-prayers/',
        SITE + '/tools/weekly-connection-time/',
        SITE + '/tools/heart52/'
    ];
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
}

function build() {
    const lessons = loadLessons();
    const logos = courseLogos();
    const files = new Map();
    files.set('lessons/index.html', indexPage(lessons, loadComingSoon()));
    lessons.forEach((l, i) => files.set(`lessons/${l.code}/index.html`, lessonPage(l, lessons[i - 1], lessons[i + 1],
        logos[l.course.id], lessons.filter(x => x.course.id === l.course.id).length)));
    files.set('sitemap.xml', sitemap(lessons));
    return { lessons, files };
}

function main() {
    const check = process.argv.includes('--check');
    const { lessons, files } = build();
    const stale = [];
    for (const [rel, content] of files) {
        const abs = path.join(ROOT, rel);
        const current = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
        if (current === content) continue;
        if (check) stale.push(rel);
        else {
            fs.mkdirSync(path.dirname(abs), { recursive: true });
            fs.writeFileSync(abs, content);
            console.log('wrote ' + rel);
        }
    }
    // Lesson folders with no lesson behind them (a lesson was removed or renumbered).
    const dir = path.join(ROOT, 'lessons');
    const extra = fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true })
        .filter(d => d.isDirectory() && !files.has(`lessons/${d.name}/index.html`))
        .map(d => 'lessons/' + d.name + '/') : [];
    if (check) {
        if (stale.length || extra.length) {
            console.error('FAIL: crawlable pages are out of date. Run: node scripts/build_seo_pages.js');
            stale.forEach(f => console.error('  stale: ' + f));
            extra.forEach(f => console.error('  no lesson for: ' + f));
            process.exit(1);
        }
        console.log(`PASS: ${lessons.length} lesson pages, the lesson index and sitemap.xml are up to date.`);
        return;
    }
    extra.forEach(f => console.warn('remove (no lesson for it): ' + f));
    console.log(`${lessons.length} lesson pages, lessons/index.html and sitemap.xml are up to date.`);
}

main();
