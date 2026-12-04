# Homepage account footer text

The account footer uses charcoal at 0.78 rem. The account email is plain text, with email format detection disabled and a local style that removes the underline and pointer interaction if a browser inserts a link. Sign out stays a text button with a 44 px tap target.

`bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed. Playwright in Chromium at 320, 390, 768, and 1280 px confirmed both labels' size and color, the plain email markup, protection against a simulated detected link, and working Sign out and keyboard focus. The 390 px signed-in footer was also checked visually. Native iPhone email detection was not run in the Cloud environment.
