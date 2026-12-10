# WIDGET-202-08-CLOSER-TO-GOD-TRIANGLE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-whiteboard-upgrades-batch-1`)
- **Status:** REVIEW (approved by Dave; bundled in batch PR)
- **Lesson:** 202-08 (Marriage and Relationships)
- **Files Changed:**
  - `discipleship/widgets/covenant-triangle.html`
  - `discipleship/scripts/widget_202_08_frame_browser_check.js`

## Summary of Changes
1. **Whiteboard-style Studio Wash Artwork Upgrade (`widgets/covenant-triangle.html`):**
   - Upgraded the flat circles and rigid lines into a hand-inked whiteboard Studio Wash triangle (`#marker-ink` and `#marker-ink-node` with `filterUnits="userSpaceOnUse"`).
   - Added a faint dashed triangle guide on `Ready`, hand-inked person emblems for `You` (forest green) and `Them` (warm plum), a tense double-headed dashed gap on Step 1 (`Contract: I will, if you will.`), radiant golden rays and animated downward grace arrows from `God` on Step 2 (`God came down to us.`), and smooth animated upward gliding along the golden triangle sides with upward climb chevrons and a shrinking gap across Steps 3 and 4 (`Covenant: I will, even when.` and `Closer to God, closer to each other.`).
   - Kept all teaching copy and Scripture verbatim (`1 John 4:19`, `James 4:8`, `Ephesians 5:25`) using our standard upright sans-serif card reference style (`600 12px system-ui`, `#6B6358`).
2. **Standard Step Navigation (`widgets/widget.md`):**
   - Replaced the old dot tray and extra overview button with the single-row `44px` `widgets/widget.md` Step Label and Dots nav (`Ready`, then `Step 1 of 4` through `Step 4 of 4` above four `7px`/`18px` colored pill dots).
3. **Regression Test Update (`scripts/widget_202_08_frame_browser_check.js`):**
   - Updated the retired `.step-dot` / overview assertions to check the standard 4-pill `.dot-nav .dot` + `#stepCount` (`Ready`, `Step 1 of 4`..`Step 4 of 4`) + seen-dot jump + `Start Over`, while keeping all card-fit, iframe-fit, reduced-motion, idle-mutation, toolbar-resize, storage, and email-export checks intact.

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- `node discipleship/scripts/widget_202_08_frame_browser_check.js`: PASS (243 assertions across `375`, `390`, `1280` x `no-preference`/`reduce`)
- `node discipleship/scripts/review_202_08_09_browser_check.js`: PASS (26 assertions)
- `node discipleship/scripts/focus_modality_browser_check.js`: PASS (117 assertions)
- Visually inspected rendered screenshots at `390px` and `320px`.
- Zero em dashes (`U+2014`), zero `localStorage` writes, honors `prefers-reduced-motion: reduce`.
