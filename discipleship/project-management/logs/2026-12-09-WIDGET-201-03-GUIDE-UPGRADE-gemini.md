# WIDGET-201-03-GUIDE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-201-03-guide-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 201-03 **The Holy Spirit, the GUIDE** interactive widget (`discipleship/widgets/guide-spirit2.html`) to the whiteboard-sketchable Studio Wash look approved by Dave, while keeping all teaching copy, Scripture quotes, and step sequence verbatim.

## Changes
- **`discipleship/widgets/guide-spirit2.html`**:
  - Replaced the green box-frame and tall oval-badge layout with a crisp white-paper winding trail, subtle horizon/mountain sketch, progressive `G - U - I - D - E` milestones with a dashed halo around the current stop, and unobstructed horizontal labels.
  - Standardized step navigation per the "Step Label and Dots" section of `discipleship/widgets/widget.md`: centered `Ready` / `Step 1 of 5` through `Step 5 of 5` above five `7px`/`18px` colored pill dots in a single `44px` nav row between Back and Next, with seen dots clickable to jump back and `Start Over` returning cleanly to `Ready`.
  - Preserved exact teaching copy (`Each stop shows one steady work of the Holy Spirit.` + all five GUIDE cards and verses), `prefers-reduced-motion: reduce`, keyboard navigation, and `gt-widget-height` parent resize posting.
- **`discipleship/data/201-03.json`**:
  - Trimmed initial widget `height` from `620px` to `540px` to match the cleaner stage proportions without clipping or a trailing blank band (`472px` at `320px`, `497px` at `390px`, `575px` at `1280px`).

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- `GT_BASE_URL="http://127.0.0.1:8856/index.html" node scripts/widget_201_title_bars_browser_check.js`: 189/189 PASS
- `node scripts/widget_remove_tap_begin_browser_check.js`: 402/402 PASS across 32 direct and embedded widget cases (including `guide-spirit2.html` direct at 375/390/1280 + reduced motion and embedded `201-03`)
- Embedded `#201-3` step-walk at `320`, `390`, and `1280` px wide (`Ready`, `Step 1 of 5`..`Step 5 of 5`, seen-dot jump, `Start Over` -> `Ready`): constant `44px` nav height, 5 pill dots, zero horizontal overflow, zero page errors (`iframeH=472/497/575px`).
