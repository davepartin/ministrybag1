# Task Log: WIDGET-203-06-LIGHT-BASKETS

- **Task ID:** `WIDGET-203-06-LIGHT-BASKETS`
- **Owner:** Gemini
- **Branch:** `gemini/widget-203-06-go-be-a-light`
- **Date:** 2026-11-29
- **Status:** `REVIEW`

## Summary of Changes

1. **Baskets Over Lamps & City on a Hill Visual Scene (`discipleship/widgets/go-be-a-light.html`):**
   - Redesigned the `203-06` (`Go Be a Light`) interactive teaching stage (`#fy-svg`, `viewBox="0 0 440 256"`) around Jesus' words in Matthew 5:14-15 (*"A city set on a hill cannot be hidden. Nor do people light a lamp and put it under a basket, but on a stand, and it gives light to all in the house"*):
     - **Foreground Room & Table (`YOUR 2ND SPACE`):** Five oil lamps/candles on stands sit along a table ledge, initially covered by five woven bushel baskets (`#basket-0` through `#basket-4`) labeled with the five dark workplace/school habits: `Selfish`, `Cutting corners`, `Complaining`, `Lazy`, and `Lone wolf`.
     - **Upper Vista (`A CITY ON A HILL`):** Above the sill rises a hilltop town silhouette divided into five architectural building clusters (`#city-cluster-0` through `#city-cluster-4`) aligned above the five lamps.
     - **Interactive Basket Removal & Progressive Brightness (`0 of 5` to `5 of 5`):**
       - Clicking/activating any basket in any order (or stepping forward with `Next` / step dots) smoothly lifts the woven basket up and off the lamp (`translateY(-52px) scale(0.88) rotate(-5deg)`), revealing the lit candle flame, a multi-ring golden radial halo, the bold serif `L - I - G - H - T` letter medallion above the flame, and the illuminated virtue plaque below (`Loving`, `Integrity`, `Grateful`, `Hardworking`, `Teamwork`).
       - Each removed basket lights up the corresponding hilltop building cluster on the City on a Hill and steps up the ambient room and sky illumination (`#room-glow-1` through `#room-glow-5`) while retreating `#dark-veil` in 20% increments (`0/5` -> `1/5` -> `2/5` -> `3/5` -> `4/5` -> `5/5`).
   - Preserved all existing exact-ESV verses, headings, and teaching notes across all 9 steps (`0..8`), as well as the Step 1 `Your Three Spaces` (`1st Space: Home ~38 hrs`, `2nd Space: Work or School ~50 hrs`, `3rd Space: Everywhere else ~24 hrs`) diagram.
   - Left `discipleship/data/203-06.json` completely untouched.

2. **Browser Verification (`discipleship/scripts/widget_203_06_light_browser_check.js`):**
   - Extended `widget_203_06_light_browser_check.js` to verify out-of-order basket removal (`#win-hit-2` `Complaining` -> `Grateful`, then `#win-hit-4` `Lone wolf` -> `Teamwork`) and progressive room/hilltop brightness (`1 OF 5` -> `2 OF 5` lamps shining) across `375px`, `390px`, `1280px`, and `prefers-reduced-motion: reduce`.

## Verification Evidence

- `bash scripts/qa_foundation.sh` -> **PASS**
- `node scripts/test_lesson_export.js` -> **212 passed**
- `node scripts/test_answer_storage.js` -> **73 passed**
- `node scripts/check_lesson_assets.js` -> **148 passed**
- `node scripts/test_widget_iframe.js` -> **32 passed**
- `node scripts/widget_203_06_light_browser_check.js` -> **101 passed, 0 failed**
- `node scripts/l203_06_browser_check.js` -> **17 passed, 0 failed**
