# Task Log: WIDGET-203-06-LIGHT-BASKETS

- **Task ID:** `WIDGET-203-06-LIGHT-BASKETS`
- **Owner:** Gemini
- **Branch:** `gemini/widget-203-06-go-be-a-light`
- **PR:** `#388`
- **Date:** 2026-11-29
- **Status:** `DONE` (Merged to `main` in PR `#388` at Dave's direction)

## Summary of Changes

1. **Simple City on a Hill Brightening in 20% Steps Above 2-Row Baskets & Candles (`discipleship/widgets/go-be-a-light.html`):**
   - Simplified the stage (`#fy-svg`, `viewBox="0 0 440 276"`) to two clean visual elements:
     - **A Simple City on a Hill (`#house-room`)** along the crest of a curved hill at the top (`y: 14..64`), with no top score bar, no room furniture, and no clutter.
     - **Five Woven Baskets Over Five Candles in Two Rows (`3 + 2`):**
       - Top Row (`3`): `Selfish` -> `Loving`, `Cutting corners` -> `Integrity`, `Complaining` -> `Grateful`.
       - Bottom Row (`2`): `Lazy` -> `Hardworking`, `Lone wolf` -> `Teamwork`.
   - **20% Progressive Illumination (`0 -> 5` candles uncovered):** At `0` candles, `#house-room` sits at `8%` opacity in the night so the City on a Hill is barely visible in the dark. Each basket removed reveals its glowing candle (`Loving`, `Integrity`, `Grateful`, `Hardworking`, `Teamwork`) and increases the City on a Hill visibility by ~20% (`0.08 -> 0.26 -> 0.44 -> 0.63 -> 0.82 -> 1.0`) until at `5 of 5` the whole hilltop city shines brightly.
   - Bottom bar has a simple prompt (`"Touch the baskets to uncover each candle"`) and a `"Reset Baskets"` button (`#next-btn`).
   - Preserved exact-ESV verses and teaching notes; left `discipleship/data/203-06.json` untouched.

2. **Browser Verification (`discipleship/scripts/widget_203_06_light_browser_check.js`):**
   - Verifies absence of the top score bar, `"Hidden"` labels, and em dashes; initial 5-basket dark state (`0.08` opacity); touching each basket `0..4` across all 5 brightness levels (`0.26 -> 0.44 -> 0.63 -> 0.82 -> 1.0`); constant card height; `"Reset Baskets"` restoration; out-of-order basket touches; reduced motion; and embedded `#203-6` rendering across `375px`, `390px`, and `1280px`.

## Verification Evidence

- `bash scripts/qa_foundation.sh` -> **PASS**
- `node scripts/test_lesson_export.js` -> **212 passed**
- `node scripts/test_answer_storage.js` -> **73 passed**
- `node scripts/check_lesson_assets.js` -> **148 passed**
- `node scripts/test_widget_iframe.js` -> **32 passed**
- `node scripts/widget_203_06_light_browser_check.js` -> **113 passed, 0 failed**
- `node scripts/l203_06_browser_check.js` -> **17 passed, 0 failed**
