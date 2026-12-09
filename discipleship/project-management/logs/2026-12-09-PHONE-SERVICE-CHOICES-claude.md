# PHONE-SERVICE-CHOICES, Claude fixes and merge

Status: DONE

## Request

Dave asked Claude to review Codex's PR #492, then "yes, make those fixes on 492", then "ok, approved, merge it - it works great, and the pinch is clean" after checking on his iPhone. Merged through PR #497, which includes Codex's commit.

## Claude's fixes on top of #492

- Pinch-to-zoom kept: removed `maximum-scale=1.0, user-scalable=no` from the viewport tag, changed phone `touch-action` from `pan-y` to `pan-y pinch-zoom`, and removed `gesturestart`/`gesturechange` blocking (scripts/widget-iframe.js, used for the app and embedded widgets).
- 101-05 key: dropped "Tap to cycle" (series rule: no "tap") and turned the three button-like chips into plain labels with small swatches.
- More room for the ✓ and ? marks on long tile names.
- potluck_101_05_buttons_browser_check.js expects pinch zoom allowed and no "tap" in the key.

## Checks

qa_foundation, lesson export 214, answer storage 73, widget iframe 32, Potluck 101-05 (five cases), service checklist 123. Headless Chromium cannot simulate pinch; Dave confirmed pinch and taps on his iPhone.
