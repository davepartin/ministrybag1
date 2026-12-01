# WIDGET-201-TITLE-BARS: 201 widgets get the series title bar
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge of PR #413 with #409, 2026-12-02)
Branch: claude/201-widget-title-bars

Dave's decisions on the series grade (December 2): keep 101-02 question 2.3; no widget redesigns in December; one story picture per lesson (201-07 sheep photograph out, PR #409); change the six green 201 title bars to match the series. All four are recorded in the DAVE.md decisions table.

Change: great-exchange3 (201-02), guide-spirit2 (201-03), deep-roots (201-04), biblical-storyline (201-06), oia-method (201-07) and fruit-of-spirit (201-09) now use the series title bar, the same as grace-diagram (201-08) and every 202 and 203 widget: #2C2416 bar, 17px #FAF8F3 title on the left, lesson code on the right in #E5DEC9, 8px by 14px padding. A final style block overrides the old green bar, and the lesson code is added beside the title. Drawings, steps and wording are unchanged.
New check: scripts/widget_201_title_bars_browser_check.js (seven 201 widgets, standalone and inside the lesson, at 320, 390 and 1280).
Results: widget_201_title_bars 0 (189); widget_remove_tap_begin 0 (389); lesson_navigation 0 (964); test_widget_iframe 0 (32); qa_foundation 0; check_lesson_assets 0. Claude looked at 390-wide screenshots of all six headers.

Merge note: PR #409 (Codex) had a task-board conflict with main, so its commits were merged into this branch (task rows from both kept), and the combined branch passed qa_foundation 0, check_lesson_assets 0, test_lesson_export 0 (212), test_answer_storage 0 (73), entry_dissolve_hold 0 (324), widget_201_title_bars 0 (189), lesson_navigation 0 (964). Dave also said to keep the 201-05 translation chart and the 203-02 BLESS logo (recorded in DAVE.md).
