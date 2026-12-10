# WIDGET-201-10-LEARNING-CIRCLE-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-201-10-learning-circle-upgrade`)
- **Status:** REVIEW
- **Lesson:** 201-10 (Repentance and the Learning Circle)
- **Files Changed:**
  - `discipleship/widgets/learning-circle2.html`
  - `discipleship/scripts/widget_201_10_learning_circle_browser_check.js`
  - `discipleship/project-management/TASKS.md`
  - `discipleship/project-management/logs/2026-12-09-WIDGET-201-10-LEARNING-CIRCLE-UPGRADE-gemini.md`

## Summary of Changes
1. **Whiteboard-style Studio Wash Artwork Upgrade (`widgets/learning-circle2.html`):**
   - Replaced the basic geometric shapes with a hand-inked whiteboard diagram (`#marker-ink` filter with `filterUnits="userSpaceOnUse"`) that remains easy to sketch on a whiteboard in 30 seconds.
   - Added a faint dashed whiteboard ghost outline on `Ready`, a hand-inked sage `The Path of Jesus` corridor across the top, a warm rust `We Turn Away` drift curve peeling down off the path, a glowing `Conviction` turning-point apex, a clockwise split circle with soft watercolor halves (`Repent` in blue with `1. Reflect / mind` and `2. Remorse / heart`; `Believe` in gold with `3. Plan / steps` and `4. Obey / act`), and a rising `Back on the Path` curve rejoining further forward.
   - Kept all verbatim teaching copy, Scripture verses, and `data-control` / `#return-arrow` / `#lc-desc` accessibility hooks.
2. **Standard Step Navigation (`widgets/widget.md`):**
   - Replaced the old 7-dot tray above the card with the single-row `44px` `widgets/widget.md` Step Label and Dots nav between `Back` and `Next`: `"Ready"` on intro, then `"Step 1 of 6"` through `"Step 6 of 6"` above six `7px`/`18px` colored pill dots (`seen` dots clickable to jump back).
3. **Regression Test Update (`scripts/widget_201_10_learning_circle_browser_check.js`):**
   - Updated the dot-strip assertions from the retired 7-button `.step-dot` tray to the standard 6-pill `.dot-nav .dot` + `#stepCount` (`Ready`, `Step 1 of 6`..`Step 6 of 6`) + locked `nav-bar` height checks while keeping every card height, fit, overflow, storage, focus, idle-mutation, and email-export assertion intact.

## Verification
- `bash discipleship/scripts/qa_foundation.sh`: PASS (all checks passed).
- `node discipleship/scripts/widget_201_10_learning_circle_browser_check.js`: PASS (236 assertions across `375`, `390`, `1280`, and `reducedMotion: reduce`).
- `node discipleship/scripts/focus_modality_browser_check.js`: PASS (117 assertions across `390` mouse, `390` touch, `1280` mouse).
- Embedded `#201-10` checks:
  - `320px`: `iframeH=556px`, `navH=44px`, zero horizontal overflow.
  - `390px`: `iframeH=587px`, `navH=44px`, zero horizontal overflow.
  - `1280px`: `iframeH=650px`, `navH=44px`, zero horizontal overflow.
- Visually inspected rendered screenshots at `390px` and `320px` via Playwright.
- Zero em dashes (`U+2014`) in modified files; zero `localStorage` writes; honors `prefers-reduced-motion: reduce`.
