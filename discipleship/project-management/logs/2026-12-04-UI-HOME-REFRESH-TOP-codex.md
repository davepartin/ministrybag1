# Start a refreshed homepage at the top

Reproduced the live homepage restoring its old 290 px scroll position after a reload in Chromium at a phone viewport. The homepage now opts out of stored scroll on reload, resets after the document shows, and restores the default history policy. Lesson, tree, and About links still use their existing hash routes.

`bash discipleship/scripts/qa_foundation.sh`, `git diff --check`, and `node discipleship/scripts/lesson_navigation_browser_check.js` against the local server passed. The navigation suite now covers a reload after scrolling the homepage and passed all 972 checks. A separate Chromium browser check verified both account states, delayed auth rendering, Back restoring the prior scroll position, and direct lesson reloads at 320, 390, and 1280 px. Native iPhone behavior was not checked in the Cloud environment.
