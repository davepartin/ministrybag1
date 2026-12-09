# 203-04 Title or Towel widget: black reaching arm for pulling down and lifting up

Gemini · December 9, 2026 · gemini/widget-203-04-pull-lift-arm · REVIEW

## Request

Dave asked to upgrade the `203-04` Title or Towel widget (`discipleship/widgets/climb-down-lift-up.html`) so that instead of two circles simply trading places, a single line reaches out from the black `You` dot, grabs the target circle, and visibly drives the swap: pulling each person down underneath as `You` climbs up on Step 1, and lifting each person up past `You` as `You` climbs down to serve on Step 3. Dave approved the preview and confirmed keeping the arm color black (`#2C2416`, matching `You`) on all actions.

## Changes

- `discipleship/widgets/climb-down-lift-up.html`:
  - Added a single reaching and grabbing arm (`#grab-arm`: `#grab-line`, curved C-grip `#grab-hook`, and contact bead `#grab-knuckle` with crisp white halo) kept `#2C2416` across both Step 1 and Step 3.
  - Replaced symmetric pair swaps with a 4-phase rung choreography (`1650ms` per rung + `240ms` pause): Reach -> Grab (C-arc hugs peer rim with a 2.6px tug) -> Pull/Lift swap (wider lateral clearance so the arm stays cleanly visible through the entire pass, peer leading slightly so `You` visibly drives the move) -> Release and retract cleanly into `You`.
  - Enabled tapping the `You` circle on Step 1 or Step 3 to replay that 3-rung sequence.
  - Updated step navigation to the `widgets/widget.md` Step Label and Dots standard: removed the separate `.step-strip` tray above the card and placed one centered `.step-nav` column (`Ready`, then `Step 1 of 4` through `Step 4 of 4` above four 7px/18px pill dots) between Back and Next.
  - Preserved all teaching copy, exact ESV verses, 180-degree scale flip, Step 4 pop-up and offscreen-pausing pulse (`window.CLIMB_DOWN_LOOP`), `prefers-reduced-motion` instant state, and zero `localStorage`.
- `discipleship/data/203-04.json`:
  - Trimmed initial widget `height` from `"550px"` to `"500px"` after removing the separate dot tray (auto-sized live to `443px` at `320px`, `465px` at `390px`, and `520px` at `1280px` with zero clipping or blank band).
- `discipleship/scripts/widget_203_04_climb_down_browser_check.js`:
  - Added `320px` to the test matrix, verified the new 4-pill Step Label and Dots nav bar (`navH=44px`), and added mid-swap assertions verifying the `#2C2416` grabbing arm appears on both Step 1 and Step 3 and hides cleanly (`opacity: 0`) when settled.

## Verification

- `node discipleship/scripts/widget_203_04_climb_down_browser_check.js`: **626/626 checks passed** across `320`, `375`, `390`, `1280`, and `390 reduce` (standalone + embedded `#203-04`, including mid-swap black arm checks, zero scroll jump, offscreen pause, answer reload preservation, and zero localStorage writes).
- `bash discipleship/scripts/qa_foundation.sh`: all foundation QA checks passed.
- Visually inspected live standalone and embedded `#203-04` screenshots and mid-swap pull/lift frames.
- `git diff --check`: clean.
