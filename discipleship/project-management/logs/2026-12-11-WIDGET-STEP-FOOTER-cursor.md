# WIDGET-STEP-FOOTER

Cursor Grok · December 11, 2026 · cursor/widget-step-footer-6e5b · REVIEW

## Why

Dave's 203-06 "Go Be a Light" footer is the house pattern in widgets/widget.md: "Step N of M" above small 7px pills (current pill 18px) centered between Back and Next, with no large ringed dots between the diagram and the text card. Phase 2 already folded nine strip widgets into that footer. This packet finishes the rest of the stepped Growing Together widgets under discipleship/, including count-only footers and leftover trays, and updates checks that still expected 28px rings.

WIDGET-OLD-DOT-TESTS is folded into this packet.

## Widget audit

### Already matched the house footer (no lesson-content change)

Native house widgets from earlier step-label work (Ready, then Step N of M over 7px/18px pills in the nav row):

- 101-07 stop-turn-walk.html
- 201-02 great-exchange3.html
- 201-03 guide-spirit2.html
- 201-04 deep-roots.html
- 201-06 biblical-storyline.html
- 201-09 fruit-of-spirit.html
- 201-10 learning-circle2.html
- 202-02 cornerstone.html
- 202-04 five-gardeners.html
- 202-07 help-someone-up.html
- 202-08 covenant-triangle.html
- 202-10 baptism-picture.html
- 203-04 climb-down-lift-up.html
- 203-07 armor-of-god.html
- 203-09 church-and-parachurch.html

Phase 2 overlay (already loaded house-step-nav.js; helper rewrite in this packet still applies):

- 101-01 peaks-and-valleys.html
- 101-04 read-discover-respond.html
- 101-06 bless-intro.html
- 202-05 trust-the-artist.html
- 202-06 reflect-glory-202.html
- 203-01 great-commission-203.html
- 203-02 personal-ministry-map.html
- 203-03 front-yard-life.html
- 203-06 go-be-a-light.html (the target screenshot)

### Updated in this packet

Shared helper `widgets/house-step-nav.js`: overlay still moves an existing tray under the step label and restyles it as 7px pills (opening dot hidden, ahead pills not tappable). New `GTHouseStepNav.append()` builds the same footer for widgets that only had a count. Writes only when class or aria values change, so idle checks stay quiet.

