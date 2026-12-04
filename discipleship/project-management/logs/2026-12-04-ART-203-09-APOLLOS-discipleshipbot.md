# ART-203-09-APOLLOS: Apollos farewell four-frame sequence

Date: 2026-12-04
Agent / reviewer: DiscipleshipBot
Status: REVIEW (Dave's preview check and merge call pending)
Branch: `cursor/art-203-09-apollos-farewell`
Base commit: `459ae65c` (origin/main)

Scope / files reserved: `images/203-09-apollos-farewell-seq-1..4.jpg`, `images/optimized/203-09-apollos-farewell-seq-*-{640,1248}.webp`, `scripts/lesson-image-assets.js` (generated), `data/203-09.json` (image block only), `scripts/l203_09_story_image_browser_check.js`, `story-image.md`, this log, TASKS.md, HANDOFF.md, TEAM-BOARD.md.

## Direction

Dave picked lesson 203-09 for his revised Priscilla, Aquila, and Apollos farewell frames (Acts 18). The frames are black felt-tip marker sketches, 1248x832 (3:2): the prayer huddle, heads lifting, Apollos stepping away, and Apollos at the doorway glancing back.

## Changes and decisions

- Replaced the existing 203-09 image block (B&W-to-color Tentmakers dissolve, `203-09-tentmakers-bw.jpg` and `-color.jpg`) with an `imageSequence` of the four new frames. One story illustration per lesson, so the old pair was replaced, not stacked. The old files stay on disk unused.
- The block still sits directly before the `The Tentmakers` parable, which already tells the Ephesus and Apollos story (Acts 18:26). `touchNext: true` and `anchor: story` kept.
- Stops are `[0, 0.2, 0.4, 0.6]`, not the requested `[0, 0.25, 0.5, 0.75]`. At 0.75 the picture had scrolled about 52px under the phone header at the last stop (browser check failed: "last frame is still on screen at the final stop"). At 0.6 the whole last frame sits about 22px below the header at 375, 390, and 1280 widths, matching the repo's other sequences. Change the stops back if Dave prefers a longer hold.
- Alt text: "Marker sketch of Priscilla and Aquila praying over Apollos, then watching him step out the door onto the road". No em dashes.
- Ran `node scripts/build_lesson_images.js`. Only the four new frames built (640 and 1248 wide WebP); every other delivery copy was reused by source hash. `scripts/lesson-image-assets.js` is generator output only (60 added lines, no hand edits).
- Replaced `scripts/l203_09_story_image_browser_check.js` (it tested the old dissolve) with a sequence check copied from `scripts/l202_03_story_image_browser_check.js` and adapted to four frames, session 9, and the seven 203-09 question IDs.
- Lesson text, Scripture, and all seven question IDs (`203-09-story`, `-serve`, `-plant`, `-nations`, `-key`, `-step`, `-prayer`) unchanged. Synthetic navigation only; no learner data.

## Verification (from `discipleship/`, local server `python3 -m http.server 8765 --bind 127.0.0.1`)

- `node scripts/check_lesson_assets.js`: 150 references resolve.
- `node scripts/test_lesson_assets.js`: 8 passed.
- `node scripts/test_lesson_images.js`: 1717 passed.
- `node scripts/test_answer_storage.js`: 73 passed.
- `node scripts/test_build_lesson_images.js`: 11 passed.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.
- `node scripts/l203_09_browser_check.js`: 23 passed.
- `node scripts/l203_09_story_image_browser_check.js`: 91 passed at 375, 390, and 1280 widths plus reduced motion. Frames advance 1 to 4 in order, frame 4 is opaque at 0.6 and exclusive after, no layout shift, no sideways scroll.

Checks not run: physical iPhone or Safari; production until merge.

## Handoff

Remaining work: Dave checks the Firebase preview at `#203-9` and says whether to merge. Do not merge without his go-ahead.
Blocker: none.
