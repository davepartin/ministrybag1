# FIX-202-QUICK: Claude, 2026-12-01

Branch claude/202-quick-fixes from main 10613199.

## Direction

Dave asked for a review of the 202 course (lesson, image and widget grades), then: "do the quick fixes and the nits."

## Quick fixes

1. `widgets/cornerstone.html` (202-02): the opening card quoted "In Jesus, you also are being built together..." and cited Ephesians 2:21. It now quotes the ESV exactly, "In him you also are being built together into a dwelling place for God by the Spirit.", and cites Ephesians 2:22 (both the live card and the `gtCards` copy).
2. `data/202-04.json`: added This Week's Practice (it was the only 202 lesson without one), before the Lesson 4 Review: "Use your gift once in your church family this week, the way you named in 4.3. Then tell the person you named in 4.4 which farmer you see in them and what you have noticed. Many people first see their gift when someone else names it."
3. `widgets/reflect-glory-202.html` (202-06):
   - New opening screen (step 0): the night village with no light yet, card "Made to Reflect", "...whom I created for my glory..." (Isaiah 43:7), note from the lesson: "The moon has no light of its own, but it shines by reflecting the sun. You were made to reflect God's glory in the same way." Counter reads Ready, button Begin. Begin brings the horizon light over the hills (the old first step), so the four teaching steps are unchanged and now count Step 1 of 4 to Step 4 of 4. Start Over returns to the opening screen. Dot labels say Step instead of Slide.
   - Both 2 Corinthians 3:18 quotes now show "(2 Corinthians 3:18 CSB)", matching the lesson's CSB label.
   - `scripts/widget_202_06_reflect_browser_check.js` updated for five dots, the opening screen (no light, Ready, Begin, Back disabled), the CSB label, and the shifted step numbers.

## Nits

- `widgets/cornerstone.html` and `widgets/five-gardeners.html`: "Start Over" instead of "Restart", like every other widget.
- `widgets/one-another.html` (202-03): "Choose a card to read it." instead of "Tap a card".
- `data/202-06.json`: question 6.3 now reads "What are a couple of areas in your life where you could reflect God's glory more clearly?" (same ID, so saved answers stay).
- `data/202-08.json`: "Ephesians 5" instead of "Ephesians five".
- `data/202-09.json`: removed the verse numbers from the five verse quotes (Matthew 5:27-28, 1 Corinthians 6:17-20, Romans 6:1-2, 2 Timothy 2:22, Psalm 32:5), matching every other lesson.
- `widgets/great-command-v5.js`: "The Cross Is Our Example" (title case) on the 202 and 203 cross cards.

## Verification

- Foundation QA passed; lesson export 212; answer storage 73; lesson assets 148; widget iframe 32; lesson navigation 964; remove-tap-begin 389; 202-06 widget check 260; 202-09 RUN check 294. No em dashes in any changed file. Screenshots at 390 px of each change, no page errors.
- Two older checks fail on main for reasons outside this change: `widget_203_frames_browser_check.js` still expects 203-09's earlier `one-body.html` widget (203-09 now uses `church-and-parachurch.html`), and `widget_headers_browser_check.js` still expects 202-10's earlier `two-ordinances.html` (202-10 now uses `baptism-picture.html`).
