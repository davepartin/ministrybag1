# 203-07 Armor of God widget: hand-inked Studio Wash upgrade and standard step nav

Gemini · December 9, 2026 · gemini/widget-203-07-armor-upgrade · REVIEW (PR #496)

## Request

1. Dave asked to upgrade the `203-07` Armor of God widget (`discipleship/widgets/armor-of-god.html`) from the early stick-figure drawing and overlapping white label boxes to our hand-inked Studio Wash style while keeping it warm and not overly mechanical.
2. After opening PR #496, Dave passed along Claude's standardization note (`widgets/widget.md` Step Label and Dots, matching `widgets/great-exchange3.html`): replace the separate dot tray and `"Piece N of 6"` / `"All 6 pieces on"` copy with one centered column between Back and Next showing `"Ready"` then `"Step 1 of 7"` through `"Step 7 of 7"` (counting Stand Firm as Step 7) above seven 7px pill dots (current stretched to 18px, seen steps in armor color and clickable to jump back, upcoming steps `#D4CFC4`), merge `origin/main`, recheck `data/203-07.json` widget height, verify at `320`, `390`, and `1280` wide, and stop at `REVIEW`.

## Changes

- `discipleship/widgets/armor-of-god.html`:
  - Replaced the stick-figure SVG with a grounded standing believer in a draped tunic, closed sleeves and hands, subtle organic pen texture (`#hand-ink` SVG filter), and translucent Studio Wash watercolor fills.
  - Drew six Roman-era armor pieces: Belt of Truth (*cingulum* with buckle, rivets, and hanging straps), Breastplate of Righteousness (contoured cuirass with shoulder guards), Shoes of the Gospel of Peace (laced *caligae* sandals), Shield of Faith (curved *scutum* deflecting and extinguishing two fiery darts), Helmet of Salvation (*galea* with cheek guards and crest), and Sword of the Spirit (*gladius* gripped in the right hand with subtle light rays), plus a warm Step 7 Stand Firm aura.
  - Replaced floating white boxes with six non-overlapping dotted margin callouts (3 left, 3 right) sized for phone legibility (`.callout-title` `14.5px`, `.callout-sub` `13px` in `#5C5347`, `.callout-group.past` opacity `0.85`), positioned with clear margins so no label touches the figure, armor, another label, or the drawing edges at `320px`, `390px`, or `1280px`.
  - Standardized step navigation inside `.nav-bar`: removed the separate dot tray; placed `.step-nav` (`#stepCount` with `aria-live="polite"` above `#dotNav` with seven `<button class="dot">` 7px/18px pills) centered between `#backBtn` and `#nextBtn`. Label reads `"Ready"` on the opening screen, then `"Step 1 of 7"` through `"Step 7 of 7"` (Stand Firm). Seen dots show their armor color and jump back on click; Back and Next stay single-line at `44px` tall on every step from `320px` to `1280px`.
  - Preserved all teaching copy, `prefers-reduced-motion` support, locked card height, and zero `localStorage`.
- `discipleship/data/203-07.json`:
  - Updated initial widget `height` from `"600px"` to `"560px"` to match the shorter widget after removing the separate dot tray (auto-sized live by `widget-iframe.js` to `506px` at `320px`, `535px` at `390px`, and `599px` at `1280px` with zero clipping and no blank band).
- Merged `origin/main` (`d0820a96`) cleanly into `gemini/widget-203-07-armor-upgrade` with zero conflicts.

## Verification

- `bash discipleship/scripts/qa_foundation.sh`: all foundation QA checks passed (32 widget iframe checks, 415 John checks, 1,717 image checks, 37 lesson pages).
- Step-nav verification at `320`, `390`, and `1280` wide: stepped through `Ready`, `Step 1 of 7` through `Step 7 of 7`, jumped back via seen dot to `Step 3 of 7`, advanced to `Step 7 of 7`, and clicked `Start Over` back to `Ready`. Nav row height stayed locked at `44px` on every step at every width; dots cleared both buttons cleanly; zero sideways scroll; zero page errors. Measured iframe heights: `506px` (`320px`), `535px` (`390px`), `599px` (`1280px`).
- `203-07` widget frame check matrix (`320 reduce`, `375 reduce`, `390 reduce`, `1280 reduce`, `390 no-preference`, with instant scroll settle before stepping): 186/186 checks passed. (Note: running the unmodified repo-wide `scripts/widget_203_frames_browser_check.js` hits a pre-existing smooth-scroll settle timing assertion on `203-05` `state0` because `index.html` has `scroll-behavior: smooth` and the harness waits 100ms after `window.scrollTo`; left `index.html` and the shared harness untouched outside task scope.)
- Enlarged-label and collision check at `320`, `390`, and `1280` wide across all 8 screens (`Ready` and `Step 1 of 7` through `Step 7 of 7`): verified `.callout-title` `14.5px`, `.callout-sub` `13px` (`#5C5347`), `.callout-group.past` opacity `0.85`, zero bounding-box collisions with figure, armor pieces, or other labels, and `16-58px` edge margins (`320`: min `16px`, `390`: min `19px`, `1280`: min `23px`). Visually inspected live `#203-7` screenshots at `320px`, `390px`, and `1280px`.
- `git diff --check`: clean.
