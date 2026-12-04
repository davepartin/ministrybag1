# Growing Together discipleship

## Development setup

With Node.js 20.9 or newer, run `npm install` from `discipleship/` in a fresh worktree (`npm ci` uses the exact committed lockfile). This installs the pinned sharp and Playwright development tools, so `node scripts/build_lesson_images.js` and the browser checks do not need a custom `NODE_PATH`. Keep `node_modules/` out of Git.

Browser checks normally use installed Google Chrome. For checks with `GT_BROWSER_CHANNEL` support, `npx playwright install chromium` and `GT_BROWSER_CHANNEL=chromium` use Playwright's bundled browser instead. See [Playwright's browser setup](https://playwright.dev/docs/browsers) for other platforms. Serve this folder locally before running a browser check, and use that check's base-URL setting.

## Search pages

Search engines cannot see lessons inside the app (`/#201-03`), so each lesson also has a plain page at `/lessons/201-03/`, listed on `/lessons/` and in `sitemap.xml`. These are built from `data/NNN-NN.json` and `curriculum-toc.csv`. After changing a lesson's title, description, verses, headings or questions, or the course table, run `node scripts/build_seo_pages.js` and commit the result. `scripts/qa_foundation.sh` fails until the pages match. `node scripts/seo_crawl_check.js --base https://growingtogetherdiscipleship.com` crawls the live site by plain links.

## Find the current work

Start with [AI-START-HERE.md](AI-START-HERE.md) and [AGENTS.md](AGENTS.md). The current curriculum order and chapter titles live in [curriculum-toc.csv](curriculum-toc.csv). The website reads that file for navigation and lesson headings. Active lesson bodies live in `data/COURSE-NUMBER.json`; keep their title fields aligned with the TOC.

Use [project-management/TASKS.md](project-management/TASKS.md) for current work and [project-management/HANDOFF.md](project-management/HANDOFF.md) for the next action. [PROJECT-STATE.md](PROJECT-STATE.md) gives project orientation. [DISCIPLESHIP-COMPASS.md](DISCIPLESHIP-COMPASS.md) governs theology and voice; [LESSON-TEMPLATE.md](LESSON-TEMPLATE.md) governs structure.

## Current 203 organization

The [October 12 placement checkpoint](project-management/reviews/2026-10-12-203-placement.md) maps the ten current chapters to their files and distinguishes substantive drafts, scope gaps, the 08 topic mismatch and the 10 stub. Existing work/school and missions drafts are already in the correct 06 and 09 files.

## Historical material

`data/standby/` holds preserved alternatives and retired material, not additional published lessons. Dated audits and logs record what was true at their checkpoint. Use current lesson files and the task board before repeating an old completion claim. Do not move or renumber active files, or rename saved-answer IDs, as a housekeeping shortcut.
