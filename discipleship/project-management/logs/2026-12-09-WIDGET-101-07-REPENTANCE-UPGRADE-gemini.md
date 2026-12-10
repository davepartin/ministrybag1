# WIDGET-101-07-REPENTANCE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-101-07-repentance-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 101-07 **Repentance is 180 Degrees** interactive widget (`discipleship/widgets/stop-turn-walk.html`) to the whiteboard-sketchable Studio Wash look approved by Dave, while keeping all teaching copy, Scripture quotes, and step flow verbatim.

## Changes
- **`discipleship/widgets/stop-turn-walk.html`**:
  - Replaced the black-to-white linear CSS gradient box and plain stick figure with crisp white paper, a soft charcoal wash + diagonal marker hatching + sketched cloud on the `DARKNESS` side, a hand-inked cross with warm golden dawn rays on the `LIGHT` side, one continuous uphill road, and an unmistakably directional forward-striding traveler silhouette.
  - Shows a subtle dashed drift cue toward Darkness on `Ready`, halts at a crimson `STOP` line on Step 1, sweeps a golden `180°` arrow overhead as the traveler flips toward the Cross on Step 2, and walks uphill leaving gentle green footprints as darkness recedes and cross rays brighten on Step 3.
  - Standardized step navigation per the "Step Label and Dots" section of `discipleship/widgets/widget.md`: centered `Ready` / `Step 1 of 3` through `Step 3 of 3` above three `7px`/`18px` colored pill dots in a single `44px` nav row between Back and Next, with seen dots clickable to jump back and `Start Over` returning cleanly to `Ready`.
  - Added `gt-widget-height` parent resize posting, preserved `prefers-reduced-motion: reduce`, locked `--card-h` across steps, zero `localStorage` writes, zero idle DOM mutations, and zero em dashes.
- **`discipleship/data/101-07.json`**:
  - Trimmed initial widget `height` from `510px` to `490px` (`450/473/535px` live at `320/390/1280px`).
- **`discipleship/scripts/widget_101_07_stop_turn_walk_browser_check.js`** and **`discipleship/scripts/stop_turn_walk_embedded_browser_check.js`**:
  - Updated assertions to cover the whiteboard Studio Wash visual and the standard 3-pill-dot `Step Label and Dots` navigation (`Ready`, `Step 1 of 3`..`Step 3 of 3`, seen-dot jump back, constant `44px` nav height) while retaining all verbatim copy, zero scroll jump, zero idle mutation, and answer-persistence checks.

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- `node scripts/widget_101_07_stop_turn_walk_browser_check.js`: 446/446 PASS (375, 390, 1280, and 390 reduced motion)
- `node scripts/stop_turn_walk_embedded_browser_check.js`: 264/264 PASS (375, 390, 1280, and 390 reduced motion)
- Embedded `#101-7` check at `320`, `390`, and `1280` px wide: `iframeH=450/473/535px`, `navH=44px`, zero overflow.
