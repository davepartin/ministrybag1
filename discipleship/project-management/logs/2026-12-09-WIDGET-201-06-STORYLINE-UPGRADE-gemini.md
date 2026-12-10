# WIDGET-201-06-STORYLINE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-201-06-storyline-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 201-06 **The Biblical Storyline** interactive widget (`discipleship/widgets/biblical-storyline.html`) to the whiteboard-sketchable Studio Wash look approved by Dave, preserving all seven stories and teaching copy verbatim.

## Changes
- **`discipleship/widgets/biblical-storyline.html`**:
  - Replaced the four floating white shadow boxes and clipped thin curve with one continuous hand-inked **Creation -> Fall -> Redemption -> Restoration** valley curve and four simple single-stroke whiteboard symbols: a green sprout (Creation), a broken valley crack (Fall), a blue Cross on the upward rescue turn (Redemption), and golden sunrise rays (Restoration).
  - Placed all four story callouts cleanly on open white paper under their movement eyebrows (`CREATION`, `FALL`, `REDEMPTION`, `RESTORATION`) with zero line or curve collisions across all 7 scenarios (`The Four Movements`, `The Bible's Big Story`, `Noah and the Flood`, `Joseph to Egypt`, `Moses and the Exodus`, `Paul the Apostle`, and `Your Story`).
  - On Step 7 (`Your Story`), switched the upward rise from the Cross into Restoration to a golden dashed line pointing forward ("Being made new, day by day").
  - Standardized step navigation per `widgets/widget.md` (`Step 1 of 7` through `Step 7 of 7` above seven colored `7px`/`18px` pill dots in a single `44px` nav row between Back and Next, removing the old corner pill inside the card), locked `--card-h`, honored `prefers-reduced-motion: reduce`, and added `gt-widget-height` parent resize posting.
- **`discipleship/data/201-06.json`**:
  - Trimmed initial widget `height` from `540px` to `520px` (`487/510/566px` live at `320/390/1280px`).

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- `node scripts/widget_201_title_bars_browser_check.js`: 189/189 PASS
- Embedded `#201-6` step-walk at `320`, `390`, and `1280` px wide (`Step 1 of 7`..`Step 7 of 7`, seen-dot jump, `Start Over` -> `Step 1 of 7`): constant `44px` nav height, 7 pill dots, `iframeH=487/510/566px`, zero overflow, zero page errors.
