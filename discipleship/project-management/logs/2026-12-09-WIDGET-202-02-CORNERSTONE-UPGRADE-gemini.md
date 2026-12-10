# WIDGET-202-02-CORNERSTONE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-202-02-cornerstone-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 202-02 **Building From the Cornerstone** interactive widget (`discipleship/widgets/cornerstone.html`) to the whiteboard-sketchable Studio Wash look approved by Dave, keeping all teaching copy and Scripture verbatim.

## Changes
- **`discipleship/widgets/cornerstone.html`**:
  - Replaced the flat pastel rectangle grid and floating intro overlay with a clean whiteboard blueprint Ready screen (`"Every life is being built."`) and hand-inked Studio Wash masonry stones with subtle mortar gaps, warm highlights, and deeper borders so `JESUS`, `FAMILY`, `CHURCH`, `COMMUNITY`, and `WORLD` read clearly even at `320px`.
  - Added a crisp solid steel-blue builder's L-bracket hugging the bottom-left **JESUS** cornerstone with flush vertical (`up`) and horizontal (`right`) alignment arrows that match the wall's exact height and width, softening gently as the wall builds in on Steps 2-5.
  - Preserved the exact running-bond diagonal masonry cascade (`Jesus -> Family -> Church -> Community -> World`), standard `widgets/widget.md` Step Label and Dots nav (`Ready`, `Step 1 of 5`..`Step 5 of 5` above five colored `7px`/`18px` pill dots in a single `44px` row), locked `--card-h`, `prefers-reduced-motion: reduce`, and `gt-widget-height` parent resize posting.
- **`discipleship/data/202-02.json`**:
  - Adjusted initial widget `height` from `490px` to `520px` (`536/513/564px` live at `320/390/1280px`).

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- Embedded `#202-2` step-walk at `320`, `390`, and `1280` px wide (`Ready`, `Step 1 of 5`..`Step 5 of 5`, seen-dot jump, `Start Over` -> `Ready`): constant `44px` nav height, 5 pill dots, `iframeH=536/513/564px`, zero overflow, zero page errors.
