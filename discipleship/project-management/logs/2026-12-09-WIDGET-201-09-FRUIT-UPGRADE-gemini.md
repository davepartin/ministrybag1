# WIDGET-201-09-FRUIT-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-201-09-fruit-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 201-09 **The Fruit of the Spirit** interactive widget (`discipleship/widgets/fruit-of-spirit.html`) to the whiteboard-sketchable Studio Wash orange approved by Dave, keeping the single-orange metaphor ("one fruit with nine expressions") and all teaching copy and Scripture verbatim.

## Changes
- **`discipleship/widgets/fruit-of-spirit.html`**:
  - Upgraded the single orange with nine segments to a crisp hand-inked Studio Wash orange with warm watercolor citrus segments, soft cream pith ring, continuous hand-inked rind (`filterUnits="userSpaceOnUse"`), and a simple stem + green citrus leaf on top.
  - Moved all nine labels (`Love`, `Joy`, `Peace`, `Patience`, `Kindness`, `Goodness`, `Faithfulness`, `Gentleness`, `Self-Control`) cleanly outside the orange in unobstructed horizontal callouts with short leader ticks so no word is ever cramped inside a wedge, even on a `320px` phone.
  - Progressive clockwise reveal highlights the active segment with a brighter citrus wash and outer dashed arc, finishing with a soft golden glow around the whole orange on Step 10 (**A Life Formed by the Spirit**).
  - Kept the standard `widgets/widget.md` Step Label and Dots navigation (`Ready`, `Step 1 of 10` through `Step 10 of 10` above ten colored `7px`/`18px` pill dots in a single `44px` row), locked `--card-h`, `prefers-reduced-motion: reduce`, and `gt-widget-height` parent resize posting.
- **`discipleship/data/201-09.json`**:
  - Trimmed initial widget `height` from `540px` to `520px` (`477/501/579px` live at `320/390/1280px`).

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- `node scripts/widget_201_title_bars_browser_check.js`: 189/189 PASS
- Embedded `#201-9` step-walk at `320`, `390`, and `1280` px wide (`Ready`, `Step 1 of 10`..`Step 10 of 10`, seen-dot jump, `Start Over` -> `Ready`): constant `44px` nav height, 10 pill dots, zero overflow, zero page errors (`iframeH=477/501/579px`).
