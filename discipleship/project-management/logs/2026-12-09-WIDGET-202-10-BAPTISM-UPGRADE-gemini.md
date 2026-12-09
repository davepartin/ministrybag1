# 202-10 Baptism widget: whiteboard-drawable Studio Wash upgrade and standard step nav

Gemini · December 9, 2026 · gemini/widget-202-10-baptism-upgrade · REVIEW

## Request

Dave asked to upgrade the `202-10` Baptism widget (`discipleship/widgets/baptism-picture.html`) using the whiteboard-drawable middle ground (clean, warm, sketchable in 30 seconds, neither cheap stick-figures nor slick cartoon) while preserving the left-right interaction between the **Baptism** panel and the **Jesus** panel across all four steps (Death, Burial, Resurrection, New Life).

## Changes

- `discipleship/widgets/baptism-picture.html`:
  - Redrew both side-by-side panels (`Baptism` and `Jesus`) in a hand-inked whiteboard Studio Wash style (`#marker-ink` subtle organic pen filter): replaced rigid stick figures and the angular trapezoid tank with simple, expressive sketched silhouettes (pastor, believer, crucified Jesus, risen white-robed Jesus), naturally curved riverbanks and water basin, soft green new-life bank wash, and a clean hand-inked cross and rock-cut tomb with rolling stone and sunrise rays.
  - Preserved the exact 4-step left-right parallel and enhanced the Step 4 interaction across the divider: believer kneels and bows right while risen Jesus turns left with welcoming outstretched arms and a soft radial golden glow bridges the gap between panels.
  - Updated step navigation to the `widgets/widget.md` Step Label and Dots standard: removed the separate `.step-strip` tray and placed one centered `.step-nav` column (`Ready`, then `Step 1 of 4` through `Step 4 of 4` above four 7px/18px colored pill dots) between Back and Next (`44px` single-line nav row).
  - Preserved all teaching copy, Scripture references, `prefers-reduced-motion` support, locked card height, and zero `localStorage`.
- `discipleship/data/202-10.json`:
  - Trimmed initial widget `height` from `"600px"` to `"540px"` after removing the separate dot strip (`513px` at `390px` wide).
- `discipleship/scripts/widget_202_10_baptism_browser_check.js`:
  - Added `320px` to the matrix and updated assertions for the standard 4-pill Step Label and Dots nav bar, updated coordinates, and Step 4 bridge glow.

## Verification

- `node discipleship/scripts/widget_202_10_baptism_browser_check.js`: **170/170 assertions passed** across `320`, `375`, `390`, `1280`, and `390 reduce`.
- `bash discipleship/scripts/qa_foundation.sh`: all foundation QA checks passed.
- Visually inspected all 5 rendered states (`Ready` and `Step 1 of 4` through `Step 4 of 4`).
- `git diff --check`: clean.
