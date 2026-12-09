# 201-02 Great Exchange widget: 8 steps with step numbers

Claude · December 9, 2026 · claude/201-02-exchange-steps · DONE (Dave asked to merge; PR #491)

## Request

Dave went through 201-02 and felt the Great Exchange widget (`widgets/great-exchange3.html`) was too long. He asked to remove the two least important of its 10 steps. He also noticed it shows only dots, and when walking through a lesson with someone it helps to say "on step 3," so he asked for a visible step number. After this, look at the other widgets.

## Steps removed

Claude picked the two steps that carried the least of the exchange itself and moved the picture the least:

- Old step 3, "God with Us" (John 1:14): the Jesus circle slid right along the top line, nothing else changed.
- Old step 5, "God Shows His Love" (Romans 5:8): the Jesus circle dropped from the top line onto the cross, nothing else changed.

Their motion is kept. "Jesus is the Final Sacrifice" (John 1:29) now carries the Jesus circle right along the top line and then down onto the cross as the cross appears (the widget's existing `whitePath` two-part move, 560 ms per leg), ending in the old step 5 position and glow. The two-part path runs only when stepping forward into that step, so Back and the dots move straight there without a bounce.

The 8 steps: Jesus is God (John 1:1), We Are in Darkness (Romans 3:23), Jesus is the Final Sacrifice (John 1:29), Choose to Receive or Reject Jesus (John 1:11-12), Jesus Became Sin (2 Corinthians 5:21a), The Great Exchange (2 Corinthians 5:21b), Jesus Lives in Us (Galatians 2:20), A New Creation (2 Corinthians 5:17). Every remaining title, verse text and reference is unchanged. The lesson's own sections after the widget still teach Galatians 2:20 and 2 Corinthians 5:17.

## Step number

"Step 3 of 8" now shows between Back and Next, above the dots (12 px, semibold, #6B6358, the same style as the step counters in romans-road3 and covenant-triangle). It is `aria-live="polite"`, so screen readers announce the new step. The dots still jump back to earlier steps. The controls row stays 44 px tall, so nothing below moves.

## Checks

- Browser check at 390 px and 1,280 px (34 checks): each step's label reads "Step N of 8" with the right title; entering step 3 the Jesus circle reaches the cross column on the top line before it starts down; going Back from step 4 to step 3 never lifts it above the cross (lowest y 166); the first dot returns to step 1; 8 dots; label and dots sit between Back and Next with room on both sides; no sideways scroll; the last step offers Start Over and it returns to step 1.
- Inside the 201-02 lesson (iPhone 13 and 1,280 px): the widget frame grows to fit its content (540 and 574 px), nothing clipped, label shows "Step 3 of 8" after two Nexts.
- `GT_BASE_URL=http://127.0.0.1:8961/index.html node scripts/widget_201_title_bars_browser_check.js`: 189 checks passed.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.
- `git diff --check`: clean.

## Next

Dave asked to look at the other widgets next. A static scan of the lesson widgets found these without a visible step number: 201-01 great-command-v5-201, 201-03 guide-spirit2, 201-04 deep-roots, 201-09 fruit-of-spirit, 202-01 great-command-v5-202, 202-02 cornerstone, 202-03 one-another, 202-04 five-gardeners, 203-07 armor-of-god, 203-10 great-command-v5-203-10. Some may be tap-to-explore rather than stepped; check each in a browser before changing it.
