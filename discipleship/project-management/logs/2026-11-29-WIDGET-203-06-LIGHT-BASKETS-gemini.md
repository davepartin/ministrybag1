# Task Log: WIDGET-203-06-LIGHT-BASKETS

- **Task ID:** `WIDGET-203-06-LIGHT-BASKETS`
- **Owner:** Gemini
- **Branch:** `gemini/widget-203-06-go-be-a-light`
- **PR:** `#388`
- **Date:** 2026-11-29
- **Status:** `REVIEW`

## Summary of Changes

1. **Simplified Single-Room 2-Row Baskets & Candles (`discipleship/widgets/go-be-a-light.html`):**
   - Focused the stage (`#fy-svg`, `viewBox="0 0 440 272"`) on one single room with a spacious 2-row (`3 + 2`) arrangement of 5 woven baskets covering 5 candles:
     - **Top Row (`3`):** `Selfish` -> `Loving`, `Cutting corners` -> `Integrity`, `Complaining` -> `Grateful`.
     - **Bottom Row (`2`):** `Lazy` -> `Hardworking`, `Lone wolf` -> `Teamwork`.
   - Removed the hilltop city, removed the `"Hidden"` boxes, removed the floating `L-I-G-H-T` letter circles, and removed the 9-step `Back` / `dots` / `Next` bar.
   - Touching any basket pulls it up and off the candle, revealing the glowing flame and word pill underneath (`Loving`, `Integrity`, `Grateful`, `Hardworking`, `Teamwork`), and steps the room brightness up through 5 distinct levels of illumination (`#room-glow-1` through `#room-glow-5` + the 5-segment brightness bar at the top).
   - Replaced the bottom slideshow bar with a clear prompt (`"Touch the baskets to uncover each candle"`) and a `"Reset Baskets"` button (`#next-btn`).
   - Preserved exact-ESV verses and teaching notes; left `discipleship/data/203-06.json` untouched.

2. **Browser Verification (`discipleship/scripts/widget_203_06_light_browser_check.js`):**
   - Verifies initial 5-basket dark-room state, touching each basket `0..4` across all 5 brightness levels (`1 OF 5` through `5 OF 5`), absence of `"Hidden"` labels and em dashes, constant card height, `"Reset Baskets"` restoration, out-of-order basket touches, reduced motion, and embedded `#203-6` rendering across `375px`, `390px`, and `1280px`.

## Verification Evidence

- `bash scripts/qa_foundation.sh` -> **PASS**
- `node scripts/test_lesson_export.js` -> **212 passed**
- `node scripts/test_answer_storage.js` -> **73 passed**
- `node scripts/check_lesson_assets.js` -> **148 passed**
- `node scripts/test_widget_iframe.js` -> **32 passed**
- `node scripts/widget_203_06_light_browser_check.js` -> **110 passed, 0 failed**
- `node scripts/l203_06_browser_check.js` -> **17 passed, 0 failed**
