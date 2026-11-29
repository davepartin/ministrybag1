# DISSOLVE-203-06: City on a hill picture reaches full color sooner
Date: 2026-11-29
Agent: Claude
Status: DONE (merged under Dave's pre-approval for 203-06, 2026-11-29)
Branch: claude/203-06-dissolve

Dave's note (November 29): the city on a hill picture does not reach full color fast enough.

Before: the standard dissolve starts when the picture's top reaches 40% down the screen and finishes only when its top is 22% of the screen height above the top bar. At 390x844 that meant about half color when the picture was centered and full color only after about 900 px of scroll, after the picture had already left the top of the screen.

Change: data/203-06.json image block gets `imageDissolveOnEntry: true`, the same setting 203-02 and 203-10 use. The fade now starts as the picture enters and reaches full color when the picture is centered on screen (about 400 px of scroll at 390x844). No index.html change.

Checks: qa_foundation 0; check_lesson_assets 0; test_lesson_export 0 (212); test_lesson_images 0; l203_06_browser_check 0 (17); l203_06_story_image_browser_check 0 (43), updated to measure the on-entry timing and to require the on-entry attribute.
