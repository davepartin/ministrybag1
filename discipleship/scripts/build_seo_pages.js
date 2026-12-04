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

// 301 stays "Coming soon": it is listed by name only, with no lesson pages.
const COURSES = [
    { id: '101', name: 'Starting in Discipleship', tag: 'in the Greenhouse', color: '#1E6FA0', bg: '#DCEEFB',
        about: 'The foundation: your story, salvation and baptism, prayer, the Bible, the church, sharing Jesus, and what to do when you drift.' },
    { id: '201', name: 'Growing Deep', tag: 'with God', color: '#1A6B55', bg: '#D4F2E8',
        about: 'Roots in the gospel: loving God, your new identity in Jesus, the Holy Spirit, the Bible, grace, the fruit of the Spirit, and repentance.' },
    { id: '202', name: 'Growing Up', tag: 'with Family', color: '#1D6B3F', bg: '#D1EDD9',
        about: 'Christlike character in how you love your neighbors, your family, and your church, with your gifts, worship, giving, and purity.' },
    { id: '203', name: 'Growing Out', tag: 'with the Gospel', color: '#1A5C38', bg: '#CCE6D4',
        about: 'Living on mission: your personal ministry, the BLESS rhythms, faith at work and school, and helping someone else follow Jesus.' },
    { id: '301', name: 'Leading in Discipleship', tag: '', color: '#C85A56', bg: '#FCEAE8', comingSoon: true,
        about: '' }
];

const ESV_NOTICE = 'Unless otherwise noted, Scripture quotations are from the ESV&reg; Bible (The Holy Bible, English Standard Version&reg;), copyright &copy; 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.';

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

function courseLabel(c) {
    return c.id + ' ' + c.name;
}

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
    <meta property="og:image" content="${SITE}/images/brand/link-preview.jpg">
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

function siteBar() {
    return `    <header class="site-bar">
        <a class="site-name" href="/">Growing Together</a>
        <a class="site-link" href="/lessons/">All Lessons</a>
    </header>
`;
}

function siteFoot() {
    return `    <footer class="site-foot">
        <nav aria-label="Growing Together">
            <a href="/">Home</a>
            <a href="/lessons/">All Lessons</a>
            <a href="/tools/">Growing Apps</a>
        </nav>
        <p>${ESV_NOTICE}</p>
    </footer>
</body>

</html>
`;
}

function courseJsonLd(c) {
    return {
        '@type': 'Course',
        '@id': SITE + '/lessons/#course-' + c.id,
        name: courseLabel(c) + (c.tag ? ' ' + c.tag : ''),
        description: c.about,
        url: SITE + '/lessons/#course-' + c.id,
        provider: { '@id': ORG_ID },
        isAccessibleForFree: true,
        inLanguage: 'en'
    };
}

