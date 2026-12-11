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

ux001b_browser_check.js still cannot find "See the whole picture" after Begin then Next. That button lives only on the grace-diagram intro, on main as well as here. Footer change did not remove it from step screens. Left the widget behavior as it was.

## Not done

- Stop at REVIEW. Do not merge. Do not deploy by hand.
- Dave still reviews the live widgets on a phone.
