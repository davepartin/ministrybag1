# FIX-203-01-WIDGET-CHECK: Great Commission widget check race
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge of PR #408, 2026-12-02)
Branch: claude/fix-203-01-widget-check

Dave asked Claude to fix the 203-01 widget check that failed on the live site ("active dot step 1" at 375 wide with motion on).

Cause: leaving the start screen, the widget first fades its opening line for about 340 ms and only then moves to step 1 (intended behavior). The check clicked Next and immediately read the step's timing, so it still saw step 0, waited only 120 ms, and checked the dot too early.
Fix (check only, no widget or lesson change): after each Next click, wait until the widget's data-step matches the new step before reading its timing.
Results: widget_203_01_commission_browser_check 0 (241), run twice; qa_foundation 0.