function lessonPage(lesson, prev, next) {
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
                    { '@type': 'ListItem', position: 2, name: 'All Lessons', item: SITE + '/lessons/' },
                    { '@type': 'ListItem', position: 3, name: `${lesson.code}: ${lesson.title}`, item: lesson.url }
                ]
            }
        ]
    };
    const start = `<a class="start-btn" href="/#${lesson.code}">Start Lesson ${lesson.num}</a>`;
    let html = head({ title: docTitle, description: lesson.description, canonical: lesson.url, ogType: 'article', jsonLd });
    html += `
<body style="--course: ${c.color}; --course-bg: ${c.bg};">
${siteBar()}
    <main class="page">
        <nav class="crumbs" aria-label="Breadcrumb">
            <ol>
                <li><a href="/">Home</a></li>
                <li><a href="/lessons/">All Lessons</a></li>
                <li><a href="/lessons/#course-${c.id}">${esc(courseLabel(c))}</a></li>
            </ol>
        </nav>
        <p class="eyebrow"><span class="marker">${c.id}</span> ${esc(c.name)} &middot; Lesson ${lesson.num}</p>
        <h1>${esc(lesson.title)}</h1>
`;
    if (lesson.subtitle) html += `        <p class="subtitle">${esc(lesson.subtitle)}</p>\n`;
    html += `        <p class="lede">${esc(lesson.description)}</p>
        <p class="start">${start}</p>
`;
    if (lesson.verse) {
        html += `
        <section aria-labelledby="key-scripture">
            <h2 id="key-scripture">Key Scripture</h2>
            <blockquote class="verse">
                <p>&ldquo;${esc(lesson.verse.text)}&rdquo;</p>
                <cite>${esc(lesson.verse.ref)}</cite>
            </blockquote>
        </section>
`;
    }
    if (lesson.headings.length) {
        html += `
        <section aria-labelledby="in-this-lesson">
            <h2 id="in-this-lesson">In This Lesson</h2>
            <ul class="outline">
${lesson.headings.map(h => `                <li>${esc(h)}</li>`).join('\n')}
            </ul>
        </section>
`;
    }
    if (lesson.questions.length) {
        html += `
        <section aria-labelledby="questions">
            <h2 id="questions">Questions to Talk Through</h2>
            <ol class="questions">
${lesson.questions.map(q => `                <li><span class="qnum">${esc(q.num)}</span> ${esc(q.text)}</li>`).join('\n')}
            </ol>
        </section>
`;
    }
    html += `
        <p class="start">${start}</p>

        <nav class="pager" aria-label="More lessons">
`;
    if (prev) html += `            <a class="pager-prev" href="${prev.path}"><span>Previous</span>${esc(prev.code)}: ${esc(prev.title)}</a>\n`;
    if (next) html += `            <a class="pager-next" href="${next.path}"><span>Next</span>${esc(next.code)}: ${esc(next.title)}</a>\n`;
    html += `        </nav>
    </main>

${siteFoot()}`;
    return html;
}

function indexPage(lessons) {
    const description = 'Every lesson in the Growing Together Discipleship Series, a free path for following Jesus and helping someone else follow Him, grouped by course.';
    const url = SITE + '/lessons/';
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': url + '#page',
                name: 'All Lessons',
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
                    { '@type': 'ListItem', position: 2, name: 'All Lessons', item: url }
                ]
            }
        ]
    };
    let html = head({ title: `All Lessons | ${SITE_NAME}`, description, canonical: url, ogType: 'website', jsonLd });
    html += `
<body>
${siteBar()}
    <main class="page">
        <nav class="crumbs" aria-label="Breadcrumb">
            <ol>
                <li><a href="/">Home</a></li>
            </ol>
        </nav>
        <h1>All Lessons</h1>
        <p class="lede">Growing Together is a free discipleship series to help you follow Jesus and help someone else follow Him. Each lesson pairs a Bible story with clear teaching, a simple diagram, and questions to talk through with a mentor or a friend.</p>
        <p class="start"><a class="start-btn" href="/#101-01">Start at the Beginning</a></p>
`;
    for (const c of COURSES) {
        html += `
        <section class="course" id="course-${c.id}" style="--course: ${c.color}; --course-bg: ${c.bg};" aria-labelledby="course-${c.id}-title">
            <h2 id="course-${c.id}-title"><span class="marker">${c.id}</span> ${esc(c.name)}${c.tag ? ` <span class="course-tag">${esc(c.tag)}</span>` : ''}${c.comingSoon ? ' <span class="soon">Coming soon</span>' : ''}</h2>
`;
        if (c.about) html += `            <p class="course-about">${esc(c.about)}</p>\n`;
        const list = lessons.filter(l => l.course.id === c.id);
        if (list.length) {
            html += `            <ol class="lesson-list">
${list.map(l => `                <li><a href="${l.path}"><span class="lesson-code">${l.code}</span><span class="lesson-title">${esc(l.title)}</span>${l.subtitle ? `<span class="lesson-sub">${esc(l.subtitle)}</span>` : ''}</a></li>`).join('\n')}
            </ol>
`;
        }
        html += `        </section>
`;
    }
    html += `    </main>

${siteFoot()}`;
    return html;
}

function sitemap(lessons) {
    const urls = [
        SITE + '/',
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
    const files = new Map();
    files.set('lessons/index.html', indexPage(lessons));
    lessons.forEach((l, i) => files.set(`lessons/${l.code}/index.html`, lessonPage(l, lessons[i - 1], lessons[i + 1])));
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
