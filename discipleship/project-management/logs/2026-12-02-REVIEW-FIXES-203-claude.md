# REVIEW-FIXES-203: small fixes from the 203 course review
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge of PR #407, 2026-12-02)
Branch: claude/203-review-fixes

Dave shared another review of 203 (Opus, "Extra effort"). Claude checked each claim against the files, kept Dave's earlier decisions (203-06 "meal", 203-08 step 6 "~ Jesus", no widget for 203-02, both verses on the last Title or Towel screen), and Dave said to do all of the next steps. 203-04 art is Grok's (PR #406, already merged by Dave), so no art here.

Lessons:
- 203-04: "you have no part with me" became "you have no share with me" (ESV John 13:8, matching the next section).
- 203-02: comma moved inside the quotation: "...to Abraham," and.
- 203-03: 3.1 (same id) "When has someone really listened to you? What did they do that made you feel heard?" (was "Think of a time...").
- 203-10: the application paragraph no longer retells the Elisha story: "Ask God to help you see the people in front of you through His love, the way He opened the servant's eyes at Dothan. ..."
Widgets:
- three-circles.html (203-05): Genesis 1:31, Romans 6:23 and 1 Corinthians 15:3-4 now exact ESV in quotes; "1 Corinthians" and "2 Corinthians" spelled out; "Restart" became "Start Over".
- climb-down-lift-up.html (203-04): "God-Given Title: Faithful Servant" (was "God Given Title - Faithful Servant").
- great-commission-203.html (203-01): "in Growing Deep (201)" and "different from you".
- spaces-tables.html (203-08): first step reads "Start" with "Begin"; steps count "Step 1 of 7" to "Step 7 of 7"; last button "Start Over" (was "1 / 8" and "See it again"). Step 6 wording untouched, as Dave chose.
- great-command-v5.js (203-10 finale): "It comes together one last time." (was "Watch it come together one last time.").
Checks updated: l203_08_browser_check (Begin, Start, Step 7 of 7, Start Over); widget_203_04_climb_down_browser_check (new title).
Results: qa_foundation 0; check_lesson_assets 0; test_lesson_export 0 (212); test_widget_iframe 0 (32); l203_02_03 0 (39); l203_06 0 (35); l203_08 0 (41); l203_09 0 (23); rewrite_203_01 0 (168); update_203_10 0 (92); widget_203_04 0 (494); widget_203_05 0 (42); widget_203_10_cross 0 (117); widget_203_frames 0 (810); lesson_navigation 0 (964); widget_203_01_commission fails at "active dot step 1" (375, motion on) on the live site too, before this change: a pre-existing timing issue in the check, not caused by this PR. Claude looked at 390-wide screenshots of the changed 3 Circles and Make Space screens.
