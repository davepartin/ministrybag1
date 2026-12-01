# A11Y-CONTRAST: accessibility fixes from the series grade (first pass)
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge of PR #415, 2026-12-02)
Branch: claude/accessibility-contrast

Dave said "go" to the accessibility fixes in the series grade. No wording or drawing changes.
- index.html: --text-tertiary #8A8A8A to #6B6B6B (home tagline reference, course descriptions, the lesson number in the top bar; 3.3 to about 5.1 to 1). Reading "Done" pill background rgba(255,255,255,0.14) to rgba(0,0,0,0.12), so white text on the 101 blue passes.
- widgets/biblical-storyline.html (201-06) and widgets/three-circles.html (203-05): step dots are real buttons with names ("Step 3 of 7").
- widgets/bless-intro.html (101-06) and widgets/starting-gun.html (202-09): the drawing's role is "group" instead of "img", because it holds buttons (nested-interactive).
- widgets/great-exchange3.html (201-02): the verse reference uses the series reference gray #6B6358 (was the step's light gold, 2.6 to 1).
- widgets/cornerstone.html (202-02): verse reference no longer at 75 percent opacity.
- widgets/armor-of-god.html (203-07): card reference uses #6B6358.
Audit after the change (axe-core 4.10, every step of every widget): no unnamed buttons, no nested-interactive, and the app pages are clean except the 301 "coming soon" marker. Remaining, for Dave's decision: the series gold #A8760A on white button text (3.99 to 1) in about fifteen widgets and light step-accent colors in some card headings and bold text (201-03, 201-04, 201-06, 201-07, 201-08, 201-09, 202-02, 202-04, 203-07, plus a few green and gray buttons in 201-10, 202-08 and 203-01). The faded "preview" states before Begin in 101-04 and 201-07 are intentional and left as they are.
Checks: qa_foundation 0; test_widget_iframe 0 (32); lesson_navigation 0 (964); widget_101_06_bless 0 (465); widget_202_09_starting_gun 0 (294); widget_203_05_three_circles 0 (42). Before and after screenshots of the home page and the reading badge were checked at 390.
