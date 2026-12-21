# UI-INFO-MOBILE-HEADER

Grok · December 21, 2026 · cursor/info-mobile-header-6023 · REVIEW

## Why

Dave sent an iPhone screenshot of https://growingtogetherdiscipleship.com/info/. In the sticky top bar, the green Start Lesson 1 button sat against the r in Growing Together with no gap, and the circular tree mark plus wordmark looked cramped.

The short CTA label already existed, but it only switched on at 370px, so typical phones (375 and 390) still showed the long label and overflowed.

## What changed

`info/index.html` only. Lesson JSON, question IDs, saved answers, homepage, widgets and artwork are untouched.

- Brand mark now loads the official `images/brand/icon-192.png` (192px, transparent outside the circle) instead of the 96px info WebP, so the tree stays sharp on retina phones.
- Wordmark is live Manrope, matching the homepage title: "Growing Together" at weight 400 with tight tracking, and "Discipleship Series" in small tracked caps underneath, so the lockup fills the height of the mark instead of a single heavy line beside a large circle.
- On screens 520px and narrower the header CTA shortens to Start, the mark is 36px, and side padding is 16px. Measured clearance from the wordmark to the button: 88px at 360, 103px at 375, 118px at 390. Tap target stays 44px.
- At 768 and 1280 the full Start Lesson 1 label and (at 1280) the section links remain. Mark is 40px.
- The brand flex item no longer grows into the button; leftover space sits between the lockup and the CTA.
- `images/info/tree-logo-96.webp` stays on disk unused.

## Checks

Local server: `python3 -m http.server 8765 --bind 127.0.0.1` from `discipleship/`. Playwright used installed Chrome. Synthetic page loads only (SEC-001). No learner answers or credentials.

- `INFO_HEADER_URL=http://127.0.0.1:8765/info/ node scripts/info_header_browser_check.js`: 99 passed at 360, 375, 390, 768 and 1280. No overlap, no sideways scroll, no console or request failures. Phone CTA is Start. 768 and 1280 keep Start Lesson 1. Header CTA still opens `/#101-01`.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed, including 415 bundled-John checks, 1717 lesson image checks, and crawlable lesson pages/sitemap.
- `git diff --check`: clean. No em dashes in the changed files.

Screenshots (header crop and page top) saved for Dave:

- `/opt/cursor/artifacts/info-header-375.png` and `info-top-375.png`
- `/opt/cursor/artifacts/info-header-390.png` and `info-top-390.png`
- `/opt/cursor/artifacts/info-header-1280.png` and `info-top-1280.png`
- extra 360px: `/opt/cursor/artifacts/info-header-360.png` and `info-top-360.png`

## Dave follow-up: header button is Home, then Open Series

Dave reviewed the preview on his phone and asked that the top-right header button go to the home page instead of Lesson 1. He then picked **Open Series** as the label, still linking to `/`, on both mobile and desktop.

- Header button is `href="/"` with the label Open Series at every width. Phone padding and type are slightly tighter so the longer label still has room: 12px/0.9rem below 520px, and 10px/0.86rem below 370px. Tap target stays 44px and one line.
- Hero, pastors, and final Start Lesson 1 buttons still open `/#101-01`.
- `scripts/info_header_browser_check.js` asserts Open Series and `/` at 360, 375, 390, 768 and 1280, plus clearance, no wrap, and no overlap.

### Follow-up checks

- `INFO_HEADER_URL=http://127.0.0.1:8765/info/ node scripts/info_header_browser_check.js`: 94 passed. Header button is Open Series, href `/`, 44px tall, one line, no overlap. Measured clearance: 63px at 360, 60px at 375, 75px at 390.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.

## Not done

Stop at REVIEW. Do not merge to main and do not deploy. Dave reviews the updated Firebase preview and gives the merge call.
