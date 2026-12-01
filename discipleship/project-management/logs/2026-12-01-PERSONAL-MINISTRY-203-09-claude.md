# PERSONAL-MINISTRY-203-09: personal ministry language in 203-09, and the 203 widget frames check
Date: 2026-12-01
Agent: Claude
Status: REVIEW (Dave asked for these fixes in chat: "fix the two 203-09 lines and the check")
Branch: claude/203-09-personal-ministry

Follows Dave's standing rule (DAVE.md, 2026-12-01): every Christian has a personal ministry; keep "full-time ministry" for those called and sent.
- data/203-09.json, Called and Sent: "Every Christian is in full-time ministry. Some are called to make it their vocation." became "Every Christian has a personal ministry. Some are also called and sent to give their working lives to ministry."
- data/203-09.json, review: the closing sentence "Every Christian is in full-time ministry." is removed; the review ends "...and Jesus is the head of it all."
- scripts/widget_203_frames_browser_check.js: 203-09 now checks church-and-parachurch (Codex PR #398 made it the only 203-09 widget); it had still expected one-body, so that lesson failed on main.
- scripts/l203_09_browser_check.js: new assertion that 203-09 says "personal ministry" and never "full-time ministry."
Checks: qa_foundation 0; test_lesson_export 0 (212); widget_203_frames_browser_check 0 (810); l203_09_browser_check 0 (23); lesson_navigation_browser_check 0 (964).
