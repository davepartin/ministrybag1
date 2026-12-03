# Task Log: WIDGET-203-02-MINISTRY-MAP

- **Date:** 2026-12-03
- **Agent:** Gemini
- **Branch:** `gemini/widget-203-02-ministry-map`
- **Status:** `REVIEW` (do not merge without Dave's approval)

## Summary

Built the 7-screen Studio Wash **Personal Ministry Map** widget (`discipleship/widgets/personal-ministry-map.html`) for Lesson `203-02` (`BLESS - Begin in Prayer`), matching the frame, step strip, fixed-height card, and button layout of `widgets/go-be-a-light.html` and `widgets/front-yard-life.html`. Lesson JSON files (`discipleship/data/203-02.json` and all other `data/*.json`) were left untouched.

## What Changed

- `discipleship/widgets/personal-ministry-map.html`:
  - Dark compact title bar (`#2C2416`) reading `Personal Ministry Map` on the left and `203-02` on the right.
  - Whiteboard/napkin SVG mind map (`viewBox="0 0 440 276"`) centered on `Jordan's Personal Ministry` that grows four curved, color-coded branches with three short made-up first names per branch:
    - **Start (`Your Personal Ministry` / `Genesis 12:2`):** Center rounded box `Jordan's Personal Ministry`, `Begin ->` primary button.
    - **Step 1 (`Family` / `Mark 5:19`):** Blue branch (`Mom`, `Sam`, `Mia`).
    - **Step 2 (`Friends` / `John 1:45`):** Green branch with sub-label `work · school` (`Ben`, `Maya`, `Leo`).
    - **Step 3 (`Faces You Know` / `Mark 12:31`):** Warm orange branch with sub-label `coworkers · neighbors · classmates` (`Nora`, `Dan`, `Luis`).
    - **Step 4 (`Strangers` / `Acts 8:29`):** Gold branch with sub-label `people God puts next to you` (`Kai`, `Owen`, `Rosa`).
    - **Step 5 (`Who Knows Jesus?` / `1 Timothy 2:1`):** Small cross mark inside believer pills (`Mom`, `Mia`, `Maya`, `Nora`, `Rosa`) and small open circle inside the other seven pills (`Sam`, `Ben`, `Leo`, `Dan`, `Luis`, `Kai`, `Owen`).
    - **Step 6 (`Begin with Prayer` / `Colossians 4:3`):** BLESS orange prayer-hand icon (`../images/optimized/bless-1prayer-244.webp`) at the center, soft dashed prayer lines reaching every open-circle name, `Ben` glowing like a star with a `your one` callout badge, and `↻ Start Over` button.
  - Fixed card height across all seven steps, zero italics, zero em dashes, zero banned coaching/UI words, zero storage writes, WCAG AA contrast (`>= 4.5:1`) on every visible HTML and SVG text element, and instant state changes under `prefers-reduced-motion: reduce`.
- `discipleship/scripts/widget-iframe.js`:
  - Registered `'personal-ministry-map.html': 'Personal Ministry Map'` in `KNOWN_TITLES`.
- `discipleship/scripts/widget_203_02_ministry_map_browser_check.js`:
  - Automated Playwright verification across `320`, `375`, `390`, and `1280` px viewports with motion on (`no-preference`) and `reduce` (`692` checks).
- `discipleship/scripts/widget_remove_tap_begin_browser_check.js`:
  - Updated the standalone opening-hook string for `personal-ministry-map.html` to match the new Start card (`God has already placed people all around you.`).
- `discipleship/project-management/TASKS.md`:
  - Claimed `WIDGET-203-02-MINISTRY-MAP` and updated status to `REVIEW`.

## Verification & Exit Codes

Ran from `discipleship/`:

1. `bash scripts/qa_foundation.sh` -> **exit code `0`** (`All foundation QA checks passed.`)
2. `node scripts/check_lesson_assets.js` -> **exit code `0`** (`147` references resolved)
3. `node scripts/test_widget_iframe.js` -> **exit code `0`** (`32` widget iframe checks passed)
4. `node scripts/widget_203_02_ministry_map_browser_check.js` -> **exit code `0`** (`692 passed, 0 failed`)

Visually inspected `390x844` screenshots across all seven screens (`Start` through `Step 6 of 6`) prior to opening the pull request.
