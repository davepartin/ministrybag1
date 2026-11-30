# Task Log: WIDGET-203-06-LIGHT-BASKETS

- **Task ID:** `WIDGET-203-06-LIGHT-BASKETS`
- **Owner:** Gemini
- **Branch:** `gemini/widget-203-06-go-be-a-light`
- **PR:** `#388`
- **Date:** 2026-11-29
- **Status:** `REVIEW`

## Summary of Changes

1. **House Room Coming Into View in 20% Brightness Increments (`discipleship/widgets/go-be-a-light.html`):**
   - Removed the top score bar (`ROOM FULLY LIT · 5 OF 5`) so the diagram has zero scoreboards or chrome inside the canvas.
   - Illustrated a warm room inside a house (`#house-room`, `"and it gives light to all in the house"` - Matthew 5:15) behind and around the 2-row (`3 + 2`) arrangement of 5 woven baskets covering 5 candles:
     - **Room & People in the House:** Exposed timber ceiling rafters, a wooden bookshelf with books and a terracotta pitcher (top left), a paned house window with curtains (top center), a framed landscape picture and potted plant (top right), wooden wainscoting, oak floorboards with a woven rug, a person seated at a desk reading/working on the left, and two people conversing together on the right.
     - **20% Progressive Illumination (`0 -> 5` candles uncovered):** At `0` candles, `#house-room` sits at `8%` opacity over `#13100D` darkness so you can barely see the faint outlines in the dark. Each basket removed reveals its glowing candle (`Loving`, `Integrity`, `Grateful`, `Hardworking`, `Teamwork`) and increases the room visibility by ~20% (`0.08 -> 0.26 -> 0.44 -> 0.63 -> 0.82 -> 1.0`), bringing the entire room and the people in the house clearly into view at `5 of 5`.
   - Bottom bar has a simple prompt (`"Touch the baskets to uncover each candle"`) and a `"Reset Baskets"` button (`#next-btn`).
   - Preserved exact-ESV verses and teaching notes; left `discipleship/data/203-06.json` untouched.

2. **Browser Verification (`discipleship/scripts/widget_203_06_light_browser_check.js`):**
   - Verifies absence of the top score bar, `"Hidden"` labels, and em dashes; initial 5-basket dark-room state (`0.08` room opacity); touching each basket `0..4` across all 5 brightness levels (`0.26 -> 0.44 -> 0.63 -> 0.82 -> 1.0`); constant card height; `"Reset Baskets"` restoration; out-of-order basket touches; reduced motion; and embedded `#203-6` rendering across `375px`, `390px`, and `1280px`.

## Verification Evidence

- `bash scripts/qa_foundation.sh` -> **PASS**
- `node scripts/test_lesson_export.js` -> **212 passed**
- `node scripts/test_answer_storage.js` -> **73 passed**
- `node scripts/check_lesson_assets.js` -> **148 passed**
- `node scripts/test_widget_iframe.js` -> **32 passed**
- `node scripts/widget_203_06_light_browser_check.js` -> **113 passed, 0 failed**
- `node scripts/l203_06_browser_check.js` -> **17 passed, 0 failed**
