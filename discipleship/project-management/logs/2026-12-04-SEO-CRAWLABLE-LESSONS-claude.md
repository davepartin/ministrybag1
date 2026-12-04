# SEO-CRAWLABLE-LESSONS, Claude, 2026-12-04

## Request

Dave pasted a search brief: Google can index the home page but cannot reach any lesson. Priorities: (1) a plain link path from the home page to every lesson without breaking the dropdowns, (2) sitemap.xml and robots.txt with a build script, (3) a unique title, meta description and single h1 per lesson page, (4) one h1 and real body copy on the home page, (5) JSON-LD. Constraints: keep the visual design and dropdowns, keep existing addresses, show a diff before large changes, verify rather than assume.

## What was found

- Lessons are not separate pages. The app shows them at `/#201-03`; search engines drop everything after `#`, so every lesson shares the home page address. No amount of linking inside the app can make `/#201-03` its own search result.
- The course cards and the All Lessons tile were buttons. The only internal link was `tools/`.
- No robots.txt or sitemap.xml. Two h1 elements on the home page (the home title and the hidden About title). No JSON-LD.
- The site deploys `discipleship/` as-is (no build step in CI), so generated pages are committed.

## What changed

- New addresses only; nothing was renamed or moved, so no redirects. `/#201-03` still opens the lesson.
- `lessons/NNN-NN/index.html` for the 37 lessons in 101 to 203, built from the lesson JSON and `curriculum-toc.csv`: title `NNN-NN: Title | Growing Together Discipleship`, the lesson's own description as meta description, one h1, course and lesson number, subtitle, Key Scripture (the course table's key verse when the lesson quotes a passage containing it, otherwise the lesson's first quoted passage), In This Lesson (section headings without the review and closing), Questions to Talk Through (numbered lesson questions), Start Lesson link to `/#NNN-NN`, previous and next lesson, ESV notice. JSON-LD: LearningResource (part of its Course) and BreadcrumbList.
- `lessons/index.html`: every lesson by course with subtitles; 301 Leading in Discipleship listed as Coming Soon with no lesson pages. CollectionPage and BreadcrumbList JSON-LD.
- `lessons/lessons.css`: the app's own styles (see the follow-up below).
- `robots.txt` (allow all, sitemap line) and `sitemap.xml` (home, /lessons/, 37 lessons, /tools/ and its three apps).
- `index.html`: All Lessons tile is `<a href="lessons/">` with the same `openTree()` on click (the About tile already worked this way); About title `h1` became `h2.about-title` with the same computed style; WebSite and Organization JSON-LD (no email address); a draft About the Series section after the dock.
- `scripts/build_seo_pages.js` (write or `--check`), `scripts/seo_crawl_check.js` (files, or `--base URL`), both added to `scripts/qa_foundation.sh`. README explains when to rebuild.

Meta descriptions use each lesson's full description (98 to 345 characters) rather than a trimmed one: trimming to one or two sentences left several at a single short line ("The last BLESS rhythm."). Search results show roughly the first 155 characters.

## Dave's follow-up: clean look

Dave asked whether the home page words could be hidden and whether the lesson list had to look different from the app. Hiding text from people while showing it to Google breaks Google's spam rules; text in an accordion a person can open is allowed. He chose: "do the accordion and restyle the pages to match the app".

- Home: About the Series is a closed `<details>` accordion under the dock (one centered line, chevron turns when open). The See all lessons link inside it was dropped; the All Lessons tile is the crawl link.
- `/lessons/` copies the app's tree view: top bar with the round back button and "All Courses and Lessons" (the page's h1), course boxes in course colors, numbered rows with subtitles, five columns on desktop and one on phones. Progress circles are left out (a plain page cannot know progress). 301 shows its lesson names and Coming Soon, with no links.
- Lesson pages copy the app's lesson view: compact top bar (back to home, "201-03 · Title", menu to All Lessons), the round course logo (from COURSE_META, optimized copy), the app's "Lesson N: Title" as the h1, description, Start Lesson button, verse box, blue headings, In This Lesson box, the questions as written in the app, the app's short ESV note, and the Previous / 3 of 10 / Next bar.
- The course "about" sentences and the intro paragraph on /lessons/ were removed; Course JSON-LD no longer carries a description.

## Checks

- Link-only crawl from `/` (no JavaScript): 43 pages; all 37 lessons within 2 clicks. 361 crawl checks pass: robots and sitemap served and consistent, every sitemap address returns 200, no repeated titles, one h1, description, canonical and valid JSON-LD on home and lesson pages.
- Home first screen and About view are pixel-identical to main at 390 and 1280 (accordion closed); All Lessons still opens the tree (`#tree`); Start Lesson opens the right lesson in the app; no sideways scroll on /lessons/ and lesson pages at 320 and 360. Side-by-side screenshots of the app tree and lesson view against the new pages match apart from the progress circles.
- qa_foundation, ux005 (72), ux006 (65), home_lesson_jump (18), lesson_navigation (964) pass.

## Not fixed

- The Growing Apps pages (`/tools/` and its three apps) have no canonical link or JSON-LD, and Weekly Connection Time and Heart52 have more than one h1. They are listed in the sitemap but were left unchanged.
- Course cards stay buttons that open the dropdown; the crawl path is the All Lessons tile link to `/lessons/`.
- Search Console is not set up.
