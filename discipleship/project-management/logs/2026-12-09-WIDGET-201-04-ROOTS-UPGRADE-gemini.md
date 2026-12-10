# 201-04 Roots of Discipline widget: whiteboard Studio Wash upgrade

Gemini · December 9, 2026 · gemini/widget-201-04-roots-upgrade · REVIEW

## Request

Dave asked to upgrade `201-04` Roots of Discipline (`discipleship/widgets/deep-roots.html`) using the whiteboard-drawable middle ground, replacing the thick white sausage-like root tubes and buried watermark with a clean hand-inked tree and five organic branching roots growing through unified warm soil filled with large **GOSPEL / HEART** background typography (no bottom green band, dotted line, or heart icon).

## Changes

- `discipleship/widgets/deep-roots.html`:
  - Redrew the scene in a clean whiteboard Studio Wash style (`#marker-ink` subtle organic pen filter): a hand-inked tree above ground whose canopy progressively greens and blooms with warm fruit across Steps 1..5, above one unified warm soil cross-section filled with large, calm **GOSPEL / HEART** background typography.
  - Replaced thick white root tubes and vertical rotated text with five colored branching root lines (`Prayer`, `The Word`, `Fellowship`, `Stewardship`, `Fighting Sin`) that draw downward step by step through the Gospel Heart soil, paired with crisp horizontal phone-legible labels.
  - Applied the series-standard `widgets/widget.md` Step Label and Dots nav bar (`Ready`, then `Step 1 of 5` through `Step 5 of 5` over five 7px/18px colored pill dots, `44px` single-line nav row).
  - Preserved all teaching copy, Scripture verses, `prefers-reduced-motion` support, locked card height, and zero `localStorage`.
- `discipleship/data/201-04.json`:
  - Trimmed initial widget `height` from `"620px"` to `"560px"` (`508px` at `320px`, `537px` at `390px`, `599px` at `1280px` live).

## Verification

- `bash discipleship/scripts/qa_foundation.sh`: all foundation QA checks passed.
- `node discipleship/scripts/widget_201_title_bars_browser_check.js`: **189/189 checks passed**.
- Embedded `#201-4` step-nav verification at `320`, `390`, and `1280` wide: `Ready` through `Step 5 of 5`, seen-dot jump to `Step 2 of 5`, `Start Over` back to `Ready`, `navH=44px` across all steps, zero horizontal overflow, zero page errors.
- Visually inspected rendered states at `320px` and `390px`.
- `git diff --check`: clean.