Overlay wiring (load house-step-nav.js; keep each widget's own step buttons and IDs):

- 101-02 romans-road3.html (letter pills restyle to 7px)
- 201-01 great-command-v5-201.html
- 202-01 great-command-v5-202.html
- 203-10 great-command-v5-203-10.html
- marks-of-genuine-love.html
- one-body.html
- stewardship-bridge.html

Special case, 202-09 starting-gun.html: the PIT / RUN story path stays (`data-house-nav="skip"` and the strip is hidden) so those labels are not dumped into a 320px footer. Linear Stay and RUN walks use `GTHouseStepNav.append`. Intro label is Ready.

Count-only or mid-card dots moved to the house footer via append (theme colors kept):

- 101-03 lords-prayer.html (Ready, then Step 1-7 of 7; Amen is Step 7 of 7)
- 201-05 bible-bookshelf2.html (Ready, then Step N of 10)
- 201-07 oia-method.html
- 201-08 grace-diagram.html (8/20px cycle pills replaced)
- 203-05 three-circles.html (Ready on the intro, then append)
- 203-08 spaces-tables.html (mid-caption bar removed; Ready, then Step N of 7)
- shape.html, wheel.html, mission-map.html, three-spaces.html
- valley-road.html, worship-is.html, cross-the-road.html
- biblical-timeline.html (unused; footer append, card-step text cleared)

Lesson JSON, saved-answer IDs, and widget theme colors were not edited.

### Non-stepped or unused, left as they are

- 202-03 one-another.html: live card picker with no Back / Next step sequence.
- apest-rating.html: slider sheet, not a stepped walk.
- two-ordinances.html: unused facet explorer, no step footer.
- three-circles-video.html: video, not a stepped walk.
- stewardship-flip.html: unused flip card.
- 101-05: no widget in the lesson JSON.
- 301 lessons: coming soon, no widgets.
- Redirect shells with no UI to restyle: romans-road2.html, stewardship-three-ts.html, great-command-v5-203.html, mirror-angles.html, great-command-cross-201/202/203.html.
- Superseded copies kept on disk by earlier tasks and unused by live lessons: bible-bookshelf.html, romans-road.html, great-command.html.

## Checks

Synthetic data only. No credentials or learner answers.

- `bash scripts/qa_foundation.sh`: All foundation QA checks passed. (415 John/credential checks, 1717 lesson image checks, assets, 37 lesson pages, sitemap crawl.)
- `GT_CHROMIUM_PATH=/usr/local/bin/google-chrome` `node scripts/widget_step_footer_browser_check.js` at 390px: 91 passed, 0 failed. Screenshots under /opt/cursor/artifacts/widget-step-footer (Go Be a Light Step 3 of 4, plus romans-road3, lords-prayer, oia-method, grace-diagram, three-circles, spaces-tables, bible-bookshelf2, great-command-v5-201, marks, one-body, starting-gun, read-discover-respond, armor-of-god).
- widget_101_03_lords_prayer_browser_check.js: 225 passed
- widget_101_04_rdr_browser_check.js: 248 passed
- widget_101_06_bless_browser_check.js: 465 passed
- widget_201_05_bookshelf_browser_check.js: passed at 375, 390, 1280, reduced motion
- widget_202_05_mosaic_browser_check.js: 218 passed
- mosaic_lesson_browser_check.js: 288 passed across 6 cases
- widget_202_06_reflect_browser_check.js: 264 passed
- widget_203_01_commission_browser_check.js: 241 passed
- widget_203_05_three_circles_browser_check.js: 42 passed, 0 failed
- widget_203_06_light_browser_check.js: 268 passed
- widget_202_09_starting_gun_browser_check.js: 294 passed
- widget_203_10_marks_browser_check.js: 182 passed
- widget_203_10_cross_browser_check.js: 117 passed
- studio_v5_browser_check.js: 519 passed across 12 cases (201 and 202 at 375/390/1280, both motion modes)

Ahead pills are not tappable by design. Checks that jump forward now call click() in page.evaluate so widget JS still runs.

Known on main, out of scope: widget_203_frames "203-09 desktop frame" since PR #519.

## Dave opening-nav pass (same PR)

Dave reviewed the preview with four screenshots and asked for one opening standard on every stepped widget:

1. Greyed-out `← Back` stays visible and disabled on the first slide (Bible Bookshelf style). Never hide it.
2. Opening overview = `Ready` + unlit small dots + `Begin →`. If an overview was counted as Step 1 (201-06 The Four Movements), make it Ready so Step 1 is the first real step. Widgets that genuinely start on Step 1 keep disabled Back, Step 1 of N, first pill lit, Next.
3. Drop standalone intro layouts and "See the whole picture" / "See the whole story" buttons. Put the opening verse in the white card with the same footer.
4. Numbered steps: active Back, Step X of Y, Next.

Shared helper: `GTHouseStepNav.openingBar` and `introCard`.

### Hidden Back made visible and disabled

stop-turn-walk, guide-spirit2, help-someone-up, learning-circle2, church-and-parachurch, cornerstone, covenant-triangle, deep-roots, five-gardeners, fruit-of-spirit, baptism-picture, armor-of-god, climb-down-lift-up, biblical-storyline, three-circles intro, unused great-command.html.

### Explore / Walk / Next on opening changed to Begin

- bible-bookshelf2: Explore → Begin
- valley-road: Walk the road → Begin
- biblical-storyline: opening was Next / Step 1 of 7; now Ready + Begin, then Step 1 of 6

### Standalone intro / "See the whole picture" removed

Opening verse or intro copy now sits in the white card with disabled Back, Ready, unlit dots, Begin:

- grace-diagram (See the whole picture)
- oia-method (See the whole picture)
- cross-the-road (Show whole road)
- mission-map (Show whole map)
- three-spaces (Show whole diagram)
- shape, wheel, worship-is (stacked Begin only)
- valley-road (Walk the road)
- starting-gun intro now includes disabled Back and unlit dots (already had Begin)

great-exchange3 still starts on Step 1 of N with disabled Back and Next (no overview slide).

### Checks (this pass)

Synthetic data only.

- `bash scripts/qa_foundation.sh`: All foundation QA checks passed. (415 John/credential checks, 1717 lesson image checks, assets, 37 lesson pages, sitemap crawl.)
- `widget_step_footer_browser_check.js`: 224 passed, 0 failed (disabled Back, Ready + Begin on opening, no See the whole picture/story, plus house footer after Begin).
- `ux001b_browser_check.js`: Browser UX-001b checks passed (375/390/1280). Intro is disabled Back + Ready + Begin; no See the whole picture; verse in the white card.
- `widget_201_08_frame_browser_check.js`: ALL 201-08 FRAME EMBEDDED CHECKS PASSED.
- widget_101_03_lords_prayer: 225 passed
- widget_101_04_rdr: 248 passed
- widget_101_06_bless: 465 passed
- widget_101_07_stop_turn_walk: 446 passed
- widget_201_05_bookshelf: passed at 375, 390, 1280, reduced motion
- widget_201_10_learning_circle: 236 passed
- widget_202_05_mosaic: 218 passed
- mosaic_lesson: 288 passed across 6 cases
- widget_202_06_reflect: 264 passed
- widget_202_07_help_someone_up: 87 passed
- widget_202_08_frame: 243 passed
- widget_202_09_starting_gun: 294 passed
- widget_202_10_baptism: 170 passed
- widget_203_01_commission: 241 passed
- widget_203_04_climb_down: 626 passed
- widget_203_05_three_circles: 42 passed
- widget_203_06_light: 268 passed
- widget_203_10_marks: 182 passed
- widget_203_10_cross: 117 passed
- studio_v5: 519 passed across 12 cases

## Merged main (2026-12-18)

PR #534 was dirty against main. Merged `origin/main` (`d639b0f9`, Merge #558 lesson-overview-pdf) into `cursor/widget-step-footer-6e5b`. Widget and opening-nav files did not conflict. Conflicts were in TASKS.md and eight browser checks that Claude later rewrote onto main as WIDGET-OLD-DOT-TESTS (`scripts/house-step-nav-check.js`).

Resolution:

- Kept this packet's WIDGET-STEP-FOOTER REVIEW row and Claude's WIDGET-OLD-DOT-TESTS DONE row.
- Took main's test pattern: ahead pills are a progress hint (walk with Next; keyboard only on a seen dot), mosaic care paragraph without "A word of care.", rdr lane tap after the page scroll settles, retired `great-command-v5-203` forwards to The Great Commission.

Opening-nav behavior from this PR is unchanged.

Post-merge checks (synthetic data only, `GT_CHROMIUM_PATH=/usr/local/bin/google-chrome`, local `http.server` 8765):

- `bash scripts/qa_foundation.sh`: All foundation QA checks passed. (415 John/credential, 1717 images, 37 lesson pages)
- `widget_step_footer_browser_check.js`: 224 passed, 0 failed
- `ux001b_browser_check.js`: passed (375/390/1280)
- `widget_201_08_frame_browser_check.js`: ALL 201-08 FRAME EMBEDDED CHECKS PASSED
- widget_203_06_light: 288 passed
- widget_202_05_mosaic: 218 passed
- mosaic_lesson: 330 passed across 6 cases
- widget_101_04_rdr: 276 passed
- widget_101_06_bless: 513 passed
- widget_202_06_reflect: 280 passed
- widget_203_01_commission: 273 passed
- widget_203_10_cross: 118 passed
- widget_203_frames: 810 passed
- widget_101_03_lords_prayer: 225 passed
- widget_101_07_stop_turn_walk: 446 passed
- widget_201_05_bookshelf: passed at 375, 390, 1280, reduced motion
- widget_201_10_learning_circle: 236 passed
- widget_202_07_help_someone_up: 87 passed
- widget_202_08_frame: 243 passed
- widget_202_09_starting_gun: 294 passed
- widget_202_10_baptism: 170 passed
- widget_203_04_climb_down: 626 passed
- widget_203_05_three_circles: 42 passed
- widget_203_10_marks: 182 passed
- studio_v5: 519 passed across 12 cases

## Not done

- Stop at REVIEW. Do not merge. Do not deploy by hand.
- Dave still reviews the live widgets on a phone.
