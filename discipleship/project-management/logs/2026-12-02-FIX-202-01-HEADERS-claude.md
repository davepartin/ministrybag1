# FIX-202-01-HEADERS: 202-01 practice line and the widget headers check
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge in chat, 2026-12-02)
Branch: claude/202-01-choose-and-headers-check

Dave asked for the 202-01 line and the headers check, with no image changes.
- data/202-01.json: practice "Think of one person you have treated more like an interruption than an assignment..." became "Choose one person you have treated more like an interruption than an assignment, and do one costly thing for them this week." (coaching phrase removed; the rest unchanged).
- scripts/widget_headers_browser_check.js: the widget list matched an older series (Cross the Road in 202-01, Reflecting God's Worth in 202-06, Time, Talents, Treasure in 202-07, the Doorway and the Table in 202-10, and the Greatest Commandment in 203-01). It now checks each lesson's current widget: 202-02 to 202-10 and the Great Commission in 203-01; the special branches for removed widgets are gone. Great Commission steps wait for their own animation time.
- The updated check found two small header mismatches, fixed to the series header: widgets/reflect-glory-202.html title bar #1C1A17 to #2C2416 and lesson code #E4DFD4 to #E5DEC9; widgets/great-commission-203.html title bar padding 7px to 8px (as every other widget). No drawing or image changed.
Checks: widget_headers_browser_check 0 (3828 across 72 embedded cases); widget_202_06_reflect_browser_check 0 (260, with a placeholder favicon for the local server); widget_203_01_commission_browser_check 0 (241, after the padding change); l202_01_sequence 0 (95); lesson_navigation 0 (964); qa_foundation 0; test_lesson_export 0 (212); test_answer_storage 0 (73).
