# Step numbers on the stepped widgets

Claude · December 9, 2026 · claude/widget-step-numbers · REVIEW

## Request

After the 201-02 Great Exchange widget got a visible "Step 3 of 8" (WIDGET-201-02-STEPS, PR #491), Dave asked to go through the other widgets that showed only dots, so a mentor can say "on step 3" in any lesson.

## What was found

A static scan flagged 10 lesson widgets. Opening each in a browser at 390 px:

- 201-01, 202-01 and 203-10 (`great-command-v5-*.html`) already show "Ready" and then "Step 1 of 5" from the shared `great-command-v5.js`. The scan missed them because the counter lives in that shared script. No change.
- 202-03 `one-another.html` is a pick-a-card widget (tap a card to read it, then pick one for the week). It has no steps, so no step number. No change.
- Six stepped widgets showed only dots: 201-03 `guide-spirit2`, 201-04 `deep-roots`, 201-09 `fruit-of-spirit`, 202-02 `cornerstone`, 202-04 `five-gardeners`, 203-07 `armor-of-god`.

## Change

Each of the six now shows a small label above its dots, between Back and Next, in the style used by the Great Exchange and the shared counters (12 px semibold system font, #6B6358):

- The opening screen reads "Ready", as in `great-command-v5.js` and `romans-road3.html`.
- Each stop reads "Step N of M".
- Fruit of the Spirit and Armor of God end on a closing screen after the last stop ("A Life Formed by the Spirit" and "Stand Firm"). It counts as the last step, the way "The Cross Holds It All" counts in the Greatest Commandment widget: Fruit runs Step 1 to Step 10 of 10 (nine fruit plus the closing screen) and Armor runs Step 1 to Step 7 of 7 (six pieces plus Stand Firm). Their dots stay at nine and six.

The label is added where each widget builds its nav (wrapping the existing dots in a `.step-nav` column); dots keep their colors, sizes and click-to-go-back behavior. No widget wording, verses, art or timing changed.

`great-exchange3.html` gets the same CSS correction: `.step-nav` no longer sets `min-width: 0`, so at 320 px the dots keep their original 8 px space from the buttons instead of edging 2 px toward them.

## Checks

- Step walk at 320, 390 and 1,280 px for all six (162 checks): opening screen says Ready; labels run exactly Ready, Step 1 of M through Step M of M; the last numbered screen offers Start Over; on every screen the label and dots stay at least 4 px clear of Back and Next; the button row is no taller than its buttons; no sideways scroll; Back steps the label down; Start Over returns to Ready; no page errors.
- Great Exchange at 320 and 390 px: label and dots 8 px or more from both buttons on all 8 steps. On step 8 at 320 px the row is 51 px because "Start Over" wraps to two lines; the version before PR #491 did the same, so it is not from this change.
- Existing checks, same counts before and after: `widget_201_title_bars_browser_check.js` 189 passed; `widget_remove_tap_begin_browser_check.js` 402 passed across 32 cases; `widget_headers_browser_check.js` 3,828 passed across 72 embedded cases; `widget_203_frames_browser_check.js` 810 passed.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.
- `git diff --check`: clean.

## Merge note (Claude, 2026-12-09)

Dave approved PRs #495 and #498 together ("ok, approved, merge both"). Before merging, the armor-of-god.html change in this PR was dropped: Gemini's new 203-07 Armor of God (PR #496) had already replaced that widget with its own "Ready", "Step 1 of 7" to "Step 7 of 7" navigation. The five other widgets merged as built. Their round 8px dots stay for now; matching the 7px pills in widgets/widget.md can come later.
