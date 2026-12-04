# Scroll to the course opened on the homepage

The open course heading scrolls to the top inset and exposes the full lesson list. Closing it returns to the top of the homepage. Scroll motion respects reduced-motion settings, the course button announces its expanded state, and a slower response cannot replace a newer course selection. The expanded list reserves space below short pages so the last heading can also align to the top.

`bash discipleship/scripts/qa_foundation.sh`, `git diff --check`, and all 40 checks in `scripts/home_lesson_jump_browser_check.js` passed. Chromium exercised 201 and 301 opening and closing at 320 and 390 px with touch input and at 1280 px with a keyboard, rapid course selection, and lesson jumps under normal and delayed loading. Native iPhone scrolling was not checked.
